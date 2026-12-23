import { useState, useEffect, useRef } from 'react';
import {
  Container,
  Paper,
  TextInput,
  Textarea,
  Button,
  Group,
  SimpleGrid,
  Select,
  Text,
  Stack,
  Notification,
  Title,
  Divider,
  Box,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { IconCheck, IconX, IconMail } from '@tabler/icons-react';
import { useAnalytics } from '../Analytics';
import classes from './ContactForm.module.css';
import Cal, { getCalApi } from "@calcom/embed-react";

// Audience types this platform actually serves — matches the Solutions taxonomy
// (lib/solutions.ts) plus "Fund Administrator", a service-provider persona
// distinct from fund type. Replaces a generic list that didn't name any of them.
const INQUIRY_TYPES = [
  'Launch a first fund (emerging manager)',
  'VC / PE Fund Manager',
  'Private Credit Fund Manager',
  'Family Office',
  'SPV / Syndicate Lead',
  'Fund Administrator',
  'Security / due diligence',
  'Partner enquiry',
  'Other',
];

// Map URL ?inquiryType= values to Select labels for conversion tracking.
const INQUIRY_QUERY_MAP: Record<string, string> = {
  launch_free: 'Launch a first fund (emerging manager)',
  security: 'Security / due diligence',
  partner: 'Partner enquiry',
  'fund-administrator': 'Fund Administrator',
  spv: 'SPV / Syndicate Lead',
  'vc-pe': 'VC / PE Fund Manager',
  'private-credit': 'Private Credit Fund Manager',
  'family-office': 'Family Office',
};

// What the fund is raising or running. Optional, so it never blocks a submission, but it lets
// a note or debt issuer be routed to the right conversation from the first message.
const FUND_TYPES = [
  'Venture capital fund',
  'Private equity fund',
  'Private credit / debt fund',
  'Debt or note programme (promissory notes, convertible note)',
  'SPV or syndicate',
  'Other',
];

export function ContactForm() {
  const [status, setStatus] = useState<'success' | 'error' | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const { trackEvent } = useAnalytics();
  const started = useRef(false);
  const submitted = useRef(false);

  useEffect(() => {
    (async function() {
      const cal = await getCalApi();
      cal("ui", {
        styles: {
          branding: { brandColor: "#0070f3" }
        }
      });
    })();
  }, []);

  const form = useForm({
    initialValues: {
      name: '',
      email: '',
      company: '',
      inquiryType: '',
      fundType: '',
      aum: '',
      message: '',
    },
    validate: {
      name: (value: any) => (value.trim().length < 2 ? 'Name must be at least 2 characters' : null),
      email: (value: any) => (/^\S+@\S+$/.test(value) ? null : 'Invalid email'),
      message: (value: any) => (value.trim().length > 0 && value.trim().length < 10 ? 'Add a few more words, or leave this blank' : null),
      inquiryType: (value: any) => (!value ? 'Please select what best describes you' : null),
    },
  });

  useEffect(() => {
    if (typeof window === 'undefined') {return;}
    const raw = new URLSearchParams(window.location.search).get('inquiryType');
    if (!raw) {return;}
    const mapped = INQUIRY_QUERY_MAP[raw] || (INQUIRY_TYPES.includes(raw) ? raw : null);
    if (mapped) {
      form.setFieldValue('inquiryType', mapped);
      if (mapped === 'Launch a first fund (emerging manager)') {
        trackEvent({
          action: 'launch_free_contact_land',
          category: 'launch_free',
          label: 'lp_portal',
        });
      }
    }
  // Prefill once from the landing URL; form/trackEvent are stable enough for this mount effect.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Funnel tracking: first interaction, and abandonment if the visitor leaves after starting.
  useEffect(() => {
    const onChange = () => {
      if (started.current) {return;}
      started.current = true;
      trackEvent({ action: 'form_start', category: 'Contact', label: 'contact_form' });
    };
    const onLeave = () => {
      if (started.current && !submitted.current) {
        trackEvent({ action: 'form_abandon', category: 'Contact', label: 'contact_form' });
      }
    };
    const el = document.getElementById('contact-form-root');
    el?.addEventListener('input', onChange);
    window.addEventListener('pagehide', onLeave);
    return () => {
      el?.removeEventListener('input', onChange);
      window.removeEventListener('pagehide', onLeave);
    };
  }, [trackEvent]);

  const handleSubmit = async (values: typeof form.values) => {
    try {
      setStatus(null);
      setErrorMessage(null);
      setSubmitting(true);

      const params = new URLSearchParams(window.location.search);
      const attribution = Object.fromEntries(
        ['from', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']
          .map((k) => [k, params.get(k) ?? ''])
          .filter(([, v]) => v)
      );
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...values, referrer: document.referrer || undefined, page: window.location.pathname, ...attribution }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.details || data.error || 'Failed to submit your request');
      }

      // Track successful form submission
      trackEvent({
        action: 'form_submission',
        category: 'Contact',
        label: values.inquiryType,
      });
      if (values.inquiryType === 'Launch a first fund (emerging manager)') {
        trackEvent({
          action: 'launch_free_apply_submit',
          category: 'launch_free',
          label: 'lp_portal',
        });
      }

      submitted.current = true;
      setStatus('success');
      form.reset();
    } catch (error: any) {
      // Track failed form submission
      trackEvent({
        action: 'form_submission_error',
        category: 'Contact',
        label: 'Form submission failed',
      });

      setStatus('error');
      setErrorMessage(error.message || 'Failed to submit your request. Please try again later.');
      console.error('Contact form submission failed:', error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Container size="md" py="xl">
      {/* Primary path — what "Book a demo" actually promises, front and center */}
      <Paper radius="lg" p="xl" withBorder className={classes.schedulerCard} id="schedule">
        <Title order={2} ta="center" className={classes.formTitle}>
          Book a 30-minute demo
        </Title>
        <Text c="dimmed" size="sm" ta="center" mb="lg">
          Pick a time that works — we'll walk through the platform on your own structure.
        </Text>
        <Box className={classes.calBox}>
          <Cal
            calLink="aamaio/30min"
            style={{ width: "100%", height: "100%" }}
          />
        </Box>
      </Paper>

      <Divider my="xl" label="OR" labelPosition="center" />

      {/* Secondary path — for anyone not ready to book yet */}
      <Paper radius="lg" p="xl" withBorder className={classes.form}>
        <Title order={2} ta="center" className={classes.formTitle} style={{ fontSize: 'inherit' }}>
          Send us a message instead
        </Title>
        <Text c="dimmed" size="sm" ta="center" mb="xl">
          Have a question first? We'll get back to you within 24 hours.
        </Text>

        <form id="contact-form-root" onSubmit={form.onSubmit(handleSubmit)}>
          <Stack>
            {status === 'success' && (
              <Notification icon={<IconCheck size={20} />} color="blue" title="Success!" onClose={() => setStatus(null)}>
                Thank you for your message. We'll get back to you shortly.
              </Notification>
            )}

            {status === 'error' && (
              <Notification
                icon={<IconX size={20} />}
                color="red"
                title="Error!"
                onClose={() => {
                  setStatus(null);
                  setErrorMessage(null);
                }}
              >
                {errorMessage || 'Failed to send message. Please try again or contact us directly.'}
              </Notification>
            )}

            <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
              <TextInput
                label="Name"
                placeholder="Your name"
                required
                {...form.getInputProps('name')}
              />
              <TextInput
                label="Email"
                placeholder="your@email.com"
                required
                {...form.getInputProps('email')}
              />
            </SimpleGrid>

            <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
              <TextInput
                label="Company"
                placeholder="Your company name"
                {...form.getInputProps('company')}
              />
              <Select
                label="What best describes you?"
                placeholder="Select one"
                data={INQUIRY_TYPES}
                required
                {...form.getInputProps('inquiryType')}
              />
            </SimpleGrid>

            <Select
              label="Fund type (optional)"
              placeholder="What are you raising or running?"
              data={FUND_TYPES}
              clearable
              {...form.getInputProps('fundType')}
            />

            <TextInput
              label="Approximate AUM or fund size (optional)"
              placeholder="e.g. S$40M, or N/A for a single SPV"
              {...form.getInputProps('aum')}
            />

            <Textarea
              label="Message (optional)"
              placeholder="Anything we should know before we talk?"
              minRows={4}
              {...form.getInputProps('message')}
            />

            <Group justify="center" mt="xl">
              <Button
                type="submit"
                size="md"
                className={classes.submitButton}
                leftSection={<IconMail size={20} />}
                loading={submitting}
                loaderProps={{ type: 'dots' }}
                onClick={() => {
                  // Track button click
                  trackEvent({
                    action: 'contact_form_submit_click',
                    category: 'Contact',
                  });
                }}
              >
                {submitting ? 'Sending…' : 'Send Message'}
              </Button>
            </Group>

            <Text size="xs" c="dimmed" ta="center" mt="sm">
              By submitting this form, you agree to our{' '}
              <Text component="a" href="/privacy" inherit variant="link">
                privacy policy
              </Text>{' '}
              and{' '}
              <Text component="a" href="/terms" inherit variant="link">
                terms of service
              </Text>
              .
            </Text>
          </Stack>
        </form>
      </Paper>
    </Container>
  );
}
