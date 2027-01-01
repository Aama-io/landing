import { solutionBySlug, type SolutionNav } from './solutions';
import { TOOL_CONTENT } from './toolContent';

// Blog post data — single source of truth shared by the blog API route
// (pages/api/blog/posts.ts) and static generation in the blog pages.
export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  authorRole: string;
  authorImage: string;
  coverImage: string;
  publishedDate: string;
  readTime: string;
  categories: string[];
  /** Optional FAQ — rendered visibly on the post AND emitted as matching FAQPage JSON-LD. */
  faqs?: { q: string; a: string }[];
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'IFRS-Compliant Fund Administration: What Your Ledger Has to Get Right',
    slug: 'ifrs-compliant-fund-administration',
    excerpt: 'A fund\'s accounts are only as good as the ledger behind them. Here is what IFRS-based fund accounting needs from your administration software, and where manual processes usually slip.',
    content: `
      <p>Fund accounts have to follow IFRS, or SFRS(I) in Singapore, and auditors will ask how every number was reached. If the ledger cannot show that, the work moves back into spreadsheets at year-end.</p>

      <h3>What the ledger has to handle</h3>
      <ul>
        <li><strong>Classification and measurement:</strong> each holding needs a business model and an SPPI assessment, which decides whether it sits at amortised cost or fair value. See our guide to <a href="/learn/fund-accounting/ifrs-9-sfrs-i-9">IFRS 9 / SFRS(I) 9 for funds</a>.</li>
        <li><strong>Fair value:</strong> valuations need a level in the fair value hierarchy and a record of the inputs used.</li>
        <li><strong>Corporate actions:</strong> splits, dividends and rights issues change positions and cost. They should post once, from one record, not be retyped.</li>
        <li><strong>Reconciliation:</strong> holdings against the custodian and cash against the bank, with differences visible rather than buried.</li>
        <li><strong>An audit trail:</strong> who posted what, when, and from which source document.</li>
      </ul>

      <h3>Where manual processes slip</h3>
      <p>The usual failures are small: a corporate action keyed twice, a valuation that is updated in one file and not the other, a bank line mapped to the wrong account. Each is easy to fix once found. The cost is the time spent finding it during close.</p>

      <h3>How Fund Accounting on aama.io approaches it</h3>
      <p>The double-entry ledger, NAV, reconciliations and corporate actions share one data model, so a posting changes every report that depends on it. AI helps with the typing by reading invoices, bank statements and custodian statements, but it only suggests. A person confirms the mapping and posts the journal voucher.</p>
      <p>If you want to see how that would look for your fund, <a href="/contact?from=blog-ifrs">talk to our team</a> or read about <a href="/products/fund-accounting">Fund Accounting</a>.</p>
    `,
    author: 'Prashant Chaulagain',
    authorRole: 'Chief Technology Officer',
    authorImage: '/team/prashant-chaulagain.jpg',
    coverImage: '/fund-types/mutual-fund.jpg',
    publishedDate: '2024-03-25',
    readTime: '6 min',
    categories: ['IFRS Compliance', 'Fund Administration', 'Financial Reporting'],
    faqs: [
      { q: 'What does IFRS-compliant fund accounting mean?', a: 'It means the fund\'s financial statements classify, measure and disclose its investments under IFRS (or SFRS(I) in Singapore), usually IFRS 9 for financial instruments and IFRS 13 for fair value, with records that an auditor can trace.' },
      { q: 'Does Fund Accounting post entries automatically?', a: 'No. AI can read documents and suggest ledger mappings, but nothing is posted until a person accepts it and posts the journal voucher.' },
    ]
  },
  {
    id: '2',
    title: 'What Investors Should Be Able to See Without Emailing You',
    slug: '24-7-investment-access',
    excerpt: 'Investors ask the same few questions every quarter: what is my position, what do I owe, where is my statement. An LP portal answers them without a request to your team.',
    content: `
      <p>Most investor emails ask for something the manager already has: a statement, a capital call notice, a copy of a document. Each one takes a few minutes, and there are many of them around every close.</p>

      <h3>What an LP portal should cover</h3>
      <ul>
        <li><strong>Positions and NAV:</strong> commitment, called capital, distributions and current value, per investor.</li>
        <li><strong>Capital calls:</strong> the notice, the amount, the due date and the payment status.</li>
        <li><strong>Statements and documents:</strong> available when needed, with access limited to the right investor.</li>
        <li><strong>Onboarding:</strong> KYC/AML forms and documents collected in one place instead of across email threads.</li>
      </ul>

      <h3>Why it matters to the manager</h3>
      <p>Fewer routine requests means more time for the conversations that need you. It also gives investors one consistent source, which reduces the chance of two people quoting different numbers.</p>

      <h3>What to check before choosing one</h3>
      <p>Ask whether the portal reads from the same records as the fund's accounts. A portal fed by a separate spreadsheet only moves the reconciliation problem. On aama.io, the LP portal is part of <a href="/products/fund-administration">Fund Administration</a> and uses the same data as Fund Accounting.</p>
    `,
    author: 'Prashant Chaulagain',
    authorRole: 'Chief Technology Officer',
    authorImage: '/team/prashant-chaulagain.jpg',
    coverImage: '/fund-types/reit.jpg',
    publishedDate: '2024-03-28',
    readTime: '7 min',
    categories: ['Investor Portal', 'Mobile Investing', 'Client Experience'],
    faqs: [
      { q: 'Do investors need to log in to see their statements?', a: 'Yes. Each investor sees only their own positions, calls and documents after signing in to the portal.' },
      { q: 'Can fund administrators white-label the portal?', a: 'Yes. Fund administrators can brand the portal for their clients.' },
    ]
  },
  {
    id: '3',
    title: 'Where Fund Operations Time Actually Goes (and What to Automate)',
    slug: 'streamlining-fund-operations',
    excerpt: 'Fund teams rarely lose time on the hard judgement calls. They lose it on re-keying, chasing and reconciling. Here is where to look first.',
    content: `
      <p>If your fund team feels busy but behind, the time is usually going to repetitive work, not to decisions. Mapping it out is the quickest way to decide what to fix.</p>

      <h3>Three places time disappears</h3>
      <ul>
        <li><strong>Re-keying:</strong> the same investor, commitment or invoice typed into a spreadsheet, then the ledger, then a report.</li>
        <li><strong>Chasing:</strong> following up on capital call payments, KYC documents and signatures by email.</li>
        <li><strong>Reconciling:</strong> matching the bank, the custodian and the ledger at month-end to find the one line that does not agree.</li>
      </ul>

      <h3>What to automate, and what not to</h3>
      <p>Automate the typing and the matching. Keep the judgement: valuation views, approvals and postings should stay with a person. That split is how AI is used in aama.io's Fund Accounting. It reads supplier invoices, bank statements and custodian statements and returns fields for review, then suggests a ledger mapping. You approve before anything posts.</p>

      <h3>A simple way to start</h3>
      <p>Pick one month. Note every task that involves copying data from one place to another and how long it took. You can use our <a href="/tools/fund-accounting-data-entry-time-estimator">data-entry time estimator</a> with your own volumes to size it. Then fix the biggest one first.</p>
    `,
    author: 'Prashant Chaulagain',
    authorRole: 'Chief Technology Officer',
    authorImage: '/team/prashant-chaulagain.jpg',
    coverImage: '/fund-types/mutual-fund.jpg',
    publishedDate: '2024-03-15',
    readTime: '5 min',
    categories: ['Fund Administration', 'Operations', 'Technology'],
    faqs: [
      { q: 'Which fund operations task should be automated first?', a: 'Start with the one that involves the most re-keying, which is usually invoice or bank statement entry, followed by capital call tracking.' },
      { q: 'Does automation remove the need for review?', a: 'No. Anything that changes the books should still be accepted by a person.' },
    ]
  },
  {
    id: '4',
    title: 'One Data Model: Why Fund Admin Breaks When Data Lives in Five Places',
    slug: 'data-integration-modern-fund-administration',
    excerpt: 'Spreadsheets for investors, another system for accounting, a portal on the side. Most fund admin errors start where those meet.',
    content: `
      <p>A fund usually holds the same facts in several places: investor details, commitments, calls, valuations. When each place is updated by hand, the copies drift, and someone spends close week finding out which one is right.</p>

      <h3>How the drift happens</h3>
      <p>A commitment is amended in the investor register but not in the accounting file. A call is issued from one spreadsheet and the payment recorded in another. Nobody made a big mistake. The records simply stopped agreeing.</p>

      <h3>What a single data model changes</h3>
      <ul>
        <li>An investor's commitment is recorded once and used by calls, allocations, statements and the portal.</li>
        <li>A capital call, a payment and the ledger entry are linked, so you can trace one to the other.</li>
        <li>Reports are built from the ledger, so the portal and the accounts show the same number.</li>
      </ul>

      <h3>What it does not fix</h3>
      <p>A shared model does not replace review. Data still needs to be entered correctly and checked. What it removes is the second and third copy, where most disagreements begin.</p>
      <p>This is why <a href="/products/fund-administration">Fund Administration</a>, <a href="/products/fund-accounting">Fund Accounting</a> and <a href="/products/spv-fund-management">SPV Administration</a> run on one model instead of three separate tools.</p>
    `,
    author: 'Prashant Chaulagain',
    authorRole: 'Chief Technology Officer',
    authorImage: '/team/prashant-chaulagain.jpg',
    coverImage: '/fund-types/reit.jpg',
    publishedDate: '2024-03-18',
    readTime: '6 min',
    categories: ['Data Integration', 'Fund Technology', 'Investment Administration'],
    faqs: [
      { q: 'Can I import existing investor data?', a: 'Yes. For new vehicles we import an investor spreadsheet. Larger migrations with history are scoped as a project.' },
    ]
  },
  {
    id: '5',
    title: 'What a Good LP Portal Does for Investor Relations',
    slug: 'enhancing-investor-relations-digital-portals',
    excerpt: 'Investor relations is mostly answering questions and sending documents. A portal can take the routine part and leave you the relationship.',
    content: `
      <p>Limited partners judge a manager partly on how easy it is to get information. Quick, consistent answers build trust. Slow or conflicting ones do the opposite.</p>

      <h3>What changes with a portal</h3>
      <ul>
        <li><strong>Consistency:</strong> every investor sees figures from the same source.</li>
        <li><strong>Speed:</strong> notices, statements and documents are there when the investor looks, not when your team replies.</li>
        <li><strong>Records:</strong> access, onboarding steps and payments are logged, which helps when an investor or auditor asks what happened and when.</li>
      </ul>

      <h3>What it should not try to do</h3>
      <p>A portal does not replace calls with your largest investors or the explanation behind a result. Use it for the routine, and spend your own time on the rest.</p>

      <h3>Practical points</h3>
      <p>Keep security basics in view: individual logins, access limited to each investor's own data, and a clear process for new documents. Our <a href="/security">security page</a> lists the controls we describe publicly. For a buyer's checklist and ten vendor questions, read <a href="/blog/lp-portal-software-for-fund-managers">LP portal software for fund managers</a>. For emerging managers, we can set up the LP portal and investor KYC for you; see <a href="/emerging-managers">launching a first fund</a>.</p>
    `,
    author: 'Prashant Chaulagain',
    authorRole: 'Chief Technology Officer',
    authorImage: '/team/prashant-chaulagain.jpg',
    coverImage: '/fund-types/vc.jpg',
    publishedDate: '2024-03-22',
    readTime: '5 min',
    categories: ['Investor Relations', 'Client Communication', 'Fund Administration'],
    faqs: [
      { q: 'Can the portal handle onboarding?', a: 'Yes. Investors submit KYC/AML information and documents in the portal, and the records are kept against the fund.' },
    ]
  },
  {
    id: '11',
    title: 'Fund Management vs Fund Administration: What’s the Difference and Why It Matters',
    slug: 'fund-management-vs-fund-administration',
    excerpt: 'Fund managers make the investment decisions. Fund administrators keep the books, NAV and investor records. See who does what, where the work overlaps and what to settle before first close.',
    content: `
      <p><strong>Fund management</strong> is deciding what a fund invests in and being accountable for the result. <strong>Fund administration</strong> is keeping the fund's official records: the ledger, the net asset value (NAV), the investor register, capital calls, distributions and reports. The manager decides, the administrator records.</p>

      <p>The two get mixed up because they work on the same transactions, often in the same week. This guide sets out who does what, where the work overlaps, and what to settle before your first close.</p>

      <h2>What a fund manager does</h2>

      <p>The fund manager runs the investment side and answers to investors for it. Typical responsibilities are:</p>

      <ul>
        <li>Setting the investment strategy and staying within the limits in the fund documents</li>
        <li>Sourcing, approving and exiting investments</li>
        <li>Raising capital and managing investor relationships</li>
        <li>Deciding when to call capital and when to distribute proceeds</li>
        <li>Setting the valuation policy and supporting the value of each holding</li>
      </ul>

      <p>In Singapore, fund management is an activity regulated by the Monetary Authority of Singapore (MAS). If you are working out which licence applies, start with our guide to <a href="/blog/singapore-fund-administration-licence">fund management licensing in Singapore</a>.</p>

      <h2>What a fund administrator does</h2>

      <p>A <a href="/learn/fund-operations/fund-administrator">fund administrator</a> is a third-party firm or an in-house team that keeps the fund's books and investor records. Typical responsibilities are:</p>

      <ul>
        <li>Maintaining the general ledger and reconciling it to bank and custodian records</li>
        <li>Calculating <a href="/learn/fund-accounting/nav">NAV</a> and each investor's capital account</li>
        <li>Running investor onboarding, including KYC and AML checks</li>
        <li>Issuing capital call and distribution notices, then matching the cash received or paid</li>
        <li>Preparing financial statements for audit and periodic investor reports</li>
      </ul>

      <p>An administrator does not choose investments. It gives investors a set of records kept separately from the people making the investment decisions.</p>

      <h2>Fund management vs fund administration, side by side</h2>

      <table>
        <thead>
          <tr>
            <th>Question</th>
            <th>Fund manager</th>
            <th>Fund administrator</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Main job</td>
            <td>Investment decisions</td>
            <td>Books, records and investor servicing</td>
          </tr>
          <tr>
            <td>Capital calls</td>
            <td>Decides the amount and timing</td>
            <td>Calculates each share, sends notices, matches receipts</td>
          </tr>
          <tr>
            <td>Valuation</td>
            <td>Sets the policy and supports each value</td>
            <td>Applies the approved values and calculates NAV</td>
          </tr>
          <tr>
            <td>Distributions</td>
            <td>Approves the payment</td>
            <td>Runs the waterfall and prepares notices</td>
          </tr>
          <tr>
            <td>Investor contact</td>
            <td>Fundraising, strategy and performance</td>
            <td>Onboarding, statements and record queries</td>
          </tr>
          <tr>
            <td>Audit</td>
            <td>Explains judgements and valuations</td>
            <td>Supplies the ledger and supporting documents</td>
          </tr>
        </tbody>
      </table>

      <p>Your administration agreement and fund documents decide the exact split. Use the table as a checklist when you read them.</p>

      <h2>Where the two roles overlap</h2>

      <h3>Valuation</h3>

      <p>For private holdings there is often no market price to look up. The manager, or a valuation agent, supplies a value and the evidence behind it. The administrator usually applies that value in the books. It does not normally confirm that the value is right. Write down who prepares, who reviews and who approves each valuation, and keep the evidence with the entry.</p>

      <h3>Capital calls</h3>

      <p>The manager knows when a deal needs cash. The administrator knows what each investor has committed and already paid. A <a href="/learn/fund-operations/capital-call">capital call</a> goes wrong when those two facts sit in different files. Agree one commitment register that both sides use, then plan the timing with the <a href="/tools/capital-call-schedule">capital call schedule builder</a>.</p>

      <h3>Fees and carry</h3>

      <p>Management fees and carried interest pay the manager, but the calculation usually sits with the administrator. Have someone who did not prepare the calculation check it against the fund agreement and any side letters. You can test the terms first with the <a href="/tools/fee-carry-modeler">management fee and carry modeler</a>.</p>

      <h2>Should you administer the fund in-house?</h2>

      <p>There are three common set-ups:</p>

      <ul>
        <li><strong>Third-party administrator:</strong> an outside firm keeps the records. Investors get separation from the manager, and you pay a service fee.</li>
        <li><strong>In-house administration:</strong> your own team keeps the records, normally with dedicated software. You keep control, and you also carry the staffing and review burden.</li>
        <li><strong>Shared model:</strong> an outside firm produces the official books while your team works from the same data for calls, reporting and investor questions.</li>
      </ul>

      <p>Before choosing, check what your fund documents, investors and any tax incentive conditions require. Some of them call for a particular type of administrator, which settles the question for you.</p>

      <h2>What to do next</h2>

      <ul>
        <li><strong>If you are raising your first fund:</strong> list every task in the table above and put one name beside each before first close. Our guide on <a href="/blog/how-to-start-a-fund-singapore">how to start a fund in Singapore</a> shows where this fits in the wider plan.</li>
        <li><strong>If you administer in-house:</strong> separate the person who prepares NAV, fees and calls from the person who approves them.</li>
        <li><strong>If you use an outside administrator:</strong> ask how often you can see the ledger and investor register, and how you would get your data out if you moved.</li>
        <li><strong>If you are choosing software:</strong> use the checklist in <a href="/blog/transforming-fund-operations-of-private-equity">private equity fund administration software: what to look for</a> and test each tool on your own fund terms.</li>
      </ul>

      <h2>Where aama.io fits</h2>

      <p>aama.io is software. It is not a licensed administrator and it does not make investment decisions. <a href="/products/fund-administration">Fund Administration</a> covers onboarding, capital calls, distributions and the investor portal. <a href="/products/fund-accounting">Fund Accounting</a> covers the ledger, NAV and financial statements. They share one data model, so <a href="/solutions/vc-pe-firms">fund managers</a> and <a href="/solutions/fund-administrators">fund administrators</a> can work from the same records.</p>

      <p><a href="/contact">Book a demo</a> and bring your task list. We will show you which steps the software covers and which stay with your team or administrator.</p>

      <p><em>This article is general information, not legal, regulatory, accounting or tax advice. Check your own obligations with MAS and your advisers.</em></p>
    `,
    author: 'Prashant Chaulagain',
    authorRole: 'Chief Technology Officer',
    authorImage: '/team/prashant-chaulagain.jpg',
    publishedDate: '2025-04-06',
    readTime: '5 min',
    coverImage: '/fund-types/mutual-fund.jpg',
    categories: ['Fund Management', 'Fund Administration', 'Investment Infrastructure'],
    faqs: [
      { q: 'What is the difference between fund management and fund administration?', a: 'Fund management is making and overseeing the fund\'s investment decisions. Fund administration is keeping the fund\'s books, NAV, investor records, capital calls, distributions and reports.' },
      { q: 'Can a fund manager also do its own fund administration?', a: 'Some managers do, using an in-house team and software. Check the fund documents, investor requirements and any tax incentive conditions first, because some require a particular type of administrator. Keep preparation and approval with different people.' },
      { q: 'Does a fund administrator check the value of investments?', a: 'Usually not in the sense of confirming the value. The manager or a valuation agent supplies it, and the administrator applies it in the books and calculates NAV. The administration agreement sets out the exact scope.' },
      { q: 'Is aama.io a fund administrator?', a: 'No. aama.io is software used by fund managers and fund administrators. It is not a licensed administrator and does not provide legal or tax advice.' },
    ],
  },
  {
    id: '12',
    title: 'Running a Singapore Family Office\'s Books: What Matters and What to Automate',
    slug: 'simplify-operation-for-family-offices-in-singapore',
    excerpt: 'Family offices carry several entities, asset classes and compliance tests. Here is what to track, and where software saves the most time.',
    content: `
      <p>A Singapore family office often holds money across several entities, asset classes and custodians, and may use a VCC or a tax incentive scheme. Each adds a record that has to be kept and evidenced.</p>

      <h3>What needs tracking</h3>
      <ul>
        <li><strong>Consolidation:</strong> one view across entities and asset classes, with a clear base currency.</li>
        <li><strong>Incentive conditions:</strong> if you rely on Section 13O or 13U, you need running evidence of the tests. See <a href="/blog/section-13o-vs-13u-singapore">13O vs 13U</a> and <a href="/blog/singapore-family-office-cdr-lbs-thresholds">CDR and LBS</a>.</li>
        <li><strong>Co-investments:</strong> who invested, on what terms, and how returns are shared.</li>
        <li><strong>Reporting:</strong> performance and positions that family members and advisers can read.</li>
      </ul>

      <h3>Where software helps</h3>
      <p>Automation is most useful for the repetitive parts: capturing statements, reconciling holdings and producing consistent reports. The decisions on structure and tax stay with your advisers.</p>
      <p>aama.io supports multi-entity books and the records those tests depend on. See the <a href="/solutions/family-offices">family offices page</a>, or <a href="/contact?inquiryType=family-office&from=blog-family-office">talk to us</a> about your structure. We are software, not a licensed administrator, and we do not give legal or tax advice.</p>
    `,
    author: 'Pragati Adhikari',
    authorRole: 'Chief Marketing Officer',
    authorImage: '/team/prashant-chaulagain.jpg',
    coverImage: '/images/family-office-blog.png',
    publishedDate: '2025-07-22',
    readTime: '5 min',
    categories: ['Fund Administration', 'Operations', 'Family Offices'],
    faqs: [
      { q: 'Does aama.io replace my fund administrator or tax adviser?', a: 'No. It is software that holds the records and reports. Licensing, legal and tax decisions belong with qualified professionals.' },
    ]
  },
  {
    id: '13',
    title: 'Private Equity Fund Administration Software: What to Look For in 2026',
    slug: 'transforming-fund-operations-of-private-equity',
    excerpt: 'A checklist for choosing PE fund administration software: capital calls, waterfalls, accounting, LP reporting and how well they connect.',
    content: `
      <p><strong>Private equity fund administration software</strong> is the system that holds a fund's commitments, capital calls, waterfall, ledger, NAV and LP reporting in one place. The test of a good one is simple: can it run your fund's actual terms without a side spreadsheet for the awkward parts?</p>
      <p>General accounting tools handle invoices and a trial balance well. They do not know what a commitment is, or how a preferred return compounds between two distributions. Use the checklist below to compare tools, then run your own fund terms through the one you shortlist.</p>

      <h3>The checklist</h3>
      <ul>
        <li><strong>Capital calls and distributions:</strong> pro rata allocation, notices and payment tracking per investor. Plan the timing first with the <a href="/tools/capital-call-schedule">capital call schedule builder</a>, and read <a href="/blog/how-to-build-a-capital-call-schedule">how to build a capital call schedule</a> for a worked example.</li>
        <li><strong>Waterfalls:</strong> American and European structures, preferred return, catch-up and clawback. Try our <a href="/tools/waterfall">waterfall calculator</a> with your own terms, and see <a href="/blog/american-vs-european-waterfall">American vs European waterfalls</a> for how timing changes what each side keeps.</li>
        <li><strong>Fund accounting:</strong> a ledger and NAV under IFRS, not a separate spreadsheet. If you hold loans or debt instruments, ask how the tool handles <a href="/blog/ifrs-9-sfrs-i-9-fund-accounting">IFRS 9 / SFRS(I) 9</a> classification.</li>
        <li><strong>LP reporting:</strong> a portal and statements that draw from the same records. Each investor should see a <a href="/learn/lp-reporting/capital-account-statement">capital account statement</a> that ties back to the ledger. The buyer's checklist in <a href="/blog/lp-portal-software-for-fund-managers">LP portal software for fund managers</a> covers the portal side.</li>
        <li><strong>Multiple vehicles:</strong> feeders, SPVs and sub-funds without separate tools for each.</li>
        <li><strong>Support for your region:</strong> in Singapore, that includes VCC structures and MAS-aligned reporting.</li>
      </ul>

      <h3>Questions to ask any vendor</h3>
      <p>Ask these in the demo, with your own fund documents open:</p>
      <ul>
        <li>Which parts are native and which are add-ons?</li>
        <li>How are side-letter terms applied at month-end? See <a href="/blog/side-letters-fund-operations-pain-points">why month-end goes wrong after a side letter</a>.</li>
        <li>What does implementation involve, and who does the work on your side and theirs?</li>
        <li>How does pricing change as your fund count grows?</li>
        <li>If the tool offers automation, what does a person still check before anything posts to the ledger?</li>
      </ul>

      <h3>Fund managers and fund administrators buy differently</h3>
      <p>A fund manager runs the fund and wants one set of records for the team and the investors. A <a href="/learn/fund-operations/fund-administrator">fund administrator</a> services funds for other managers and needs the same tool to work across many clients. Say which one you are when you talk to a vendor, because the answers on multi-entity set-up and pricing differ.</p>

      <h3>Where aama.io fits</h3>
      <p>aama.io is software for mid-market managers and the administrators who serve them, without enterprise complexity or pricing. It is software, not a licensed administrator, and it does not give legal or tax advice. See <a href="/products/fund-accounting">Fund Accounting</a>, <a href="/products/fund-administration">Fund Administration</a>, the <a href="/solutions/vc-pe-firms">VC / PE firms page</a>, our <a href="/alternatives/best-fund-administration-software">comparison of fund administration software</a>, or <a href="/pricing">pricing</a>.</p>
    `,
    author: 'Pragati Adhikari',
    authorRole: 'Chief Marketing Officer',
    authorImage: '/team/prashant-chaulagain.jpg',
    coverImage: '/fund-types/reit.jpg',
    publishedDate: '2025-07-30',
    readTime: '5 min',
    categories: ['Fund Administration', 'Private Equity', 'Family Offices'],
    faqs: [
      { q: 'What is the main difference between PE fund administration software and general accounting software?', a: 'PE software understands commitments, capital calls, waterfalls and LP reporting. General accounting tools need those calculations rebuilt by hand.' },
      { q: 'How much does PE fund administration software cost?', a: 'Fund manager subscriptions at aama.io run from USD 625 to 5,000 per month by fund type and AUM. Fund administrators start from USD 1,500 per month. See the pricing page for details.' },
      { q: 'How should I test PE fund administration software before buying?', a: 'Take your own fund documents into the demo. Ask the vendor to run a capital call, a distribution through your waterfall and a side-letter fee on live data, then compare the results with your current spreadsheet.' },
      { q: 'Do fund managers and fund administrators need the same software?', a: 'They need the same core records, but a fund administrator also needs to run many client funds with separate investors, ledgers and reporting. Tell the vendor which one you are so the demo covers the right set-up.' },
      { q: 'Can I use a calculator instead of software?', a: 'For planning, yes. The waterfall calculator and capital call schedule builder on aama.io let you model your terms. Running a fund through the year needs a ledger, investor records and statements that stay in step, which is what the software is for.' },
    ]
  },
  {
    id: '14',
    title: 'American vs European Waterfalls: How Carry Timing Changes What LPs Keep',
    slug: 'american-vs-european-waterfall',
    excerpt: 'Deal-by-deal or whole-fund? The two distribution waterfall structures pay the GP carried interest at very different times, and the gap is real money for LPs. Here is how they differ, with a worked example.',
    content: `
      <p>Few terms in a limited partnership agreement matter more to a limited partner's net return than the shape of the <strong>distribution waterfall</strong>, and specifically whether it is <strong>American (deal-by-deal)</strong> or <strong>European (whole-fund)</strong>. The two structures eventually split the same profit using the same carry percentage, but they pay the general partner at very different times. That timing difference creates clawback risk and can quietly cost LPs millions.</p>

      <h3>What a distribution waterfall does</h3>

      <p>A waterfall sets the order in which a fund's cash is paid out between LPs and the GP. The standard tiers are:</p>

      <ol>
        <li><strong>Return of capital</strong>: LPs get their invested capital back first.</li>
        <li><strong>Preferred return (hurdle)</strong>: LPs receive a minimum annual return, often 8%.</li>
        <li><strong>GP catch-up</strong>: the GP receives a larger share until it has earned its full carry on profits above capital.</li>
        <li><strong>Carried interest split</strong>: the remaining profit is split, commonly 80% to LPs and 20% to the GP.</li>
      </ol>

      <p>The American and European structures agree on these tiers. Where they differ is the <em>scope</em> over which they are applied.</p>

      <h3>European (whole-fund) waterfall</h3>

      <p>In a European waterfall, carried interest is calculated across the <strong>entire fund</strong>. The GP earns no carry until <em>all</em> of the fund's drawn capital and preferred return have been returned to LPs. Because every deal, winners and losers, is netted together first, the GP can never be paid carry on an early winner that is later wiped out by a loss elsewhere. This is the LP-friendly structure and the market standard for most institutional private equity funds.</p>

      <h3>American (deal-by-deal) waterfall</h3>

      <p>In an American waterfall, carried interest is calculated <strong>deal by deal</strong>. As each profitable investment exits, the GP takes its carry on that deal's profit immediately, without waiting for the rest of the fund to return capital. This improves the GP's cash-flow timing and is more common in US real estate and some venture structures. The catch: if later deals lose money, the GP may have already been paid carry it did not ultimately earn.</p>

      <h3>The clawback problem</h3>

      <p>Because deal-by-deal carry is taken before losers are netted off, the GP can end up <strong>over-distributed</strong> at the end of a fund's life. The <strong>clawback provision</strong> exists to fix this, it obliges the GP to return excess carry. But clawbacks are hard to enforce in practice: the cash may already have been taxed and distributed to individuals who have since left. That enforcement risk is exactly why LPs prefer the European structure.</p>

      <h3>A worked example</h3>

      <p>Take a fund with four equal $25M deals exiting at 3.0x, 1.8x, 0.6x and 2.2x, an 8% preferred return over a 5-year hold and 20% carry. Run those same deals through both structures and the GP earns roughly <strong>$20M of carry under the American waterfall but only $18M under the European</strong>, a ~$2M gap that comes straight out of LP pockets, created entirely by the loss-making deal not being netted against the winners before carry was paid.</p>

      <p>You can reproduce this exact comparison, and test your own deals, hurdle and carry, with our free <a href="/tools/waterfall-comparator">American vs European Waterfall Comparator</a>. To model a single fund's full four-tier waterfall with catch-up and clawback, use the <a href="/tools/waterfall">Distribution Waterfall Calculator</a>, and to see how fees and carry combine over a fund's life, the <a href="/tools/fee-carry-modeler">Management Fee &amp; Carry Modeler</a>.</p>

      <h3>Which should you negotiate for?</h3>

      <p>If you are an LP, a European whole-fund waterfall with a well-enforced clawback (ideally backed by an escrow or a GP guarantee) protects you from paying carry on profits the fund never actually delivered. If you are a GP, deal-by-deal carry improves your team's economics and retention, but expect LPs to push back, and expect the clawback and escrow terms to be heavily negotiated.</p>

      <p>Whatever side of the table you sit on, model the cash flows before you sign. The structure is not an academic detail, it is one of the largest single drivers of who keeps the upside.</p>

      <p><strong>Try the <a href="/tools/waterfall-comparator">waterfall comparator</a> with your own numbers, or <a href="/contact">talk to our team</a> about modelling your fund's economics.</strong></p>
    `,
    author: 'Prashant Chaulagain',
    authorRole: 'Chief Technology Officer',
    authorImage: '/team/prashant-chaulagain.jpg',
    coverImage: '/fund-types/vc.jpg',
    publishedDate: '2026-06-01',
    readTime: '7 min',
    categories: ['Private Equity', 'Fund Waterfalls', 'Carried Interest']
  },
  {
    id: '15',
    title: 'TVPI, DPI, RVPI and IRR: The Four Numbers Every LP Uses to Judge a Fund',
    slug: 'tvpi-dpi-rvpi-irr-explained',
    excerpt: 'A fund’s performance comes down to four metrics, IRR plus the TVPI, DPI and RVPI multiples. Here is what each one means, how they relate, and what “good” looks like.',
    content: `
      <p>Ask any limited partner how a fund is doing and you will hear four acronyms: <strong>IRR, TVPI, DPI and RVPI</strong>. Together they answer two different questions, <em>how much value has the fund created?</em> and <em>how fast?</em>, and you need both to judge performance fairly. Here is what each metric means and how they fit together.</p>

      <h3>The multiples: TVPI, DPI and RVPI</h3>

      <p>All three multiples are measured against <strong>paid-in capital</strong>, the cash LPs have actually contributed via capital calls.</p>

      <ul>
        <li><strong>DPI (Distributions to Paid-In)</strong>: realised cash returned to LPs divided by paid-in capital. A DPI of 1.0x means the fund has returned everything LPs put in; above 1.0x is pure realised profit. DPI is the "money in the bank" number.</li>
        <li><strong>RVPI (Residual Value to Paid-In)</strong>: the fund's remaining net asset value (unrealised holdings) divided by paid-in capital. This is value still on paper.</li>
        <li><strong>TVPI (Total Value to Paid-In)</strong>: total value, realised plus unrealised, divided by paid-in. It is simply <strong>TVPI = DPI + RVPI</strong>.</li>
      </ul>

      <p>So a fund at 2.4x TVPI made up of 1.5x DPI and 0.9x RVPI has returned 1.5x in cash and is holding another 0.9x in unrealised NAV.</p>

      <h3>The rate of return: IRR</h3>

      <p>Multiples ignore time, a 2.0x in three years is far better than a 2.0x in ten. <strong>IRR (internal rate of return)</strong> fixes that. It is the money-weighted annual return that accounts for exactly <em>when</em> each capital call and distribution happened, with the current NAV treated as a final inflow. Because fund cash flows are irregular, it is calculated as an <strong>XIRR</strong> over dated flows.</p>

      <h3>Why you need both</h3>

      <p>IRR and TVPI can tell different stories. A fund can post a high IRR by returning capital quickly yet end with a modest TVPI; another can grind out a high TVPI over a decade with an unremarkable IRR. Sophisticated LPs read them together, and watch <strong>DPI</strong> especially closely, because unrealised RVPI is only an estimate until it is sold. In a slow exit environment, "TVPI is fine but where is the DPI?" becomes the question that matters.</p>

      <h3>What does "good" look like?</h3>

      <p>It depends on strategy and vintage, but as a rough guide, mature buyout funds often show median net IRRs in the mid-teens, with top-quartile funds well above 20% and TVPIs north of 2.0x. Venture has far wider dispersion. The only fair comparison is against funds of the same <strong>vintage year</strong> and strategy, which is why benchmarks report quartiles rather than a single average.</p>

      <h3>Calculate and benchmark your own</h3>

      <p>You can compute all four metrics from your fund's cash flows, with a full XIRR and a J-curve, using our free <a href="/tools/irr-tvpi-dpi-calculator">IRR, TVPI, DPI &amp; RVPI Calculator</a>. To see which quartile your net IRR lands in versus vintage peers, use the <a href="/tools/vintage-benchmarker">Fund Vintage Benchmarker</a>, and to understand how fees and carry erode the gross-to-net gap, the <a href="/tools/fee-carry-modeler">Management Fee &amp; Carry Modeler</a>.</p>

      <p>Get comfortable with these four numbers and you can read any fund's performance in seconds, and spot the difference between a fund that has truly delivered and one that is still hoping its NAV holds up.</p>

      <p><strong>Run your own cash flows through the <a href="/tools/irr-tvpi-dpi-calculator">IRR / TVPI / DPI calculator</a>, or <a href="/contact">book a demo</a> to see live fund performance reporting in aama.io.</strong></p>
    `,
    author: 'Prashant Chaulagain',
    authorRole: 'Chief Technology Officer',
    authorImage: '/team/prashant-chaulagain.jpg',
    coverImage: '/fund-types/mutual-fund.jpg',
    publishedDate: '2026-06-04',
    readTime: '7 min',
    categories: ['Fund Performance', 'LP Reporting', 'Private Equity']
  },
  {
    id: '16',
    title: 'How to Set Up a VCC in Singapore (2026): Structure, Cost and Timeline',
    slug: 'how-to-set-up-a-vcc-singapore',
    excerpt: 'A practical 2026 guide to the Singapore Variable Capital Company (VCC), umbrella vs standalone structure, the service providers you must appoint, realistic set-up and annual costs, and how long incorporation actually takes.',
    content: `
      <p>The <strong>Variable Capital Company (VCC)</strong> is now the default fund structure in Singapore. It is a corporate vehicle built specifically for investment funds: it can hold one or many sub-funds under a single legal entity, vary its capital without shareholder approval, and segregate the assets and liabilities of each sub-fund. For mid-market PE and VC managers, family offices and SPV deals, it has become the structure to understand before anything else.</p>

      <p>This guide walks through what a VCC is, the choice between an umbrella and a standalone, who you have to appoint, what it realistically costs in 2026, and how long it takes.</p>

      <h3>What a VCC actually is</h3>

      <p>A VCC is incorporated under the Variable Capital Companies Act and regulated by ACRA, with its fund manager regulated by the Monetary Authority of Singapore (MAS). Three features make it fit for funds:</p>

      <ul>
        <li><strong>Umbrella with sub-funds:</strong> one VCC can house multiple sub-funds, each with its own strategy, investors and assets, while sharing a single board and service-provider stack.</li>
        <li><strong>Ring-fencing:</strong> the assets and liabilities of each sub-fund are legally segregated, so one sub-fund's creditors cannot reach another's assets.</li>
        <li><strong>Variable capital:</strong> shares can be issued and redeemed at net asset value without the capital-reduction process an ordinary company requires, which is how open-ended funds handle subscriptions and redemptions.</li>
      </ul>

      <h3>Umbrella or standalone?</h3>

      <p>A <strong>standalone VCC</strong> holds a single fund. An <strong>umbrella VCC</strong> holds several sub-funds and lets you launch each new strategy as a sub-fund rather than a new entity, cheaper and faster per fund once the umbrella exists, because sub-funds share the board, secretary, administrator and auditor.</p>

      <p>If you expect to run more than one strategy or vintage, the umbrella usually wins on cost and speed over time. If you are launching one fund and have no near-term plans for a second, a standalone is simpler. You can model the two side by side, cost, ring-fencing and set-up time, with our free <a href="/tools/vcc-comparator">Umbrella vs Standalone VCC Comparator</a>.</p>

      <h3>Who you must appoint</h3>

      <p>A VCC cannot operate alone. Before and after incorporation you will need:</p>

      <ol>
        <li><strong>A permissible fund manager</strong>: an MAS-regulated manager (a CMS licence holder, a registered fund management company, or a family-office arrangement). Use our <a href="/tools/mas-licensing-estimator">MAS Fund Management Licence Estimator</a> to see which regime fits your AUM and investor base.</li>
        <li><strong>At least one Singapore-resident director</strong>: who must also be a director or qualified representative of the fund manager.</li>
        <li><strong>A company secretary</strong> based in Singapore.</li>
        <li><strong>A fund administrator</strong> for NAV, capital accounts, investor servicing and books and records.</li>
        <li><strong>An auditor</strong>: a Singapore-based auditor; VCC financial statements must be prepared under IFRS, SFRS(I) or US GAAP and audited.</li>
      </ol>

      <h3>What it costs in 2026</h3>

      <p>The government fees are modest and fixed. ACRA charges a flat <strong>S$8,000</strong> to incorporate an umbrella VCC and <strong>S$400</strong> to register each sub-fund. The real cost is the professional and service-provider stack around it.</p>

      <ul>
        <li><strong>One-time set-up:</strong> a lean VCC with one sub-fund typically lands around <strong>S$50,000–125,000</strong> all-in, covering legal, structuring, incorporation and onboarding.</li>
        <li><strong>Annual running cost:</strong> commonly <strong>S$40,000–100,000+</strong> for administration, director and secretarial fees, accounting, audit and filings, rising with the number of sub-funds and strategy complexity.</li>
      </ul>

      <p>Singapore has at times offered a <strong>VCC Grant Scheme</strong> co-funding up to 30% of qualifying set-up expenses (historically capped at S$30,000 per VCC, up to three VCCs per manager). Grant windows open and close, so confirm current availability with MAS before relying on it. To build your own line-item estimate by structure and manager route, use the <a href="/tools/vcc-cost-estimator">Singapore VCC Setup Cost Estimator</a>.</p>

      <h3>How long it takes</h3>

      <p>Incorporation with ACRA is fast once papers are in order, often a couple of weeks. The schedule is usually set by the slower items around it: appointing and onboarding the fund manager (or securing a licensing arrangement), opening bank and custody accounts, and investor KYC/AML. A realistic end-to-end timeline for a first-time manager is measured in <strong>weeks to a few months</strong>, with bank account opening frequently the critical path.</p>

      <h3>Tax incentives sit on top</h3>

      <p>A VCC is a structure, not a tax exemption. To exempt qualifying fund income from Singapore tax, the fund applies for an incentive, typically <strong>Section 13O or 13U</strong>, each with its own AUM, headcount and local-spend conditions. We cover the differences in <a href="/blog/section-13o-vs-13u-singapore">Section 13O vs 13U (2026)</a>.</p>

      <h3>Common mistakes</h3>

      <ul>
        <li>Treating the VCC as a tax scheme in itself, it is not; you still apply for 13O/13U separately.</li>
        <li>Underestimating bank-account timelines, start this early.</li>
        <li>Choosing standalone when an umbrella would have been cheaper across the strategies you actually intend to launch.</li>
        <li>Forgetting that the fund manager must be MAS-regulated before the VCC can operate.</li>
      </ul>

      <p><em>This guide is general information, not tax or legal advice. Fees and requirements reflect ACRA and MAS rules as understood in 2026 and change over time, confirm the current position with MAS, ACRA and a licensed adviser before acting.</em></p>

      <p><strong>Modelling a VCC launch? Start with the <a href="/tools/vcc-cost-estimator">VCC Setup Cost Estimator</a> and the <a href="/tools/vcc-comparator">structure comparator</a>, or <a href="/contact">talk to our team</a> about running the fund on aama.io once it is live.</strong></p>
    `,
    author: 'Luis Lim',
    authorRole: 'Chief Operations Officer',
    authorImage: '/team/luis.jpeg',
    coverImage: '/fund-types/vc.jpg',
    publishedDate: '2026-06-09',
    readTime: '8 min',
    categories: ['VCC', 'Singapore', 'Fund Setup']
  },
  {
    id: '17',
    title: 'Section 13O vs 13U (2026): Singapore Fund & Family Office Tax Incentives Explained',
    slug: 'section-13o-vs-13u-singapore',
    excerpt: 'The 13O and 13U schemes exempt qualifying Singapore fund income from tax, but the AUM thresholds, headcount, local-spend and Singapore-investment conditions differ. Here is how the two compare in 2026, and which fits.',
    content: `
      <p>Two tax-incentive schemes sit at the centre of almost every Singapore fund and family-office structure: <strong>Section 13O</strong> and <strong>Section 13U</strong> of the Income Tax Act 1947. Both exempt qualifying income of a fund vehicle managed by a Singapore-based fund manager from Singapore tax. The difference is in the conditions, and getting the choice wrong is expensive.</p>

      <h3>What the two schemes do</h3>

      <p>Both schemes grant a tax exemption on "specified income" from "designated investments" for a fund managed out of Singapore. 13O (the Onshore Fund scheme) is the more common entry point for single family offices and smaller funds; 13U (the Enhanced Tier scheme) is built for larger and more complex structures, including those with offshore or multiple fund vehicles.</p>

      <h3>The conditions that differ</h3>

      <table>
        <thead>
          <tr>
            <th>Condition</th>
            <th>Section 13O</th>
            <th>Section 13U</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Minimum AUM</td>
            <td>S$20M at application, maintained through the incentive period</td>
            <td>S$50M at application</td>
          </tr>
          <tr>
            <td>Fund vehicle</td>
            <td>Singapore-incorporated company or VCC</td>
            <td>Flexible, onshore or offshore; supports umbrella VCCs and multiple funds</td>
          </tr>
          <tr>
            <td>Investment professionals</td>
            <td>At least 2 (for a single family office, at least one must be a non-family member)</td>
            <td>At least 3</td>
          </tr>
          <tr>
            <td>Fund administration</td>
            <td>Singapore-based administrator required</td>
            <td>No mandatory local administrator, but substance still required</td>
          </tr>
        </tbody>
      </table>

      <p>An investment professional means a portfolio manager, research analyst or trader earning more than S$3,500 a month and spending more than 50% of their time on the qualifying activity.</p>

      <h3>Local business spending, tiered by fund size</h3>

      <p>Both schemes require a minimum amount of annual local business spending, tiered by AUM under the updated family-office framework:</p>

      <ul>
        <li><strong>Under S$50M:</strong> at least S$200,000 per year.</li>
        <li><strong>S$50M to S$100M:</strong> at least S$500,000 per year.</li>
        <li><strong>Above S$100M:</strong> at least S$1,000,000 per year.</li>
      </ul>

      <h3>The Singapore investment requirement</h3>

      <p>Family-office funds under these schemes must also keep capital working locally: at least <strong>10% of AUM or S$10 million, whichever is lower</strong>, invested in Singapore-based investments at any one time, including during the application. Eligible investments include Singapore equities, qualifying debt, funds distributed in Singapore and private-market investments into Singapore-incorporated companies.</p>

      <h3>Substance: the physical office rule</h3>

      <p>MAS requires the fund management company to operate from <strong>physical commercial premises in Singapore</strong>. Virtual offices are not accepted and will result in rejection. This is part of a wider substance expectation, real people, real office, real local spend.</p>

      <h3>Which one fits?</h3>

      <ul>
        <li><strong>13O</strong> suits a single family office or smaller fund: a Singapore company or VCC, S$20M+, two investment professionals, a local administrator.</li>
        <li><strong>13U</strong> suits larger or multi-fund structures: S$50M+, three professionals, and the flexibility to use offshore vehicles or an umbrella VCC with several sub-funds.</li>
      </ul>

      <p>The scheme choice interacts with your structure decision. If you are still choosing a vehicle, read <a href="/blog/how-to-set-up-a-vcc-singapore">How to Set Up a VCC in Singapore (2026)</a>, and use the <a href="/tools/mas-licensing-estimator">MAS Fund Management Licence Estimator</a> to confirm which licensing regime your manager needs and the <a href="/tools/vcc-cost-estimator">VCC Setup Cost Estimator</a> to budget the structure.</p>

      <p><em>This guide is general information, not tax or legal advice. Thresholds reflect MAS and IRAS requirements as understood in 2026 and are revised periodically, confirm the current conditions with MAS/IRAS and a licensed tax adviser before applying.</em></p>

      <p><strong>Building a 13O or 13U structure? <a href="/contact">Talk to our team</a> about running the fund, accounting, capital accounts and investor reporting, on aama.io once the incentive is in place.</strong></p>
    `,
    author: 'Luis Lim',
    authorRole: 'Chief Operations Officer',
    authorImage: '/team/luis.jpeg',
    coverImage: '/images/family-office-blog.png',
    publishedDate: '2026-06-08',
    readTime: '7 min',
    categories: ['Tax Incentives', 'Family Offices', 'Singapore']
  },
  {
    id: '18',
    title: 'Fund Management Licensing in Singapore (2026): VCFM, A/I LFMC and Retail LFMC',
    slug: 'singapore-fund-administration-licence',
    excerpt: 'The RFMC regime closed to new applicants in 2024. Here is the 2026 map of Singapore fund management licences, the VCFM route, the Accredited/Institutional LFMC and the Retail LFMC, with the capital, headcount and substance each requires.',
    content: `
      <p>Anyone managing a fund out of Singapore must be licensed or registered by the Monetary Authority of Singapore (MAS). The regime changed in 2024, so a lot of older guidance is now wrong. This is the current 2026 picture for a boutique or mid-market manager.</p>

      <h3>The 2024 change: RFMC is gone</h3>

      <p>The lighter-touch <strong>Registered Fund Management Company (RFMC)</strong> regime <strong>closed to new applicants on 1 August 2024</strong>, and existing RFMCs transitioned to licensed status during the 2024 window. As of 2026, a new manager applies under the <strong>Licensed Fund Management Company (LFMC)</strong> framework, or, if it only manages venture capital, under the simplified <strong>VCFM</strong> route. If a guide still tells you to "register as an RFMC", it is out of date.</p>

      <h3>VCFM, the venture capital route</h3>

      <p>A manager that <em>solely</em> manages venture capital funds can apply as a <strong>Venture Capital Fund Manager (VCFM)</strong>, a simplified LFMC sub-regime with the lightest requirements:</p>

      <ul>
        <li><strong>Qualifying investments:</strong> the fund must invest at least 80% of committed capital in securities directly issued by unlisted business ventures incorporated no more than ten years at the time of first investment.</li>
        <li><strong>No base capital and no risk-based capital requirement</strong>: the key advantage over an LFMC.</li>
        <li><strong>People:</strong> at least two directors (one full-time and Singapore-resident) and at least two full-time professionals resident in Singapore (who may include the directors).</li>
        <li><strong>Substance:</strong> a Singapore-incorporated company with a permanent, dedicated physical office.</li>
        <li><strong>Timeline:</strong> roughly four months; full AML/CFT obligations apply.</li>
      </ul>

      <h3>Accredited/Institutional LFMC, the boutique default</h3>

      <p>The <strong>A/I LFMC</strong> is the licence most boutique and mid-market PE/VC managers hold. It permits fund management for <strong>accredited and institutional investors only</strong> and carries a <strong>S$250,000 base capital</strong> requirement with risk-based capital of at least 120%. Outsourcing of functions is permitted, subject to the MAS outsourcing notice (SFA 04-N09).</p>

      <h3>Retail LFMC, if you serve retail money</h3>

      <p>A <strong>Retail LFMC</strong> may additionally serve retail investors. It requires <strong>S$500,000 base capital</strong>, rising to <strong>S$1 million</strong> where the manager runs a retail collective investment scheme, and carries heavier compliance, audit and disclosure expectations, with in-house compliance generally expected rather than outsourced.</p>

      <h3>At a glance</h3>

      <table>
        <thead>
          <tr><th>Licence</th><th>Investors</th><th>Base capital</th><th>Best for</th></tr>
        </thead>
        <tbody>
          <tr><td>VCFM</td><td>Accredited / institutional (VC funds only)</td><td>None</td><td>Pure-play VC managers</td></tr>
          <tr><td>A/I LFMC</td><td>Accredited / institutional</td><td>S$250,000 (RBC ≥120%)</td><td>Most boutique PE/VC and family-office managers</td></tr>
          <tr><td>Retail LFMC</td><td>Retail + accredited / institutional</td><td>S$500,000 (S$1M with a retail CIS)</td><td>Managers raising from retail investors</td></tr>
        </tbody>
      </table>

      <h3>Which one fits?</h3>

      <p>If you only run VC, the VCFM route is the lightest path. If you run PE, multi-strategy or want broader flexibility for accredited and institutional capital, the A/I LFMC is the standard choice. Only take on a Retail LFMC if your distribution genuinely includes retail investors, the capital and compliance step-up is significant. Our <a href="/tools/mas-licensing-estimator">MAS Fund Management Licence Estimator</a> maps your AUM and investor base to the likely regime.</p>

      <p>Searching for RFMC? See <a href="/blog/rfmc-closed-vcfm-lfmc-what-to-do">RFMC closed in 2024: what to do now</a>.</p>

      <p>Licensing is one of three decisions that move together, structure, licence and tax incentive. See <a href="/blog/how-to-set-up-a-vcc-singapore">How to Set Up a VCC in Singapore (2026)</a> and <a href="/blog/section-13o-vs-13u-singapore">Section 13O vs 13U (2026)</a>, or the full <a href="/blog/how-to-start-a-fund-singapore">roadmap to starting a fund in Singapore</a>.</p>

      <p><em>This guide is general information, not legal or regulatory advice. Requirements reflect MAS rules as understood in 2026 and change over time, confirm the current position with MAS and a licensed compliance adviser before applying.</em></p>

      <p><strong>Planning your licence application? <a href="/tools/mas-licensing-estimator">Estimate your regime</a>, or <a href="/contact">talk to our team</a> about running the fund on aama.io once you are authorised.</strong></p>
    `,
    author: 'Luis Lim',
    authorRole: 'Chief Operations Officer',
    authorImage: '/team/luis.jpeg',
    coverImage: '/fund-types/reit.jpg',
    publishedDate: '2026-06-07',
    readTime: '7 min',
    categories: ['Licensing', 'Singapore', 'Compliance']
  },
  {
    id: '19',
    title: 'IFRS 9 / SFRS(I) 9 for Funds: How Investment Funds Classify and Measure Financial Instruments',
    slug: 'ifrs-9-sfrs-i-9-fund-accounting',
    excerpt: 'Most fund assets end up at fair value through profit or loss under IFRS 9 / SFRS(I) 9, but the classification test, the fair-value hierarchy and the expected-credit-loss rules still decide how your NAV is struck. A practical primer for fund accountants and CFOs.',
    content: `
      <p>Singapore-domiciled funds report under <strong>SFRS(I) 9</strong>, the Singapore-equivalent of <strong>IFRS 9</strong>. The two are aligned, and together they govern how a fund classifies, measures and impairs its financial instruments, which is to say, how your net asset value is actually struck. Here is what fund accountants and CFOs need to hold in their heads.</p>

      <h3>Classification: the two-part test</h3>

      <p>IFRS 9 classifies financial assets using two tests:</p>

      <ol>
        <li><strong>Business model</strong>: are the assets held to collect contractual cash flows, held to collect and sell, or held for trading / managed on a fair-value basis?</li>
        <li><strong>SPPI</strong>: are the contractual cash flows solely payments of principal and interest?</li>
      </ol>

      <p>The two combine into three measurement categories: <strong>amortised cost</strong>, <strong>fair value through other comprehensive income (FVOCI)</strong>, and <strong>fair value through profit or loss (FVTPL)</strong>.</p>

      <h3>For most funds, the answer is FVTPL</h3>

      <p>Because a typical PE, VC or hedge fund manages its portfolio on a fair-value basis and reports performance to LPs on that basis, the great majority of its instruments fall into <strong>FVTPL</strong>. Equity investments are measured at fair value by default (the FVOCI election exists but is rarely used by funds, since it bars recycling gains to profit or loss). Where a fund holds debt instruments to collect contractual cash flows, certain private credit or bond positions, <strong>amortised cost</strong> can apply, and that is where the expected-credit-loss rules bite.</p>

      <h3>The fair-value hierarchy</h3>

      <p>Fair value itself follows IFRS 13's three levels, which drive your disclosures:</p>

      <ul>
        <li><strong>Level 1</strong>: quoted prices in active markets (listed equities, liquid bonds).</li>
        <li><strong>Level 2</strong>: observable inputs other than quoted prices (many OTC instruments).</li>
        <li><strong>Level 3</strong>: unobservable inputs (most private-company holdings), the level that demands a defensible valuation policy and the most scrutiny at audit.</li>
      </ul>

      <h3>Expected credit losses</h3>

      <p>For assets at amortised cost or debt at FVOCI, IFRS 9 replaced the old "incurred loss" model with a forward-looking <strong>expected credit loss (ECL)</strong> model, you recognise expected losses before a default occurs, staged by changes in credit risk. For an equity-heavy fund this is often immaterial; for a credit fund it is central.</p>

      <h3>Where this becomes journal entries</h3>

      <p>The accounting policy is only useful once it produces clean entries every period. Three of the most error-prone are worth automating:</p>

      <ul>
        <li><strong>Amortised-cost debt</strong>: effective-interest amortisation of premium or discount. Generate the entries with our <a href="/tools/bond-je-generator">Bond Accounting JE Generator (IFRS 9)</a>.</li>
        <li><strong>FX revaluation</strong>: closing-rate restatement of monetary items under IAS 21, via the <a href="/tools/fx-revaluation-je">FX Revaluation JE Generator</a>.</li>
        <li><strong>Subscriptions and redemptions</strong>: unit pricing and the NAV impact of investor flows, via the <a href="/tools/subscription-redemption-je">Subscription / Redemption JE Generator</a>, with a worked example in <a href="/blog/subscription-redemption-journal-entries-open-ended-fund">subscription and redemption journal entries</a>.</li>
      </ul>

      <p>Getting classification right at the start, and keeping the entries consistent every close, is what makes a fund audit-ready rather than audit-anxious.</p>

      <p><em>This guide is general information, not accounting or audit advice. Apply IFRS 9 / SFRS(I) 9 to your specific facts with your auditor.</em></p>

      <p><strong>aama.io runs IFRS 9 / SFRS(I) 9 fund accounting, classification, fair-value reporting and NAV, on one platform. <a href="/contact">Book a demo</a> to see it on your structure.</strong></p>
    `,
    author: 'Prashant Chaulagain',
    authorRole: 'Chief Technology Officer',
    authorImage: '/team/prashant-chaulagain.jpg',
    coverImage: '/fund-types/mutual-fund.jpg',
    publishedDate: '2026-06-06',
    readTime: '8 min',
    categories: ['Fund Accounting', 'IFRS 9', 'Compliance']
  },
  {
    id: '20',
    title: 'How to Start a Fund in Singapore (2026): A Roadmap for Emerging Managers',
    slug: 'how-to-start-a-fund-singapore',
    excerpt: 'From investment thesis to first close, the end-to-end path to launching a PE or VC fund in Singapore in 2026: structure, licence, tax incentive, service providers and the realistic timeline, with the detail behind each step.',
    content: `
      <p>Singapore has become the default base for emerging PE and VC managers in Asia, regulatory clarity, a purpose-built fund structure and credible tax incentives. But "launch a fund" is really five decisions that move together. Here is the roadmap, with links to the detail behind each step.</p>

      <h3>1. Define the thesis and economics</h3>

      <p>Before any structure, fix the strategy: sector, stage, cheque size, target fund size and the team's edge. Then model the economics LPs will ask about, management fee, carry, hurdle and the gross-to-net gap. Our <a href="/tools/fee-carry-modeler">Management Fee &amp; Carry Modeler</a> and <a href="/tools/waterfall">Distribution Waterfall Calculator</a> let you pressure-test the terms before they go in a deck.</p>

      <h3>2. Choose the structure: usually a VCC</h3>

      <p>The <strong>Variable Capital Company (VCC)</strong> is the standard vehicle, umbrella or standalone, with ring-fenced sub-funds and variable capital. The structure decision drives cost and speed for every future fund. See <a href="/blog/how-to-set-up-a-vcc-singapore">How to Set Up a VCC in Singapore (2026)</a> for the detail, and compare options with the <a href="/tools/vcc-comparator">VCC Structure Comparator</a> and <a href="/tools/vcc-cost-estimator">Cost Estimator</a>.</p>

      <h3>3. Get the manager licensed</h3>

      <p>The fund manager must be authorised by MAS. Pure-play VC managers can use the lighter <strong>VCFM</strong> route; most others hold an <strong>Accredited/Institutional LFMC</strong>. The RFMC regime closed to new applicants in 2024, so plan around LFMC. Full detail in <a href="/blog/singapore-fund-administration-licence">Fund Management Licensing in Singapore (2026)</a>, and map your regime with the <a href="/tools/mas-licensing-estimator">Licence Estimator</a>.</p>
      <p>Not licensed yet? Many first-time managers launch under a <strong>licensed third-party (host) manager</strong> instead: the host holds the licence and acts as the fund’s manager, and you lead the strategy under an agreement with them. It can cut weeks or months off the timeline while you decide whether to apply for your own licence. Aama.io’s <a href="/emerging-managers">emerging manager launch</a> pairs formation with a licensed host manager from our partner network, KYC and an LP portal.</p>

      <h3>4. Apply for a tax incentive</h3>

      <p>A VCC is a structure, not an exemption. To exempt qualifying fund income from Singapore tax, apply for <strong>Section 13O</strong> (from S$20M AUM) or <strong>13U</strong> (from S$50M). The conditions, headcount, local spend, Singapore investment, differ; we compare them in <a href="/blog/section-13o-vs-13u-singapore">Section 13O vs 13U (2026)</a>.</p>

      <h3>5. Appoint service providers and open accounts</h3>

      <p>You will need a fund administrator (a different role from the manager: see <a href="/blog/fund-management-vs-fund-administration">fund management vs fund administration</a>), a Singapore-based auditor, a company secretary, and bank and custody accounts. Bank account opening is frequently the critical path, start it early. Investor onboarding then runs KYC/AML before first close.</p>

      <h3>The realistic timeline</h3>

      <p>For a first-time manager, expect the licence (~4 months for a VCFM), the structure and the incentive application to overlap. End to end, a realistic plan runs several months, paced by licensing and bank onboarding rather than incorporation, which is fast.</p>

      <h3>After first close, operations begin</h3>

      <p>The launch is the easy part to romanticise; the recurring work is capital calls, NAV, IFRS 9 / SFRS(I) 9 accounting, LP reporting and audit. That is exactly what an operating platform is for, see how IFRS 9 measurement works in practice in <a href="/blog/ifrs-9-sfrs-i-9-fund-accounting">IFRS 9 / SFRS(I) 9 for Funds</a>.</p>

      <p><em>This guide is general information, not legal, tax or regulatory advice. Requirements reflect MAS, ACRA and IRAS rules as understood in 2026, confirm the current position with the relevant authorities and licensed advisers.</em></p>

      <p><strong>Launching in Singapore? <a href="/contact">Talk to our team</a> about running the whole operation, administration, accounting and the LP portal, on aama.io from first close.</strong></p>
    `,
    author: 'Luis Lim',
    authorRole: 'Chief Operations Officer',
    authorImage: '/team/luis.jpeg',
    coverImage: '/fund-types/vc.jpg',
    publishedDate: '2026-06-05',
    readTime: '9 min',
    categories: ['Fund Setup', 'Singapore', 'Emerging Managers']
  },
  {
    id: '21',
    title: 'Singapore Family Office Compliance in 2026: CDR, LBS, UBO Register and VCC Sub-Fund Rules Explained',
    slug: 'singapore-family-office-compliance-cdr-lbs-ubo-vcc',
    excerpt: 'A Section 13O/13U exemption is not won once and forgotten, it is re-earned every year through five ongoing conditions, split across the portfolio desk, the company secretary and the fund accountant. Here is the map of all five, and where to go for the full detail on each.',
    content: `
      <p>Most guidance on Singapore family offices stops at the point of approval, how to qualify for <a href="/blog/section-13o-vs-13u-singapore">Section 13O or 13U</a>, what AUM and headcount you need, which structure to use. Far less is written about what happens after: the five conditions MAS and ACRA expect a family office to keep meeting for the full five-to-ten-year life of the exemption, not just on the day of the application.</p>

      <p>Miss one of these on an ongoing basis and the risk is not a warning letter, it is clawback of the tax exemption itself, retroactively. What makes this genuinely hard is that the five conditions land on different desks: a portfolio and finance problem, a governance and company-secretary problem, and a fund-accounting problem, each tracked in a different system that was never built to talk to the others. This is the map of all five, with a full breakdown of each linked below.</p>

      <h3>The five things MAS and ACRA check after approval</h3>

      <ol>
        <li>The <strong>Capital Deployment Requirement (CDR)</strong>, a minimum share of AUM held in MAS-specified local investments, at all times.</li>
        <li><strong>Local Business Spending (LBS)</strong>: a minimum annual spend on qualifying Singapore-based costs, verified every year.</li>
        <li>A <strong>UBO register</strong> kept current, with any change reported to ACRA within <strong>two business days</strong>.</li>
        <li><strong>VCC sub-fund segregation</strong>: no commingling or cross-liability between sub-funds sharing an umbrella.</li>
        <li>Evidence, on renewal, that the <strong>AUM test, headcount, LBS and CDR</strong> were met throughout the period, not just at the last measurement date.</li>
      </ol>

      <h3>The spend and investment thresholds, CDR and LBS</h3>

      <p>CDR and LBS are both running-total problems: a minimum share of AUM in local investments, and a minimum annual spend on local costs, both drifting all year rather than sitting still until a year-end check. They fail the same way, someone reconciles them once, at renewal, instead of watching the ratio move, and they hit the same desk: whoever owns the portfolio and the P&L. <a href="/blog/singapore-family-office-cdr-lbs-thresholds">Read the full breakdown of CDR and LBS</a>, including why an offshore administrator's invoice never counts toward LBS no matter how legitimate it is.</p>

      <h3>Governance, the UBO register and the 2-business-day ACRA SLA</h3>

      <p>This is the one with no grace period. Any change to who beneficially owns or controls a Singapore-incorporated entity must be reported to ACRA within two business days of the change, not the quarter it was noticed. It is a company-secretary and governance problem, not an accounting one, and it is the requirement most likely to be missed simply because nobody started the clock. <a href="/blog/singapore-family-office-ubo-register-acra-deadline">Read the full breakdown of the UBO register and the ACRA deadline</a>.</p>

      <h3>Structure, VCC sub-fund segregation and the annual renewal pack</h3>

      <p>If your family office runs a <a href="/blog/how-to-set-up-a-vcc-singapore">VCC umbrella with several sub-funds</a>, the regulatory promise is that they carry no cross-liability, but that only holds if the ledger enforces it, not just the paperwork. And whatever CDR, LBS, headcount and AUM evidence you've gathered over the year eventually needs to become a single renewal pack for MAS, per sub-fund if the structure calls for it. Both are fund-accounting problems, and they compound each other at renewal time. <a href="/blog/vcc-sub-fund-segregation-13o-13u-renewal-pack">Read the full breakdown of VCC segregation and the renewal pack</a>.</p>

      <h3>What a missed condition actually costs</h3>

      <p>A CDR ratio that drifts below threshold for a quarter, an LBS shortfall discovered in December, a UBO change filed on day four instead of day two, none of these are hypothetical edge cases for a busy family office running everything across spreadsheets, email and three different advisers. Each is a plausible finding at the next MAS-appointed screening review, and the consequence is not a fine, it is clawback of the exemption that was the entire reason for the structure. aama.io's <a href="/solutions/family-offices">family office platform</a> tracks all five conditions in one place, on top of the fund accounting you already run, so the evidence exists before anyone asks for it.</p>

      <p><em>This guide is general information, not tax, legal or regulatory advice. CDR and LBS thresholds, AUM floors and renewal cadences reflect MAS/IRAS requirements as understood in 2026 and are revised periodically, confirm the current conditions with MAS, ACRA and a licensed tax adviser before relying on them. For the underlying 13O/13U conditions, see <a href="/blog/section-13o-vs-13u-singapore">Section 13O vs 13U (2026)</a>.</em></p>

      <p><strong>Running a Singapore family office under 13O or 13U? <a href="/solutions/family-offices">See how aama.io tracks CDR, LBS, UBO and VCC sub-fund compliance</a> alongside your fund accounting in one platform, or <a href="/contact">book a walkthrough with our team</a> to see it on your own structure.</strong></p>
    `,
    author: 'Luis Lim',
    authorRole: 'Chief Operations Officer',
    authorImage: '/team/luis.jpeg',
    coverImage: '/images/family-office-blog.png',
    publishedDate: '2026-08-06',
    readTime: '6 min',
    categories: ['Family Offices', 'Singapore', 'Compliance']
  },
  {
    id: '22',
    title: 'CDR & LBS: The Two Thresholds Singapore Family Offices Must Track All Year',
    slug: 'singapore-family-office-cdr-lbs-thresholds',
    excerpt: 'The Capital Deployment Requirement and Local Business Spending are the two 13O/13U conditions that move every day the portfolio trades and every month a bill gets paid. Track them once a year and you find out you failed months after it mattered.',
    content: `
      <p>Of the five ongoing conditions behind a Section 13O/13U exemption, two are pure numbers problems that live on a CFO or fund controller's desk: the <strong>Capital Deployment Requirement (CDR)</strong> and <strong>Local Business Spending (LBS)</strong>. Both are minimums measured against a moving target, AUM for CDR, the financial year for LBS, and both are far easier to fail quietly than most family offices expect. This is what each actually requires, where teams get caught out, and what tracking them properly looks like day to day.</p>

      <h3>Capital Deployment Requirement (CDR)</h3>

      <p>Family offices under 13O/13U must keep a minimum share of AUM invested in MAS-specified local investments, Singapore-listed equities, REITs, Qualifying Debt Securities and other designated categories. It is checked at application, but it does not stop being checked afterward: the ratio has to hold up throughout the exemption period, and a portfolio that qualified on day one can drift out of compliance months later purely through ordinary rebalancing, currency moves or a position being sold down.</p>

      <p>The mechanics are more fiddly than they sound. Qualifying-local status has to be tracked independently of asset class, a Singapore REIT and an offshore REIT sit in the same asset-class bucket in most systems, but only one of them counts toward CDR. Get that flag wrong, or fail to update it when a holding changes character, and the ratio you're reporting is wrong without anyone noticing.</p>

      <p><strong>What this looks like on a spreadsheet:</strong> someone has to remember to re-pull the holdings, re-tag qualifying positions, and recalculate the ratio against current AUM, every time the portfolio moves meaningfully, not on a fixed schedule. In practice, that check happens quarterly at best, sometimes only at renewal, which means a breach can sit undetected for months.</p>

      <p><strong>What it looks like on aama.io:</strong> the CDR ratio is live on the fund dashboard, calculated from the security master's qualifying-local flag against current AUM in real time, with an alert the moment the ratio enters a configurable buffer zone above the minimum, so a trade that would push the fund toward breach gets flagged before it settles, not discovered weeks later.</p>

      <h3>Local Business Spending (LBS)</h3>

      <p>Annual qualifying local spend is verified every year, and MAS is specific about what counts: local staff salaries and CPF, office rental, legal/accounting/audit/fund-administration fees, local infrastructure and technology subscriptions, and SGX exchange fees. The complication is that this classification runs parallel to, not instead of, your normal P&L categories, a line item can be "Professional Fees" for financial reporting and separately "Qualifying LBS" for scheme purposes, and standard chart-of-accounts structures don't make that distinction on their own.</p>

      <p>It also matters <em>who</em> gets paid, not just how much. Only fees paid to Singapore-incorporated providers with local staff count toward LBS, an offshore fund administrator's invoice does not qualify no matter how legitimate the service. That means every vendor needs a qualifying-provider attribute sitting behind the expense, not just an amount in a ledger.</p>

      <p><strong>What this looks like on a spreadsheet:</strong> reconstructing twelve months of invoices in November, sorting them into qualifying and non-qualifying, and discovering the shortfall with no time left in the financial year to close the gap.</p>

      <p><strong>What it looks like on aama.io:</strong> LBS-qualifying status is tagged on the vendor master and the chart of accounts at the point an expense is booked, so the running total against the applicable 13O (or 13U) threshold is visible all year, with enough runway to act on a shortfall while the financial year is still open, instead of finding out after it has closed.</p>

      <h3>Why these two get missed together</h3>

      <p>CDR and LBS fail for the same underlying reason: both are continuous conditions that most teams check like periodic ones. A family office with two or three staff, running the books in spreadsheets and reviewing compliance once a quarter if that, is structurally set up to discover a problem after it has already existed for months, which is exactly the gap a MAS-appointed screening review is designed to find.</p>

      <p><em>This guide is general information, not tax or regulatory advice. CDR and LBS thresholds and qualifying categories reflect MAS/IRAS guidance as understood in 2026 and are revised periodically, confirm the current conditions with MAS and a licensed tax adviser. For the other three ongoing conditions, see the <a href="/blog/singapore-family-office-compliance-cdr-lbs-ubo-vcc">full compliance overview</a>, and for the underlying exemption terms, <a href="/blog/section-13o-vs-13u-singapore">Section 13O vs 13U (2026)</a>.</em></p>

      <p><strong>Tracking CDR and LBS by hand? <a href="/solutions/family-offices">See how aama.io keeps both live against your fund accounting</a>, or <a href="/contact">book a walkthrough</a> with your own portfolio and vendor list.</strong></p>
    `,
    author: 'Luis Lim',
    authorRole: 'Chief Operations Officer',
    authorImage: '/team/luis.jpeg',
    coverImage: '/images/family-office-blog.png',
    publishedDate: '2026-08-07',
    readTime: '8 min',
    categories: ['Family Offices', 'Singapore', 'Compliance']
  },
  {
    id: '23',
    title: 'The UBO Register & the 2-Business-Day ACRA Deadline: What Singapore Family Offices Miss',
    slug: 'singapore-family-office-ubo-register-acra-deadline',
    excerpt: 'Every other 13O/13U condition gives you a quarter or a year to sort it out. The UBO register gives you two business days from the moment a beneficial owner changes, and most family offices only find out about the deadline after they have already missed it.',
    content: `
      <p>Four of the five ongoing conditions behind a Section 13O/13U exemption are measured over a quarter, a year, or the life of the exemption. One is not. The <strong>UBO register</strong>, the record of who beneficially owns or controls a Singapore-incorporated entity, has to be kept current, and any change has to be reported to ACRA within <strong>two business days</strong>. Not two weeks. Not the next filing cycle. Two business days from the moment the underlying fact changes.</p>

      <h3>What the UBO register actually tracks</h3>

      <p>For every fund entity, the register holds each natural person with meaningful ownership or control: the percentage held, the nature of that control (direct shareholding, voting rights, the ability to appoint directors), the date they became a UBO, and the date any of that ceased. It has to reflect <em>natural persons</em>, tracing through holding companies and trusts to the individuals who ultimately control them, not stopping at the first corporate layer.</p>

      <h3>Why family offices trip on this more than most entities</h3>

      <p>A family office's ownership structure changes more often than a typical operating company's. A trust gets restructured across a generation. A family member is added to, or removed from, a holding vehicle. Voting control shifts as part of succession planning. Each of these is a UBO change, and each one starts a two-business-day clock the moment it happens, whether or not anyone has told the compliance team yet.</p>

      <p>That last part is the actual failure mode. The deadline does not start when someone gets around to updating the register, it starts when the underlying fact changes. If the family's lawyer executes a trust amendment on a Tuesday and nobody logs it until the following Monday, the filing is already late, and there is no batching this at quarter-end to catch up.</p>

      <h3>What "meeting the SLA" actually requires</h3>

      <p>It is not enough to have filed on time, you need to be able to <em>show</em> you filed on time if a MAS-appointed screening provider or auditor asks. That means three things working together:</p>

      <ul>
        <li>A change-detection trigger the instant a UBO record is edited, not a manual reminder someone has to remember to set.</li>
        <li>Escalating reminders before the deadline, early enough that a missed notification on day one doesn't become a missed filing on day two.</li>
        <li>A filing log recording what was submitted, when, and by whom, an audit trail, not a to-do list that gets deleted once the task is "done."</li>
      </ul>

      <p><strong>What this looks like without a system for it:</strong> the UBO register lives in a spreadsheet or a company secretary's inbox, changes get logged whenever someone remembers, and the two-day SLA is met by luck as often as by process. There is usually no record of exactly when the underlying change happened versus when it was filed, which is precisely the gap an auditor will probe.</p>

      <p><strong>What this looks like on aama.io:</strong> editing a UBO record starts a visible countdown on a compliance task dashboard immediately, with reminders at defined intervals before the two-day deadline, and every filing logged with what was submitted, when, and by whom, evidence generated as a byproduct of doing the filing, not reconstructed afterward from memory. Access to edit the register is role-based, so only authorized compliance or admin users can trigger a change in the first place, with full edit history retained.</p>

      <h3>Why this is the requirement most worth automating first</h3>

      <p>CDR and LBS give you room to course-correct within a quarter or a year. The UBO/ACRA SLA gives you two days, with no equivalent buffer, which makes it the single condition where a manual process is most likely to produce an outright breach rather than a slow drift. If a family office automates only one of the five conditions first, this is usually the one with the shortest fuse.</p>

      <p><em>This guide is general information, not legal or regulatory advice. Confirm current ACRA filing obligations and timelines with your corporate secretary and legal adviser. For the other four ongoing conditions, see the <a href="/blog/singapore-family-office-compliance-cdr-lbs-ubo-vcc">full compliance overview</a>.</em></p>

      <p><strong>Relying on someone remembering to update the UBO register? <a href="/solutions/family-offices">See how aama.io starts the ACRA countdown automatically</a>, or <a href="/contact">talk to our team</a> about your entity structure.</strong></p>
    `,
    author: 'Luis Lim',
    authorRole: 'Chief Operations Officer',
    authorImage: '/team/luis.jpeg',
    coverImage: '/images/family-office-blog.png',
    publishedDate: '2026-08-08',
    readTime: '7 min',
    categories: ['Family Offices', 'Singapore', 'Compliance']
  },
  {
    id: '24',
    title: 'VCC Sub-Fund Segregation & the 13O/13U Annual Renewal Pack',
    slug: 'vcc-sub-fund-segregation-13o-13u-renewal-pack',
    excerpt: 'A VCC umbrella promises sub-funds with no cross-liability, a promise your ledger has to enforce, not just your legal documents. And whatever evidence you gather over the year eventually has to become one renewal pack per fund, or per sub-fund, for MAS. Two fund-accounting problems that compound at renewal time.',
    content: `
      <p>The last two ongoing conditions behind a Section 13O/13U exemption sit squarely on a fund accountant's desk rather than a portfolio manager's or a company secretary's: keeping <strong>VCC sub-funds legally segregated</strong> in the books, and assembling the <strong>annual renewal pack</strong> that proves everything held up over the period. They are separate problems, but they compound each other, a segregation failure discovered at renewal is far more expensive to unwind than one caught the week it happened.</p>

      <h3>What VCC sub-fund segregation actually requires</h3>

      <p>Most Singapore family offices run their structure through a <a href="/blog/how-to-set-up-a-vcc-singapore">VCC umbrella with multiple sub-funds</a>, often with different 13O or 13U elections per sub-fund. The entire regulatory value of that structure rests on one guarantee: sub-funds carry no cross-liability. One sub-fund's creditors cannot reach another sub-fund's assets, but only if the accounting actually enforces that separation, not just the constitutive documents.</p>

      <p>That means each sub-fund needs its own general ledger, its own trial balance, and its own financial statements, not a shared chart of accounts with a sub-fund "tag" attached to each line. A tag is a UI convention that a mis-keyed entry can silently violate. Real segregation means the system refuses to let a transaction, journal entry or allocation reference more than one sub-fund in the first place, validation at the schema level, not a rule someone is supposed to remember.</p>

      <p><strong>What this looks like without hard enforcement:</strong> a shared ledger with sub-fund tags, where a mis-tagged expense or a rushed month-end entry commingles two sub-funds' books without anyone noticing until an auditor pulls the trial balance apart and asks why an entry touches two entities that are supposed to have no relationship to each other.</p>

      <p><strong>What this looks like on aama.io:</strong> each sub-fund gets an independent ledger, trial balance and set of financial statements, with cross-sub-fund postings blocked before they can be saved, not caught in review after the fact. An umbrella-level roll-up is still available for the family's overall position, but it is clearly labelled as a consolidated view, not a legal consolidation, so nobody mistakes a reporting convenience for something the structure was deliberately built to avoid.</p>

      <h3>The annual renewal pack</h3>

      <p>13O runs on a five-year renewal cycle and 13U on ten (confirm the current cadence with MAS, as scheme terms are revised from time to time). At renewal, you are not just reporting your current state, you have to evidence that the AUM test, investment-professional headcount, LBS and CDR were met <em>throughout</em> the period, at each required measurement point, for every fund and every sub-fund with its own election.</p>

      <p><strong>What this looks like assembled by hand:</strong> pulling twelve (or sixty) months of AUM snapshots, LBS ledgers and CDR calculations out of spreadsheets and email threads, per sub-fund, and hoping nothing was missed or inconsistently recorded along the way, the kind of reconstruction project that turns a routine renewal into weeks of billable adviser time.</p>

      <p><strong>What this looks like on aama.io:</strong> because CDR and LBS are tracked continuously rather than assembled at year-end, the renewal pack is a byproduct of normal operations rather than a special project, one click pulls together AUM test results, CDR ratio history and LBS accumulation, per sub-fund where structures require it, into an exportable PDF and Excel package ready to hand to your tax or fund administration adviser, with an archive of prior years' packs for the full exemption period.</p>

      <h3>Why these two are worth solving together</h3>

      <p>A renewal pack assembled from a shared ledger with soft sub-fund tags carries the risk that the underlying numbers are wrong before you even start compiling them, you can't evidence a sub-fund's CDR or LBS position cleanly if its transactions were never cleanly separated from its umbrella siblings in the first place. Fixing segregation after years of shared-ledger history is a real remediation project. Building it in from the first sub-fund is not.</p>

      <p><em>This guide is general information, not accounting, tax or regulatory advice. Renewal cadences and evidentiary requirements reflect MAS guidance as understood in 2026 and are revised periodically, confirm the current position with MAS and a licensed adviser. For the other three ongoing conditions, see the <a href="/blog/singapore-family-office-compliance-cdr-lbs-ubo-vcc">full compliance overview</a>.</em></p>

      <p><strong>Running a VCC umbrella with several sub-funds? <a href="/solutions/family-offices">See how aama.io enforces sub-fund segregation and assembles the renewal pack</a> automatically, or <a href="/contact">talk to our team</a> about your structure.</strong></p>
    `,
    author: 'Prashant Chaulagain',
    authorRole: 'Chief Technology Officer',
    authorImage: '/team/prashant.png',
    coverImage: '/images/family-office-blog.png',
    publishedDate: '2026-08-09',
    readTime: '8 min',
    categories: ['Family Offices', 'Singapore', 'VCC']
  },
  {
    id: '25',
    title: 'The Swiss Army Knife of Venture: Why VCs and Founders Use SPVs',
    slug: 'why-vcs-founders-use-spvs',
    excerpt: 'An SPV isn’t a smaller fund, it’s a different instrument entirely: one deal, one cap table, one set of economics. Here is why VCs reach for one instead of the main fund, what it actually costs, and what an LP is signing up for when they commit.',
    content: `
      <p>Ask a VC why they are running a deal through a separate vehicle instead of the fund, and the answer is almost never "because it's trendy." An SPV solves a specific, recurring problem: the fund's structure does not fit this particular check.</p>

      <h3>A single-asset fund, not a smaller one</h3>

      <p>A traditional venture fund is a blind pool, LPs commit capital before knowing which companies it will back, and the manager allocates across a portfolio over several years. An SPV inverts that: it exists to hold <strong>one specific company</strong>. Investors see the asset before they commit a dollar. Same wrapper mechanics, capital calls, a cap table, distributions, reporting, built around a single line item instead of twenty or thirty.</p>

      <h3>Why VCs reach for one instead of the fund</h3>

      <p>Three situations come up constantly:</p>

      <ul>
        <li><strong>The fund's reserves are spent.</strong> A breakout portfolio company raises again, the fund's follow-on reserve is already allocated elsewhere, and the manager still wants in, an SPV lets existing and new LPs fund the check without touching the fund itself.</li>
        <li><strong>The deal sits outside the fund's mandate.</strong> High conviction on a company that does not fit the fund's stage, sector or geography thesis. Rather than stretch the fund's mandate, the check goes through its own vehicle.</li>
        <li><strong>Ownership limits inside the fund.</strong> Funds often cap how much of a single company one vehicle can hold. An SPV lets a manager go further into a winner without breaching that limit at the fund level.</li>
      </ul>

      <h3>What it costs, and who it is cheap for</h3>

      <p>SPV economics are lighter than a full fund, though terms vary deal to deal. Rather than an annual management fee, most SPVs run on a one-time <strong>expense reserve</strong> that covers legal, administration and banking costs for the vehicle's life. Carry is commonly in the mid-to-high teens, and a hurdle rate, often around 8%, is increasingly standard practice before the lead participates in the upside. For LPs, that combination often means lower or no management fee and direct, transparent exposure to one company, instead of a blended position inside a multi-asset fund.</p>

      <h3>What an LP is actually signing up for</h3>

      <p>The same structure that makes SPVs attractive also concentrates the risk. Before committing, it is worth being explicit about four things:</p>

      <ul>
        <li><strong>No diversification.</strong> This is a single bet. If the company fails, the vehicle returns nothing, there is no portfolio-level averaging to soften it.</li>
        <li><strong>Information asymmetry.</strong> Private companies rarely owe SPV investors the reporting rights a lead investor gets. Ask up front what updates, if any, you will actually receive, many LPs end up holding a position at cost until the company has an exit or a markdown event.</li>
        <li><strong>What is the manager's conviction actually built on?</strong> There is a real difference between a lead who has diligenced the company directly and one riding market interest in a hot round. Ask what they know that isn't in the deck.</li>
        <li><strong>Operational expectations.</strong> How fast does capital need to move once you commit? Is there one capital call or several? What does reporting look like for the life of the vehicle? A well-run SPV answers these before you wire funds, not after.</li>
      </ul>

      <h3>The other side of the table: founders</h3>

      <p>SPVs are not only a VC tool. A founder juggling a dozen angels, an advisor and a few friends-and-family checks can route all of them through a single vehicle instead of a dozen lines on the cap table. The company sees one entity; the SPV lead handles the individual relationships, KYC and reporting behind it.</p>

      <h3>Where the mechanism breaks down</h3>

      <p>The vehicle itself is simple. Running several of them is where spreadsheets stop being adequate, tracking commitments and capital calls, calculating lead carry correctly against the actual proceeds, producing a capital account statement per member, and keeping KYC and subscription documents somewhere other than an inbox. That is fund administration, scaled down to one asset per vehicle rather than removed.</p>

      <p><strong><a href="/solutions/spv-syndicates">See how aama.io administers SPVs and syndicates</a></strong>, vehicle setup, member onboarding, carry automation and IFRS-ready accounting on the same engine that runs multi-asset funds. For the administrative side of running one well, see the companion piece: <a href="/blog/spv-administration-best-practices">SPV Administration: Best Practices for Setting Up and Managing a Single-Asset Vehicle</a>, or the deeper series on <a href="/blog/spv-administration-problems">the 7 problems every SPV manager hits</a> and <a href="/blog/how-to-fix-spv-administration">how to fix them</a>.</p>

      <p><em>This article is general information about how SPVs are commonly structured, not investment, legal or tax advice. Fee structures, carry and hurdle terms vary by deal and jurisdiction, confirm the terms of any specific vehicle with its lead and your own advisers before committing capital.</em></p>

      <p><strong>Running SPVs or a syndicate today? <a href="/contact">Talk to our team</a> about moving the administration onto aama.io.</strong></p>
    `,
    author: 'Luis Lim',
    authorRole: 'Chief Operations Officer',
    authorImage: '/team/luis.jpeg',
    coverImage: '/fund-types/vc.jpg',
    publishedDate: '2026-09-03',
    readTime: '7 min',
    categories: ['SPVs', 'Venture Capital', 'Fund Structures']
  },
  {
    id: '26',
    title: 'SPV Administration: Best Practices for Setting Up and Managing a Single-Asset Vehicle',
    slug: 'spv-administration-best-practices',
    excerpt: 'The deal terms are the easy part. Raising the full amount you promised a founder, handling an oversubscribed round without a refund headache, and producing a member’s tax statement a year later, that is where SPVs are actually won or lost.',
    content: `
      <p>An SPV is easy to promise a founder and hard to run well. The mechanics that separate a clean vehicle from a painful one are rarely the deal terms, they are the raise, the allocation and the reporting that follow.</p>

      <h3>Getting the vehicle right from day one</h3>

      <p>Entity structure depends on where you and your investors sit. A US-based SPV commonly forms as an LLC, relies on a Form D exemption with the SEC, and has to clear state-level "Blue Sky" filings in every state where an investor is resident. A Singapore or wider-APAC vehicle more often sits as a private company limited by shares, or as a sub-fund under a VCC umbrella if it is part of a larger manager's structure, each with its own MAS or ACRA-facing considerations. The details differ by jurisdiction; get local counsel regardless. What travels across all of them is the same principle: decide the entity and the ledger structure together, not the entity first and the accounting as an afterthought.</p>

      <h3>Avoiding the chicken-and-egg raise</h3>

      <p>The single biggest risk in getting an SPV off the ground is promising a founder an allocation you then cannot fill. Two habits reduce that risk: set a clear minimum and maximum for the round before you start soliciting commitments, and secure one committed <strong>anchor LP</strong> early. An anchor does two things at once, it covers a meaningful share of the target and gives every LP after them real evidence the round is happening, rather than a lead asking them to be first.</p>

      <h3>What to do when a deal is oversubscribed</h3>

      <p>A hot deal creates its own problem: more commitments than the round has room for. Prorating everyone down and wiring back small refund amounts is the default response, and it is a genuine administrative drag for very little benefit to anyone. A cleaner pattern is keeping one reliable LP "in reserve," willing to flex their ticket up or down, so the lead has room to absorb the difference without touching every other member's allocation.</p>

      <h3>Reporting: the difference between an SPV LPs trust and one they tolerate</h3>

      <p>Because an SPV holds one asset, it is tempting to treat it more informally than a fund, fewer updates, looser records, reporting only when something happens. That instinct works against the lead. With no portfolio-level averaging to fall back on, a single missed update or a wrong number in a member's capital account statement is far more visible than the same mistake buried in a twenty-company fund. Send regular updates even when there is nothing to report beyond "no change," keep an accurate capital account per member, and get local tax documentation right for wherever your members actually sit, a K-1 in the US, or the jurisdiction-appropriate equivalent elsewhere. A reliable administrator matters <em>more</em> on a single-asset vehicle, not less.</p>

      <h3>Manual administration does not survive your second SPV</h3>

      <p>Subscription documents as PDFs passed around by email. A cap table in a spreadsheet. Carry and distribution math recalculated by hand for every close. All of this is survivable for one vehicle. It stops being survivable at three or four, run in parallel, each with its own commitments, capital calls and reporting calendar. The operational answer the industry has largely converged on is the same one fund administration reached years earlier: move subscription, KYC, cap table and accounting onto one system per vehicle instead of a folder of documents per deal.</p>

      <p>That is the gap <a href="/solutions/spv-syndicates">aama.io's SPV &amp; syndicate administration</a> is built to close, templated vehicle setup with subscription documents and e-signatures, KYC/AML on every member, automated lead carry and deal-fee calculation, and NAV, a general ledger and IFRS-ready statements behind every vehicle, whether you are running one SPV or fifty from the same dashboard.</p>

      <p>For why managers and LPs reach for an SPV in the first place, see the companion piece: <a href="/blog/why-vcs-founders-use-spvs">The Swiss Army Knife of Venture</a>. For the problems that show up once the vehicle is running, and how to fix them, see <a href="/blog/spv-administration-problems">7 SPV Administration Problems Every Manager Hits</a>.</p>

      <p><em>This article is general information about common SPV administrative practice, not legal or tax advice. Entity choice, securities filings and tax documentation requirements vary by jurisdiction and change over time, confirm the current position with qualified local counsel before setting up a vehicle.</em></p>

      <p><strong>Managing more than one SPV already? <a href="/contact">Talk to our team</a> about consolidating them onto aama.io.</strong></p>
    `,
    author: 'Luis Lim',
    authorRole: 'Chief Operations Officer',
    authorImage: '/team/luis.jpeg',
    coverImage: '/images/capital-call.png',
    publishedDate: '2026-09-05',
    readTime: '8 min',
    categories: ['SPVs', 'Fund Administration', 'Operations']
  },
  {
    id: '27',
    title: '7 SPV Administration Problems Every Manager Hits',
    slug: 'spv-administration-problems',
    excerpt: 'Late K-1s, stacked fees, LPs who can’t see what they own. The 7 SPV administration problems managers face, why they happen, and what to watch for.',
    content: `
      <p>It’s 11pm on a Tuesday. An investor in your SPV has emailed for the third time. They want their capital account, and they’re asking why the fee looked bigger than they expected. You open a spreadsheet called “SPV_final_v3” and hope it’s the right version.</p>

      <p>If that feels familiar, you’re not disorganized. SPVs are simply harder to run than they look. You raised money for one deal, which sounds small, but the paperwork behind it is the same paperwork a fund needs. Here are the seven problems, one at a time.</p>

      <h3>What is SPV administration, really?</h3>

      <p>An SPV (special purpose vehicle) is a company or partnership set up to hold one investment, usually so a group of investors can pool money into a single deal. SPV administration is everything that keeps that vehicle running properly: checking and onboarding investors, collecting subscriptions, issuing capital calls, keeping the books, reporting to investors, filing tax returns, and distributing proceeds at exit.</p>

      <p>The GP still makes the investment decisions. Administration is what lets everyone trust the numbers afterward.</p>

      <h3>1. Why are my K-1s always late?</h3>

      <p>If you run a US-structured SPV, tax season is where the stress peaks. LPs start emailing early, some asking for K-1s by early March. You ask your tax provider for a timeline and get a spreadsheet of estimated dates. One LP has called their own accountant, who has now called you.</p>

      <p>The delay often comes from how the work is organized. Administration happens in one place, tax preparation in another, and the data moves between them in a year-end export. Errors in how carry, expenses or distributions are allocated lead to expensive amended filings. It isn’t your fault, but it is your problem.</p>

      <h3>2. Why can’t my investors see what they actually own?</h3>

      <p>This one has become the loudest concern in the market. When SPVs sit inside other SPVs, the investor at the bottom can lose track of their real position. Around a recent mega-IPO, some investors who backed the company through SPVs still didn’t know how many shares they were entitled to, or whether they’d get any.</p>

      <p>That’s a different problem from illiquidity. The share count, the effective price paid after layered fees, and the carry hurdle can stay undefined until a liquidity event years away. To be fair, this is a problem with how some structures are built, not with SPVs in general, company-approved, transparent vehicles don’t have it.</p>

      <h3>3. Why do SPV fees feel so confusing?</h3>

      <p>Fees themselves aren’t the complaint. Surprises are. Most SPVs charge some kind of fee, and recurring management fees are becoming more common as competition heats up. Fees hit smaller investors hardest, while managers often waive them for existing LPs they invite to co-invest.</p>

      <p>When an LP can’t trace their return from gross to net, they assume the worst. Even honest managers pay for that.</p>

      <h3>4. Why does everything live in spreadsheets?</h3>

      <p>Because spreadsheets are free, familiar and flexible, right up until they aren’t. A 2026 survey found <strong>66%</strong> of fund accounting respondents still name time-consuming reporting and manual data entry as top pain points, and <strong>45%</strong> say their CRM, fundraising and reporting systems don’t integrate. Version control breaks, a formula gets overwritten, and someone re-keys the same wire amount three times.</p>

      <p>Everyone is excited about AI, but automation can only be as good as the data underneath it.</p>

      <h3>5. Why are LPs asking for so much more reporting?</h3>

      <p>Because their own investors are asking them. LPs now ask harder questions about gross-to-net spread, DPI and cash flow history. Roughly three in four want performance data daily or on demand. Institutions want it their way too: <strong>86%</strong> of respondents in one survey saw more LP requests for bespoke SPV arrangements in the past year, with sovereign wealth funds the most likely to ask. A quarterly PDF used to be enough. Now it’s a starting point.</p>

      <h3>6. Why is the admin agreement so vague?</h3>

      <p>Most SPV managers sign an administration agreement quickly, because the deal is waiting. The gaps only show later. What does “closed” mean: documents in, money in, or wire out? Who prepares the tax return? Who owns the cap table file if you switch providers? Good guidance says to write the agreement around events, not vibes. Common red flags when choosing a provider: slow support, contracts with unseen fees, weak experience with liquidity events, and clunky investor portals.</p>

      <h3>7. Why do setup mistakes haunt me two years later?</h3>

      <p>The choices you make in the first week are the hardest to undo. Common pitfalls include the wrong jurisdiction, ignored tax implications, poorly defined governance, weak investor onboarding, and underestimating administrative complexity. KYC, AML, sanctions screening and investor disclosures are now table stakes even for a one-off SPV. In Singapore, add VCC and MAS considerations, getting them wrong early costs far more than getting good advice does.</p>

      <h3>Which of these are you living with right now?</h3>

      <table>
        <thead>
          <tr><th>#</th><th>Problem</th><th>The feeling</th></tr>
        </thead>
        <tbody>
          <tr><td>1</td><td>Late K-1s</td><td>“Why is tax season my personal crisis?”</td></tr>
          <tr><td>2</td><td>Unverifiable holdings</td><td>“Do we even hold those shares?”</td></tr>
          <tr><td>3</td><td>Fee confusion</td><td>“Why is my LP upset about the numbers?”</td></tr>
          <tr><td>4</td><td>Spreadsheet sprawl</td><td>“Which file is the right one?”</td></tr>
          <tr><td>5</td><td>Reporting demands</td><td>“Another custom report?”</td></tr>
          <tr><td>6</td><td>Vague admin scope</td><td>“Wait, whose job was that?”</td></tr>
          <tr><td>7</td><td>Setup mistakes</td><td>“We should have set this up differently.”</td></tr>
        </tbody>
      </table>

      <p>Next in this series: <a href="/blog/how-to-fix-spv-administration">how to fix each one</a>.</p>

      <p><em>This article is general information about common SPV administration issues, not legal or tax advice. Confirm entity, tax and regulatory specifics with qualified counsel for your jurisdiction.</em></p>

      <p><strong>Living with a few of these right now? <a href="/solutions/spv-syndicates">See how aama.io administers SPVs and syndicates</a>, or <a href="/contact">talk to our team</a> about your structure.</strong></p>
    `,
    faqs: [
      { q: 'What does an SPV administrator do?', a: 'An SPV administrator handles investor onboarding and KYC, capital calls, bookkeeping, investor reporting, tax filing support and distributions across the vehicle’s life.' },
      { q: 'How much does SPV administration cost?', a: 'It varies by structure, jurisdiction and provider. Ask specifically about setup fees, recurring fees, tax preparation and wind-down costs, since these are often quoted separately.' },
      { q: 'Are SPVs risky?', a: 'The structure itself is well established. The risk usually sits in layered structures, undisclosed fees and unclear ownership, so transparency about those matters most.' },
      { q: 'Do I need a fund administrator for an SPV?', a: 'Some institutional LPs require an independent administrator for governance reasons. For SPVs raised from individual accredited investors, it’s often a choice, but the work still has to be done by someone.' },
    ],
    author: 'Sunil Chaulagain',
    authorRole: 'Chief Executive Officer',
    authorImage: '/team/sunil.jpeg',
    coverImage: '/images/settings.png',
    publishedDate: '2026-09-16',
    readTime: '9 min',
    categories: ['SPVs', 'Fund Administration', 'Operations']
  },
  {
    id: '28',
    title: 'How to Fix SPV Administration: A Practical Playbook',
    slug: 'how-to-fix-spv-administration',
    excerpt: 'A step-by-step fix for the 7 biggest SPV administration problems, with questions to ask any provider and how aama.io handles each one.',
    content: `
      <p>In our <a href="/blog/spv-administration-problems">last post</a> we listed seven problems SPV managers keep running into. Here’s the good news: they’re more connected than they look. Fix the foundation and most of them get easier at once.</p>

      <p><em>One honest note first: aama.io is software. We are not a licensed fund administrator, and we don’t give legal or tax advice. We help you run the operational side cleanly, structuring and tax decisions should go to qualified professionals, and we work with partners for that.</em></p>

      <h3>How do I get K-1s and tax reporting out on time?</h3>

      <p>Put administration and tax on the same data. When the preparer works from the live ledger, capital calls and distributions, instead of a year-end export, the slow handoff goes away. A large part of the K-1 timeline problem is structural, and it disappears when both run on the same platform.</p>

      <p><strong>Ask any provider:</strong> Who prepares the 1065/K-1? By what date do you deliver? What happens if an LP misses a data request?</p>

      <p><strong>How aama.io helps:</strong> Every capital call, distribution and expense is recorded once, in one ledger. For US structures we pair that with a qualified US tax preparer who signs off on software-assisted work. For Singapore vehicles, the same ledger feeds SFRS(I) 9 financial reporting.</p>

      <h3>How do I show investors what they really own?</h3>

      <p>Give every LP a clear view of their position: their capital account, their share of the vehicle, and evidence behind it. For layered structures, ask for proof that the underlying shares exist and how many each investor’s money represents.</p>

      <p><strong>Ask any provider:</strong> Can my LPs see their position, and how current is it? Can you show cost after fees?</p>

      <p><strong>How aama.io helps:</strong> Each investor gets a portal with their own capital account, contributions and distributions. We’re building toward fuller look-through views for layered structures, including supporting evidence and fee-inclusive cost per unit.</p>

      <h3>How do I make fees easy to understand?</h3>

      <p>Show fees like a receipt. Give each LP a statement that walks from gross return to net: management fee, carry, expenses, and what’s left. When people can trace every dollar, trust goes up even if fees stay the same.</p>

      <p><strong>How aama.io helps:</strong> Our distribution engine calculates waterfalls, and we’re extending that into a per-LP gross-to-net view in the portal. Our free <a href="/tools/waterfall">Distribution Waterfall Calculator</a> lets you test a structure before you raise.</p>

      <h3>How do I get out of spreadsheets?</h3>

      <p>Move the whole lifecycle into one system: onboarding, KYC, subscriptions, capital calls, distributions, accounting, investor portal and deal pipeline. It matters less which tool you pick than that everything shares one record.</p>

      <p><strong>How aama.io helps:</strong> That’s the core of the platform. Document extraction and reconciliation agents also cut manual entry, and every number keeps an audit trail so you can see where it came from. We use AI to save you typing, we don’t ask you to trust it blindly.</p>

      <h3>How do I keep up with LP reporting demands?</h3>

      <p>Build reports from clean data, then let LPs pull them when they want. On-demand access replaces the quarterly scramble. For institutional LPs with special needs, a flexible setup beats one-off manual reports every time.</p>

      <p><strong>How aama.io helps:</strong> Investors see their statements and documents in the portal, and SFRS(I) 9 reporting comes from the same books. Our team configures each vehicle at the start, so custom structures are handled upfront, not patched later.</p>

      <h3>How do I write an admin agreement that doesn’t cause fights?</h3>

      <p>Write it around events and named owners. Define what “closed” means, who approves invoices, who prepares tax, who calculates the exit distribution, and who owns the data if you leave. Insist on full data export.</p>

      <p><strong>How aama.io helps:</strong> Our model is self-service with clear roles, we deploy and configure, you operate day to day. We’ll spell out that split in writing, and your data stays exportable.</p>

      <h3>How do I avoid setup mistakes?</h3>

      <p>Slow down at the start. Choose the jurisdiction with advice, define governance before you raise, and run KYC and AML at onboarding, not at the last minute. Ask a lawyer and tax adviser about the parts that matter, especially VCC and MAS questions in Singapore.</p>

      <p><strong>How aama.io helps:</strong> KYC and AML screening run through Sumsub during investor onboarding. Our <a href="/solutions/spv-syndicates">SPV solution</a> covers formation through wind-down workflows, and we introduce legal and tax partners for structuring questions.</p>

      <h3>The whole map on one page</h3>

      <table>
        <thead>
          <tr><th>Problem</th><th>The fix</th><th>How aama.io supports it</th></tr>
        </thead>
        <tbody>
          <tr><td>Late K-1s</td><td>Admin and tax on one dataset</td><td>Single ledger, sign-off by a qualified preparer, SFRS(I) 9 from the same books</td></tr>
          <tr><td>Unverifiable holdings</td><td>Position views with evidence</td><td>Investor portal; look-through in development</td></tr>
          <tr><td>Fee confusion</td><td>Gross-to-net statements</td><td>Waterfall engine and calculator</td></tr>
          <tr><td>Spreadsheets</td><td>One connected record</td><td>End-to-end platform, audit trail</td></tr>
          <tr><td>Reporting demands</td><td>Clean data, on-demand access</td><td>Portal, configurable vehicles</td></tr>
          <tr><td>Vague agreements</td><td>Events and named owners</td><td>Clear roles, data export</td></tr>
          <tr><td>Setup mistakes</td><td>Advice first, KYC at onboarding</td><td>Sumsub KYC/AML, partner network</td></tr>
        </tbody>
      </table>

      <p>Next in this series: <a href="/blog/future-of-spv-administration">where SPV administration is heading</a>.</p>

      <p><strong>Ready to get off spreadsheets? <a href="/solutions/spv-syndicates">See aama.io’s SPV administration</a>, or <a href="/contact">talk to our team</a> about your setup.</strong></p>
    `,
    faqs: [
      { q: 'What is SPV management software?', a: 'It’s a platform that handles investor onboarding, KYC, capital calls, accounting, reporting and distributions for special purpose vehicles in one place.' },
      { q: 'What should I ask before choosing an SPV administrator?', a: 'Ask what counts as “closed,” who prepares tax and when, whether you can export all your data, which fees are recurring, and how LPs view their positions.' },
      { q: 'Can software replace a fund administrator?', a: 'Software covers the operational work well. Where an LP or regulator requires a licensed independent administrator, you’ll still need one, so check your investors’ requirements first.' },
      { q: 'Does aama.io support SFRS(I) 9 reporting?', a: 'Yes. The accounting module is built around SFRS(I) 9, with pricing and FX sources and an audit trail.' },
    ],
    author: 'Sunil Chaulagain',
    authorRole: 'Chief Executive Officer',
    authorImage: '/team/sunil.jpeg',
    coverImage: '/images/share-class.png',
    publishedDate: '2026-09-18',
    readTime: '9 min',
    categories: ['SPVs', 'Fund Administration', 'Operations']
  },
  {
    id: '29',
    title: 'The Future of SPV Administration: What LPs Will Expect',
    slug: 'future-of-spv-administration',
    excerpt: 'Look-through visibility, AI you can audit, on-demand reporting and Asia-first structures. Where SPV administration is heading and how to prepare.',
    content: `
      <p>Some of what follows is already possible. Some is where we believe the market is heading, and where we’re focusing at aama.io: we’ve marked which is which. This is the third post in a series; the first covered <a href="/blog/spv-administration-problems">the seven problems</a> and the second covered <a href="/blog/how-to-fix-spv-administration">how to fix them</a>.</p>

      <h3>Will investors soon see through every layer of an SPV?</h3>

      <p>We think so. The pressure is coming from every direction. Large issuers are pushing back on unauthorized, fee-heavy vehicles. The message is simple: know who’s behind the vehicle. Expect LPs to ask for the underlying share count, effective price after fees, and evidence the shares exist.</p>

      <p><strong>Our direction:</strong> look-through views inside the LP portal.</p>

      <h3>Will fees become as readable as a receipt?</h3>

      <p>They should. A per-investor statement showing gross return, management fee, carry, expenses and net return, generated automatically, will move from “nice to have” to “expected.” Transparent fees earn more trust than cheap ones.</p>

      <p><strong>Our direction:</strong> gross-to-net statements built from the same waterfall engine that calculates distributions.</p>

      <h3>Will tax stop being a year-end scramble?</h3>

      <p>It can. As administration and tax preparation share one live dataset, preparation starts earlier and handoffs shrink.</p>

      <p><strong>Our direction:</strong> tax-ready data from day one, reviewed by a qualified preparer, so K-1 season, and Singapore audit season, stops surprising you.</p>

      <h3>Will spreadsheets finally disappear?</h3>

      <p>For most SPVs, yes, though the change will be gradual. Spreadsheets fade once one connected record holds investors, cash, books and reports. And the AI that helps will need to be <strong>auditable</strong>: LPs increasingly want managers to show that technology improves speed, transparency, customization and infrastructure, not just lead with an AI copilot.</p>

      <p>Our rule for AI is simple: a human can always see what it did and why. If it can’t be traced, it shouldn’t touch the books.</p>

      <h3>Will LPs get reports on demand?</h3>

      <p>More and more, and in their format, not yours. Roughly three in four LPs want performance data daily or on demand. Expect self-service dashboards and exports shaped around each institution’s mandate.</p>

      <p><strong>Our direction:</strong> configurable reporting on top of clean data, so a custom request stops meaning a custom project.</p>

      <h3>Will admin agreements get clearer?</h3>

      <p>They’ll have to. Data portability and named responsibilities are becoming reasons to choose a provider. We expect “can I take my data with me?” to be asked at the first meeting.</p>

      <p><strong>Our direction:</strong> plain-language responsibility splits and full export as standard.</p>

      <h3>What about tokenized SPVs and new structures?</h3>

      <p>Vendors are already promoting tokenized SPVs, fully automated formation and management, global investor participation and integrated fund administration. We’re watching, without rushing. New wrappers only help if the compliance, accounting and investor reporting behind them work, structure is the easy part, operations decide whether it holds up.</p>

      <h3>Why does Asia matter here?</h3>

      <p>Singapore’s VCC keeps growing, one consultancy estimate put it at roughly 1,300 VCCs hosting more than 2,400 sub-funds by early 2026, with family offices pairing tax incentives with VCC umbrellas. The same estimate noted that India and Indonesia continue to scrutinize the substance of VCC sub-funds claiming treaty benefits. That means multi-currency books, sub-fund separation and clear evidence trails matter more here than in most markets. We’re building for that first, not last.</p>

      <h3>How can I prepare today?</h3>

      <ol>
        <li>Put every investor, transaction and document into one system.</li>
        <li>Ask any provider the questions from <a href="/blog/how-to-fix-spv-administration">our last post</a>.</li>
        <li>Give LPs a portal instead of a PDF.</li>
        <li>Write your fee story down before an LP asks for it.</li>
        <li>Choose advice before structure, not after.</li>
      </ol>

      <p><em>This article reflects our current product direction as of publication and general market observation, not a commitment or timeline for specific features, and not legal, tax or investment advice.</em></p>

      <p>Two concrete steps already on the platform: a <a href="/blog/true-syndicates-vs-invite-links">true syndicate roster</a> (roles, allocations, invite-from-roster) and <a href="/blog/continuation-vehicles-spv-admin">continuation-vehicle elections</a> linked from a source SPV, both reuse the same LP portal and fund admin path.</p>

      <p><strong>Want to see where the platform is headed on your own structure? <a href="/solutions/spv-syndicates">Explore aama.io’s SPV administration</a>, or <a href="/contact">talk to our team</a>.</strong></p>
    `,
    faqs: [
      { q: 'What will SPV administration look like in 2028?', a: 'Expect look-through ownership views, automated gross-to-net fee statements, tax and accounting on shared data, on-demand LP reporting, and AI features with visible audit trails.' },
      { q: 'Will AI replace SPV administrators?', a: 'AI will handle document reading, matching and flagging. Judgment, sign-off and accountability will still sit with people.' },
      { q: 'Are tokenized SPVs the future?', a: 'Possibly, in some markets. The value depends on the compliance, accounting and reporting behind the token.' },
      { q: 'Why choose an Asia-first platform?', a: 'Structures like VCCs, multi-currency portfolios and cross-border tax scrutiny need purpose-built support that global tools often treat as an afterthought.' },
    ],
    author: 'Sunil Chaulagain',
    authorRole: 'Chief Executive Officer',
    authorImage: '/team/sunil.png',
    coverImage: '/images/fund-detail.png',
    publishedDate: '2026-09-20',
    readTime: '8 min',
    categories: ['SPVs', 'Fund Administration', 'Compliance']
  },
  {
  id: '30',
  title: 'Don\'t Start With an AI Agent for Your Fund Administration Software',
  slug: 'dont-start-with-an-ai-agent-for-your-fund-administration-software',
  excerpt: 'A fund administration platform is a system of record. It holds NAVs, investor registers, capital accounts, and the books that investors and auditors rely on. If an AI gives a bad suggestion in a CRM, someone fixes it on Monday. If it posts a wrong $500,000 entry to a fund\'s ledger, you have a very different kind of Monday.',
  content: `
  <p>A fund administration platform isn’t just another app, it’s a firm’s source of truth. It holds NAVs, investor registers, capital accounts, and every book investors and auditors trust. If AI recommends bad pipeline steps in a CRM, you fix it next Monday. If AI posts a $500,000 mistake into your fund ledger, “fixing it on Monday” could mean explaining it to a regulator or auditor.</p>
  <p>So, before asking, “how do we add an agent?”, the real question is: <strong>where should AI decide, and where should it only suggest?</strong></p>
  
  <h3>Three Paths for AI in Your Tech Stack</h3>
  <ul>
    <li>
      <strong>Traditional software:</strong> All workflow is coded. It’s dependable and transparent, but can’t cope with messy, unstructured data.
    </li>
    <li>
      <strong>Software + LLM:</strong> Workflow is coded; specific ambiguous steps use AI, e.g. extracting figures from a messy invoice. AI gives back structured, reviewable results; code still calls the shots.
    </li>
    <li>
      <strong>Agentic software:</strong> AI gets a goal (“reconcile September”), and chooses its own steps, using your system's tools.
    </li>
  </ul>
  <p><em>Easy rule of thumb: In scenario 2, AI is a helper function. In scenario 3, AI becomes the orchestrator.</em></p>
  
  <h3>Where AI Belongs: Ambiguity &amp; Judgement, Not the Ledger</h3>
  <p><strong>AI should handle:</strong> scanning messy emails, classifying documents, matching ambiguous records, surfacing exceptions, and giving explanations for what doesn’t fit the pattern.</p>
  <p><strong>Code should handle:</strong> double-entry postings, NAV and unit valuation, complex fee/tax rules, accounting logic, permissions, and all posting and audit-trail controls.</p>
  
  <h4>An Example: Explaining a 18-cent Difference</h4>
  <p>Suppose your bank shows $438.00 from PayPal, but your books show $437.82. A rules engine flags this and waits. An LLM might check past PayPal reconciliations and reply, “0.18 is probably a processing fee.” The accounting engine, not AI, builds the entry:</p>
  <pre>
Dr PayPal expense $437.82
Dr Bank charges $0.18
Cr Bank $438.00
  </pre>
  <p>The model didn’t construct the accounting, it interpreted ambiguity. The ledger rules did the rest.</p>

  <h3>“Never Hand the Agent Your Database”</h3>
  <p>Give AI safe, limited tools: <code>getInvoice()</code>, <code>searchTransactions()</code>, <code>proposeJournalVoucher()</code>, <code>validateJournalVoucher()</code>. Every action must flow through an API and a validation layer. The agent can suggest, but not directly write.</p>
  
  <h3>Calibrate Autonomy by Confidence</h3>
  <p>A small SaaS invoice with 95% model confidence? Maybe OK for auto-processing. A $100,000 suspicious transfer at 68%? That needs a human. Maximum autonomy isn’t the goal, <strong>maximum reliable automation, with controls, is.</strong></p>
  <p>And always remember: A model's self-reported confidence isn’t probability. Calibrate it against your history before letting it trigger anything!</p>
  
  <h3>What Can Go Wrong?</h3>
  <ul>
    <li><strong>Prompt injection:</strong> File uploads can hide attack instructions.</li>
    <li><strong>Reproducibility:</strong> Auditors will want to know why a decision got made. <em>Log inputs, outputs, model version, approver, everything.</em></li>
    <li><strong>Data privacy:</strong> Don’t let sensitive investor data out of your secure stack without review.</li>
    <li><strong>Model drift:</strong> AI models change. Re-test or monitor after each upgrade.</li>
  </ul>

  <h3>When Should You Use Agents?</h3>
  <p>Agents shine in the “long tail”, rare exceptions, logic that jumps between systems, odd edge cases a fixed pipeline can’t anticipate. But don’t try to bolt on agents before you have focused AI features working and trusted:</p>
  <ul>
    <li>Extracting clean data from complex documents</li>
    <li>Suggesting the correct GL account</li>
    <li>Proposing journal vouchers, complete with audit trails</li>
    <li>Matching payees across banks/custodians</li>
    <li>Generating explanations for exceptions</li>
  </ul>
  <p>Once those are validated, they become tools for agents. You haven’t “replaced” your platform, but composed it into something extensible and safe.</p>
  
  <h4>Practical Impact: Transparency, Not Black Boxes</h4>
  <p>At aama.io, we want platforms to deliver real transparency. Imagine: “Process this month's custodian statement and show me issues.” The system reviews 1,284 transactions, clears 1,271 automatically, flags 9 for manual review, notes 4 with discrepancies, 2 with detected corporate actions, and gives you the facts, not just an answer to trust on faith.</p>
  
  <h3>The Agent Isn’t Your Product, Your Workflow Is</h3>
  <p>Anyone can demo an agent that strings together five APIs. The true product is the audit trails, accounting logic, domain rules, and validation behind it, the “rails” that keep funds safe and processes explainable. The agent is just a smart interface on top.</p>
  
  <p>We don’t think the future is “everything becomes an agent.” The future is “everything becomes AI-accessible, but *not* everything is AI-controlled.”</p>
  
  <p>The real question isn’t “how do we make agents more autonomous?” It’s “where should autonomy responsibly stop?”</p>
  
  <p><strong>This is how we think about AI at aama.io: <em>AI weaves around a deterministic core, with the ledger as the source of truth, and transparency for LPs always at the center.</em></strong></p>
  <p><strong>Want to see where the platform is headed on your own structure? <a href="/solutions/spv-syndicates">Explore aama.io's SPV administration</a>, or <a href="/contact">talk to our team</a>.</strong></p>
  `,
  faqs: [
    { q: 'Should I start with an AI agent for my fund administration software?', a: 'No. A fund administration platform is a system of record. It holds NAVs, investor registers, capital accounts, and the books that investors and auditors rely on. If an AI gives a bad suggestion in a CRM, someone fixes it on Monday. If it posts a wrong $500,000 entry to a fund\'s ledger, you have a very different kind of Monday.' },  
    { q: 'What is a fund administration platform?', a: 'A fund administration platform is a platform that handles investor onboarding, KYC, capital calls, accounting, reporting and distributions for special purpose vehicles in one place.' },
    { q: 'What is a system of record?', a: 'A system of record is a system that holds the books that investors and auditors rely on. It is the source of truth for the fund administration platform.' },
    { q: 'What is a ledger?', a: 'A ledger is a system that holds the books that investors and auditors rely on. It is the source of truth for the fund administration platform.' },
    { q: 'What is a book?', a: 'A book is a system that holds the books that investors and auditors rely on. It is the source of truth for the fund administration platform.' },
    { q: 'What is a CRM?', a: 'A CRM is a system that holds the customer relationship management for the fund administration platform.' },
  ],
  author: 'Sunil Chaulagain',
  authorRole: 'Chief Executive Officer',
  authorImage: '/team/sunil.png',
  coverImage: '/images/fund-detail.png',
  publishedDate: '2026-10-03',
  readTime: '5 min',
  categories: ['SPVs', 'Fund Administration', 'Operations']
  },
  {
    id: '31',
    title: 'How Fund Administrators Should Run VCC Accounting (Umbrella, Sub-Funds and the Books)',
    slug: 'vcc-accounting-for-fund-administrators',
    excerpt: 'Fund admins evaluating Singapore VCCs usually ask the same thing: how does the accounting treat the umbrella versus each sub-fund? Here is how aama.io models the hierarchy, keeps ledgers separate, consolidates for the GP, and avoids the spreadsheet traps that break ring-fencing.',
    content: `
      <p>When a fund administrator looks at a Singapore <a href="/blog/how-to-set-up-a-vcc-singapore">Variable Capital Company (VCC)</a>, they are rarely asking for another incorporation checklist. They already know the legal shape: one umbrella, several sub-funds, assets and liabilities ring-fenced. What they need to know is whether the <strong>books</strong> match that promise, every day, not only at audit.</p>

      <p>That is the question we get from administrators and outsourced CFOs evaluating aama.io: <em>how do you handle VCC in accounting?</em> This is the operational answer, what the platform enforces, what sits on the umbrella versus the sub-fund, and how reporting works without turning the umbrella into a second set of conflicting books.</p>

      <h3>The hierarchy the books actually need</h3>

      <p>On aama.io a VCC is not a separate product module. It is a fund hierarchy with hard rules:</p>

      <ul>
        <li><strong>Legal structure = VCC</strong> identifies the vehicle as a VCC (umbrella or sub-fund).</li>
        <li><strong>Umbrella flag</strong> is allowed only on VCC funds, you cannot mark an LP or LLC as an umbrella and pretend it is the same thing.</li>
        <li><strong>Parent link</strong> attaches a sub-fund to a VCC umbrella only. An umbrella cannot also have a parent (no multi-level nesting).</li>
        <li>When a sub-fund is attached, it <strong>inherits VCC</strong> as its legal structure so the hierarchy cannot drift into mixed vehicle types.</li>
      </ul>

      <p>Those rules live in both the fund portal and the accounting layer, so a structure that was set up correctly in onboarding stays correct when someone opens the books.</p>

      <h3>Where the ledger lives: sub-fund first</h3>

      <p>For day-to-day fund administration, the working assumption is simple:</p>

      <ul>
        <li><strong>Sub-funds</strong> hold investors, capital calls, NAV, fees and most of the general ledger activity.</li>
        <li>The <strong>umbrella</strong> is the legal shell and the parent in the hierarchy, not a dumping ground for untagged journals.</li>
        <li>Each fund (umbrella or sub-fund) has its own books. Reporting for a sub-fund does not silently pull sibling balances.</li>
      </ul>

      <p>That matches how administrators already think about ring-fencing. Soft “tags” on a shared ledger are how segregation fails quietly; separate fund books with an explicit parent relationship are how it holds up when an auditor asks for a trial balance per sub-fund. We go deeper on that failure mode in <a href="/blog/vcc-sub-fund-segregation-13o-13u-renewal-pack">VCC sub-fund segregation and the renewal pack</a>.</p>

      <h3>What “umbrella consolidation” means in the platform</h3>

      <p>GPs still want a single view across strategies. aama.io’s <strong>umbrella consolidated BS / P&amp;L</strong> is built for that: pick an approved VCC umbrella and an as-at date, and the system rolls up ledger balances from each active sub-fund into a pack the administrator can review.</p>

      <p>Three details matter for fund admins:</p>

      <ol>
        <li><strong>VCC-only.</strong> Consolidation is available for VCC umbrellas, not for any fund that someone casually flagged as “parent.”</li>
        <li><strong>Sub-fund columns.</strong> The pack keeps sub-fund identity visible, you can see which child contributed which balances, not only a blended total.</li>
        <li><strong>Roll-up, not legal consolidation with eliminations.</strong> The view sums sub-fund ledgers for management and oversight. It is labelled and used as a consolidated reporting pack, not a substitute for statutory accounts prepared under your engagement letter and applicable standards.</li>
      </ol>

      <p>If a sub-fund has no financial year covering the as-at date, that child is skipped with a warning rather than inventing balances, so month-end does not hide incomplete books behind a clean total.</p>

      <h3>Firm-level AUM and MAS-facing numbers</h3>

      <p>When firm AUM is assembled for MAS-style reporting (for example QDC Basic packs), <strong>umbrella NAV is not double-counted with its sub-funds</strong>. The platform treats the umbrella shell differently from the sub-funds that hold the economic NAV, which is what administrators expect when one VCC houses several strategies.</p>

      <p>That does not replace your MAS filing judgement or a licensed adviser’s sign-off. It does stop the most common spreadsheet error: adding umbrella and sub-fund NAVs and overstating AUM.</p>

      <h3>How a typical admin workflow looks</h3>

      <ol>
        <li><strong>Set up the umbrella</strong> as VCC with the umbrella flag in fund setup (synced into accounting).</li>
        <li><strong>Open each sub-fund</strong> under that parent, strategy, currency and investors per child.</li>
        <li><strong>Book and close on the sub-fund</strong>: journals, NAV, investor activity stay on the child ledger.</li>
        <li><strong>Produce umbrella packs</strong> when the GP or IC wants a cross-strategy view.</li>
        <li><strong>Export per sub-fund</strong> for auditors, banks and tax advisers who need ring-fenced statements.</li>
      </ol>

      <h3>What this is not</h3>

      <p>aama.io does not incorporate the VCC, appoint your directors, or replace ACRA/MAS filings. Structure choice, grant schemes and tax incentives (13O/13U) are covered in our setup guides, start with <a href="/blog/how-to-set-up-a-vcc-singapore">How to set up a VCC in Singapore</a> and <a href="/blog/section-13o-vs-13u-singapore">Section 13O vs 13U</a>. The accounting layer’s job is narrower and harder: keep the hierarchy honest after the lawyers have gone home.</p>

      <p><em>This article is general product and operational information, not accounting, tax or regulatory advice. Confirm statutory reporting, consolidation policy and MAS submissions with your licensed advisers.</em></p>

      <p><strong>Evaluating aama.io for a VCC book of business? <a href="/contact">Book a walkthrough with our team</a>, bring one umbrella and two sub-funds and we will show the ledgers, the consolidated pack and how AUM aggregation behaves on your structure. For the legal setup path, use the <a href="/tools/vcc-comparator">umbrella vs standalone comparator</a> and <a href="/tools/vcc-cost-estimator">VCC cost estimator</a>.</strong></p>
    `,
    faqs: [
      {
        q: 'Can only a VCC be an umbrella fund on aama.io?',
        a: 'Yes. The platform only allows the umbrella flag on funds with legal structure VCC. Parent funds for sub-funds must also be VCC umbrellas.',
      },
      {
        q: 'Where should investors and capital calls sit, umbrella or sub-fund?',
        a: 'Typically on each sub-fund. The umbrella is the legal shell; day-to-day investor, capital call and NAV activity is booked per sub-fund ledger.',
      },
      {
        q: 'Is umbrella consolidated reporting a full statutory consolidation?',
        a: 'No. It is a management roll-up of sub-fund ledger balances for an approved VCC umbrella as at a date, with sub-fund columns visible. Statutory consolidation and eliminations remain an adviser and engagement decision.',
      },
      {
        q: 'How does aama.io avoid double-counting VCC AUM?',
        a: 'For firm-level packs such as MAS QDC Basic style AUM, umbrella NAV is not counted together with its sub-funds’ NAV, so the shell and the strategies are not added twice.',
      },
      {
        q: 'Does aama.io replace my fund administrator licence or MAS filings?',
        a: 'No. It is the operating and accounting system. Licensing, ACRA incorporation and MAS submissions still sit with the regulated manager, administrator and advisers.',
      },
    ],
    author: 'Luis Lim',
    authorRole: 'Chief Operations Officer',
    authorImage: '/team/luis.jpeg',
    coverImage: '/images/fund-detail.png',
    publishedDate: '2026-10-03',
    readTime: '8 min',
    categories: ['VCC', 'Fund Administration', 'Fund Accounting']
  },
  {
    id: '32',
    title: 'The Side Letter Was Signed Months Ago. Why Is Month-End Still Wrong?',
    slug: 'side-letters-fund-operations-pain-points',
    excerpt: 'Side letters rarely blow up at closing. They blow up later, when one LP’s fee discount never made it into the books, an MFN election sat in someone’s inbox, and the capital account no longer matches what was negotiated.',
    content: `
      <p>Nobody argues about the <a href="/learn/fund-operations/side-letter">side letter</a> the week it gets signed. Legal is done. The LP is happy. The PDF goes into the data room. Then three quarters later someone reconciles fees and realises that investor has been charged the fund default the whole time.</p>

      <p>That is the usual failure mode. Not a bad lawyer. Not a dishonest GP. Just a term that never left the document and entered the fee engine.</p>

      <h3>What actually ends up in a side letter</h3>

      <p>Most of the time it is economics. A lower management fee. Different carry. A different hurdle. Sometimes a fee waiver for the first year. Sometimes the LP wants monthly capital accounts instead of quarterly, or the right to sit out certain deals. Larger LPs often add an MFN clause so they can pick up terms you later give to someone smaller.</p>

      <p>None of that is exotic. The hard part is that only one investor has those terms, and every capital call, NAV, waterfall and statement still has to get them right, without inventing a parallel set of books for everyone else.</p>

      <h3>Where it goes wrong</h3>

      <p><strong>The PDF is the system of record.</strong> Legal closes. Ops files. Accounting keeps accruing at 2% because that is what the fund screen says. The capital account looks tidy until an LP asks why their fee drag does not match the side letter. By then you are explaining three quarters of history, not fixing a setting.</p>

      <p><strong>MFN is treated like a one-off email.</strong> You give LP B a discount. After final closing, three other LPs elect into it. If those elections live in a thread instead of on each commitment, the next fee run is already wrong, and nobody notices until statements go out.</p>

      <p><strong>Everyone gets the same share of a fund-level fee.</strong> Accruing fees at fund level is fine. Splitting that pool by commitment size alone is not, once some LPs pay 1.5% and others pay 2%. The discounted LP gets overcharged; the full-fee LP gets undercharged. Both will eventually ask questions.</p>

      <p><strong>The waterfall assumes one rate for the whole room.</strong> One preview, one carry rate, one hurdle. That works until it doesn’t. If two LPs have different economics, a single fund-level waterfall will not match either capital account. You end up reconciling in a spreadsheet that nobody wants to own next quarter.</p>

      <p><strong>Special reporting becomes someone’s Tuesday job.</strong> One LP wants monthly packs. Another wants look-through. Another wants something ESG-shaped. Doing it once is easy. Doing it every period from memory is how things get missed when that person is on leave.</p>

      <p><strong>VCCs make the same problem quieter.</strong> On an umbrella, investors and side letters usually sit on the sub-fund. The same LP can have different terms on two strategies. If you keep one fund-wide side-letter list, the wrong rate lands on the wrong child ledger and consolidated packs will not save you.</p>

      <p><strong>Then the auditor asks for the trail.</strong> Commitment, effective rate, fee line, capital account. If the honest answer is “we true it up in Excel,” you do not have a process. You have a recurring cleanup.</p>

      <h3>What “handled properly” actually looks like</h3>

      <p>Keep the fund defaults on the fund. Put overrides on the investor’s commitment, fee, carry, hurdle, and stamp a side-letter date when those diverge on purpose. From there, every fee run and every waterfall preview should use that investor’s rate, not a blended average.</p>

      <p>If fees still sit at fund level in the ledger, allocate them the way the economics work: weighted by effective rate and commitment, not only by commitment size. Otherwise the discount you granted on paper never shows up in the statement.</p>

      <p>When rates really differ across the LP base, run the waterfall per investor, same deal, their rates, their share of capital and proceeds, and post lines you can tie back to the commitment. After an MFN election, update the electing LP the same way you would if they had negotiated the term on day one. And if you are on a VCC, keep all of that on the right sub-fund.</p>

      <p>Counsel still owns whether the side letter beats the LPA. Ops owns whether the numbers match what counsel closed.</p>

      <h3>Where aama.io fits</h3>

      <p>We built the boring part on purpose. Fee overrides live on the commitment next to the fund defaults, with a side-letter date when terms diverge. Management fee accrual can follow each commitment’s rate. European and American waterfalls can preview and provision per investor instead of forcing one blended answer. Capital account fee lines can allocate on a fee-weighted basis so a discounted LP does not eat the same drag as everyone else.</p>

      <p>The investor register, the ledger and the LP portal are meant to read from the same place. For VCCs, sub-fund books stay separate so strategy-level terms do not get mashed together in an umbrella view, we wrote more on that in <a href="/blog/vcc-accounting-for-fund-administrators">how fund admins should run VCC accounting</a>.</p>

      <p>We are not your lawyers and we are not pretending to be a licensed administrator. Drafting, MFN mechanics and regulatory carve-outs stay with counsel. Once the terms are agreed, the job of the software is simpler: stop the side letter from dying in a folder.</p>

      <p>If you are heading into another closing and still cannot show, without a spreadsheet dig, which LPs are on which rates: that is usually the moment to fix it. Not after the first angry capital account email.</p>

      <p><em>General operational notes, not legal or accounting advice. Confirm side-letter drafting, MFN elections and how your LPA ranks against them with counsel; validate fee and waterfall setup with your administrator and auditor.</em></p>

      <p><strong>Want to walk through one fund with two LPs on different fees? <a href="/contact">Talk to us</a>, or start with <a href="/products/fund-accounting">fund accounting</a> and the short explainer on <a href="/learn/fund-operations/side-letter">what a side letter is</a>.</strong></p>
    `,
    faqs: [
      {
        q: 'What is a side letter in a private fund?',
        a: 'A separate agreement between the fund (usually with the GP) and one LP that gives that investor terms beyond the LPA, often a fee discount, different carry or hurdle, extra reporting, or excuse rights.',
      },
      {
        q: 'Why do side letters cause operational problems?',
        a: 'Because the negotiated terms often stay in a PDF while fees, waterfalls and capital accounts keep using fund defaults. The mismatch shows up later as wrong fee drag, missed MFN elections, or LP statement disputes.',
      },
      {
        q: 'Where should side-letter fee terms live?',
        a: 'Fund defaults on the fund; overrides on the investor commitment. Use the commitment rate when it is set, otherwise the fund default. After an MFN election, update the electing LP’s commitment the same way.',
      },
      {
        q: 'What does fee-weighted allocation mean?',
        a: 'When fee balances sit at fund level, you allocate management fees or carry using each LP’s effective rate times their commitment, not commitment size alone, so a discounted LP does not take the same fee share as a full-fee LP.',
      },
      {
        q: 'Does aama.io handle per-investor side letters?',
        a: 'Yes. Commitments can hold management fee, performance fee and hurdle overrides; waterfalls can preview and provision per investor; and capital account fee lines can allocate on a fee-weighted basis.',
      },
      {
        q: 'Anything different for a VCC?',
        a: 'The legal idea is the same, but you should track investors and side-letter terms on the correct sub-fund so umbrella reporting does not mix strategy-level economics.',
      },
    ],
    author: 'Luis Lim',
    authorRole: 'Chief Operations Officer',
    authorImage: '/team/luis.jpeg',
    coverImage: '/images/fund-detail.png',
    publishedDate: '2026-10-05',
    readTime: '7 min',
    categories: ['Fund Administration', 'Fund Accounting', 'Private Equity', 'Fund Waterfalls']
  },
  {
    id: '33',
    title: 'True Syndicates vs Invite Links: What Deal Leads Actually Need to Administer',
    slug: 'true-syndicates-vs-invite-links',
    excerpt:
      'Open syndication mode is not a syndicate. A real syndicate roster tracks lead and co-leads, allocation percentages, soft-circles and who has been invited, then plugs into the same LP portal, capital calls and reporting as a single-deal SPV.',
    content: `
      <p>Most platforms treat a “syndicate” as a visibility switch: invite-only, existing LPs, or open to the network. That answers who can <em>see</em> the deal. It does not answer who is on the deal, what share they reserved, or how the lead plans to invite them in bulk when the round fills.</p>

      <h3>Visibility is not a roster</h3>

      <p>An <a href="/blog/why-vcs-founders-use-spvs">SPV</a> is the legal wrapper. A syndicate is the people around it, lead, co-leads and participants, with soft-circles and allocation targets that must add up before anyone wires money. When that roster lives in a spreadsheet while invites live in another tool, the lead loses the thread the moment the deal gets busy.</p>

      <h3>What a true syndicate admin surface needs</h3>

      <ul>
        <li><strong>Roles.</strong> Lead, co-lead and participant are different jobs. Soft-circle expectations and invite priority usually follow the role.</li>
        <li><strong>Allocation % and soft-circles.</strong> A running total against the target amount catches over-allocation before you promise a founder more than you can fill, the same chicken-and-egg problem we covered in <a href="/blog/spv-administration-best-practices">SPV administration best practices</a>.</li>
        <li><strong>Invite from the roster.</strong> Select members and send magic-link or platform invites without re-typing emails. Bulk paste belongs here, not in a side channel.</li>
        <li><strong>One path into capital ops.</strong> Once invited, commitments, KYC, capital calls and reporting should sit on the linked fund, not a second parallel process.</li>
      </ul>

      <h3>Why this matters for small deals</h3>

      <p>Institutions ignore most sub-$50M vehicles. That is exactly where SPV and syndicate volume lives, and where admin fees of a few thousand dollars a year have to stay light. A lead who runs ten deals a year cannot afford a new spreadsheet per deal. The roster has to be a first-class object on the vehicle, then reuse the same formation-to-wind-down stack you already use for a single-asset SPV.</p>

      <h3>What aama.io does today</h3>

      <p>On each SPV deal, the LP portal now includes a <strong>syndicate roster</strong>: add lead / co-lead / participants with allocation and soft-circle, see when the book is over-allocated, and invite selected members through the existing LP invite flow. Catalog visibility modes still control who finds the deal; the roster controls who is actually in it.</p>

      <p>For definitions, see <a href="/learn/fund-operations/syndicate">What is a syndicate?</a> in Learn. For the product surface, see <a href="/solutions/spv-syndicates">SPVs &amp; Syndicates</a>.</p>

      <p><em>General information about deal administration practice, not legal or investment advice. Syndication and securities rules vary by jurisdiction, confirm with counsel before inviting investors.</em></p>

      <p><strong>Running deal-by-deal syndicates today? <a href="/contact">Talk to our team</a> about consolidating roster, invites and books on aama.io.</strong></p>
    `,
    faqs: [
      {
        q: 'Is an open syndicate network the same as a true syndicate?',
        a: 'No. Open network (or similar modes) usually controls catalog visibility. A true syndicate tracks named members, roles, allocations and invite status on the deal itself.',
      },
      {
        q: 'Do syndicate members need a separate product from SPV LPs?',
        a: 'Usually not. Once invited, they should use the same commitment, KYC, capital call and reporting path as any other LP on the linked fund.',
      },
      {
        q: 'Why track allocation % on the roster?',
        a: 'So the lead sees over-subscription against the target before promising a founder more capital than the book can support.',
      },
    ],
    author: 'Luis Lim',
    authorRole: 'Chief Operations Officer',
    authorImage: '/team/luis.jpeg',
    coverImage: '/fund-types/vc.jpg',
    publishedDate: '2026-10-09',
    readTime: '6 min',
    categories: ['SPVs', 'Venture Capital', 'Fund Administration', 'Operations'],
  },
  {
    id: '34',
    title: 'Continuation Vehicles for Emerging Managers: Admin Without a Secondaries Desk',
    slug: 'continuation-vehicles-spv-admin',
    excerpt:
      'Every GP-led continuation creates a new vehicle that needs onboarding, elections, capital calls and clean reporting. You do not need a full secondaries platform on day one, you need a linked CV, roll/sell elections and the same SPV admin stack.',
    content: `
      <p>Secondaries and continuation vehicles (CVs) are one of the fastest-growing sources of <em>new</em> private-market vehicles. Each GP-led deal spins up a structure that must onboard electing LPs, record who sold, call capital and report cleanly. That is fund administration under time pressure, not a trading desk.</p>

      <h3>What a CV actually is (for operators)</h3>

      <p>A continuation vehicle is a new fund or SPV that takes assets (or LP interests) from an existing vehicle so the manager can hold winners longer while giving selling LPs an exit. Operationally, the hard parts are:</p>

      <ul>
        <li><strong>Linking source → CV.</strong> Everyone must know which deal or fund this vehicle continues.</li>
        <li><strong>Elections.</strong> Each LP chooses roll or sell (or stays undecided) against their source commitment.</li>
        <li><strong>Onboarding rollers.</strong> Electing LPs become investors in the new vehicle, KYC, subscription, soft-circle or commitment, then capital ops.</li>
        <li><strong>Reuse of admin.</strong> Capital calls, distributions and reporting should not be reinvented for CVs.</li>
      </ul>

      <h3>What you can skip at MVP (and still be credible)</h3>

      <p>A full secondaries desk, bid processes, deferred consideration, escrow economics, stapled primary, is a multi-quarter product. Most emerging managers and SPV leads need the admin path first: create the CV from the source deal, seed elections from existing fund investors, mark roll/sell, then invite rollers into the LP portal. That is enough to run the vehicle without pretending you cleared a transfer window.</p>

      <h3>How this fits Singapore and VCC structures</h3>

      <p>Many APAC managers will house a CV as a new SPV, a new sub-fund under a <a href="/blog/how-to-set-up-a-vcc-singapore">VCC umbrella</a>, or a standalone fund. The legal choice is counsel’s; the admin requirement is the same, ring-fenced books, investor elections and a clean trail from the source vehicle. See also <a href="/learn/fund-operations/continuation-vehicle">What is a continuation vehicle?</a>.</p>

      <h3>What aama.io does today</h3>

      <p>From an SPV deal you can <strong>create a linked continuation vehicle</strong>, seed roll/sell elections from the source fund’s investors when a fund exists, update elections in the UI, and invite rolling LPs through the same invite pipeline used for syndicates and ordinary SPV members. Capital calls and reporting stay on the CV’s linked fund once published.</p>

      <p>For single-deal admin fundamentals, start with <a href="/blog/spv-administration-best-practices">SPV administration best practices</a> and the <a href="/solutions/spv-syndicates">SPVs &amp; Syndicates</a> solution page. For syndicate roster mechanics on the same stack, see <a href="/blog/true-syndicates-vs-invite-links">True Syndicates vs Invite Links</a>.</p>

      <p><em>General information about vehicle administration, not legal, tax or investment advice. GP-led secondaries and CVs involve conflicts and disclosure obligations, use qualified counsel for each transaction.</em></p>

      <p><strong>Planning a GP-led continuation? <a href="/contact">Talk to our team</a> about standing up the CV on aama.io.</strong></p>
    `,
    faqs: [
      {
        q: 'Is a continuation vehicle the same as a secondary fund?',
        a: 'No. A secondary fund typically buys LP interests or portfolios as its strategy. A CV is a new vehicle created so existing LPs can roll or sell around a specific asset or portfolio continuation.',
      },
      {
        q: 'Do I need transfer-window tooling to admin a CV?',
        a: 'Not for an operations MVP. You need a linked vehicle, elections and onboarding for rollers. Bid processes and settlement mechanics can come later.',
      },
      {
        q: 'Can a CV reuse SPV administration?',
        a: 'Yes. Once rollers are invited onto the CV’s linked fund, capital calls, distributions and reporting should use the same fund-admin path as any other vehicle.',
      },
    ],
    author: 'Sunil Chaulagain',
    authorRole: 'Chief Executive Officer',
    authorImage: '/team/sunil.jpeg',
    coverImage: '/images/capital-call.png',
    publishedDate: '2026-10-09',
    readTime: '7 min',
    categories: ['SPVs', 'Private Equity', 'Fund Administration', 'Operations'],
  },
  {
    id: '35',
    title: 'Delaware SPV Formation and Administration: A Practical Guide for Deal Leads',
    slug: 'delaware-spv-formation-and-administration',
    excerpt:
      'Forming a Delaware SPV takes days. Running one takes a calendar: a flat state tax, a partnership return, a K-1 for every investor and extra withholding for non-US money. Here is the whole lifecycle, from LLC vs LP to wind-down.',
    content: `
      <p>Delaware is the default home for US-facing SPVs. Formation is fast, the law gives the sponsor wide freedom to write the economics, and US investors, lawyers and banks already know the structure. The part that catches deal leads out is not the formation. It is the second year, when the K-1s, the state tax and the investor questions arrive.</p>

      <h3>Why Delaware, and when it is not the answer</h3>

      <p>Delaware wins on familiarity and flexibility. An LLC or LP can be formed by filing a single certificate, the operating or partnership agreement is largely a matter of contract, and courts have a deep body of case law on both. For a deal into a US company, investors usually expect it.</p>

      <p>It is not always the right wrapper. An SPV that will hold Asian assets and raise mostly from Asian investors may sit better as a <a href="/blog/singapore-spv-formation-and-administration">Singapore SPV</a>, or as a <a href="/blog/how-to-set-up-a-vcc-singapore">Singapore VCC</a> if it is really a fund. Our <a href="/tools/spv-jurisdiction-comparator">SPV Jurisdiction Comparator</a> lays the options side by side, and the <a href="/blog/why-vcs-founders-use-spvs">overview of why VCs and founders use SPVs</a> covers the wider case.</p>

      <h3>LLC, LP or corporation</h3>

      <ul>
        <li><strong>Delaware LLC.</strong> The usual choice. Flexible governance, limited liability for investors, and by default taxed as a partnership once there are two or more members. Investors become members; the sponsor is typically the manager.</li>
        <li><strong>Delaware LP.</strong> Common for funds, and sometimes used for SPVs where the sponsor wants a general partner and limited partners in the classic form. The general partner carries unlimited liability unless it is itself an entity.</li>
        <li><strong>Delaware corporation.</strong> Rarely right for a pooled SPV. It pays tax at entity level and then investors are taxed again on dividends. It can make sense where a single investor needs a blocker.</li>
        <li><strong>Series LLC.</strong> Allowed in Delaware, with separate series that can hold separate assets. Treat it with caution: banks, counterparties and tax authorities do not always respect the separation the statute describes, so take advice before you rely on it.</li>
      </ul>

      <h3>The formation sequence</h3>

      <ol>
        <li><strong>Check and reserve the name.</strong> A same-day check with your registered agent is enough for most deals.</li>
        <li><strong>Appoint a registered agent.</strong> Every Delaware entity must have one with a Delaware address. This is a real annual cost, not a formality.</li>
        <li><strong>File the certificate of formation (or certificate of limited partnership).</strong> The certificate is short and names the entity and its agent. The filing fee is set by the state and changes, so check the current schedule with the Division of Corporations.</li>
        <li><strong>Sign the operating agreement.</strong> This is the document that carries the economics: capital contributions, the carry, expense reserve, distribution waterfall, transfer limits and what the manager can do alone. It is where most of the legal cost sits.</li>
        <li><strong>Get an EIN.</strong> A US person can usually apply online and receive it quickly. A foreign applicant without an SSN or ITIN has to apply by fax or mail and should budget weeks, not days.</li>
        <li><strong>Onboard investors.</strong> Subscription documents, accreditation or eligibility checks, KYC/AML and tax forms (W-9 or W-8) before any money moves.</li>
        <li><strong>Open the bank account.</strong> Often the real bottleneck. The <a href="/tools/spv-formation-checklist">SPV Formation Checklist</a> shows a realistic critical path.</li>
      </ol>

      <p>Costs vary by provider and deal complexity. The <a href="/tools/spv-cost-estimator">SPV Formation Cost Estimator</a> gives indicative ranges for setup and the first year.</p>

      <h3>The securities side: do not skip it</h3>

      <p>Selling interests in an SPV is an offering of securities. Most US SPVs rely on a private placement exemption such as Regulation D, which brings a Form D notice filing after the first sale and state notice filings where investors live. If the SPV has more than a handful of investors, the Investment Company Act and the sponsor’s own status under the Investment Advisers Act also need a view from counsel. These are legal questions, not administration ones, but the administrator inherits the consequences: the investor register has to record who is accredited and who is not.</p>

      <h3>What running a Delaware SPV actually involves</h3>

      <p>Once the money is in, the administration is a repeating calendar. Our <a href="/tools/delaware-spv-compliance-calendar">Delaware SPV Compliance Calendar</a> lists it by entity type; the core items are:</p>

      <ul>
        <li><strong>Delaware annual tax.</strong> A flat $300 for an LLC or LP, due June 1, with no annual report. Corporations instead file an annual report and pay franchise tax, due March 1. Missing the payment accrues a penalty and interest, and prolonged non-payment risks the entity’s good standing.</li>
        <li><strong>Partnership return and K-1s.</strong> An LLC or LP with two or more investors files Form 1065 and issues a Schedule K-1 to each. The due date is March 15 for a calendar-year entity; most SPVs extend to September 15. The late-filing penalty accrues per partner per month, so it grows with the investor list.</li>
        <li><strong>Foreign-owned single-member LLC.</strong> Form 5472 with a pro forma Form 1120, even with no income. The penalty for missing it is $25,000 per form.</li>
        <li><strong>Non-US investors.</strong> A W-8 from each, refreshed when it expires, and potentially Forms 1042 and 1042-S for withheld US-source income. If the SPV has income effectively connected with a US trade or business, Forms 8804, 8805 and quarterly installments follow. An SPV that only holds shares in a C-corporation usually does not have that income, but the answer depends on what it holds.</li>
        <li><strong>Beneficial ownership reporting.</strong> FinCEN’s March 2025 interim final rule exempts US-formed entities from BOI reporting. The rules in this area have changed repeatedly, so check the current position rather than relying on an older checklist.</li>
      </ul>

      <h3>The investor-facing work behind the filings</h3>

      <p>The filings are the visible part. Behind them sits the work that makes them correct:</p>

      <ul>
        <li><strong>A real capital account per investor.</strong> Contributions, distributions, the expense reserve and any fee or carry allocation, reconciled to the bank. A K-1 is a statement of that account.</li>
        <li><strong>Carry and waterfall calculations.</strong> A deal-by-deal SPV waterfall is simple only until there is a side letter, a fee break or a follow-on. See <a href="/blog/side-letters-fund-operations-pain-points">why side-letter terms break month-end</a>.</li>
        <li><strong>Capital calls and distributions.</strong> Notices, tracking of who has funded, and distribution mechanics when the exit comes. The <a href="/tools/capital-call-schedule">Capital Call Schedule</a> helps plan this.</li>
        <li><strong>Investor reporting.</strong> Quarterly statements that match what the K-1 will say later. If they do not, expect questions.</li>
      </ul>

      <h3>Where Delaware SPVs go wrong</h3>

      <ul>
        <li><strong>The K-1 surprise.</strong> No one told investors the K-1 would arrive in September. Say so in the subscription documents and the first quarterly update.</li>
        <li><strong>The June 1 tax missed.</strong> A $300 payment is easy to forget when the SPV is quiet. Put it on the calendar the day the entity is formed.</li>
        <li><strong>W-8 and W-9 collected late.</strong> Chasing tax forms after distributions have been paid is how withholding errors happen.</li>
        <li><strong>Books kept in a spreadsheet.</strong> Fine for one SPV, not for ten. The <a href="/blog/spv-administration-problems">seven recurring SPV administration problems</a> mostly start here.</li>
        <li><strong>No wind-down plan.</strong> The entity does not end when the company exits. It needs final distributions, a final return, a certificate of cancellation and a clean record for the investors.</li>
      </ul>

      <h3>Winding down</h3>

      <p>After the final distribution, file the final return and K-1s (marked final), file a certificate of cancellation with Delaware, and settle the last annual tax. Keep the records for the retention period your adviser sets. Closing the entity properly stops the annual tax and the agent fee from running on a vehicle that no longer holds anything.</p>

      <h3>What aama.io does</h3>

      <p>On aama.io an SPV is a first-class vehicle: investor register and onboarding in the LP portal, capital calls, distributions and a per-investor capital account in the books, with side-letter terms carried into the economics. That gives your tax preparer a reconciled account per investor to prepare the K-1 from, rather than a spreadsheet to rebuild. We do not file tax returns or give tax advice; your US tax adviser does that, and our reporting is what they work from. See <a href="/solutions/spv-syndicates">SPVs &amp; Syndicates</a> for the product surface, and <a href="/learn/fund-operations/delaware-spv">What is a Delaware SPV?</a> for the definition.</p>

      <p><em>General information about SPV formation and administration practice, not legal, tax or investment advice. Filing requirements, fees and deadlines depend on how the SPV is structured and who invests, and they change. Confirm each point with qualified US counsel and a tax adviser before acting.</em></p>

      <p><strong>Running Delaware SPVs and tired of rebuilding the books each March? <a href="/contact">Talk to our team</a> about administering them on aama.io.</strong></p>
    `,
    faqs: [
      {
        q: 'How long does it take to form a Delaware SPV?',
        a: 'Filing the certificate of formation usually takes a day or two. The realistic timeline is set by the operating agreement, the EIN for a foreign owner and, most of all, opening the bank account, which can take longer than everything else combined.',
      },
      {
        q: 'Should a Delaware SPV be an LLC or an LP?',
        a: 'An LLC is the usual choice for a single-deal SPV because governance is flexible and no one carries unlimited liability. An LP is sometimes used where the sponsor wants a classic general partner and limited partner structure. Both are taxed as partnerships by default when there are two or more investors.',
      },
      {
        q: 'What does a Delaware SPV have to file every year?',
        a: 'An LLC or LP pays a flat $300 annual tax to Delaware by June 1 and has no annual report. Federally, a multi-investor LLC or LP files Form 1065 and issues a K-1 to each investor. Non-US investors can add W-8 collection, withholding and Forms 1042 and 1042-S.',
      },
      {
        q: 'Who prepares the K-1s for an SPV?',
        a: 'A US tax preparer, working from the SPV’s final capital accounts. The administrator’s job is to deliver a reconciled capital account per investor so the K-1s are correct the first time.',
      },
      {
        q: 'Does a Delaware SPV with non-US investors have extra obligations?',
        a: 'Yes. The SPV should collect a W-8 from each non-US investor and may need to withhold and report on US-source income. If it has income effectively connected with a US trade or business, additional withholding returns apply. What applies depends on what the SPV holds.',
      },
    ],
    author: 'Luis Lim',
    authorRole: 'Chief Operations Officer',
    authorImage: '/team/luis.jpeg',
    coverImage: '/images/capital-call.png',
    publishedDate: '2026-10-19',
    readTime: '9 min',
    categories: ['SPVs', 'Fund Administration', 'Fund Setup', 'Operations'],
  },
  {
    id: '36',
    title: 'Free and Low-Cost SPV Administration: What You Get, What It Costs and What to Check',
    slug: 'free-low-cost-spv-administration',
    excerpt: 'Can an SPV be run for free? Setup can be cheap or deferred, but running costs rarely reach zero. The five ways platforms charge, what "free" usually leaves out, and the questions to ask before you pick one.',
    content: `
      <p>Founders, syndicate leads and emerging managers keep asking the same question: can I run an SPV for free, or close to it? The honest answer is that <strong>setup can be cheap or deferred, but running an SPV is rarely free</strong>. Someone still files the paperwork, keeps the books and answers investors, and that cost lands somewhere: in a fee, in an add-on, or in a share of your profits.</p>
      <p>This guide explains what an SPV actually costs, the five ways platforms charge for it, what a "free" offer usually leaves out, and how to compare options on total cost instead of the headline price.</p>

      <h3>What an SPV costs to set up and run</h3>
      <ul>
        <li><strong>Formation:</strong> incorporation and a registered agent or office.</li>
        <li><strong>Legal documents:</strong> the operating agreement and subscription documents.</li>
        <li><strong>Regulatory filings:</strong> these depend on the jurisdiction and the investors. In the US, notice filings with the SEC and states are common.</li>
        <li><strong>Investor onboarding:</strong> KYC/AML checks and tax forms for each investor.</li>
        <li><strong>A bank account</strong>: which is often the slowest step.</li>
        <li><strong>Every year after:</strong> registered office or agent, bookkeeping, tax filings, investor reporting and, where required, an audit.</li>
        <li><strong>At exit:</strong> distributions, final returns and closing the entity.</li>
      </ul>

      <h3>Five ways platforms charge</h3>
      <ol>
        <li><strong>A flat fee per SPV.</strong> Easy to budget. Check what it covers and what is billed on top.</li>
        <li><strong>A percentage of the raise, with a minimum and a cap.</strong> It scales with the deal. At the minimum and the cap it behaves like a flat fee, so the percentage only matters in the middle of the range.</li>
        <li><strong>A setup fee plus an annual fee.</strong> A low setup price can hide a recurring cost that continues for years.</li>
        <li><strong>Free or freemium tiers.</strong> Often limited by deal size, number of investors, who qualifies or which features are included. Ask what the free tier stops at.</li>
        <li><strong>A share of profits.</strong> Some platforms take carry on the deal in return for lower upfront fees. That is cheap on day one and expensive if the deal does well.</li>
      </ol>

      <h3>Why small deals feel the cost most</h3>
      <p>Fixed costs do not shrink with the cheque size. A USD 5,000 cost is 5% of a USD 100,000 raise but only 1% of a USD 500,000 raise. For small angel syndicates, that percentage can take a visible slice of the return, which is why founders and leads look for low-cost or deferred-fee options.</p>
      <p>A percentage fee with a minimum and a cap works the same way. For example, a 2% fee with a USD 3,500 minimum and a USD 10,000 cap sits at the minimum for any raise below USD 175,000 and at the cap for any raise above USD 500,000. Only raises in between pay the straight percentage.</p>

      <h3>What "free" usually leaves out</h3>
      <ul>
        <li>Annual administration, bookkeeping and tax filings.</li>
        <li>Regulatory or notice-filing fees, which are usually paid to third parties.</li>
        <li>Add-ons for non-US investors, extra closes or different entity types.</li>
        <li>Distributions, K-1s or investor statements.</li>
        <li>The cost of moving off the platform later.</li>
        <li>A share of profits, or a requirement to bring deal flow.</li>
      </ul>

      <h3>Questions to ask before you choose</h3>
      <ul>
        <li>What is the total cost in year one, and what is it in year three?</li>
        <li>Is there an annual fee, and what does it cover?</li>
        <li>Which third-party fees are passed through at cost?</li>
        <li>What happens to the price if there are more investors, a second close or a non-US investor?</li>
        <li>Does the platform take carry or any share of the profits?</li>
        <li>Who keeps the books, and are they tied to the investor records?</li>
        <li>When is the fee due: at signing, at first close, or when investors pay?</li>
      </ul>

      <h3>How aama.io approaches it</h3>
      <p>For SPV managers, aama.io's founding offer defers the fee: you set up the SPV, invite investors and call capital first, and <strong>the SPV fee starts once your first LP payment is recorded, or 60 days after your first investor accepts an invite if no payment has been recorded by then</strong>. The offer ends without notice. A single-asset SPV is a flat USD 3,900, and a syndicate SPV is 2% of the raise with a USD 3,500 minimum and a USD 10,000 cap, with annual administration scoped to the vehicle. Government and registry fees are extra, paid at cost, and not included in either price. Prices change, so confirm them on the <a href="/pricing">pricing page</a>.</p>
      <p>You can model your own costs with the <a href="/tools/spv-cost-estimator">SPV Formation Cost Estimator</a> and the <a href="/tools/spv-admin-cost-calculator">SPV Admin Cost Calculator</a>, and see how the platform runs a vehicle on the <a href="/products/spv-fund-management">SPV Fund Management</a> page.</p>
      <p><em>Figures are indicative and change often. Check current price sheets with each provider. This is general information, not legal or tax advice.</em></p>
    `,
    faqs: [
      { q: 'Is there a free SPV platform?', a: 'Some providers offer free or freemium tiers, or defer their fee until investors pay. Free usually has limits on deal size, investor count, eligibility or features, and it often leaves out annual administration, tax filings and third-party fees. Ask what is excluded and what the total cost is over the life of the SPV.' },
      { q: 'What does free SPV administration usually leave out?', a: 'Typically annual administration and bookkeeping, tax filings, regulatory or notice-filing fees, add-ons for non-US investors or extra closes, distributions and investor statements, and sometimes a share of profits.' },
      { q: 'How much does it cost to run an SPV each year?', a: 'It depends on the jurisdiction and the work involved. Typical items are a registered office or agent, bookkeeping, tax filings and investor reporting, plus an audit where required. Ask any provider for the annual cost in writing before you commit.' },
      { q: 'Is a flat fee or a percentage of the raise cheaper?', a: 'It depends on the raise. A flat fee is cheaper on larger raises. A percentage fee is cheaper on smaller raises, but a minimum fee often makes small deals cost the same as a flat fee. A cap makes large raises cost the same as a flat fee too, so compare the actual amount at your raise size.' },
      { q: 'Does aama.io charge before my SPV raises?', a: 'No. Under the founding offer the SPV fee starts once your first LP payment is recorded, or 60 days after your first investor accepts an invite if no payment has been recorded by then. Government and registry fees are extra and paid at cost, and are not included in the SPV fee. The offer ends without notice, so check the pricing page for current terms.' },
    ],
    author: 'Luis Lim',
    authorRole: 'Chief Operations Officer',
    authorImage: '/team/luis.jpeg',
    coverImage: '/images/share-class.png',
    publishedDate: '2026-10-27',
    readTime: '7 min',
    categories: ['SPVs', 'Fund Administration', 'Fund Setup'],
  },
  {
    id: '37',
    title: 'Private Debt Notes: Running a Real Estate Note Raise From Fundraise to Accounting',
    slug: 'private-debt-note-real-estate-fundraise-to-accounting',
    excerpt: 'A recent project: a private debt note for an Australian real estate developer building a 5-star resort, with a fixed-income return and interest paid after 18 months. What a private debt note is, how the lifecycle runs on one platform, and the accounting points that are easy to miss.',
    content: `
      <p>A recent project for us was a <strong>private debt note</strong>. An Australian client was raising money from investors to build a 5-star resort. Investors would receive a fixed-income return, with an interest payment after 18 months. We set up the instrument and ran it on aama.io end to end, from the fundraise through to the accounting.</p>

      <p>This post uses that project to explain what a private debt note is, how the lifecycle fits together on one platform, and the accounting points that are easy to get wrong. We have left the client unnamed and have not published deal figures.</p>

      <h3>What a private debt note is</h3>
      <p>A private debt note is a loan, packaged so that several investors can lend to the same borrower. Each investor subscribes for a note. The issuer owes them the principal back, plus interest on the terms in the note. Unlike an equity investor, a noteholder does not own a share of the project. They are a creditor with a fixed claim.</p>
      <ul>
        <li><strong>Fixed terms:</strong> principal, interest rate, interest dates and maturity are set up front.</li>
        <li><strong>Fixed-income return:</strong> investors are paid what the note says, not a share of whatever the project makes.</li>
        <li><strong>Private:</strong> the notes are offered to selected investors, not listed on an exchange.</li>
      </ul>

      <h3>Why a note suits a construction project</h3>
      <p>A resort earns nothing while it is being built. A developer therefore has a cash-flow gap: money goes out for years before any comes in. A note whose first interest payment falls after a set period, 18 months in this case, lets the issuer line up the cost of the capital with the build. Investors get a defined return and a known payment date. Whether that works for a given project depends on the build programme, the security offered and the investors' appetite. Those are commercial and legal choices for the issuer and its advisers.</p>

      <h3>The lifecycle, on one platform</h3>
      <p>Most note raises are run across several tools: a spreadsheet for the investor list, email for subscriptions, a bank account that someone matches by hand, and an accountant who gets the numbers later. The point of running it end to end is that each step feeds the next.</p>
      <ol>
        <li><strong>Investor onboarding.</strong> Each investor applies online, signs the subscription documents electronically and goes through KYC/AML checks. The record of who they are and what they subscribed for is created once.</li>
        <li><strong>Collecting the money.</strong> Subscription amounts are tracked against each investor, and payments received are matched to the investor and the amount due.</li>
        <li><strong>The note register.</strong> Every note holder, the amount, the issue date and the terms sit in one register, which is the source for every statement and payment that follows.</li>
        <li><strong>Accounting.</strong> The same data feeds the general ledger. Receipts, the liability to noteholders and the interest that builds up over time are booked from the register, not retyped.</li>
        <li><strong>Interest and reporting.</strong> Interest is calculated from the terms, and investors can see their position and statements in a portal under the issuer's own brand.</li>
      </ol>

      <h3>The accounting points that are easy to miss</h3>
      <p>These are the issues we would check on any note, whatever the project. Your auditor and your reporting framework decide the final treatment.</p>
      <ul>
        <li><strong>Interest builds up before it is paid.</strong> If the first payment is after 18 months, the cost of that interest is still incurred every month. It should be accrued over the period, not recognised only on the payment date. Leaving it out understates the liability until the payment hits.</li>
        <li><strong>Amortised cost and the effective interest rate.</strong> A note issued to investors is normally a financial liability measured at amortised cost. Transaction costs, and any difference between the amount received and the amount repayable, are spread over the life of the note using the effective interest rate. Our <a href="/tools/bond-je-generator">Bond Accounting JE Generator</a> shows the mechanics for a bond.</li>
        <li><strong>Borrowing costs on a construction asset.</strong> Under IFRS (IAS 23, or the Australian equivalent AASB 123), borrowing costs directly attributable to building a qualifying asset may be added to the cost of the asset instead of being expensed. Whether it applies depends on the issuer's framework and the facts.</li>
        <li><strong>The investor's side.</strong> If investors hold notes in a fund or SPV, a plain fixed-interest note is typically tested against the business model and the SPPI test. See our guide to <a href="/blog/ifrs-9-sfrs-i-9-fund-accounting">IFRS 9 / SFRS(I) 9 for funds</a>. A fund that is an investment entity usually measures it at fair value instead.</li>
        <li><strong>Maturity and repayment.</strong> The register should show what is due, to whom and when, so that the final payment is a check against the books and not a reconstruction.</li>
      </ul>

      <h3>What to get right before you launch a note</h3>
      <ul>
        <li><strong>Regulation:</strong> offering debt to investors is regulated in most places, including Australia. Whether the offer needs a disclosure document, a licence or an exemption depends on who the investors are and how they are approached. Take advice from a local lawyer before you raise. aama.io is software and does not give legal advice or arrange the offer.</li>
        <li><strong>Terms in writing:</strong> principal, rate, interest dates, security, ranking, maturity and what happens on default.</li>
        <li><strong>Who holds the money:</strong> where subscription funds sit until the note is issued, and who can release them.</li>
        <li><strong>One record of investors and balances:</strong> so the register, the bank and the ledger agree.</li>
        <li><strong>Reporting:</strong> what investors will see, and how often.</li>
      </ul>

      <h3>How aama.io fits</h3>
      <p>The same platform that onboards investors and runs a fund's books handles the note's investor records, collection and accounting. See <a href="/products/fund-administration">Fund Administration &amp; Investor Portal</a> for onboarding, subscriptions and the investor portal, <a href="/products/fund-accounting">Fund Accounting</a> for the ledger, and <a href="/solutions/private-credit">Private Credit</a> for credit funds and debt instruments.</p>
      <p><strong>Planning a note programme or a project raise? <a href="/contact">Talk to our team</a> about how it would run.</strong></p>
      <p><em>This is general information, not legal, tax or accounting advice. The example describes one project, anonymised. Your instrument, regulatory position and accounting depend on your own facts.</em></p>
    `,
    faqs: [
      { q: 'What is a private debt note?', a: 'A loan packaged so several investors can lend to the same borrower. Each investor holds a note, and the issuer owes them the principal and interest on the agreed terms. It is offered privately rather than listed on an exchange.' },
      { q: 'How is a debt note different from equity?', a: 'A noteholder is a creditor with a fixed claim for principal and interest, not an owner sharing in the project\'s profit. The return is set by the note\'s terms.' },
      { q: 'Does interest paid after 18 months mean no interest cost for 18 months?', a: 'No. The issuer incurs the cost as time passes, so interest is normally accrued over the period and the liability grows until it is paid. How it is measured depends on the reporting framework.' },
      { q: 'How is a debt note issued by a developer usually accounted for?', a: 'Usually as a financial liability at amortised cost using the effective interest rate. Borrowing costs on a qualifying construction asset may be capitalised under IAS 23 or AASB 123. Confirm the treatment with your auditor.' },
      { q: 'Can aama.io run a private debt note end to end?', a: 'We ran one for an Australian real estate project, from investor onboarding and subscriptions through to the ledger and investor reporting. aama.io is software. Legal structuring, regulatory advice and the offer itself are for your lawyers and advisers.' },
    ],
    author: 'Sunil Chaulagain',
    authorRole: 'Chief Executive Officer',
    authorImage: '/team/sunil.png',
    coverImage: '/images/client-fund.png',
    publishedDate: '2026-11-04',
    readTime: '7 min',
    categories: ['Private Credit', 'Fund Accounting', 'IFRS 9'],
  },
  {
    id: '38',
    title: 'Singapore SPV Formation and Administration: A Practical Guide for Deal Leads',
    slug: 'singapore-spv-formation-and-administration',
    excerpt:
      'A Singapore SPV is usually a private company, not a pass-through. Here is the lifecycle: Pte Ltd versus VCC, ACRA incorporation, the resident director, annual return and what administration actually involves.',
    content: `
      <p>Singapore is the natural home for a deal SPV when the asset, the investors or the bank account are in Asia. Formation through ACRA is straightforward. The part that surprises people who have only run a Delaware SPV is the shape of the vehicle: a Singapore SPV is usually a private company, taxed as a company, with a director who lives in Singapore. There is no Schedule K-1.</p>

      <h3>When Singapore is the right wrapper</h3>

      <p>Choose Singapore when the investors, the asset or the banking relationship are in Singapore or the wider region, and you want a company that local banks, lawyers and auditors already recognise. Choose <a href="/blog/delaware-spv-formation-and-administration">Delaware</a> when the deal and most of the investors are in the US and they expect a partnership and K-1s. Choose Cayman or BVI when institutional LPs want a tax-neutral offshore company. The <a href="/tools/spv-jurisdiction-comparator">SPV Jurisdiction Comparator</a> puts the four side by side.</p>

      <p>A single-deal syndicate is not the same thing as a fund. If you are raising a blind pool, calling capital over years, or need sub-funds under one umbrella, look at a <a href="/blog/how-to-set-up-a-vcc-singapore">variable capital company</a> and <a href="/blog/how-to-start-a-fund-singapore">how to start a fund in Singapore</a> instead of stretching a private company into a fund.</p>

      <h3>Pte Ltd, VCC or something else</h3>

      <ul>
        <li><strong>Private company (Pte. Ltd.).</strong> The usual single-deal SPV. Incorporated with ACRA, limited liability for shareholders, fixed share capital, and corporate tax at the company. The sponsor is typically a director and shareholder; investors take shares.</li>
        <li><strong>Variable capital company (VCC).</strong> Built for funds. Capital can go up and down with subscriptions and redemptions, and an umbrella VCC can hold segregated sub-funds. Overkill for one closed deal, and the right answer for a fund. See <a href="/learn/singapore-fund-structures/vcc">what a VCC is</a>.</li>
        <li><strong>Limited partnership or LLP.</strong> Sometimes used where the economics need a general partner and limited partners. Less common for a simple syndicate than a private company. Take advice before you rely on it.</li>
      </ul>

      <h3>The formation sequence</h3>

      <ol>
        <li><strong>Check the name with ACRA.</strong> The name application is a small fee and is separate from registration.</li>
        <li><strong>Appoint at least one director ordinarily resident in Singapore.</strong> A citizen, permanent resident or eligible pass holder. Many foreign sponsors use a nominee director. That is a real annual cost, not a formality.</li>
        <li><strong>File the incorporation.</strong> As listed on our cost tools (checked October 2026), registration is S$300 after a S$15 name application, S$315 in all. ACRA’s schedule changes, so confirm the current fee before you file.</li>
        <li><strong>Set the constitution and the shareholder terms.</strong> This is where the economics live: share classes, contributions, carry, expenses and how proceeds are shared. Most of the legal cost sits here, not in the ACRA fee.</li>
        <li><strong>Appoint a company secretary.</strong> A private company must appoint one within six months of incorporation, and the secretary must be ordinarily resident in Singapore. You also need a registered office address in Singapore.</li>
        <li><strong>Onboard investors.</strong> Subscription documents, eligibility checks, KYC/AML and the share allotment, before money moves.</li>
        <li><strong>Open the bank account.</strong> Often the real bottleneck, even when incorporation itself takes a day or two. The <a href="/tools/spv-formation-checklist">SPV Formation Checklist</a> shows a realistic critical path.</li>
      </ol>

      <p>Indicative setup and first-year ranges are in the <a href="/tools/spv-cost-estimator">SPV Formation Cost Estimator</a>. Government fees are passed through at cost and are not inside the aama.io SPV price.</p>

      <h3>The securities side: do not skip it</h3>

      <p>Offering shares in an SPV can be an offer of securities under the Securities and Futures Act. Exemptions exist, including for accredited investors and certain small offers, but which one applies depends on who you approach and how. That is a question for Singapore counsel, not for the administrator. The administrator still has to keep an investor register that matches the exemption you relied on.</p>

      <p>Whether the <em>sponsor</em> needs an MAS licence is a separate question. Holding one asset inside a company is not the same as managing third-party money as a fund manager. Read <a href="/blog/singapore-fund-administration-licence">the licensing guide</a> and confirm your own position. The SPV does not answer it for you.</p>

      <h3>What running a Singapore SPV actually involves</h3>

      <p>Once the money is in, administration is a company calendar, not a US partnership calendar:</p>

      <ul>
        <li><strong>Annual return to ACRA.</strong> The filing fee on our cost tools is S$60 (checked October 2026). The return keeps the company’s public particulars current. Missing it affects the company’s standing.</li>
        <li><strong>Corporate income tax.</strong> The headline rate is 17%. A single-asset holding company often has little taxable profit, but it still has a filing obligation with IRAS. There is no pass-through and no K-1. Investors are shareholders, not partners.</li>
        <li><strong>Registers.</strong> Members, directors and the register of registrable controllers. Keep them current when someone transfers or a new director is appointed.</li>
        <li><strong>Resident director and secretary.</strong> Both have to stay in place. If the nominee director resigns, replace them before the company is in breach.</li>
        <li><strong>Accounts.</strong> Financial statements each year. Whether an audit is legally required depends on the small-company test and on what the bank or the investors have asked for. Confirm the current test with your auditor rather than relying on an old threshold.</li>
        <li><strong>FATCA and CRS.</strong> Investor-level reporting still applies. The workload grows with the number of investors, not with the size of the deal.</li>
      </ul>

      <h3>The investor-facing work behind the filings</h3>

      <ul>
        <li><strong>A capital account, or share account, per investor.</strong> Contributions, allotments, distributions and any fee or carry, reconciled to the bank. The financial statements have to agree with that register.</li>
        <li><strong>Carry and waterfall calculations.</strong> Simple until a side letter, a fee break or a follow-on appears. See <a href="/blog/side-letters-fund-operations-pain-points">why side-letter terms break month-end</a>.</li>
        <li><strong>Capital calls and distributions.</strong> Notices, who has funded, and how exit proceeds are paid. The <a href="/tools/capital-call-schedule">Capital Call Schedule</a> helps plan the calls.</li>
        <li><strong>Investor reporting.</strong> Statements that match the ledger. If they do not, the annual accounts will not either.</li>
      </ul>

      <h3>Where Singapore SPVs go wrong</h3>

      <ul>
        <li><strong>Using a private company for a fund.</strong> Fixed capital and a company tax return are the wrong tools for an open-ended raise. That is a VCC conversation.</li>
        <li><strong>Assuming it works like Delaware.</strong> No K-1, no June 1 franchise-style tax, and you cannot skip the resident director.</li>
        <li><strong>Nominee director with no calendar.</strong> The annual return, the tax filing and the controller register still have to happen when the deal is quiet.</li>
        <li><strong>Books in a spreadsheet.</strong> Fine for one SPV, not for ten. The <a href="/blog/spv-administration-problems">seven recurring SPV administration problems</a> mostly start here.</li>
        <li><strong>No strike-off plan.</strong> After the final distribution the company still exists, and the director, secretary and annual return continue until you apply to strike it off or wind it up.</li>
      </ul>

      <h3>Winding down</h3>

      <p>After the final distribution, prepare the final accounts and tax return, settle what ACRA and IRAS still require, and apply to strike the company off or wind it up with your corporate secretary. Keep records for the period your adviser sets. Closing the company stops the annual return, the nominee director and the secretary from running on a vehicle that no longer holds anything.</p>

      <h3>What aama.io does</h3>

      <p>On aama.io a Singapore SPV is a first-class vehicle: investor register and onboarding in the LP portal, capital calls, distributions and a per-investor record in the books, with side-letter terms carried into the economics. Your corporate secretary and tax agent still file with ACRA and IRAS. We do not incorporate companies or give legal or tax advice. See <a href="/solutions/spv-syndicates">SPVs &amp; Syndicates</a> and <a href="/learn/singapore-fund-structures/singapore-spv">What is a Singapore SPV?</a></p>

      <p><em>General information about Singapore SPV practice, not legal, tax or investment advice. Fees, residency rules and filing dates change. Confirm each point with Singapore counsel, a corporate secretary and a tax adviser before acting. Government fee figures above match our cost tools as checked in October 2026.</em></p>

      <p><strong>Running Singapore SPVs and still rebuilding the register in a spreadsheet? <a href="/contact">Talk to our team</a> about administering them on aama.io.</strong></p>
    `,
    faqs: [
      {
        q: 'What legal form is a Singapore SPV?',
        a: 'Usually a private company limited by shares, incorporated with ACRA. A VCC is the alternative when the vehicle is a fund with variable capital, not a single closed deal.',
      },
      {
        q: 'Does a Singapore SPV need a local director?',
        a: 'Yes. At least one director must be ordinarily resident in Singapore. Foreign sponsors often appoint a nominee director, which is an annual cost.',
      },
      {
        q: 'Is a Singapore SPV taxed like a Delaware LLC?',
        a: 'No. A private company is taxed as a company at the headline corporate rate of 17%. It does not pass income through to investors on a K-1. A holding company may have little taxable profit, but it still has a filing obligation.',
      },
      {
        q: 'What does a Singapore SPV file every year?',
        a: 'An annual return with ACRA and a corporate income tax return with IRAS, plus whatever accounts and audit the company and its investors require. The annual return filing fee on our cost tools is S$60, last checked October 2026.',
      },
      {
        q: 'When should I use a VCC instead?',
        a: 'When you are launching a fund: variable capital, subscriptions and redemptions over time, or several sub-funds under one umbrella. A single-deal syndicate is usually a private company.',
      },
    ],
    author: 'Luis Lim',
    authorRole: 'Chief Operations Officer',
    authorImage: '/team/luis.jpeg',
    coverImage: '/images/capital-call.png',
    publishedDate: '2026-11-23',
    readTime: '9 min',
    categories: ['SPVs', 'Fund Administration', 'Fund Setup', 'Operations'],
  },
  {
    id: '39',
    title: 'Your Fund Is Registered. What Happens Next?',
    slug: 'your-fund-is-registered-what-happens-next',
    excerpt: 'Preparing a private capital fund for its first close, capital transactions and ongoing operational responsibilities.',
    content: `
<p><em>Preparing a private capital fund for its first close, capital transactions and ongoing operational responsibilities.</em></p>
<p>Registering a fund establishes its legal structure. Running it requires a different set of capabilities.</p>
<p>Once the formation process is complete, fund managers need to translate governing documents, investor commitments and contractual arrangements into operational processes that can support actual financial activity.</p>
<p>For emerging private capital managers, this transition is particularly important. The way investor records, capital transactions and accounting processes are established at the beginning can influence the accuracy and efficiency of fund operations throughout its lifecycle.</p>
<p>If you are still navigating the formation process, our guide on <a href="https://aama.io/blog/how-to-start-a-fund-singapore">How to Start a Fund in Singapore</a> covers the structural, regulatory and administrative considerations involved.</p>
<p>This article focuses on what comes next: preparing the fund for active operations, subject to any applicable licensing, approvals and other pre-launch requirements.</p>
<h2 id="1-translate-fund-documents-into-operational-rules">1. Translate Fund Documents into Operational Rules</h2>
<p>A fund's governing documents establish its commercial and legal arrangements. However, these arrangements must also be reflected in the systems and processes used to administer the fund.</p>
<p>For example, a management fee provision in a fund agreement needs to be translated into a calculation method, billing frequency, accounting treatment and approval process.</p>
<p>The same principle applies to other contractual arrangements.</p>
<table>
<thead>
<tr class="header">
<th>Fund terms</th>
<th>Operational implementation</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Management fees</td>
<td>Calculation basis, frequency and accrual rules</td>
</tr>
<tr class="even">
<td>Capital commitments</td>
<td>Investor-level commitment records</td>
</tr>
<tr class="odd">
<td>Investment restrictions</td>
<td>Monitoring and approval procedures</td>
</tr>
<tr class="even">
<td>Distribution waterfalls</td>
<td>Distribution calculation and allocation rules</td>
</tr>
<tr class="odd">
<td>Investor-specific terms</td>
<td>Customized fee, reporting and allocation arrangements</td>
</tr>
<tr class="even">
<td>Reporting obligations</td>
<td>Reporting schedules and delivery requirements</td>
</tr>
</tbody>
</table>
<p>Fund managers and administrators should agree on how these terms will be implemented, who will review calculations and how exceptions will be handled.</p>
<p>Particular attention should be given to <a href="https://aama.io/blog/side-letters-fund-operations-pain-points">side letters</a>, as investor-specific arrangements may introduce additional operational requirements that differ from the fund's standard terms.</p>
<p>Documenting these rules early reduces ambiguity when financial activity begins.</p>
<h2 id="2-establish-a-reliable-investor-and-commitment-register">2. Establish a Reliable Investor and Commitment Register</h2>
<p>Following investor onboarding, the next priority is maintaining accurate and usable investor records.</p>
<p>A subscription agreement may establish an investor's commitment, but the fund administrator needs structured information to process capital calls, monitor outstanding commitments, allocate financial activity and prepare investor statements.</p>
<p>A reliable investor register should capture:</p>
<ul>
<li>Investor identification and approved subscription records.</li>
<li>Total committed capital and applicable currency.</li>
<li>Admission dates and relevant ownership or participation details.</li>
<li>Capital contributions and outstanding commitments.</li>
<li>Investor-specific fee and reporting arrangements.</li>
<li>Verified payment instructions and communication preferences.</li>
</ul>
<p>These records should be maintained consistently as investors are admitted, commitments change or capital transactions occur.</p>
<p>An incorrect commitment balance can affect capital call calculations, while incomplete investor-specific information can lead to inaccurate fee allocations or reporting.</p>
<p>Establishing a dependable investor register before the first capital transaction helps prevent these issues from carrying into the fund's accounting records.</p>
<h2 id="3-prepare-for-the-first-capital-call">3. Prepare for the First Capital Call</h2>
<p>For commitment-based private capital funds, the first capital call is an important operational milestone. It tests whether investor records, contractual rules, payment tracking and accounting processes work together.</p>
<p>Consider a private equity fund with USD 20 million in total commitments. If the fund issues a proportionate capital call of 25%, an investor with a USD 2 million commitment would be required to contribute USD 500,000.</p>
<p>Assuming no previous capital calls, contributions or commitment adjustments, the investor's position following full payment would be:</p>
<table>
<thead>
<tr class="header">
<th>Capital activity</th>
<th style="text-align: right;">Amount</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Total commitment</td>
<td style="text-align: right;">USD 2,000,000</td>
</tr>
<tr class="even">
<td>Capital called</td>
<td style="text-align: right;">USD 500,000</td>
</tr>
<tr class="odd">
<td>Capital received</td>
<td style="text-align: right;">USD 500,000</td>
</tr>
<tr class="even">
<td>Remaining unfunded commitment</td>
<td style="text-align: right;">USD 1,500,000</td>
</tr>
</tbody>
</table>
<p>To plan the calls that follow, see <a href="/blog/how-to-build-a-capital-call-schedule">how to build a capital call schedule</a>.</p>
<p>Although the calculation is straightforward, several operational activities must take place before the transaction is complete.</p>
<p>The administrator must issue the capital call notice, track the payment, reconcile the receipt against bank records, update the investor's commitment balance and record the transaction in the fund's accounting ledger.</p>
<p>The workflow also needs to accommodate late payments, partial contributions and other exceptions.</p>
<p>A capital call is therefore more than a request for funds. It creates financial records that must remain consistent across investor management, fund accounting and subsequent reporting.</p>
<h2 id="4-establish-the-accounting-and-financial-close-process">4. Establish the Accounting and Financial Close Process</h2>
<p>A newly established fund should have its accounting framework in place before processing significant financial activity.</p>
<p>The objective is to ensure that transactions are recorded correctly from the beginning, rather than reconstructing financial records when the first reporting deadline approaches.</p>
<p>Fund managers and administrators should establish a fund-specific chart of accounts, opening balances, accounting policies, valuation procedures and appropriate financial review controls.</p>
<p>A typical financial close process includes:</p>
<ol type="1">
<li>Recording capital transactions, investments and operating expenses.</li>
<li>Reconciling bank balances and investment records.</li>
<li>Reviewing investment valuations and recognizing applicable adjustments.</li>
<li>Recording management fees, accrued expenses and other liabilities.</li>
<li>Calculating and reviewing Net Asset Value (NAV).</li>
<li>Preparing applicable investor-level allocations and financial reports.</li>
</ol>
<p>For funds with multiple investment vehicles or VCC sub-funds, maintaining appropriate entity-level accounting records is particularly important.</p>
<p>Defining the financial close process early helps administrators identify discrepancies throughout the reporting period instead of discovering them shortly before financial statements or investor reports are due.</p>
<h2 id="5-prepare-for-the-first-investor-reporting-cycle">5. Prepare for the First Investor Reporting Cycle</h2>
<p>Investors expect visibility into how their committed capital is being managed. Preparing for these expectations should begin before the first reporting deadline.</p>
<p>Depending on the fund's governing documents and reporting arrangements, investor reports may include:</p>
<ul>
<li>Capital contributions and distributions.</li>
<li>Remaining unfunded commitments.</li>
<li>Investment portfolio information.</li>
<li>Investor capital account statements.</li>
<li>Fund and investor-level NAV.</li>
<li>Applicable performance metrics, including IRR, TVPI and DPI.</li>
</ul>
<p>Fund managers should define reporting templates, delivery schedules, review responsibilities and the financial data required to produce each report.</p>
<p>An important consideration is where the reporting information originates. If investor statements are prepared independently of the accounting ledger, additional reconciliation may be required to confirm that reported balances agree with approved financial records.</p>
<p>Connecting investor reporting to the underlying accounting and capital management processes helps maintain consistency and reduces repetitive preparation work.</p>
<h2 id="6-assess-operational-readiness-before-scaling">6. Assess Operational Readiness Before Scaling</h2>
<p>A fund's operational readiness should be assessed against its ability to process real transactions, resolve exceptions and produce reliable financial information.</p>
<p>Before commencing relevant activities, fund managers and administrators can use the following checklist to identify potential gaps.</p>
<table>
<thead>
<tr class="header">
<th>Operational area</th>
<th>Readiness check</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Fund terms</td>
<td>Contractual terms translated into documented operational rules</td>
</tr>
<tr class="even">
<td>Investor records</td>
<td>Commitments and investor-specific arrangements recorded</td>
</tr>
<tr class="odd">
<td>Capital calls</td>
<td>Notices, payment tracking and exception procedures established</td>
</tr>
<tr class="even">
<td>Fund accounting</td>
<td>Chart of accounts, opening balances and accounting policies prepared</td>
</tr>
<tr class="odd">
<td>Reconciliation</td>
<td>Procedures for identifying and resolving discrepancies established</td>
</tr>
<tr class="even">
<td>NAV</td>
<td>Valuation, calculation and review responsibilities defined</td>
</tr>
<tr class="odd">
<td>Investor reporting</td>
<td>Templates, reporting schedules and approval processes established</td>
</tr>
<tr class="even">
<td>Operational controls</td>
<td>Access permissions, transaction approvals and audit trails defined</td>
</tr>
<tr class="odd">
<td>Compliance monitoring</td>
<td>Applicable ongoing obligations assigned to responsible parties</td>
</tr>
</tbody>
</table>
<p>Testing these workflows before significant transaction volumes arise can help identify weaknesses in data management, accounting processes and operational responsibilities.</p>
<h2 id="building-connected-fund-operations-from-day-one">Building Connected Fund Operations from Day One</h2>
<p>A fund's operational activities are closely linked. Investor commitments determine capital call requirements, capital transactions affect accounting records, and accounting records provide the financial information used in investor reporting.</p>
<p>When these activities are managed through separate spreadsheets, accounting applications and communication channels, maintaining consistent records becomes increasingly difficult as the fund grows.</p>
<p><a href="https://aama.io/">aama.io</a> brings fund administration, fund accounting and investor management together through an integrated fund operating platform.</p>
<p>By connecting investor records, capital activity, accounting and reporting through a shared data model, aama.io helps fund managers and administrators reduce duplicated work, maintain consistent financial information and establish a more scalable operational foundation.</p>
<p>The period between fund registration and active operations presents an opportunity to establish processes that can support the fund throughout its lifecycle. Addressing operational requirements early allows fund managers to focus more of their attention on managing investments and serving investors.</p>
<p><strong>One ledger. One data model. One source of truth.</strong></p>
<p><a href="https://aama.io/">Explore aama.io</a> | <a href="https://aama.io/contact">Connect with our team</a></p>
<p><em>This article is intended for general informational purposes and does not constitute legal, regulatory, accounting or tax advice. Operational requirements may vary depending on the fund structure, governing documents and applicable regulations.</em></p>
    `,
    author: 'aama.io',
    authorRole: 'Editorial Team',
    authorImage: '',
    coverImage: '/images/capital-call.png',
    publishedDate: '2026-12-16',
    readTime: '7 min',
    categories: ['Fund Administration', 'Fund Setup', 'Operations'],
  },
  {
    id: '40',
    title: 'How to Build a Capital Call Schedule: A Worked Example',
    slug: 'how-to-build-a-capital-call-schedule',
    excerpt: 'Build a capital call schedule step by step for a USD 50 million fund, compare front-loaded, even and back-loaded pacing, and see what to check before you send a notice.',
    content: `
<p>A <strong>capital call schedule</strong> is a forecast of when a fund will ask its investors for money and how much it will ask for each time. It turns total commitments into dated drawdowns, and shows the cumulative amount called and the commitment still uncalled after each one.</p>
<p>It is a plan, not a notice. Investors use it to manage their cash, and the fund team uses it to check that money will arrive before deals, fees and expenses fall due. If you need the basics first, read <a href="/learn/fund-operations/capital-call">what a capital call is</a>.</p>
<p>This guide builds a schedule for a USD 50 million fund using the free <a href="/tools/capital-call-schedule">capital call schedule builder</a>. You can enter the same inputs and follow along.</p>
<h2 id="what-you-need">What you need before you start</h2>
<p>Five inputs are enough for a first version:</p>
<table>
<thead>
<tr><th>Input</th><th>Where to find it</th><th>Our example</th></tr>
</thead>
<tbody>
<tr><td>Total committed capital</td><td>Signed subscription agreements</td><td>USD 50,000,000</td></tr>
<tr><td>Investment period</td><td>Fund agreement</td><td>4 years</td></tr>
<tr><td>Call frequency</td><td>Your operating plan</td><td>Quarterly, so 16 calls</td></tr>
<tr><td>Initial drawdown at first close</td><td>First deal, set-up costs and early fees</td><td>10%</td></tr>
<tr><td>Pacing</td><td>Your deal pipeline</td><td>Even, then front and back</td></tr>
</tbody>
</table>
<p>Use signed commitments, not the target fund size. A schedule built on money nobody has committed will overstate every call.</p>
<h2 id="worked-example">Worked example: a USD 50 million fund</h2>
<h3>Step 1: take out the initial drawdown</h3>
<p>Ten percent of USD 50,000,000 is USD 5,000,000, called at first close. That leaves USD 45,000,000 to spread across the schedule.</p>
<h3>Step 2: spread the rest across the calls</h3>
<p>With even pacing, USD 45,000,000 divided by 16 quarters is USD 2,812,500 a quarter.</p>
<p>The tool adds the initial drawdown to the first quarter's call. So the first call is USD 7,812,500, and each of the other 15 is USD 2,812,500.</p>
<h3>Step 3: track what is left</h3>
<table>
<thead>
<tr><th>End of</th><th style="text-align: right;">Cumulative called</th><th style="text-align: right;">% drawn</th><th style="text-align: right;">Uncalled</th></tr>
</thead>
<tbody>
<tr><td>Year 1</td><td style="text-align: right;">USD 16,250,000</td><td style="text-align: right;">32.5%</td><td style="text-align: right;">USD 33,750,000</td></tr>
<tr><td>Year 2</td><td style="text-align: right;">USD 27,500,000</td><td style="text-align: right;">55.0%</td><td style="text-align: right;">USD 22,500,000</td></tr>
<tr><td>Year 3</td><td style="text-align: right;">USD 38,750,000</td><td style="text-align: right;">77.5%</td><td style="text-align: right;">USD 11,250,000</td></tr>
<tr><td>Year 4</td><td style="text-align: right;">USD 50,000,000</td><td style="text-align: right;">100%</td><td style="text-align: right;">USD 0</td></tr>
</tbody>
</table>
<h3>Step 4: work out one investor's share</h3>
<p>Calls are normally split in proportion to commitments, unless the fund agreement says otherwise. An investor who committed USD 2,000,000 holds 4% of this fund. Their share of the first call is USD 312,500, and their share of each later call is USD 112,500. By the end of year 1 they will have paid USD 650,000.</p>
<p>Send investors their own figures, not only the fund total. Theirs is the number they need to plan for.</p>
<h2 id="pacing">How pacing changes the schedule</h2>
<p>Total commitments stay the same under every pacing option. What moves is the date investors need the cash.</p>
<table>
<thead>
<tr><th>Measure</th><th style="text-align: right;">Front-loaded</th><th style="text-align: right;">Even</th><th style="text-align: right;">Back-loaded</th></tr>
</thead>
<tbody>
<tr><td>First call</td><td style="text-align: right;">USD 10.29M</td><td style="text-align: right;">USD 7.81M</td><td style="text-align: right;">USD 5.33M</td></tr>
<tr><td>Final call</td><td style="text-align: right;">USD 0.33M</td><td style="text-align: right;">USD 2.81M</td><td style="text-align: right;">USD 5.29M</td></tr>
<tr><td>Drawn by end of year 1</td><td style="text-align: right;">48.4%</td><td style="text-align: right;">32.5%</td><td style="text-align: right;">16.6%</td></tr>
<tr><td>Drawn by end of year 2</td><td style="text-align: right;">76.2%</td><td style="text-align: right;">55.0%</td><td style="text-align: right;">33.8%</td></tr>
<tr><td>Drawn by end of year 3</td><td style="text-align: right;">93.4%</td><td style="text-align: right;">77.5%</td><td style="text-align: right;">61.6%</td></tr>
</tbody>
</table>
<ul>
<li><strong>Front-loaded</strong> suits a fund with deals ready to close. Investors need to be told early, because nearly half the commitment is called in year 1.</li>
<li><strong>Even</strong> is a sensible starting point when you do not yet know your deal timing.</li>
<li><strong>Back-loaded</strong> suits a slower start, or a plan that holds money for follow-on rounds.</li>
</ul>
<p>Run all three. If your operating costs or first deal would not be covered under the slowest version, raise the initial drawdown or bring a call forward.</p>
<h2 id="what-the-model-leaves-out">What a simple schedule leaves out</h2>
<p>The builder is a planning model. Adjust its output for these points before you share it:</p>
<ul>
<li><strong>Management fees and expenses.</strong> The tool does not show them separately. Check whether your fund agreement counts fees inside the commitment, and whether each call covers the fee due that period.</li>
<li><strong>Later closes.</strong> New investors change everyone's percentage. Rebuild the schedule after each close, including any equalisation your fund agreement requires.</li>
<li><strong>Recallable distributions.</strong> If returned money can be called again, uncalled commitment can go back up.</li>
<li><strong>Money kept in reserve.</strong> Many funds do not call every dollar by the end of the investment period. Hold back what you need for follow-ons and costs.</li>
<li><strong>Notice periods.</strong> Count back from the date cash is needed by the notice period in your fund agreement, then add time for late payments.</li>
</ul>
<h2 id="from-schedule-to-notice">From schedule to actual call</h2>
<p>When a planned call becomes real, work through these steps:</p>
<ol>
<li>Confirm the amount and purpose, and get the approval your fund agreement requires.</li>
<li>Calculate each investor's share from the current commitment register, not from the old forecast.</li>
<li>Prepare the notice. The <a href="/tools/drawdown-notice">drawdown notice generator</a> gives you a starting draft for your counsel or administrator to check.</li>
<li>Match each receipt to its notice and follow up any shortfall.</li>
<li>Update the called and uncalled balances, then revise the rest of the schedule.</li>
</ol>
<p>Review the schedule every quarter, and again whenever a deal moves or a new investor joins. Our guide on <a href="/blog/your-fund-is-registered-what-happens-next">what happens after your fund is registered</a> covers the records to have in place before the first call.</p>
<h2 id="spreadsheet-or-software">When a spreadsheet stops being enough</h2>
<p>A spreadsheet can hold the forecast. Trouble starts when the notices, receipts and ledger entries live somewhere else, and the uncalled balance in one file no longer matches the other.</p>
<p><a href="/products/fund-administration">Fund Administration</a> from aama.io keeps commitments, call notices, payment tracking and the investor portal together, and shares one data model with Fund Accounting. If you run a PE or VC fund, see <a href="/solutions/vc-pe-firms">how it works for fund managers</a>.</p>
<p>Start with your own numbers: open the <a href="/tools/capital-call-schedule">capital call schedule builder</a>, enter your signed commitments and compare the three pacing options.</p>
<p><em>The figures here are a worked example, not a benchmark or a forecast. This article is general information, not legal, accounting, tax or investment advice. Your fund documents decide how and when capital can be called.</em></p>
    `,
    author: 'aama.io',
    authorRole: 'Editorial Team',
    authorImage: '',
    coverImage: '/images/capital-call.png',
    publishedDate: '2026-12-25',
    readTime: '6 min',
    categories: ['Capital Calls', 'Fund Administration', 'Private Equity', 'Operations'],
    faqs: [
      { q: 'What is a capital call schedule?', a: 'A capital call schedule is a forecast of when a fund will draw down committed capital and how much it will call each time. It also tracks the cumulative amount called and the commitment still uncalled.' },
      { q: 'Is a capital call schedule the same as a drawdown notice?', a: 'No. The schedule is a forecast used for planning. A drawdown notice is the formal request to an investor to pay a stated amount by a stated date.' },
      { q: 'How do you calculate an investor\'s share of a capital call?', a: 'Divide the investor\'s commitment by total commitments, then multiply by the call amount. An investor with USD 2 million in a USD 50 million fund holds 4%, so a USD 2,812,500 call means USD 112,500. The fund agreement can set different rules.' },
      { q: 'How often should a fund call capital?', a: 'The fund agreement and the fund\'s cash needs decide this. Some funds call on a regular cycle and others call deal by deal. The free builder models quarterly, semi-annual and annual calls.' },
      { q: 'How often should the schedule be updated?', a: 'Review it every quarter, and after any new close, change in deal timing, recallable distribution or late payment.' },
    ],
  },
  {
    id: '41',
    title: 'LP Portal Software for Fund Managers: What to Look For',
    slug: 'lp-portal-software-for-fund-managers',
    excerpt: 'An LP portal is the secure site where investors see their commitments, statements, notices and documents. Here is a checklist for choosing one, and the questions to ask before you sign.',
    content: `
<p><strong>LP portal software</strong> gives a fund's limited partners (LPs) a secure login to see their own commitment, capital account, notices, statements and documents. The fund manager or administrator publishes once, and each investor sees only their own figures.</p>
<p>A portal is only as good as the data behind it. If the portal sits apart from the investor register and the ledger, someone has to copy numbers across every quarter, and the investor is the first to notice when they differ.</p>
<p>This guide covers what an LP portal should do, how to test one before you buy, and the points that matter for a Singapore or APAC manager.</p>
<h2 id="what-lps-use-it-for">What LPs actually use a portal for</h2>
<p>Most investor requests fall into a short list. A portal should answer each one without an email:</p>
<ul>
<li><strong>Onboarding.</strong> Subscription documents, e-signature, KYC/AML and accreditation checks, and a status they can follow.</li>
<li><strong>Notices.</strong> <a href="/learn/fund-operations/capital-call">Capital call</a> and distribution notices with the amount, due date and payment details.</li>
<li><strong>Position.</strong> Commitment, called capital, unfunded commitment and current value.</li>
<li><strong>Statements.</strong> Capital account statements and performance metrics such as <a href="/learn/lp-reporting/tvpi-dpi-rvpi">TVPI, DPI and RVPI</a>.</li>
<li><strong>Documents.</strong> Fund agreement, side letter, quarterly reports and tax documents.</li>
</ul>
<p>List the last 20 emails your investor relations contact received. Sort them into these five groups. Whatever share lands in the first four is the work a portal should take off your team.</p>
<h2 id="checklist">A buyer's checklist</h2>
<table>
<thead>
<tr><th>Area</th><th>What to check</th><th>Why it matters</th></tr>
</thead>
<tbody>
<tr><td>Data source</td><td>Does the portal read from the investor register and ledger, or from uploaded files?</td><td>Uploaded files go stale and need a person to refresh them.</td></tr>
<tr><td>Access control</td><td>Individual logins, access limited to each investor's own data, and a log of who opened what.</td><td>One investor must never see another's commitment or side letter.</td></tr>
<tr><td>Branding</td><td>Your name, logo and domain, not the vendor's.</td><td>Investors deal with you, not your software supplier.</td></tr>
<tr><td>Multi-fund view</td><td>One login across every fund and vehicle an investor holds.</td><td>Investors in a main fund and its SPVs should not keep several passwords.</td></tr>
<tr><td>Onboarding</td><td>KYC/AML, e-signature and status tracking inside the same flow.</td><td>Paper and email onboarding is where first closes slip.</td></tr>
<tr><td>Notices and payments</td><td>Notices generated from the register, with receipts matched back to each one.</td><td>Late or misdirected payments are easier to catch when the match is automatic.</td></tr>
<tr><td>Mobile</td><td>A responsive layout that works on a phone.</td><td>Many investors check from a phone before they pay.</td></tr>
<tr><td>Exit</td><td>Can you export investor records, documents and the audit log?</td><td>You should be able to leave with your data.</td></tr>
</tbody>
</table>
<h2 id="same-data">Why the portal should share data with administration and accounting</h2>
<p>Take a capital call. The register holds each investor's commitment, the notice is generated from it, the payment is matched in administration, and the receipt posts to the ledger. If the portal reads from the same records, the investor sees the call, the due date and the "paid" status without anyone re-keying a thing.</p>
<p>If it does not, you maintain two versions of the truth. The quarter-end question "why does the portal show a different unfunded amount from the capital account statement?" is then a manual hunt.</p>
<p>At aama.io the investor portal is part of <a href="/products/fund-administration">Fund Administration</a>, and it shares one data model with <a href="/products/fund-accounting">Fund Accounting</a>. You can license either on its own.</p>
<h2 id="questions-to-ask">Ten questions to ask any vendor</h2>
<ol>
<li>Where does the data on the portal come from, and how often does it refresh?</li>
<li>Can one investor see several funds under one login?</li>
<li>How is access limited, and can we see the access log?</li>
<li>Can the portal be white-labelled on our own domain?</li>
<li>Who does the KYC/AML review, and what is stored in the portal?</li>
<li>How are side-letter terms reflected in an investor's notices and statements?</li>
<li>What happens to the portal if we move administrator or end the contract?</li>
<li>Where is the data hosted, and which subprocessors touch it?</li>
<li>What does onboarding our existing investors involve, and how long does it take?</li>
<li>Is the portal priced per investor, per fund or as part of a platform plan?</li>
</ol>
<p>Ask to see the answers in writing. For security, our <a href="/security">security page</a> sets out what we describe publicly, and a vendor you take seriously should be willing to share equivalent detail under NDA.</p>
<h2 id="singapore-points">Points for Singapore and APAC managers</h2>
<ul>
<li><strong>Several jurisdictions.</strong> Investors may sit in Singapore, Hong Kong, Australia and the US. Check the portal handles different tax documents and currencies on one investor record.</li>
<li><strong>Personal data.</strong> Investor KYC files are personal data. Singapore's Personal Data Protection Act 2012 applies to how they are collected, used and stored, so ask where files are hosted and who can open them. Take legal advice on your own obligations.</li>
<li><strong>Umbrella structures.</strong> If you run a <a href="/learn/singapore-fund-structures/vcc">VCC</a> with sub-funds, an investor in one sub-fund should see that sub-fund's figures only. Test this with a dummy investor before you go live.</li>
<li><strong>Launching a first fund.</strong> aama.io's <a href="/emerging-managers">emerging manager launch offer</a> covers investor KYC/AML and LP portal set-up. Fund formation and a licensed host manager are separate costs, quoted before signing.</li>
</ul>
<h2 id="trial">How to test a portal in one afternoon</h2>
<ol>
<li>Create two dummy investors in different funds, one with a side letter.</li>
<li>Issue a capital call and a distribution notice to both.</li>
<li>Log in as each investor and confirm they see only their own numbers.</li>
<li>Record a part payment and check the status and unfunded amount update.</li>
<li>Download the capital account statement and compare it by hand with the register.</li>
</ol>
<p>If any step needs a spreadsheet or a support ticket, note it. That is the work you would carry every quarter.</p>
<p>To plan the notices a portal will carry, build your numbers with the <a href="/tools/capital-call-schedule">capital call schedule builder</a> first. If you are a manager looking at your options, see <a href="/solutions/vc-pe-firms">how aama.io works for PE and VC firms</a>.</p>
<p><em>This article is general information, not legal, tax or investment advice. aama.io is software, not a licensed fund administrator.</em></p>
    `,
    author: 'aama.io',
    authorRole: 'Editorial Team',
    authorImage: '',
    coverImage: '/images/fund-investors.png',
    publishedDate: '2026-12-28',
    readTime: '6 min',
    categories: ['LP Reporting', 'Investor Relations', 'Fund Administration', 'Operations'],
    faqs: [
      { q: 'What is LP portal software?', a: 'LP portal software is a secure site where a fund\'s limited partners log in to see their own commitment, capital account, notices, statements and documents. The manager or administrator publishes once and each investor sees only their own figures.' },
      { q: 'What should an LP portal include?', a: 'At minimum: online onboarding with KYC/AML, capital call and distribution notices, a live view of commitment and unfunded capital, capital account statements, a document vault and an access log. Branding on your own domain and a multi-fund view are also worth checking.' },
      { q: 'Should the LP portal be separate from fund administration software?', a: 'It is easier to keep accurate when the portal reads from the same investor register and ledger as the administration work. A separate portal usually relies on uploaded files, which a person has to refresh after every call, distribution or valuation.' },
      { q: 'Can investors in different funds use one login?', a: 'It depends on the product. Ask whether one login covers every fund and vehicle an investor holds, and test that each fund shows only that investor\'s own data. In aama.io, an investor sees every fund and vehicle they hold under a single login.' },
      { q: 'Does aama.io include an LP portal?', a: 'Yes. The white-labelled investor portal is part of Fund Administration and shares one data model with Fund Accounting. Pricing for fund managers runs from USD 625 to 5,000 per month depending on fund type and AUM, and fund administrators pay from USD 1,500 per month.' },
    ],
  },
  {
    id: '42',
    title: 'RFMC Closed in 2024: What Singapore Fund Managers Do Now (VCFM or LFMC)',
    slug: 'rfmc-closed-vcfm-lfmc-what-to-do',
    excerpt: 'The Registered Fund Management Company (RFMC) regime in Singapore closed to new applicants on 1 August 2024. Here is what replaced it, how to choose between VCFM and LFMC, and what a manager should have ready before applying.',
    content: `
<p>The <strong>Registered Fund Management Company (RFMC)</strong> regime in Singapore closed to new applicants on 1 August 2024. A new manager now applies for a Capital Markets Services licence as a licensed fund management company (LFMC), or, if it only manages venture capital funds, as a venture capital fund manager (VCFM).</p>
<p>If you found this page by searching "RFMC", you are probably reading older guidance or planning a launch from a template that predates the change. This page tells you what to do instead.</p>
<h2 id="what-changed">What changed</h2>
<p>The Monetary Authority of Singapore (MAS) announced in 2024 that it would repeal the RFMC regime on 1 August 2024. Existing RFMCs that wanted to keep managing third-party money had to apply to become an Accredited/Institutional LFMC. Law firm summaries of the MAS announcement describe an application window of 1 April to 30 June 2024, using Form 1AR, with no MAS application fee for the transition.</p>
<p>For a manager starting today, there is no transition route to use. You apply under the licensed framework from the start.</p>
<h2 id="which-route">Which route fits you</h2>
<table>
<thead>
<tr><th>Route</th><th>Who it suits</th><th>Check first</th></tr>
</thead>
<tbody>
<tr><td>VCFM</td><td>Managers that only run venture capital funds for accredited and institutional investors</td><td>Whether the fund meets the qualifying investment test for unlisted, early-stage companies</td></tr>
<tr><td>A/I LFMC</td><td>Most PE, multi-strategy and boutique managers raising from accredited and institutional investors</td><td>Base capital, risk-based capital and headcount</td></tr>
<tr><td>Retail LFMC</td><td>Managers that will take money from retail investors</td><td>Higher capital and heavier compliance</td></tr>
</tbody>
</table>
<p>The capital, headcount and substance figures for each are set out in our <a href="/blog/singapore-fund-administration-licence">Fund Management Licensing in Singapore guide</a>. To see which route your AUM and investor base point to, run the <a href="/tools/mas-licensing-estimator">MAS licensing estimator</a>.</p>
<h2 id="if-you-cannot-license-yet">If you do not want to hold a licence yet</h2>
<p>Many first-time managers do not apply for their own licence at launch. They appoint an already-licensed manager to act as host for the fund. The terms vary, so ask for the fee, the scope of the host's responsibilities and what happens at exit in writing. aama.io does not provide host manager services, and its <a href="/emerging-managers">emerging manager launch offer</a> covers investor KYC/AML and LP portal set-up only. Formation and the licensed host manager are separate costs, quoted before signing.</p>
<h2 id="checklist">What to have ready before you apply</h2>
<ol>
<li>A one-page description of the strategy, target investors and expected fund size.</li>
<li>Names, roles and Singapore residency status of your directors and investment professionals.</li>
<li>A plan for the fund structure. If you are using a <a href="/learn/singapore-fund-structures/vcc">VCC</a>, read <a href="/blog/how-to-set-up-a-vcc-singapore">how to set one up</a> first.</li>
<li>Your service provider list: administrator, auditor, company secretary and compliance support.</li>
<li>A view on the books. Auditors and MAS will expect a clean record from day one, so decide where <a href="/products/fund-accounting">Fund Accounting</a> or your existing ledger will sit before the first close.</li>
</ol>
<p>Do this exercise first, then talk to a licensed compliance adviser with your answers. It shortens the conversation.</p>
<h2 id="old-templates">Spotting out-of-date RFMC material</h2>
<p>Three signs a document predates the change: it tells you to "register" rather than apply for a licence, it describes the RFMC as a lighter option with no capital requirement, or it lists RFMC as an option for a new manager. Replace any such language in your pitch material, PPM drafts and website before investors read it.</p>
<p>For the full launch sequence, see <a href="/blog/how-to-start-a-fund-singapore">how to start a fund in Singapore</a>.</p>
<p><em>This article is general information, not legal or regulatory advice. Check current requirements with MAS and a licensed adviser before you apply. aama.io is software, not a licensed fund manager or administrator.</em></p>
    `,
    author: 'aama.io',
    authorRole: 'Editorial Team',
    authorImage: '',
    coverImage: '/fund-types/vc.jpg',
    publishedDate: '2026-12-30',
    readTime: '5 min',
    categories: ['Licensing', 'Singapore', 'Compliance'],
    faqs: [
      { q: 'Can I still register as an RFMC in Singapore?', a: 'No. The Registered Fund Management Company regime closed to new applicants on 1 August 2024. New managers apply for a Capital Markets Services licence as a licensed fund management company, or as a venture capital fund manager if they only manage venture capital funds.' },
      { q: 'What replaced the RFMC regime?', a: 'Managers now use the licensed framework: the VCFM route for pure venture capital managers, the Accredited/Institutional LFMC for managers serving accredited and institutional investors, and the Retail LFMC for managers that serve retail investors.' },
      { q: 'What happened to existing RFMCs?', a: 'Existing RFMCs that wanted to keep managing third-party funds had to apply to become an Accredited/Institutional LFMC during a 2024 transition window. Check the MAS website for the current position on any specific firm.' },
      { q: 'Do I need my own licence to launch a fund in Singapore?', a: 'Not always. Some first-time managers appoint an already-licensed manager as host. Terms differ, so get the fees, responsibilities and exit terms in writing and take advice from a licensed compliance adviser.' },
    ],
  },
  {
    id: '43',
    title: 'Subscription and Redemption Journal Entries for an Open-Ended Fund: A Worked Example',
    slug: 'subscription-redemption-journal-entries-open-ended-fund',
    excerpt: 'How to price units at the dealing NAV, book a subscription or redemption with an entry or exit fee, and check the journal entry, with a USD 500,000 subscription and a 4,000-unit redemption worked through.',
    content: `
<p>A <strong>subscription journal entry</strong> records cash coming into an open-ended fund and new units being issued to the investor at the dealing NAV per unit. A <strong>redemption journal entry</strong> does the reverse: units are cancelled and cash (or a redemptions payable) is booked for the amount owed to the investor.</p>
<p>Both entries move the same balance, net assets attributable to unitholders, so they have to agree with the unit register and the NAV you publish. This guide works through one of each using the <a href="/tools/subscription-redemption-je">Subscription / Redemption JE Generator</a>, so you can enter the same figures and compare.</p>
<p>It applies to funds that deal in units at a NAV per unit, such as an open-ended or evergreen fund. A closed-end private equity fund calls capital against commitments instead, covered in <a href="/blog/how-to-build-a-capital-call-schedule">how to build a capital call schedule</a>.</p>
<h2 id="inputs">What you need before you book anything</h2>
<table>
<thead>
<tr><th>Input</th><th>Where it comes from</th></tr>
</thead>
<tbody>
<tr><td>Dealing NAV per unit</td><td>The NAV struck for the dealing day, from the administrator's valuation</td></tr>
<tr><td>Subscription amount or units redeemed</td><td>The investor's signed dealing form</td></tr>
<tr><td>Entry or exit fee</td><td>The offering document or fund agreement</td></tr>
<tr><td>Dealing date and cut-off</td><td>The offering document</td></tr>
<tr><td>Currency</td><td>The fund's base currency, and the investor's if different</td></tr>
</tbody>
</table>
<p>The most common error is using the wrong NAV. The price is the NAV for the dealing day named in your documents, not the latest figure on someone's desk. If you are unsure how that figure is built, read <a href="/learn/fund-accounting/nav">what NAV is and how it is calculated</a>.</p>
<h2 id="subscription">Worked example 1: a subscription</h2>
<p>An investor subscribes USD 500,000 on a dealing day when NAV per unit is USD 102.45. The fund charges a 2% entry fee.</p>
<h3>Step 1: take out the entry fee</h3>
<p>2% of USD 500,000 is USD 10,000. That leaves USD 490,000 applied to NAV.</p>
<h3>Step 2: price the units</h3>
<p>USD 490,000 divided by USD 102.45 is 4,782.8209 units. Round to the number of decimal places your offering document allows, and say in your procedures how the rounding difference is treated.</p>
<h3>Step 3: book the entry</h3>
<table>
<thead>
<tr><th>Account</th><th style="text-align: right;">Debit (USD)</th><th style="text-align: right;">Credit (USD)</th></tr>
</thead>
<tbody>
<tr><td>Cash at bank</td><td style="text-align: right;">500,000</td><td></td></tr>
<tr><td>Net assets attributable to unitholders</td><td></td><td style="text-align: right;">490,000</td></tr>
<tr><td>Subscription / entry fee income</td><td></td><td style="text-align: right;">10,000</td></tr>
</tbody>
</table>
<p>Debits equal credits at USD 500,000. The unit register goes up by 4,782.8209 units, and net assets attributable to unitholders goes up by USD 490,000.</p>
<p>Check the fee treatment against your documents. The generator books the fee as income of the fund. In some funds the entry fee is paid to the manager or a distributor, and then it belongs in a payable to that party instead.</p>
<h2 id="redemption">Worked example 2: a redemption</h2>
<p>An investor redeems 4,000 units at the same NAV per unit of USD 102.45, with a 2% exit fee.</p>
<h3>Step 1: value the units</h3>
<p>4,000 units multiplied by USD 102.45 is USD 409,800. This is the amount taken out of net assets attributable to unitholders.</p>
<h3>Step 2: take out the exit fee</h3>
<p>2% of USD 409,800 is USD 8,196. The investor is owed USD 409,800 less USD 8,196, which is USD 401,604.</p>
<h3>Step 3: book the entry</h3>
<table>
<thead>
<tr><th>Account</th><th style="text-align: right;">Debit (USD)</th><th style="text-align: right;">Credit (USD)</th></tr>
</thead>
<tbody>
<tr><td>Net assets attributable to unitholders</td><td style="text-align: right;">409,800</td><td></td></tr>
<tr><td>Cash at bank / redemptions payable</td><td></td><td style="text-align: right;">401,604</td></tr>
<tr><td>Redemption / exit fee income</td><td></td><td style="text-align: right;">8,196</td></tr>
</tbody>
</table>
<p>If the redemption is settled after the dealing day, credit redemptions payable first and clear it when the cash leaves the bank. Under most offering documents the redemption takes effect on the dealing day, so the payable usually belongs in that period rather than the payment day. Check yours.</p>
<h2 id="why-unitholders-balance">Why the balance is a liability in some funds</h2>
<p>Where units are puttable, meaning the holder can hand them back for cash, IAS 32 generally treats the unitholders' interest as a financial liability. The exception is a narrow one for puttable instruments that meet specific conditions, which lets some funds classify them as equity. The IASB sets the criteria in IAS 32, and in Singapore the same requirements apply under SFRS(I) 1-32.</p>
<p>Which one applies to your fund is an accounting policy decision for you and your auditor. The entries above look the same either way. Only the label and the statement where the balance appears change. Our guide to <a href="/blog/ifrs-9-sfrs-i-9-fund-accounting">IFRS 9 and SFRS(I) 9 for funds</a> covers the wider classification questions.</p>
<h2 id="checks">Five checks before you post</h2>
<ol>
<li>The NAV per unit matches the NAV signed off for that dealing day.</li>
<li>Units issued or cancelled agree to the change in the unit register.</li>
<li>Cash received or paid agrees to the bank statement, including any bank charges.</li>
<li>Fee income agrees to the percentage in the offering document, and sits in the right account.</li>
<li>Any equalisation or performance fee adjustment your fund uses has been applied separately.</li>
</ol>
<h2 id="what-the-tool-leaves-out">What the generator does not do</h2>
<p>It is a calculation aid. It does not model equalisation, series or share-class rolls, performance fee crystallisation on redemption, swing pricing, transfers between investors or foreign-currency dealing. Add those by hand or follow your fund's accounting policy. Have your auditor review any entry before it is posted.</p>
<h2 id="software">When a spreadsheet stops being enough</h2>
<p>Dealing entries are simple one at a time. The trouble starts at month-end, when fifty of them have to agree with the unit register, the bank and the NAV. <a href="/products/fund-accounting">Fund Accounting</a> from aama.io keeps the ledger, investor register and NAV in one place, and a person posts each journal voucher. If you run a family office or multi-entity structure, see <a href="/solutions/family-offices">how it works for family offices</a>.</p>
<p>To test your own case, open the <a href="/tools/subscription-redemption-je">generator</a>, enter your dealing NAV and fee, and compare the output with your last month-end entry.</p>
<p><em>The figures here are a worked example, not a benchmark. This article is general information, not accounting, audit, tax or legal advice. Your offering document and your auditor decide how dealing, fees and classification are treated.</em></p>
    `,
    author: 'aama.io',
    authorRole: 'Editorial Team',
    authorImage: '',
    coverImage: '/images/fund-detail.png',
    publishedDate: '2027-01-01',
    readTime: '6 min',
    categories: ['Fund Accounting', 'Fund Administration', 'Operations'],
    faqs: [
      { q: 'What is the journal entry for a fund subscription?', a: 'Debit cash for the gross amount received. Credit net assets attributable to unitholders for the amount applied to NAV (units issued multiplied by NAV per unit), and credit subscription or entry fee income for any fee the fund keeps.' },
      { q: 'What is the journal entry for a fund redemption?', a: 'Debit net assets attributable to unitholders for the units cancelled multiplied by the dealing NAV per unit. Credit cash or redemptions payable for the net amount owed to the investor, and credit redemption or exit fee income for any exit fee.' },
      { q: 'How many units does an investor receive on subscription?', a: 'Units issued equal the amount invested after any entry fee, divided by the dealing NAV per unit. For example, USD 490,000 at a NAV of USD 102.45 gives 4,782.8209 units. Rounding rules come from the offering document.' },
      { q: 'Are unitholders\' interests a liability or equity?', a: 'Where units are puttable, IAS 32 generally treats the holders\' interest as a financial liability unless the fund meets the limited exception for puttable instruments. Your accounting policy and your auditor decide which applies.' },
      { q: 'Does this apply to a closed-end private equity fund?', a: 'Usually not. A closed-end fund calls capital against commitments rather than issuing units at a dealing NAV, although some closed-end funds do issue units on later closes. Check your fund agreement.' },
    ],
  },
];

// Listing payload — omits the heavy `content` field to keep responses small.
export type BlogPostSummary = Omit<BlogPost, 'content'>;

export function getAllPosts(): BlogPostSummary[] {
  return blogPosts.map(({ content, ...rest }) => rest);
}

export function getPostBySlug(slug: string): BlogPost | null {
  return blogPosts.find((post) => post.slug === slug) ?? null;
}

// ---------------------------------------------------------------------------
// Cross-linking: every post surfaces related posts, a matching solution page
// and relevant calculator tools, so the blog, solutions and tools sections
// stay woven together for both crawlers and readers rather than sitting as
// three separate silos.
// ---------------------------------------------------------------------------

/** Only very confident category → solution matches; everything else is left unmapped
 *  rather than forcing a loose association. */
const CATEGORY_SOLUTION: Record<string, string> = {
  SPVs: 'spv-syndicates',
  'Venture Capital': 'vc-pe-firms',
  'Private Equity': 'vc-pe-firms',
  'Fund Waterfalls': 'vc-pe-firms',
  'Carried Interest': 'vc-pe-firms',
  'Family Offices': 'family-offices',
  VCC: 'family-offices',
  'Private Credit': 'private-credit',
};

const CATEGORY_TOOLS: Record<string, string[]> = {
  'Capital Calls': ['/tools/capital-call-schedule', '/tools/drawdown-notice'],
  SPVs: ['/tools/delaware-spv-compliance-calendar', '/tools/capital-call-schedule', '/tools/fee-carry-modeler', '/tools/co-investment-modeler'],
  'Venture Capital': ['/tools/co-investment-modeler', '/tools/irr-tvpi-dpi-calculator'],
  'Private Equity': ['/tools/waterfall', '/tools/irr-tvpi-dpi-calculator'],
  'Fund Waterfalls': ['/tools/waterfall', '/tools/waterfall-comparator'],
  'Carried Interest': ['/tools/fee-carry-modeler', '/tools/carried-interest-tax'],
  'Fund Performance': ['/tools/irr-tvpi-dpi-calculator', '/tools/vintage-benchmarker'],
  'LP Reporting': ['/tools/irr-tvpi-dpi-calculator'],
  VCC: ['/tools/vcc-comparator', '/tools/vcc-cost-estimator'],
  Licensing: ['/tools/mas-licensing-estimator'],
  'Tax Incentives': ['/tools/carried-interest-tax'],
  'Fund Accounting': ['/tools/bond-je-generator', '/tools/fx-revaluation-je', '/tools/subscription-redemption-je'],
  'IFRS 9': ['/tools/bond-je-generator', '/tools/fx-revaluation-je'],
  'IFRS Compliance': ['/tools/bond-je-generator'],
  'Fund Setup': ['/tools/vcc-cost-estimator', '/tools/mas-licensing-estimator'],
  'Emerging Managers': ['/tools/mas-licensing-estimator', '/tools/vcc-cost-estimator'],
};

/** Other posts sharing the most categories with this one, newest first as a tiebreak. */
export function getRelatedPosts(slug: string, limit = 3): BlogPostSummary[] {
  const current = getPostBySlug(slug);
  if (!current) {return [];}

  return getAllPosts()
    .filter((p) => p.slug !== slug)
    .map((p) => ({
      post: p,
      score: p.categories.filter((c) => current.categories.includes(c)).length,
    }))
    .sort(
      (a, b) =>
        b.score - a.score ||
        new Date(b.post.publishedDate).getTime() - new Date(a.post.publishedDate).getTime()
    )
    .slice(0, limit)
    .map((s) => s.post);
}

/** The one solution page this post's categories most confidently point to, if any. */
export function getRelatedSolution(categories: string[]): SolutionNav | undefined {
  for (const c of categories) {
    const slug = CATEGORY_SOLUTION[c];
    if (slug) {return solutionBySlug(slug);}
  }
  return undefined;
}

/** Up to `limit` distinct calculator tools relevant to this post's categories. */
export function getRelatedTools(categories: string[], limit = 3): { path: string; title: string }[] {
  const paths: string[] = [];
  categories.forEach((c) => {
    (CATEGORY_TOOLS[c] ?? []).forEach((p) => {
      if (!paths.includes(p)) {paths.push(p);}
    });
  });
  return paths.slice(0, limit).map((path) => ({ path, title: TOOL_CONTENT[path]?.seoTitle ?? path }));
}
