# Aama.io — Organic Traffic Strategy & Keyword → URL Map

> Working document for the SEO/content roadmap. Phasing: **Singapore → APAC → Global.**
> **Positioning category (deck/narrative, NOT a search term):** *End-to-End Fund Operating Platform / "Fund OS"*. Nobody searches this — keep it for pitch/brand copy only.
> **SEO surfaces lead with how buyers actually search:** *fund administration software Singapore*, *fund accounting software*, *LP portal for fund managers*. Primary anchor: **Fund Administration Software Singapore**. Titles, meta descriptions, H1s and section eyebrows must use query language, not category language.

## Strategic thesis (validated against live SERPs, June 2026)

The head term **"fund administration software Singapore"** is a crowded, mixed-intent SERP owned by service firms (IQ-EQ, Lanturn, BoardRoom, CSC) and entrenched software (Carta APAC, RAISE, Dynamo). It is a long, slow fight and half the searchers want to *outsource*, not buy software.

The winnable, high-value traffic is **one step upstream**: the Singapore fund-formation & regulatory cluster, and the calculator/tool cluster — where the ICP (emerging GPs, family offices, fund admins) searches *before* they need a fund-ops platform, and where the competition (Auptimate, microsites) is beatable. These are **low-volume, high-value B2B terms**: optimise for intent and demo conversion, not impressions.

Leverage points we already own: **13 free calculators**, a now server-rendered **blog**, `llms.txt` + AI-crawler allowances for **AEO**.

---

## Finalized keyword hierarchy (decisive picks)

**Anchors**
1. **`fund administration software Singapore`** — #1 primary anchor. Exact buyer intent, geo-defensible, both tracks search it. *(live: homepage title/H1/desc)*
2. **`private equity fund administration software`** — #2 **global** anchor. Excludes mutual-fund/retail noise, high commercial intent; the comparison roundups ranking for it (Allvue, Carta, Juniper Square) are beatable with genuinely deeper content. → **needs a dedicated page** (`/solutions/private-equity-fund-administration` or `/pe-fund-administration-software`).
3. **`venture capital fund administration software`** — sister page. Lower volume, but the **VCC angle makes us near-uncontested in Singapore**. → dedicated VC page.

**Two-track supporting cluster** (mind the subject flip)
- **Track 1 — fund admin firms (operators):** `software for fund administrators`, `fund administrator software`. Signals an *admin firm buying its own ops platform*, not a GP shopping for an administrator. Small volume, almost nobody writes for it — the white-label / Capital-Engine story. → `/solutions/fund-administrators` (white-label).
- **Track 2 — GP founders:** `fund administration for emerging managers`, `in-house fund administration software`. The "should I self-administer my first fund?" searcher — highest-leverage long-tail buyer. → pillar content + the emerging-manager page (content already partly exists in `/blog/how-to-start-a-fund-singapore`).

**Feature-intent (tool-led, mid-evaluation, high-convert)** — each justifies a calculator/tool as the ranking asset:
- `capital call software` → `/tools/capital-call-schedule`
- `distribution waterfall software` → `/tools/waterfall` (the Waterfall Engine)
- `NAV calculation software` → new tool/feature page
- `LP portal software` → LP-portal module page

**Singapore moat long-tail** (tiny individually, compounding topical authority — nobody else can write these with real regulatory depth):
- `VCC fund administration`, `VCC sub-fund accounting` → new pages (pair with the shipped VCC pillar)
- ⚠️ `MAS RFMC compliance software` — **RFMC closed to new applicants 1 Aug 2024.** Don't target it as a live regime. Instead target `MAS LFMC compliance software` / `VCFM compliance`, **and** consider an `RFMC → LFMC transition` page to capture residual "RFMC" searches and redirect them (high regulatory-depth signal).

**Excluded — do NOT target:** `custom fund administration software`. Attracts bespoke-development / agency shoppers and invites scope-creep conversations, not SaaS buyers. Aama.io is a **configurable product, not a custom build** — keep "custom" out of the keyword set and the copy entirely.

---

## Cluster A — Singapore fund formation & regulation (Priority 1, most defensible)

| Keyword theme | Example queries | Target URL | Status |
|---|---|---|---|
| VCC setup | how to set up a VCC, VCC cost, VCC structure, VCC vs company | `/blog/how-to-set-up-a-vcc-singapore` | ✅ **shipped** |
| 13O / 13U | section 13O, 13U, 13O vs 13U, family office tax incentive Singapore | `/blog/section-13o-vs-13u-singapore` | ✅ **shipped** |
| VCC cost (tool) | VCC cost calculator, VCC setup fees | `/tools/vcc-cost-estimator` | ✅ live |
| VCC structure (tool) | umbrella vs standalone VCC | `/tools/vcc-comparator` | ✅ live |
| Licensing | VCFM licence, LFMC, A/I vs retail, fund administration licence Singapore | `/blog/singapore-fund-administration-licence` + `/tools/mas-licensing-estimator` | ✅ **shipped** |
| 13O/13U eligibility (tool) | 13O calculator, family office eligibility | **new tool** `/tools/family-office-incentive` | ⬜ **gap — validated demand** |
| Fund setup | how to start a VC fund Singapore, how to launch a PE fund, emerging manager first fund | `/blog/how-to-start-a-fund-singapore` (hub linking VCC/licence/13O/IFRS 9) | ✅ **shipped** |
| SPV | set up an SPV Singapore, Singapore SPV vs VCC, syndicate investment | `/blog/singapore-spv-formation-and-administration` + `/learn/singapore-fund-structures/singapore-spv` | ✅ **shipped** |

## Cluster B — Fund operations & accounting concepts (Priority 1, tool-led, global-evergreen)

| Keyword theme | Example queries | Target URL | Status |
|---|---|---|---|
| Waterfalls | distribution waterfall, American vs European, GP catch-up, preferred return | `/tools/waterfall`, `/tools/waterfall-comparator` + existing blog | ✅ live |
| Carried interest | carried interest calculation, carry tax | `/tools/carried-interest-tax`, `/tools/fee-carry-modeler` | ✅ live |
| Performance | IRR vs TVPI, DPI, RVPI, MOIC, J-curve | `/tools/irr-tvpi-dpi-calculator` + existing blog | ✅ live |
| Capital calls / NAV | capital call, drawdown notice, NAV calculation | `/tools/capital-call-schedule`, `/tools/drawdown-notice` | ✅ live |
| **IFRS 9 / SFRS(I) 9** | IFRS 9 for funds, SFRS(I) 9 fund accounting, amortised cost, ECL | `/blog/ifrs-9-sfrs-i-9-fund-accounting` + JE tools | ✅ **shipped** |

## Cluster C — Category / module landing pages (Priority 2 — build after A/B authority)

| Keyword | Target URL | Status |
|---|---|---|
| fund accounting software IFRS 9 Singapore | `/products/fund-accounting` (re-optimise) | exists |
| LP portal software for fund managers | `/blog/lp-portal-software-for-fund-managers` (blog shipped 2026-12-28; `/products/lp-portal` page still open) | ✅ **blog shipped** |
| deal flow CRM for fund managers | `/products/deal-flow-crm` | ⬜ new |
| virtual data room PE VC Singapore | `/products/data-room` | ⬜ new |
| SPV administration software Singapore | `/products/spv-administration` | ⬜ new |
| fund back office automation software | `/products/back-office-automation` | ⬜ new |
| **comparison / alternative** (high-convert, undefended) | `/alternatives` (hub) | ⬜ new |

## Cluster D — Segment / persona pages (Priority 2, long-tail high-convert)

| Keyword | Target URL | Status |
|---|---|---|
| white-label fund administration platform | `/solutions/fund-administrators` | ✅ live |
| family office fund administration software APAC | `/solutions/family-offices` (re-optimise) | exists |
| PE/VC fund administration software Singapore | `/solutions/vc-pe-firms` (re-optimise) | exists |
| **private credit fund administration software** / direct lending fund accounting / credit fund IFRS 9 | `/solutions/private-credit` | ✅ **shipped** |

**Private credit note:** strong, defensible vertical — credit funds live in the IFRS 9 / SFRS(I) 9 machinery (amortised cost, effective-interest, **ECL staging**, PIK) that equity-fund tools handle poorly. Page leads with that edge. Long-tail to build out: `direct lending fund administration`, `private credit fund accounting software`, `expected credit loss fund software`, `BDC / credit fund NAV`.

---

## Cluster E — Comparison, alternatives and category pages (shipped 2026-10-31)

Data lives in `lib/compare.ts`; templates in `components/Compare/Compare.tsx`. Adding an entry to `COMPETITORS`, `ALTERNATIVES` auto-wires the route and sitemap. Head-to-head `/compare` pages were removed (2026-11-03, legal risk); only alternatives and category pages are published. `COMPETITORS` is now source data for the alternatives pages.

| Type | URL | Target intent |
|---|---|---|
| Alternatives | `/alternatives` hub: one section and anchor each for Carta, Juniper Square and Allvue (`ALTERNATIVES_HUB` in `lib/compare.ts`). Investran is folded into the fund administration guide. Split a vendor into its own page only when Search Console shows impressions and there is unique material | `X alternatives` |
| Alternatives | `/alternatives/best-fund-administration-software` (merged Singapore fund administration and emerging-manager fund accounting guide) | best-of intent |

SPV layer (added 2026-10-31): `/alternatives/best-spv-administration-software` (Sydecar, Auptimate and AngelList are folded into this guide; per-vendor pages return when each has its own material), . Competitor SPV prices are deliberately not quoted (vendor-written and conflicting).

Rules: no competitor pricing or weakness claims unless sourced; every page names where the competitor is stronger; Aama.io claims limited to live product. Re-verify competitor text each quarter (`REVIEWED` in `lib/compare.ts`). Not yet verified from public sources: Investran ownership/hosting, Fundwave KYC scope. Statements there are deliberately generic.

## Geographic phasing

- **Phase 1 (0–6 mo) — Singapore:** Clusters A + B + optimise the 13 tool pages. Own VCC / 13O-13U / licensing / SPV education + calculators.
- **Phase 2 (6–18 mo) — APAC:** Replicate Cluster A for adjacent jurisdictions — **Hong Kong OFC** (VCC analogue), **India AIF** (Cat I/II/III), **Malaysia/Labuan**, **Indonesia**. Add APAC modifiers to category terms.
- **Phase 3 (18 mo+) — Global:** Compete on evergreen Cluster B + category terms without geo modifier; emerging-manager content for US/UK. Lead with IFRS 9 / mid-market angle, not head-to-head on "fund admin software."

## Cross-cutting

- **AEO:** keep facts dated + sourced (MAS/ACRA/IRAS); structured SG pages get cited by ChatGPT/Perplexity. `llms.txt` already lists key pages.
- **E-E-A-T (YMYL finance):** author bios with credentials, citations, disclaimers, current regulatory figures.
- **⚠️ Data hygiene:** 4 tools use placeholder figures (MAS fees, TER peers, carry tax rates, vintage quartiles). Replace with sourced, dated data **before** driving traffic to them — wrong regulatory numbers in a YMYL niche damage rankings and trust.
- **⚠️ Outdated regime in `mas-licensing-estimator`:** its `seoTitle`/logic still reference **RFMC**, which closed to new applicants on 1 Aug 2024. Update to the VCFM / A/I LFMC / Retail LFMC framework (see `/blog/singapore-fund-administration-licence`) so the tool matches the new pillar.

## First-90-days priority order

1. Replace the 4 placeholder-data tool datasets.
2. ✅ Foundational SEO fixes (title double-brand, blog SSR, dynamic sitemap, llms.txt) — *done.*
3. ✅ Ship first 2 Cluster A pillars (VCC, 13O/13U) — *done.*
4. Build the remaining Cluster A pillars (licensing, fund setup, SPV) + the 13O/13U eligibility tool.
5. Write the IFRS 9 / SFRS(I) 9 pillar (Cluster B differentiator).
6. Ship 2–3 comparison pages (vs Auptimate / Carta APAC).
7. **Measure:** Cluster A/B rankings + clicks, tool-page → demo conversion, assisted pipeline — not raw traffic.


Update 2026-11-04: the `/software/*` category pages were removed to avoid overlapping the product pages. The "software" terms now live in the product pages' `seoTitle` and `keywords` (`lib/platforms.ts`, `pages/products/spv-fund-management.tsx`).

Update 2026-11-04: `/alternatives/{sydecar,auptimate,angellist}` removed and folded into the SPV guide. Alternatives pages now describe Aama.io's own offer, plus a "How a move works" section, and make no claims about the named vendor.

Update 2026-11-05: `/alternatives/{carta,juniper-square,allvue}` merged into one hub at `/alternatives`. Guides: `/alternatives/best-fund-administration-software` and `/alternatives/best-spv-administration-software`.

Update 2026-12-25: `/blog/how-to-build-a-capital-call-schedule` shipped to support `/tools/capital-call-schedule` (`capital call schedule`, `capital call software`). It links to the tool, the drawdown notice generator and the capital call glossary term.

Update 2026-12-29: glossary term `/learn/lp-reporting/capital-account-statement` shipped (`capital account statement`, `LP capital account`), with two FAQ items (`capital-account-statement`, `nav-vs-capital-account`). Linked from the NAV term and the LP portal blog post.

Update 2026-12-30: `/blog/rfmc-closed-vcfm-lfmc-what-to-do` shipped (RFMC to LFMC/VCFM transition page for residual RFMC searches). Linked from the licensing post.

Update 2026-12-31: refreshed `/blog/transforming-fund-operations-of-private-equity` (`private equity fund administration software`): direct-answer lead, links to the capital call, waterfall, IFRS 9, LP portal and side-letter posts, and an FAQ extended to 5 questions. Linked from the fund management vs administration post.

Update 2027-01-01: `/blog/subscription-redemption-journal-entries-open-ended-fund` shipped to support `/tools/subscription-redemption-je` (`subscription journal entry`, `redemption journal entry`, `unit pricing dealing NAV`). Linked from the IFRS 9 / SFRS(I) 9 post; it links to the tool, the NAV glossary term, Fund Accounting and the family offices page.
