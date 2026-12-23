import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Accordion, Container } from '@mantine/core';
import { IconArrowRight, IconSearch, IconX, IconCornerDownRight } from '@tabler/icons-react';
import { PageShell } from '@/components/ui/PageShell';
import { SEO } from '@/components/SEO/SEO';
import { PageSchema } from '@/components/SEO/PageSchema';
import { useAnalytics } from '@/components/Analytics/useAnalytics';
import { FAQ_CATEGORIES, FAQ_JSON_LD_ITEMS, type FaqCategory } from '@/lib/faqs';
import s from './faq.module.css';

// One contextual next step per category: it names the situation the reader is in, says what
// happens next and carries the audience into the contact form already selected.
const CATEGORY_CTA: Record<string, { title: string; body: string; button: string; inquiry: string }> = {
  platform: {
    title: 'Not sure which product fits?',
    body: 'Tell us what you run and we will point you to the right one, or tell you if aama.io is not the right fit.',
    button: 'Talk to our team',
    inquiry: 'vc-pe',
  },
  pricing: {
    title: 'Want a number for your setup?',
    body: 'Share your fund type and size and we will come back with the plan and fees that apply to you.',
    button: 'Get a quote for my fund',
    inquiry: 'vc-pe',
  },
  spv: {
    title: 'Raising on a deal right now?',
    body: 'Tell us the jurisdiction, the raise and the timeline and we will map the path to funding-ready.',
    button: 'Plan my SPV',
    inquiry: 'spv',
  },
  launch: {
    title: 'Launching a first fund in Singapore?',
    body: 'Investor KYC and the LP portal, set up by our team, for a fee taken from your raise. Formation and a licensed host manager are quoted separately.',
    button: 'Book a launch call',
    inquiry: 'launch_free',
  },
  singapore: {
    title: 'Structuring a VCC or a 13O / 13U fund?',
    body: 'Bring your structure and we will show how sub-funds, books and incentive tracking work on the platform.',
    button: 'Walk through my structure',
    inquiry: 'vc-pe',
  },
  accounting: {
    title: 'See your own numbers in the ledger.',
    body: 'Send a sample of your waterfall terms or a month of invoices and we will show you the output.',
    button: 'Book a working demo',
    inquiry: 'vc-pe',
  },
  security: {
    title: 'Running vendor due diligence?',
    body: 'We will send the due-diligence pack and answer your security questionnaire.',
    button: 'Request the pack',
    inquiry: 'security',
  },
};

function toSlug(hash: string) {
  return decodeURIComponent(hash.replace(/^#/, ''));
}

export default function FAQPage() {
  const { trackEvent } = useAnalytics();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState<string[]>([]);
  const [active, setActive] = useState<string>(FAQ_CATEGORIES[0].id);
  const searchTracked = useRef('');

  const q = query.trim().toLowerCase();

  const categories: FaqCategory[] = useMemo(() => {
    if (!q) {return FAQ_CATEGORIES;}
    return FAQ_CATEGORIES
      .map((c) => ({
        ...c,
        items: c.items.filter(
          (i) => i.q.toLowerCase().includes(q) || i.a.toLowerCase().includes(q) || i.links?.some((l) => l.label.toLowerCase().includes(q))
        ),
      }))
      .filter((c) => c.items.length > 0);
  }, [q]);

  const resultCount = categories.reduce((n, c) => n + c.items.length, 0);

  // Deep links: /faq#spv-cost opens and scrolls to that question.
  useEffect(() => {
    const openFromHash = () => {
      const id = toSlug(window.location.hash);
      if (!id) {return;}
      const exists = FAQ_CATEGORIES.some((c) => c.items.some((i) => i.id === id));
      if (!exists) {return;}
      setOpen((prev) => (prev.includes(id) ? prev : [...prev, id]));
      setTimeout(() => document.getElementById(`q-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 120);
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, []);

  // Highlight the category chip for the section in view.
  useEffect(() => {
    if (q) {return;}
    const sections = FAQ_CATEGORIES.map((c) => document.getElementById(c.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {setActive(visible[0].target.id);}
      },
      { rootMargin: '-120px 0px -65% 0px' }
    );
    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [q]);

  // Track what people look for, once per distinct search that returned nothing or something.
  useEffect(() => {
    if (q.length < 3 || searchTracked.current === q) {return;}
    const t = setTimeout(() => {
      searchTracked.current = q;
      trackEvent({ action: 'faq_search', category: 'faq', label: q, value: resultCount });
    }, 800);
    return () => clearTimeout(t);
  }, [q, resultCount, trackEvent]);

  const onToggle = (value: string[]) => {
    const added = value.find((v) => !open.includes(v));
    if (added) {trackEvent({ action: 'faq_open', category: 'faq', label: added });}
    setOpen(value);
  };

  const cta = (placement: string, inquiry: string) => () =>
    trackEvent({ action: 'faq_cta_click', category: 'faq', label: `${placement}:${inquiry}` });

  const contactHref = (inquiry: string, from: string) => `/contact?inquiryType=${encodeURIComponent(inquiry)}&from=faq-${from}`;

  return (
    <>
      <SEO
        title="FAQ: Fund Administration Software, SPVs, VCC and Pricing | aama.io"
        description="Answers on fund administration and fund accounting software in Singapore: pricing, SPV costs, VCC and 13O/13U, IFRS 9 / SFRS(I) 9, waterfalls, AI in the ledger, security and onboarding."
        keywords="fund administration software FAQ, SPV cost Singapore, VCC fund administration, fund accounting IFRS 9 SFRS(I) 9, LP portal, distribution waterfall software, fund software pricing"
      />
      <PageSchema
        type="WebPage"
        name="Frequently asked questions"
        description="Answers on aama.io fund administration, fund accounting and SPV administration software."
        path="/faq"
        faqs={FAQ_JSON_LD_ITEMS}
      />
      <PageShell>
        <section className={s.hero}>
          <Container size="lg" className={s.heroInner}>
            <span className={s.eyebrow}>FAQ</span>
            <h1 className={s.title}>Answers for fund managers, administrators and SPV leads</h1>
            <p className={s.lede}>
              Pricing, SPV costs, VCC and 13O / 13U, IFRS 9 accounting, waterfalls, AI in the ledger, security and onboarding. Every answer links to the page or free tool behind it.
            </p>

            <div className={s.search} role="search">
              <IconSearch size={18} className={s.searchIcon} aria-hidden="true" />
              <input
                type="search"
                className={s.searchInput}
                placeholder="Search: SPV cost, 13O, waterfall, NAV…"
                aria-label="Search the FAQ"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {query ? (
                <button type="button" className={s.clear} onClick={() => setQuery('')} aria-label="Clear search">
                  <IconX size={16} />
                </button>
              ) : null}
            </div>
            <div className={s.live} aria-live="polite">
              {q ? `${resultCount} ${resultCount === 1 ? 'answer' : 'answers'} for “${query.trim()}”` : ''}
            </div>
          </Container>
        </section>

        {!q ? (
          <nav className={s.chips} aria-label="FAQ categories">
            <Container size="lg">
              <div className={s.chipRow}>
                {FAQ_CATEGORIES.map((c) => (
                  <a key={c.id} href={`#${c.id}`} className={s.chip} data-active={active === c.id || undefined}>
                    {c.title}
                  </a>
                ))}
              </div>
            </Container>
          </nav>
        ) : null}

        <section className={s.body}>
          <Container size="md">
            {categories.length === 0 ? (
              <div className={s.empty}>
                <h2 className={s.emptyTitle}>No answer for “{query.trim()}” yet</h2>
                <p className={s.emptyBody}>Ask us directly and we will answer, usually the same business day. We add what people ask to this page.</p>
                <Link
                  href={contactHref('Other', 'empty')}
                  className={s.btn}
                  onClick={cta('empty', 'Other')}
                >
                  Ask our team <IconArrowRight size={16} />
                </Link>
              </div>
            ) : (
              categories.map((c) => {
                const next = CATEGORY_CTA[c.id];
                return (
                  <section key={c.id} id={c.id} className={s.category} aria-labelledby={`h-${c.id}`}>
                    <h2 id={`h-${c.id}`} className={s.catTitle}>{c.title}</h2>
                    <p className={s.catBlurb}>{c.blurb}</p>

                    <Accordion
                      multiple
                      value={open}
                      onChange={onToggle}
                      variant="separated"
                      radius="md"
                      chevronPosition="right"
                      className={s.accordion}
                    >
                      {c.items.map((i) => (
                        <Accordion.Item key={i.id} value={i.id} id={`q-${i.id}`}>
                          <Accordion.Control>
                            <span className={s.q}>{i.q}</span>
                          </Accordion.Control>
                          <Accordion.Panel>
                            <p className={s.a}>{i.a}</p>
                            {i.links?.length ? (
                              <ul className={s.related} aria-label="Related">
                                {i.links.map((l) => (
                                  <li key={l.href + l.label}>
                                    <Link
                                      href={l.href}
                                      className={s.relatedLink}
                                      onClick={() => trackEvent({ action: 'faq_link_click', category: 'faq', label: l.href })}
                                    >
                                      <IconCornerDownRight size={14} aria-hidden="true" /> {l.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            ) : null}
                            <a href={`#${i.id}`} className={s.permalink} onClick={() => trackEvent({ action: 'faq_permalink', category: 'faq', label: i.id })}>
                              Link to this answer
                            </a>
                          </Accordion.Panel>
                        </Accordion.Item>
                      ))}
                    </Accordion>

                    {next && !q ? (
                      <aside className={s.next}>
                        <div>
                          <div className={s.nextTitle}>{next.title}</div>
                          <p className={s.nextBody}>{next.body}</p>
                        </div>
                        <Link
                          href={contactHref(next.inquiry, c.id)}
                          className={s.btn}
                          onClick={cta(c.id, next.inquiry)}
                        >
                          {next.button} <IconArrowRight size={16} />
                        </Link>
                      </aside>
                    ) : null}
                  </section>
                );
              })
            )}
          </Container>
        </section>

        <section className={s.proof}>
          <Container size="md">
            <h2 className={s.proofTitle}>See it in production before you decide</h2>
            <div className={s.proofGrid}>
              <Link href="/case-studies/kumari-capital" className={s.proofCard} onClick={() => trackEvent({ action: 'faq_proof_click', category: 'faq', label: 'case_study' })}>
                <span className={s.proofKicker}>Case study</span>
                <span className={s.proofHead}>Kumari Capital: daily NAV across 15+ funds on the same operations team</span>
                <span className={s.proofMore}>Read the case study <IconArrowRight size={15} /></span>
              </Link>
              <Link href="/tools" className={s.proofCard} onClick={() => trackEvent({ action: 'faq_proof_click', category: 'faq', label: 'tools' })}>
                <span className={s.proofKicker}>Free tools, no sign-up</span>
                <span className={s.proofHead}>Run your own waterfall, SPV cost or VCC estimate first</span>
                <span className={s.proofMore}>Open the tools <IconArrowRight size={15} /></span>
              </Link>
              <Link href="/security" className={s.proofCard} onClick={() => trackEvent({ action: 'faq_proof_click', category: 'faq', label: 'security' })}>
                <span className={s.proofKicker}>Due diligence</span>
                <span className={s.proofHead}>Controls, audit trail and a due-diligence pack for your review</span>
                <span className={s.proofMore}>See the security page <IconArrowRight size={15} /></span>
              </Link>
            </div>
          </Container>
        </section>

        <section className={s.final}>
          <Container size="md">
            <div className={s.finalCard}>
              <h2 className={s.finalTitle}>Still have a question?</h2>
              <p className={s.finalBody}>
                Tell us what you run and what you need to know. A person on our team replies, and if aama.io is not the right fit we will say so.
              </p>
              <div className={s.finalActions}>
                <Link href={contactHref('Other', 'footer')} className={s.btn} onClick={cta('footer', 'Other')}>
                  Contact our team <IconArrowRight size={16} />
                </Link>
                <Link href="/pricing" className={s.btnGhost} onClick={cta('footer', 'pricing')}>View pricing</Link>
              </div>
            </div>
          </Container>
        </section>
      </PageShell>
    </>
  );
}
