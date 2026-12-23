import Head from 'next/head';
import { PageShell } from '@/components/ui/PageShell';
import { SEO } from '@/components/SEO/SEO';
import { EmergingManagers, EM_FAQS } from '@/components/EmergingManagers/EmergingManagers';

const SITE = 'https://aama.io';
const URL = `${SITE}/emerging-managers`;
const DESCRIPTION =
  'Fund administration for emerging managers: launch a fund in Singapore in weeks, not months, with investor KYC and an LP portal for 1.5% of the raise. Formation and a licensed host manager are arranged separately.';

export default function EmergingManagersPage() {
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Fund administration for emerging managers in Singapore',
      description: DESCRIPTION,
      url: URL,
      isPartOf: { '@type': 'WebSite', name: 'AAMA', url: SITE },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: EM_FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'Emerging managers', item: URL },
      ],
    },
  ];

  return (
    <>
      <SEO
        title="Start a Fund in Singapore: Emerging Manager Fund Administration | aama.io"
        description={DESCRIPTION}
        keywords="fund administration for emerging managers, how to start a fund in Singapore, emerging manager first fund, first-time fund manager Singapore, third-party fund manager Singapore, VCC fund administration, LP portal for fund managers"
        ogUrl={URL}
      />
      <Head>
        {jsonLd.map((data, i) => (
          <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
        ))}
      </Head>
      <PageShell>
        <EmergingManagers />
      </PageShell>
    </>
  );
}
