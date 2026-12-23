import { Container, Title, Accordion, Grid, Text, Stack, Box } from '@mantine/core';
import classes from './PricingFAQ.module.css';
export const faqData = [
  {
    question: "How much does aama.io cost?",
    answer: "Pricing depends on how you operate. SPVs and syndicates are priced per deal — a single-asset SPV is a flat USD 3,900 to form, with annual administration scoped to your fund, and syndicate SPVs are 2% of the amount raised (minimum USD 3,500, maximum USD 10,000). Government and registry fees are extra and passed through at cost. Fund managers running a fund pay a monthly subscription by fund type and AUM, from USD 625/month up to USD 5,000/month. Fund administrators who need only the fund accounting engine start at USD 1,500/month for up to five client funds. Every plan also lists a one-time setup fee."
  },
  {
    question: "How much does an SPV cost?",
    answer: "A single-asset SPV is a flat USD 3,900 to form, with annual administration scoped to your fund. If you are syndicating a deal to many investors, pricing is 2% of the amount raised, with a minimum of USD 3,500 and a maximum of USD 10,000. Government and registry fees are extra and passed through at cost. While the founding offer is open, the SPV fee starts once your first LP payment is recorded, or 60 days after your first investor accepts an invite if no payment has been recorded by then. High-volume syndicate leads get volume pricing."
  },
  {
    question: "Do you offer accounting-only pricing for fund administrators?",
    answer: "Yes. Fund administration firms that need only the fund accounting engine — double-entry ledger, automated NAV, IFRS 9 / SFRS(I) 9 accounting, reconciliations and audit-ready reports — can choose a Fund Administrators plan from USD 1,500/month, priced by the number of client funds and white-labelled for your clients. The investor/LP portal is an optional add-on rather than bundled, which keeps the cost down."
  },
  {
    question: "How are the fees calculated?",
    answer: "Each plan has a fixed monthly fee (or a per-deal fee for SPVs) plus a one-time setup fee, with features scaled to your fund size and needs. Fund-manager plans scale by fund type and AUM; fund-administrator plans scale by the number of client funds; SPVs and syndicates are priced per deal."
  },
  {
    question: "What are the payment terms?",
    answer: "Fund-manager and fund-administrator subscriptions are billed monthly, with annual billing available at a discount. SPV founding-offer fees are billed when the first LP payment is recorded (or after the 60-day invite backstop), not on a monthly subscription cycle. We accept major credit cards, bank transfers and electronic payment methods. Top-tier accounts can arrange custom billing cycles and payment terms."
  },
  {
    question: "Can I switch between plans?",
    answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect on your next billing cycle. When upgrading, you get immediate access to new features. There's no penalty for switching plans, and our team will help ensure a smooth transition."
  },
  {
    question: "What's included in the setup fee?",
    answer: "The one-time setup fee covers software configuration, account setup, basic data migration, and compliance integration. This includes setting up your fund dashboard, investor portal, and essential reporting templates. Top-tier plans may include additional customization during setup."
  },
  {
    question: "What kind of support do you provide?",
    answer: "Entry-tier plans (Single SPV, Studio, Boutique) include email support with 24-hour response time. Mid-tier plans (Syndicate SPV, Practice, Growth) add priority email support and scheduled consultations. Top-tier plans (Platform, Firm, Pro) include 24/7 support, a dedicated account manager, and regular strategy sessions. All clients have access to our documentation and training resources."
  },
  {
    question: "Are there any hidden fees?",
    answer: "No, our pricing is completely transparent. You pay only the monthly fee (or per-deal fee) for your chosen plan, plus the one-time setup fee. The only additional costs would be optional add-ons like advanced integrations or premium features, which are clearly outlined before any commitment."
  },
  {
    question: "What features are included in each plan?",
    answer: "Entry plans include the essential fund administration tools, reporting and an investor portal. Mid-tier plans add advanced analytics, customizable reports and API access. Top-tier plans include everything plus white-labeling, unlimited users, configurable workflows and premium integrations. Full feature comparisons are on the pricing table above."
  },
  {
    question: "Do you offer discounts?",
    answer: "Annual billing is available on subscription plans, and multi-fund or multi-year commitments can qualify for better rates. Talk to our team and we'll recommend the most cost-effective plan for your setup."
  },
  {
    question: "What do the top-tier plans include?",
    answer: "The top tier of each track — Pro for fund managers, Firm for fund administrators and Platform for SPV leads — adds unlimited usage, a full white-label platform, a dedicated account manager, advanced integrations and priority support. Pricing is tailored to your specific requirements."
  },
  {
    question: "What happens if my fund grows?",
    answer: "Our tiered plans are designed to scale with your fund. As you grow, you can easily upgrade to access more features and capacity. Our team will help recommend the right plan based on your evolving needs and ensure a smooth transition."
  }
];

export function PricingFAQ() {
  return (
    <div className={classes.wrapper}>
      <Container size="xl">
        <Grid gutter={50}>
          <Grid.Col span={{ base: 12, md: 4 }}>
            <Stack className={classes.header} gap={0}>
              <span className={classes.eyebrow}>Pricing FAQ</span>

              <Title order={2} className={classes.title}>
                Frequently asked <span className={classes.accent}>questions</span>
              </Title>

              <Text className={classes.description}>
                Answers on pricing, billing and how plans work across SPVs, fund managers and fund
                administrators. Don't see yours? Talk to us.
              </Text>

              <Box className={classes.contactInfo}>
                <Text fw={700} mb={6}>Still have questions?</Text>
                <Text size="sm">
                  Email <a href="mailto:contact@aama.io" className={classes.link}>contact@aama.io</a> or use
                  our <a href="/contact?from=pricing-faq" className={classes.link}>contact page</a>. More answers are in the <a href="/faq" className={classes.link}>full FAQ</a>.
                </Text>
              </Box>
            </Stack>
          </Grid.Col>
          
          <Grid.Col span={{ base: 12, md: 8 }}>
            <Accordion
              variant="separated"
              radius="md"
              className={classes.accordion}
              chevronPosition="right"
              defaultValue="item-0"
            >
              {faqData.map((item, index) => (
                <Accordion.Item key={index} value={`item-${index}`} className={classes.item}>
                  <Accordion.Control className={classes.control}>{item.question}</Accordion.Control>
                  <Accordion.Panel className={classes.panel}>{item.answer}</Accordion.Panel>
                </Accordion.Item>
              ))}
            </Accordion>
          </Grid.Col>
        </Grid>
      </Container>
    </div>
  );
} 