// Single source of truth for the /faq page: categories → questions → answers, each
// with related links so the FAQ routes readers into the product, pricing, learn,
// tools and blog pages. Answers are plain text (they are also emitted as FAQPage
// JSON-LD, so no markup). Keep figures in sync with PricingFAQ, HomeFAQ,
// EmergingManagers (LAUNCH_FEE) and public/llms.txt.

export type FaqLink = { label: string; href: string };

export type FaqItem = {
  /** Stable slug used for deep links: /faq#spv-cost */
  id: string;
  q: string;
  a: string;
  links?: FaqLink[];
};

export type FaqCategory = {
  id: string;
  title: string;
  blurb: string;
  items: FaqItem[];
};

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: 'platform',
    title: 'The platform',
    blurb: 'What aama.io is, who it is for and how the products fit together.',
    items: [
      {
        id: 'what-is-aama',
        q: 'What is aama.io?',
        a: 'aama.io is fund administration and fund accounting software for mid-market fund managers, boutique fund administrators, family offices and SPV leads in Singapore and across APAC. Fund Administration, Fund Accounting and SPV Administration run on one data model, with an LP portal, IFRS 9 / SFRS(I) 9 accounting, MAS and VCC sub-fund support, and without enterprise complexity or pricing.',
        links: [
          { label: 'Product overview', href: '/product' },
          { label: 'Solutions by audience', href: '/solutions' },
        ],
      },
      {
        id: 'products',
        q: 'What are the three products?',
        a: 'Fund Administration covers capital calls, investor onboarding with KYC/AML, allocations, LP communications and the LP portal. Fund Accounting is the double-entry ledger, NAV, reconciliations, corporate actions and audit-ready financials under IFRS 9 / SFRS(I) 9. SPV Administration runs a single-deal or multi-asset vehicle end to end: cap table, KYC, capital calls, carry, distributions and member reporting. You can license one, or all three.',
        links: [
          { label: 'Fund Administration', href: '/products/fund-administration' },
          { label: 'Fund Accounting', href: '/products/fund-accounting' },
          { label: 'SPV Administration', href: '/products/spv-fund-management' },
        ],
      },
      {
        id: 'who-is-it-for',
        q: 'Who is aama.io built for?',
        a: 'Two groups. First, Singapore fund administrators and corporate service providers who service other managers’ funds and want a white-label ledger, NAV engine and LP portal. Second, the managers they work with: PE, VC and private credit managers, family offices, emerging managers and syndicate leads who run a vehicle themselves.',
        links: [
          { label: 'Fund administrators', href: '/solutions/fund-administrators' },
          { label: 'VC / PE firms', href: '/solutions/vc-pe-firms' },
          { label: 'Private credit', href: '/solutions/private-credit' },
          { label: 'Family offices', href: '/solutions/family-offices' },
        ],
      },
      {
        id: 'admin-vs-manager',
        q: 'What is the difference between a fund administrator and a fund manager?',
        a: 'The fund manager makes investment decisions and owns the mandate. The fund administrator keeps the books, calculates NAV, processes capital calls and distributions, and reports to investors. aama.io serves both: administrators use it to run client funds, and managers who self-administer use it to run their own.',
        links: [
          { label: 'What is a fund administrator?', href: '/learn/fund-operations/fund-administrator' },
          { label: 'Fund management vs fund administration', href: '/blog/fund-management-vs-fund-administration' },
        ],
      },
      {
        id: 'vs-spreadsheets',
        q: 'How is this different from spreadsheets or generic accounting software?',
        a: 'Spreadsheets and bookkeeping tools do not know what a capital call, a waterfall or a preferred return is, so every fund calculation is rebuilt by hand, in a new file, every period. In aama.io the ledger, NAV engine and LP portal share one data model, so calls, distributions, fees and carry are calculated from the same records and stay reconciled.',
        links: [
          { label: 'Compare alternatives', href: '/alternatives' },
          { label: 'Best fund administration software', href: '/alternatives/best-fund-administration-software' },
        ],
      },
      {
        id: 'fund-types',
        q: 'Which fund types and structures does it support?',
        a: 'Private equity, venture capital, private credit, family office vehicles, VCCs with sub-funds, and single-deal or multi-asset SPVs and syndicates. Vehicles can sit in Singapore, Cayman, BVI or Delaware. Debt and note programmes are supported on the LP portal, subject to what your jurisdiction allows you to offer.',
        links: [
          { label: 'SPVs and syndicates', href: '/solutions/spv-syndicates' },
          { label: 'Singapore fund structures', href: '/learn/singapore-fund-structures' },
        ],
      },
      {
        id: 'singapore-only',
        q: 'Is aama.io only for Singapore?',
        a: 'No. aama.io is Singapore-first, with native MAS alignment and VCC sub-fund support, and it is built for APAC teams. The same platform runs vehicles structured in Cayman, BVI and Delaware, with IFRS 9 / SFRS(I) 9 accounting throughout.',
        links: [{ label: 'SPV jurisdiction comparator', href: '/tools/spv-jurisdiction-comparator' }],
      },
    ],
  },
  {
    id: 'pricing',
    title: 'Pricing and plans',
    blurb: 'What it costs, what is included and how billing works.',
    items: [
      {
        id: 'pricing-overview',
        q: 'How much does aama.io cost?',
        a: 'Pricing depends on how you operate. Fund managers pay a monthly subscription by fund type and AUM, from USD 625/month (family offices) to USD 5,000/month (PE/VC and private credit). Fund administrators who need only the accounting engine start at USD 1,500/month for up to five client funds. A single-asset SPV is a flat USD 3,900 to form, and a syndicate SPV is 2% of the amount raised. Every subscription plan lists a one-time setup fee.',
        links: [
          { label: 'Pricing', href: '/pricing' },
          { label: 'Fund admin pricing calculator', href: '/tools/fund-admin-pricing-calculator' },
        ],
      },
      {
        id: 'accounting-only',
        q: 'Do you offer accounting-only pricing for fund administrators?',
        a: 'Yes. Administration firms that need only the accounting engine (double-entry ledger, automated NAV, IFRS 9 / SFRS(I) 9 accounting, reconciliations and audit-ready reports) can take a Fund Administrators plan from USD 1,500/month, priced by the number of client funds and white-labelled for your clients. The LP portal is an optional add-on, which keeps the cost down.',
        links: [{ label: 'Fund administrators', href: '/solutions/fund-administrators' }],
      },
      {
        id: 'setup-fee',
        q: 'What is in the setup fee?',
        a: 'Configuration, account setup, basic data migration and compliance workflow integration: your fund dashboard, investor portal templates and essential reports. Larger migrations with historical cutover are scoped separately.',
        links: [{ label: 'Implementation and onboarding', href: '/implementation' }],
      },
      {
        id: 'hidden-fees',
        q: 'Are there hidden fees?',
        a: 'No. You pay the plan fee and the one-time setup fee. Government and registry fees, and third-party costs such as legal formation and e-KYC checks, are not included in any aama.io fee. They are passed through at cost and shown before you commit.',
        links: [{ label: 'Government fees guide', href: '/pricing' }],
      },
      {
        id: 'billing',
        q: 'How is billing handled and can I change plans?',
        a: 'Subscriptions are billed monthly, with annual billing available at a discount. You can upgrade or downgrade at any time, and a change takes effect on your next billing cycle. SPV fees follow the pay-when-you-collect terms below rather than a monthly cycle.',
        links: [{ label: 'Pricing FAQ', href: '/pricing' }],
      },
      {
        id: 'support-tiers',
        q: 'What support is included?',
        a: 'Entry plans include email support with a 24-hour response time. Mid-tier plans add priority support and scheduled consultations. Top-tier plans add a dedicated account manager and regular strategy sessions. Documentation and training resources are available to every customer.',
        links: [{ label: 'Contact us', href: '/contact' }],
      },
    ],
  },
  {
    id: 'spv',
    title: 'SPVs and syndicates',
    blurb: 'Forming and administering single-deal vehicles, and how SPV pricing works.',
    items: [
      {
        id: 'spv-cost',
        q: 'How much does an SPV cost?',
        a: 'A single-asset SPV is a flat USD 3,900 to form, with annual administration scoped to your vehicle. A syndicate SPV is 2% of the amount raised, with a minimum of USD 3,500 and a maximum of USD 10,000. Government and registry fees are extra and passed through at cost. High-volume syndicate leads can get volume pricing.',
        links: [
          { label: 'SPV pricing', href: '/pricing' },
          { label: 'SPV formation cost estimator', href: '/tools/spv-cost-estimator' },
          { label: 'SPV admin cost calculator', href: '/tools/spv-admin-cost-calculator' },
        ],
      },
      {
        id: 'pay-when-you-collect',
        q: 'When do I start paying for an SPV?',
        a: 'Under pay-when-you-collect, the SPV fee starts once your first LP payment is recorded, or 60 days after your first investor accepts an invite if no payment has been recorded by then. You set up the vehicle, invite investors and call capital on the LP portal first.',
        links: [{ label: 'SPV Administration', href: '/products/spv-fund-management' }],
      },
      {
        id: 'spv-or-syndicate',
        q: 'Single SPV or syndicate: which one do I need?',
        a: 'A single SPV pools a known group into one deal. A syndicate is a lead raising from a roster of backers into one deal, usually through an SPV, so it needs investor invitations, allocations and lead carry on top. Syndicate pricing is 2% of the raise because the work scales with the number of investors.',
        links: [
          { label: 'What is a syndicate?', href: '/learn/fund-operations/syndicate' },
          { label: 'SPVs and syndicates', href: '/solutions/spv-syndicates' },
        ],
      },
      {
        id: 'spv-jurisdiction',
        q: 'Where should I form my SPV?',
        a: 'It depends on where your investors and the underlying asset are. Singapore suits APAC investors and regional deals. Delaware is common for US-facing deals and brings annual Delaware and IRS compliance. Cayman and BVI are typical for cross-border structures. The comparator below sets the four side by side.',
        links: [
          { label: 'SPV jurisdiction comparator', href: '/tools/spv-jurisdiction-comparator' },
          { label: 'What is a Delaware SPV?', href: '/learn/fund-operations/delaware-spv' },
          { label: 'What is a Singapore SPV?', href: '/learn/singapore-fund-structures/singapore-spv' },
        ],
      },
      {
        id: 'spv-free',
        q: 'Is there a free way to run an SPV?',
        a: 'Some platforms advertise free SPV administration, but government fees, formation, tax filings and the annual run cost still exist. Our guide lays out the five ways platforms charge and what “free” usually leaves out, so you can compare like for like.',
        links: [{ label: 'Free and low-cost SPV administration', href: '/blog/free-low-cost-spv-administration' }],
      },
      {
        id: 'spv-checklist',
        q: 'What do I need to form an SPV and get investors funded?',
        a: 'Choose the jurisdiction and entity type, incorporate, open a bank account, complete investor KYC/AML, sign the subscription documents, then call capital. Our checklist turns the sequence into a critical-path timeline to funding-ready, and the Delaware calendar covers the filings that follow.',
        links: [
          { label: 'SPV formation checklist', href: '/tools/spv-formation-checklist' },
          { label: 'Delaware SPV compliance calendar', href: '/tools/delaware-spv-compliance-calendar' },
        ],
      },
    ],
  },
  {
    id: 'launch',
    title: 'Launching your first fund',
    blurb: 'For emerging managers who want to be live in Singapore in weeks, not months.',
    items: [
      {
        id: 'launch-offer',
        q: 'What does the first-fund launch offer include, and what is extra?',
        a: 'Investor KYC/AML and the aama.io LP portal, set up by our team. Formation of a fund or SPV in Singapore and a licensed fund manager from our partner network to host it can be arranged through us, but they are separate costs, quoted before you sign. We import your investor spreadsheet, configure the fund and invite your LPs. The portal is live within 48 hours and launch takes weeks, not months. About three weeks is the best case and depends on how quickly your documents and KYC come back.',
        links: [{ label: 'Emerging managers', href: '/emerging-managers' }],
      },
      {
        id: 'launch-fee',
        q: 'What does the launch offer cost?',
        a: 'One fee of 1.5% of your raise, with a minimum of USD 3,500 and a cap of USD 10,000, taken at first close. Nothing is payable to aama.io upfront. Formation, the host manager, government fees and legal fees are separate costs, quoted before you sign.',
        links: [
          { label: 'See the offer', href: '/emerging-managers' },
          { label: 'How to start a fund in Singapore', href: '/blog/how-to-start-a-fund-singapore' },
        ],
      },
      {
        id: 'launch-host-manager',
        q: 'Why do I need a licensed host manager?',
        a: 'In Singapore, managing a fund generally requires a capital markets services licence or a registration under MAS’s fund management regime. A host manager lets a first-time manager launch under an existing licence while building a track record. Which route fits depends on your strategy, investors and headcount.',
        links: [
          { label: 'Fund management licensing in Singapore', href: '/blog/singapore-fund-administration-licence' },
          { label: 'MAS licensing estimator', href: '/tools/mas-licensing-estimator' },
        ],
      },
      {
        id: 'launch-existing-fund',
        q: 'I already have a formed fund and a manager. Is the launch offer for me?',
        a: 'The launch offer is for managers launching a new fund or SPV in Singapore. If your vehicle is already running, our fund administration and SPV administration plans are the better fit. Compare plans on the pricing page or talk to us.',
        links: [
          { label: 'Pricing', href: '/pricing' },
          { label: 'Contact us', href: '/contact' },
        ],
      },
      {
        id: 'launch-money',
        q: 'Does aama.io hold our money?',
        a: 'No. LPs pay your fund’s bank account directly and the payment is recorded in the platform. aama.io does not receive or move investor funds.',
        links: [{ label: 'Security overview', href: '/security' }],
      },
    ],
  },
  {
    id: 'singapore',
    title: 'Singapore, VCC and compliance',
    blurb: 'MAS, VCC sub-funds and tax incentives, and what the software does about them.',
    items: [
      {
        id: 'mas-alignment',
        q: 'Is the platform aligned with MAS requirements?',
        a: 'The platform is built around Singapore practice: VCC umbrella and sub-fund structures, MAS-aligned reporting, PDPA-oriented handling of personal data, and tracking for Section 13O and 13U conditions. It produces the records and reports regulators and auditors ask for. It does not replace your compliance function or legal advice.',
        links: [
          { label: 'Compliance', href: '/compliance' },
          { label: 'Security', href: '/security' },
        ],
      },
      {
        id: 'vcc-subfunds',
        q: 'How does it handle VCCs and sub-funds?',
        a: 'Each sub-fund has its own books, NAV and investor register under the umbrella, with a consolidated pack at umbrella level. Sub-fund segregation is kept clean so AUM is not double counted and each sub-fund’s accounts stand on their own.',
        links: [
          { label: 'What is a VCC?', href: '/learn/singapore-fund-structures/vcc' },
          { label: 'VCC accounting for fund administrators', href: '/blog/vcc-accounting-for-fund-administrators' },
          { label: 'VCC cost estimator', href: '/tools/vcc-cost-estimator' },
        ],
      },
      {
        id: 'vcc-setup',
        q: 'How do I set up a VCC in Singapore?',
        a: 'Choose umbrella or standalone, appoint the required service providers (manager, administrator, auditor, director and company secretary), file with ACRA, and open a bank account. Our guide covers cost and timeline, and the comparator shows VCC against other structures.',
        links: [
          { label: 'How to set up a VCC (2026)', href: '/blog/how-to-set-up-a-vcc-singapore' },
          { label: 'VCC comparator', href: '/tools/vcc-comparator' },
        ],
      },
      {
        id: '13o-13u',
        q: 'What are Section 13O and 13U?',
        a: 'They are Singapore tax incentive schemes for funds and family offices. They differ in AUM floors, investment professional headcount, local business spending tiers and the Singapore-investment rule. The platform tracks the conditions so you can see where a vehicle stands. Eligibility is determined by the authorities, so confirm with your tax adviser.',
        links: [
          { label: 'Section 13O vs 13U explained', href: '/learn/singapore-fund-structures/13o-13u' },
          { label: '13O vs 13U guide (2026)', href: '/blog/section-13o-vs-13u-singapore' },
        ],
      },
      {
        id: 'licensing',
        q: 'Do I need a MAS licence to run a fund?',
        a: 'Usually yes, in one of three forms: a venture capital fund manager (VCFM) registration, an Accredited/Institutional LFMC, or a Retail LFMC, depending on who your investors are. The RFMC regime is closed to new applicants. The estimator gives a first read on which route and what it costs.',
        links: [
          { label: 'Licensing in Singapore (2026)', href: '/blog/singapore-fund-administration-licence' },
          { label: 'MAS licensing estimator', href: '/tools/mas-licensing-estimator' },
        ],
      },
      {
        id: 'ifrs9',
        q: 'Does the accounting support IFRS 9 / SFRS(I) 9?',
        a: 'Yes. Business-model and SPPI classification, amortised cost, fair value and expected credit loss staging sit in the general ledger itself rather than being layered on afterwards. Fair value hierarchy levels under IFRS 13 / SFRS(I) 13 are captured for each holding.',
        links: [
          { label: 'IFRS 9 / SFRS(I) 9 for funds', href: '/learn/fund-accounting/ifrs-9-sfrs-i-9' },
          { label: 'Fair value hierarchy', href: '/learn/fund-accounting/fair-value-hierarchy' },
          { label: 'IFRS 9 guide', href: '/blog/ifrs-9-sfrs-i-9-fund-accounting' },
        ],
      },
    ],
  },
  {
    id: 'accounting',
    title: 'Fund accounting, AI and reporting',
    blurb: 'NAV, waterfalls, carry, performance metrics and how AI is used in the books.',
    items: [
      {
        id: 'nav',
        q: 'How is NAV calculated?',
        a: 'NAV is derived from the ledger: assets at fair value less liabilities, allocated across investors or units. Because capital activity, fees and valuations post to the same ledger, NAV is reproducible from the entries behind it and reconciled each period.',
        links: [
          { label: 'What is NAV?', href: '/learn/fund-accounting/nav' },
          { label: 'Fund Accounting', href: '/products/fund-accounting' },
        ],
      },
      {
        id: 'ai-accounting',
        q: 'Does aama.io use AI?',
        a: 'Yes, in fund accounting. AI reads supplier invoices, bank statements and custodian statements and returns structured fields for a person to check. It suggests ledger mapping and learns from earlier mappings. Nothing is posted until someone accepts it, a person posts the journal voucher, and the ledger stays the source of truth. AI saves the typing. You still approve the books.',
        links: [
          { label: 'Fund Accounting', href: '/products/fund-accounting' },
          { label: 'Data-entry time estimator', href: '/tools/fund-accounting-data-entry-time-estimator' },
          { label: 'On AI agents and fund administration', href: '/blog/dont-start-with-an-ai-agent-for-your-fund-administration-software' },
        ],
      },
      {
        id: 'waterfall',
        q: 'Can it model distribution waterfalls with hurdles and catch-up?',
        a: 'Yes. Distributions follow your fund’s actual terms: American (deal-by-deal) or European (whole-fund), preferred return, GP catch-up, carry and clawback exposure. LP and GP statements are generated alongside each distribution. Our free calculators model the same mechanics on your own numbers before you commit.',
        links: [
          { label: 'Distribution waterfall calculator', href: '/tools/waterfall' },
          { label: 'American vs European comparator', href: '/tools/waterfall-comparator' },
          { label: 'What is a waterfall?', href: '/learn/fund-economics/distribution-waterfall' },
        ],
      },
      {
        id: 'carry',
        q: 'How does it handle carried interest and management fees?',
        a: 'Management fees, step-downs, carried interest, catch-up and clawback are calculated from the fund’s terms in the accounting engine, including per-investor terms from side letters, so fee and carry figures stay consistent at month-end.',
        links: [
          { label: 'What is carried interest?', href: '/learn/fund-economics/carried-interest' },
          { label: 'Fee and carry modeler', href: '/tools/fee-carry-modeler' },
          { label: 'Carried interest tax estimator', href: '/tools/carried-interest-tax' },
          { label: 'Side letters and month-end', href: '/blog/side-letters-fund-operations-pain-points' },
        ],
      },
      {
        id: 'performance-metrics',
        q: 'Does it calculate IRR, TVPI, DPI and RVPI?',
        a: 'Yes. Fund performance metrics are calculated from the same ledger and capital activity as the rest of the fund’s reporting. The free calculator runs money-weighted returns and the multiples on your own cash flows with no sign-up.',
        links: [
          { label: 'IRR, TVPI, DPI and RVPI calculator', href: '/tools/irr-tvpi-dpi-calculator' },
          { label: 'TVPI, DPI and RVPI explained', href: '/learn/lp-reporting/tvpi-dpi-rvpi' },
          { label: 'IRR vs MOIC', href: '/learn/lp-reporting/irr-vs-moic' },
        ],
      },
      {
        id: 'capital-calls',
        q: 'How do capital calls and distributions work?',
        a: 'A call is allocated pro rata to commitments, notices go out through the LP portal, and receipts are recorded against each investor. Unfunded commitment updates automatically. Distributions run from the same records through the waterfall.',
        links: [
          { label: 'What is a capital call?', href: '/learn/fund-operations/capital-call' },
          { label: 'Capital call schedule builder', href: '/tools/capital-call-schedule' },
          { label: 'Drawdown notice generator', href: '/tools/drawdown-notice' },
        ],
      },
      {
        id: 'private-credit',
        q: 'Does it support private credit funds?',
        a: 'Yes. Effective-interest amortisation, PIK and cash interest accruals, loan and facility tracking, and expected credit loss staging under IFRS 9 / SFRS(I) 9 run in the ledger, which equity-fund tools tend to handle poorly.',
        links: [{ label: 'Private credit solution', href: '/solutions/private-credit' }],
      },
      {
        id: 'capital-account-statement',
        q: 'What is on an LP capital account statement?',
        a: 'One investor\'s balance for the period: opening capital, contributions, distributions, their share of gains, income, fees and expenses, and closing capital, plus commitment and unfunded commitment. The closing balances of all partners should add up to fund NAV, and that reconciliation is the check before statements go out.',
        links: [
          { label: 'What is a capital account statement?', href: '/learn/lp-reporting/capital-account-statement' },
          { label: 'What is NAV?', href: '/learn/fund-accounting/nav' },
        ],
      },
      {
        id: 'nav-vs-capital-account',
        q: 'Why does an LP\'s capital account differ from the fund\'s NAV?',
        a: 'NAV is the fund\'s total net assets. A capital account is one partner\'s share of that total after their own contributions, distributions and allocations. Side letters can change the fees or expenses allocated to one investor, so balances do not always move in step with commitments. Added together, the capital accounts equal NAV.',
        links: [
          { label: 'What is NAV?', href: '/learn/fund-accounting/nav' },
          { label: 'What is a side letter?', href: '/learn/fund-operations/side-letter' },
        ],
      },
      {
        id: 'lp-portal',
        q: 'What do my investors see in the LP portal?',
        a: 'Positions, capital calls, statements, NAV and a document vault, in a branded portal. Investors use it whether the vehicle is a fund or an SPV. Fund administrators can white-label it for their clients.',
        links: [{ label: 'Fund Administration and the LP portal', href: '/products/fund-administration' }],
      },
    ],
  },
  {
    id: 'security',
    title: 'Security, data and onboarding',
    blurb: 'How data is protected, how long it takes to go live and how to switch from another tool.',
    items: [
      {
        id: 'security-controls',
        q: 'What security controls are in place?',
        a: 'Role-based access scoped by organisation, fund and function; multi-factor authentication; encryption in transit and at rest; logical segregation of customer data; a time-stamped audit trail on material actions; and approval workflows before posting to the ledger. SSO is available on enterprise plans. Independent vulnerability and penetration testing summaries are available under NDA.',
        links: [{ label: 'Security and due diligence', href: '/security' }],
      },
      {
        id: 'due-diligence',
        q: 'What can I get for vendor due diligence?',
        a: 'A due-diligence pack with an architecture overview, controls summary, VAPT executive summary under NDA, subprocessors and hosting regions, data retention outline, business continuity outline and scoped support for security questionnaires.',
        links: [
          { label: 'Request the pack', href: '/security' },
          { label: 'Contact us', href: '/contact' },
        ],
      },
      {
        id: 'onboarding-time',
        q: 'How long does implementation take?',
        a: 'It depends on scope. A new fund or LP portal configuration is typically about two weeks, and an SPV can be live in days. Fund administrators typically take two to six weeks, and enterprise migrations with historical cutover take eight to twelve. Timelines are typical, not guarantees, and are agreed in your statement of work.',
        links: [{ label: 'Implementation and onboarding', href: '/implementation' }],
      },
      {
        id: 'migration',
        q: 'Can you migrate an existing fund from spreadsheets or another system?',
        a: 'Yes, as a scoped project: investor register, commitments, capital activity, positions, opening balances and documents. A greenfield fund is simpler, since there is no history to bring across.',
        links: [
          { label: 'Implementation and onboarding', href: '/implementation' },
          { label: 'Alternatives and switching', href: '/alternatives' },
        ],
      },
      {
        id: 'multi-fund',
        q: 'What happens when we add more funds or vehicles?',
        a: 'The platform is multi-entity by design. KYC/AML onboarding, capital tracking, accounting and the investor portal run from one dashboard across every fund or vehicle, so adding funds does not mean adding tools to reconcile. A move up a plan is shown to you before anything is charged.',
        links: [{ label: 'VC / PE firms', href: '/solutions/vc-pe-firms' }],
      },
      {
        id: 'partners',
        q: 'Can we partner with or white-label aama.io?',
        a: 'Yes. Fund administrators can white-label the platform for their clients, and formation firms and SPV administrators can work with us through the partner programme.',
        links: [
          { label: 'Partners', href: '/partners' },
          { label: 'Fund administrators', href: '/solutions/fund-administrators' },
        ],
      },
    ],
  },
];

export const ALL_FAQS = FAQ_CATEGORIES.flatMap((c) => c.items);

/** Plain {q, a} list for JSON-LD builders. */
export const FAQ_JSON_LD_ITEMS = ALL_FAQS.map(({ q, a }) => ({ q, a }));
