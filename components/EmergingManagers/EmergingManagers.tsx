import { Accordion, Button, Container, ThemeIcon } from '@mantine/core';
import {
  IconArrowRight, IconBuildingBank, IconCalendarCheck, IconCheck, IconCircleCheckFilled, IconClockHour4,
  IconFileImport, IconFlag, IconReportMoney, IconRocket, IconSend, IconShieldCheck, IconUserPlus,
} from '@tabler/icons-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { useAnalytics } from '@/components/Analytics/useAnalytics';
import s from './EmergingManagers.module.css';

const ease = [0.22, 1, 0.36, 1] as const;

const APPLY_HREF = '/contact?inquiryType=launch_free';

// Launch offer: investor KYC/AML + the aama.io LP portal, set up by our team, for one fee taken from the
// raise. Formation and a licensed host manager (from our partner network, not named on the site) can
// be arranged through us but are SEPARATE costs, quoted before signing; never describe them as included. Keep the figures here in sync with LaunchBanner, lib/compare.ts and the pricing page.
export const LAUNCH_FEE = {
  rate: '1.5%',
  min: 'USD 3,500',
  cap: 'USD 10,000',
} as const;

const heroPoints = [
  'Investor KYC and an LP portal, set up by our team',
  `One fee: ${LAUNCH_FEE.rate} of your raise, taken at first close`,
  'Our team sets it up: your LP portal is live within 48 hours',
];

const offerRows = [
  { label: 'Investor KYC/AML', value: 'Included' },
  { label: 'LP portal', value: 'Set up for you' },
  { label: 'Fund or SPV formation', value: 'Quoted separately' },
  { label: 'Licensed host manager', value: 'Quoted separately' },
];

const included = [
  { icon: IconBuildingBank, title: 'Formation in Singapore (separate cost)', body: 'We can coordinate forming your fund or SPV with the corporate secretary and counsel, so you are not managing the paperwork yourself. Formation is charged separately and quoted before you sign.' },
  { icon: IconShieldCheck, title: 'A licensed manager to host it (separate cost)', body: 'We can introduce a licensed fund manager from our partner network to host your fund, so you can launch before you hold a licence of your own. The host manager’s fees are separate and quoted before you sign.' },
  { icon: IconUserPlus, title: 'Investor KYC/AML', body: 'Every LP is onboarded and screened in the aama.io portal, with the records kept against the fund.' },
  { icon: IconReportMoney, title: 'Capital calls and payments', body: 'Send capital calls from the portal. LPs pay your fund’s bank account and the payment is recorded against their commitment.' },
  { icon: IconFileImport, title: 'Set up by our team', body: 'Send us your investor spreadsheet. We import it, configure the fund and invite your LPs for you.' },
  { icon: IconRocket, title: 'Run the fund, not just form it', body: 'Investor records, commitments and payments carry straight into fund accounting, NAV and IFRS 9 / SFRS(I) 9 reporting when you add them. No second system, no re-keying.' },
];

const paths = [
  {
    tag: 'Done for you',
    title: 'Live within 48 hours',
    text: 'You do not have time to learn a new tool while you raise. You send us what you have, and we do the set-up.',
    points: [
      'We import your investor spreadsheet',
      'We configure the fund, its share classes and commitments',
      'We invite your LPs and start their KYC/AML',
      'Your LP portal is live within 48 hours of signing',
    ],
    primary: true,
  },
  {
    tag: 'One price',
    title: `${LAUNCH_FEE.rate} of your raise`,
    text: `Minimum ${LAUNCH_FEE.min}, capped at ${LAUNCH_FEE.cap}. Taken from the capital you raise, at first close.`,
    points: [
      'Nothing is due to aama.io before you have raised',
      'Investor KYC/AML and the LP portal, set up by our team, in one fee',
      'Formation, a licensed host manager, government fees and legal counsel are separate costs, quoted before you sign',
    ],
    primary: false,
  },
];

const journey = [
  {
    when: 'Day 1',
    title: 'Tell us about your fund',
    body: 'A 30-minute call on your strategy, your investors and whether you need a fund or an SPV. We confirm the structure and the costs, in writing, before you sign.',
  },
  {
    when: 'Within 48 hours',
    title: 'Your LP portal is live',
    body: 'We import your investor spreadsheet, configure the fund and invite your LPs. They start KYC/AML while the fund is being formed.',
  },
  {
    when: 'Within weeks',
    title: 'Formed and hosted',
    body: 'The fund or SPV is formed in Singapore and onboarded with a licensed host manager, ready to call capital.',
  },
  {
    when: 'First close',
    title: 'Close, and pay from the raise',
    body: `LPs pay your fund’s bank account. At first close, our fee of ${LAUNCH_FEE.rate} of the raise is settled from the capital collected.`,
  },
];

const comparison: { label: string; aama: string; alone: string }[] = [
  { label: 'Forming the fund or SPV', aama: 'Coordinated for you, quoted separately', alone: 'You brief a corporate secretary and counsel' },
  { label: 'A licensed manager', aama: 'Introduced from our partner network, quoted separately', alone: 'You approach managers one by one, or apply for a licence' },
  { label: 'Investor KYC/AML', aama: 'In the portal, kept against the fund', alone: 'PDFs and email threads' },
  { label: 'Investor records', aama: 'Imported from your spreadsheet, by us', alone: 'A spreadsheet you keep reconciling' },
  { label: 'Capital calls and payments', aama: 'Sent and tracked in the LP portal', alone: 'Email, bank statements and manual ticks' },
  { label: 'aama.io fee', aama: `${LAUNCH_FEE.rate} of the raise, at first close`, alone: 'Set-up fees before you raise' },
  { label: 'Time to launch', aama: 'Weeks', alone: 'Often months' },
];

export const EM_FAQS: { q: string; a: string }[] = [
  {
    q: 'What exactly do I get?',
    a: 'Investor KYC/AML and the aama.io LP portal for capital calls, payments and documents, set up by our team: we import your investor spreadsheet, configure the fund and invite your LPs. Formation of your fund or SPV in Singapore and a licensed host manager from our partner network can be arranged through us, but they are separate costs, quoted before you sign.',
  },
  {
    q: 'How much does it cost?',
    a: `One fee of ${LAUNCH_FEE.rate} of the capital you raise, with a minimum of ${LAUNCH_FEE.min} and a cap of ${LAUNCH_FEE.cap}. It is taken from the raise at first close, so nothing is due to aama.io before then. Formation, the host manager, government and registry fees and legal counsel are separate costs, and we quote them before you sign.`,
  },
  {
    q: 'Why is it not free?',
    a: 'Because we do real work for it: the investor KYC set-up, the LP portal configuration and onboarding your investors. Taking our fee from the raise means you pay nothing to aama.io before you raise, and we are paid when you succeed.',
  },
  {
    q: 'What does a licensed host manager do?',
    a: 'In Singapore, a fund needs a manager that holds the right licence or exemption. A host manager is a licensed fund manager that takes on that role for your fund, so you can launch before you have a licence of your own. You lead the strategy and your investor relationships under an agreement with the host manager, which sets out each party’s responsibilities. The host manager reviews and accepts each fund before onboarding it. Check the arrangement with your legal adviser.',
  },
  {
    q: 'How fast is it really?',
    a: 'Your LP portal is live within 48 hours of signing, with your investors imported and invited. Forming the fund or SPV and onboarding it with a host manager takes weeks, not months. Three weeks is the best case, and the timeline depends on how quickly your documents and KYC come back.',
  },
  {
    q: 'Do I need to learn the software?',
    a: 'No. Send us your investor spreadsheet and we do the set-up: importing investors, configuring the fund and sending the invites. You review it and press go.',
  },
  {
    q: 'Fund or SPV: which do I need?',
    a: 'A single deal usually suits an SPV. A blind pool across several deals usually suits a fund, often a Singapore VCC. We go through it with you on the first call and confirm the structure in writing before you sign.',
  },
  {
    q: 'Does aama.io hold our money?',
    a: 'No. LPs pay your fund’s bank account directly and the payment is recorded in the platform. aama.io does not receive or move investor funds.',
  },
  {
    q: 'What happens after first close?',
    a: 'Your fund keeps running on aama.io. When you need fund accounting, NAV, waterfalls and IFRS 9 / SFRS(I) 9 reporting, you add them on the same records. See pricing for those plans.',
  },
  {
    q: 'I already have a formed fund and a manager. Is this for me?',
    a: 'This offer is for managers launching a new fund or SPV in Singapore. If your vehicle is already running, our SPV and fund administration plans are a better fit. See the pricing page or talk to us.',
  },
];

export function EmergingManagers() {
  const { trackEvent } = useAnalytics();
  const trackApply = (placement: string) =>
    trackEvent({
      action: 'launch_free_apply_click',
      category: 'launch_free',
      label: placement,
    });

  return (
    <>
      <section className={s.hero}>
        <div className={s.glowA} />
        <div className={s.glowB} />
        <div className={s.layout}>
          <div className={`${s.content} heroEnter`}>
            <span className={s.pill}><IconFlag size={14} /> For first-time managers · Singapore</span>
            <h1 className={s.title}>
              Launch your first fund in Singapore{' '}
              <span className={s.highlight}>
                <span className={s.highlightMark} aria-hidden="true" />
                <span className={s.highlightText}>in weeks, not months.</span>
              </span>
            </h1>
            <p className={s.subtitle}>
              Investor KYC and an LP portal, set up by our team, for one fee taken from your raise.
              We can also arrange formation and a licensed host manager, quoted separately.
            </p>
            <div className={s.actions}>
              <Button component={Link} href={APPLY_HREF} size="md" radius="md" className={s.primary} rightSection={<IconArrowRight size={18} />} onClick={() => trackApply('hero')}>
                Book a launch call
              </Button>
              <Button component="a" href="#how" size="md" radius="md" variant="default" className={s.secondary}>
                See how it works
              </Button>
            </div>
            <ul className={s.capabilities}>
              {heroPoints.map((c) => (
                <li key={c} className={s.capability}>
                  <IconCircleCheckFilled size={15} className={s.capabilityIcon} />
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className={`${s.showcase} heroEnter heroEnterLate`}>
            <div className={s.stack}>
              <div className={s.backdrop} />
              <div
                className={s.offerCard}
                role="img"
                aria-label={`Launch offer: ${LAUNCH_FEE.rate} of your raise, taken at first close. Investor KYC/AML and the LP portal included. Formation and a licensed host manager are quoted separately.`}
              >
                <div className={s.cardHead}>
                  <span className={s.cardTag}><span className={s.liveDot} />Weeks, not months</span>
                  <span className={s.cardBadge}>Fee from the raise</span>
                </div>
                <div className={s.amountBlock}>
                  <div className={s.amountLabel}>One fee, taken from your raise</div>
                  <div className={s.amountValue}>{LAUNCH_FEE.rate}</div>
                  <div className={s.amountMeta}>Min {LAUNCH_FEE.min} · cap {LAUNCH_FEE.cap}</div>
                </div>
                <div className={s.cardRows}>
                  {offerRows.map((r) => (
                    <div key={r.label} className={s.cardRow}>
                      <span className={s.cardRowLabel}>{r.label}</span>
                      <span className={s.cardRowValue}>{r.value}</span>
                    </div>
                  ))}
                </div>
                <div className={s.cardFoot}>
                  <IconShieldCheck size={14} stroke={2} />
                  Government and legal fees at cost, quoted before you sign
                </div>
              </div>
              <motion.div
                className={s.floatCard}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.75, ease }}
              >
                <span className={s.floatIcon}><IconClockHour4 size={17} /></span>
                <div>
                  <span className={s.floatLabel}>LP portal live</span>
                  <span className={s.floatValue}>Within 48 hours</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className={s.section}>
        <Container size="xl">
          <div className={s.split}>
            <div className={s.splitIntro}>
              <span className={s.eyebrow}>What you get</span>
              <h2 className={s.h2}>Fund set-up and administration for emerging managers</h2>
              <p className={s.lead}>
                The parts a spreadsheet cannot give you: a formed vehicle, a licensed manager behind it, investors
                onboarded properly, and records you keep running the fund on after first close.
              </p>
            </div>
            <ul className={s.rows}>
              {included.map((f, i) => (
                <Reveal key={f.title} delay={(i % 2) * 0.06}>
                  <li className={s.rowItem}>
                    <ThemeIcon size={40} radius="md" variant="light"><f.icon size={20} stroke={1.7} /></ThemeIcon>
                    <div>
                      <h3 className={s.featureTitle}>{f.title}</h3>
                      <p className={s.featureBody}>{f.body}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className={`${s.section} ${s.sectionMuted}`}>
        <Container size="xl">
          <div className={s.leftHead}>
            <span className={s.eyebrow}>The offer</span>
            <h2 className={s.h2}>We do the set-up. You pay when you raise.</h2>
          </div>
          <div className={s.fork}>
            {paths.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className={p.primary ? `${s.pathPanel} ${s.pathPrimary}` : s.pathPanel}>
                  <span className={s.pathTag}>{p.tag}</span>
                  <h3 className={s.pathTitle}>{p.title}</h3>
                  <p className={s.pathText}>{p.text}</p>
                  <ul className={s.pathList}>
                    {p.points.map((pt) => (
                      <li key={pt}><IconCircleCheckFilled size={16} className={s.pathCheck} />{pt}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className={s.section} id="how">
        <Container size="xl">
          <SectionHeading
            eyebrow="How it works"
            title="From first call to first close"
          />
          <ol className={s.timeline}>
            {journey.map((st, i) => (
              <Reveal key={st.title} delay={i * 0.07}>
                <li className={s.tlItem}>
                  <span className={s.tlDot}>{i + 1}</span>
                  <span className={s.stepWhen}>{st.when}</span>
                  <h3 className={s.stepTitle}>{st.title}</h3>
                  <p className={s.stepBody}>{st.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section className={s.whySection}>
        <Container size="xl">
          <div className={s.whyCard}>
            <div className={s.whyGlow} />
            <div className={s.whyInner}>
              <span className={s.whyEyebrow}>Why we price it this way</span>
              <h2 className={s.whyTitle}>We get paid when you raise.</h2>
              <p className={s.whyBody}>
                First-time managers carry the most risk and have the least time. Asking for fees before a single
                dollar lands makes that worse. So we do the work up front, and take our fee from the raise at first
                close.
              </p>
              <Button component={Link} href={APPLY_HREF} size="md" radius="md" className={s.primary} rightSection={<IconArrowRight size={18} />} onClick={() => trackApply('why_section')}>
                Book a launch call
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className={`${s.section} ${s.sectionMuted}`}>
        <Container size="lg">
          <SectionHeading
            eyebrow="Compared"
            title="Launching with aama.io, or on your own"
            description="What changes when one team handles formation, hosting, KYC and the portal. Formation and hosting are quoted separately."
          />
          <Reveal delay={0.1}>
            <div className={s.table} role="table" aria-label="Launching with aama.io compared with launching on your own">
              <div className={s.tableHead} role="row">
                <span role="columnheader" />
                <span role="columnheader">With aama.io</span>
                <span role="columnheader">On your own</span>
              </div>
              {comparison.map((r) => (
                <div key={r.label} className={s.tableRow} role="row">
                  <span className={s.rowLabel} role="rowheader">{r.label}</span>
                  <span className={s.rowCell} role="cell"><span className={s.mobileLabel}>With aama.io</span>{r.aama}</span>
                  <span className={s.rowCell} role="cell"><span className={s.mobileLabel}>On your own</span>{r.alone}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <section className={s.section}>
        <Container size="lg">
          <div className={s.faqSplit}>
            <div className={s.faqIntro}>
              <span className={s.eyebrow}>FAQ</span>
              <h2 className={s.h2}>Questions before you launch</h2>
              <p className={s.lead}>
                New to this? Read <Link href="/blog/how-to-start-a-fund-singapore">how to start a fund in
                Singapore</Link>. Already running a fund? See <Link href="/pricing">pricing</Link> for fund
                administration and accounting plans.
              </p>
            </div>
            <Accordion variant="separated" radius="md" chevronPosition="right">
              {EM_FAQS.map((f, i) => (
                <Accordion.Item key={f.q} value={`em-faq-${i}`}>
                  <Accordion.Control><span className={s.faqQ}>{f.q}</span></Accordion.Control>
                  <Accordion.Panel><span className={s.faqA}>{f.a}</span></Accordion.Panel>
                </Accordion.Item>
              ))}
            </Accordion>
          </div>
        </Container>
      </section>

      <section className={s.ctaSection}>
        <Container size="xl">
          <div className={s.ctaCard}>
            <div className={s.ctaGlow} />
            <div className={s.ctaCopy}>
              <span className={s.ctaChip}>Weeks, not months</span>
              <h2 className={s.ctaTitle}>Your first fund, live in weeks, not months.</h2>
              <p className={s.ctaDesc}>
                Investor KYC and an LP portal, set up by our team, for {LAUNCH_FEE.rate} of your raise, taken at first
                close. Formation and a licensed host manager are quoted separately.
              </p>
              <div className={s.ctaRow}>
                <Button component={Link} href={APPLY_HREF} size="md" radius="md" className={s.primary} rightSection={<IconSend size={18} />} onClick={() => trackApply('footer_cta')}>
                  Book a launch call
                </Button>
                <Button component={Link} href="/pricing" size="md" radius="md" variant="default" className={s.secondary}>
                  See pricing
                </Button>
              </div>
              <ul className={s.ctaProof}>
                <li><IconCheck size={15} stroke={2.6} /> Fee taken from the raise</li>
                <li><IconCalendarCheck size={15} stroke={2.6} /> Portal live in 48 hours</li>
                <li><IconCheck size={15} stroke={2.6} /> Licensed host manager</li>
              </ul>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
