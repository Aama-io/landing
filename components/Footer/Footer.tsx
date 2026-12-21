import { Container, Text, Anchor, ActionIcon, Group } from '@mantine/core';
import { IconBrandLinkedin, IconBrandX, IconMail } from '@tabler/icons-react';
import Link from 'next/link';
import { Logo } from '../ui/Logo';
import classes from './Footer.module.css';

const groups = [
  {
    title: 'Product',
    links: [
      { label: 'Overview', href: '/product' },
      { label: 'Fund Accounting Software', href: '/products/fund-accounting' },
      { label: 'Fund Administration Software', href: '/products/fund-administration' },
      { label: 'SPV Management & Administration Software', href: '/products/spv-fund-management' },
      { label: 'Solutions', href: '/solutions' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Investor Portal', href: '/products/fund-administration' },
      { label: 'Implementation', href: '/implementation' },
    ],
  },
  {
    title: 'Tools',
    links: [
      { label: 'All free tools', href: '/tools' },
      { label: 'Waterfall Calculator', href: '/tools/waterfall' },
      { label: 'American vs European', href: '/tools/waterfall-comparator' },
      { label: 'IRR · TVPI · DPI', href: '/tools/irr-tvpi-dpi-calculator' },
      { label: 'VCC Comparator', href: '/tools/vcc-comparator' },
      { label: 'Admin pricing calculator', href: '/tools/fund-admin-pricing-calculator' },
      { label: 'MAS Licensing Estimator', href: '/tools/mas-licensing-estimator' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Learn', href: '/learn' },
      { label: 'Blog', href: '/blog' },
      { label: 'Case studies', href: '/case-studies/kumari-capital' },
      { label: 'Partners', href: '/partners' },
      { label: 'For emerging managers', href: '/emerging-managers' },
      { label: 'Contact', href: '/contact' },
      { label: 'Book a demo', href: '/contact' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'FAQ', href: '/faq' },
      { label: 'Security', href: '/security' },
      { label: 'Compliance', href: '/compliance' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Use', href: '/terms' },
    ],
  },
];

export function Footer() {
  return (
    <footer className={classes.footer}>
      <Container size="xl">
        <div className={classes.top}>
          <div className={classes.brand}>
            <Logo />
            <Text className={classes.tagline}>
              End-to-end fund administration software — from capital call to accounting, all in one platform.
            </Text>
            <Group gap={10} mt="lg">
              <ActionIcon
                component="a"
                href="https://www.linkedin.com/company/aama-io"
                target="_blank"
                rel="noopener noreferrer"
                variant="default"
                size="lg"
                radius="md"
                aria-label="LinkedIn"
                className={classes.social}
              >
                <IconBrandLinkedin size={18} />
              </ActionIcon>
              <ActionIcon
                component="a"
                href="mailto:contact@aama.io"
                variant="default"
                size="lg"
                radius="md"
                aria-label="Email"
                className={classes.social}
              >
                <IconMail size={18} />
              </ActionIcon>
            </Group>
          </div>

          <div className={classes.groups}>
            {groups.map((group) => (
              <div key={group.title} className={classes.group}>
                <Text className={classes.groupTitle}>{group.title}</Text>
                {group.links.map((link) => (
                  <Link key={link.label} href={link.href} className={classes.link}>
                    {link.label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className={classes.bottom}>
          <Text size="sm" c="dimmed">
            © {new Date().getFullYear()} aama.io. All rights reserved.
          </Text>
          <Text size="sm" c="dimmed">
            Built by{' '}
            <Anchor
              href="https://ux-qode.com"
              target="_blank"
              rel="noopener noreferrer"
              className={classes.creditLink}
            >
              Uxqode Pte Ltd
            </Anchor>
          </Text>
        </div>
      </Container>
    </footer>
  );
}
