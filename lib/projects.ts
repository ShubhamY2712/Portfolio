// Portfolio (/projects) and case-study (/work/<slug>) content. Copy approved 29 Nov 2026
// (pickers + review doc). Facts come from each product's repo, README or model card.

export type ProductSlug = "invai" | "creditsaathi" | "groundtruth";
export type FilterKey = "all" | "live" | "in-progress" | "prototype" | "has-video";
export type Evidence = "measured" | "code" | "sourced" | "live";

export type Action = { label: string; href: string | null; note?: string };

export type Metric = { value: string; label: string; evidence: Evidence; note: string; icon: "check" | "shield" | "layers" | "up" | "people" | "pin" | "globe" | "spark" };

export type Section = { label: string; title: string; body: string };

export type SourceLink = { label: string; hint: string; href: string };

export type Product = {
  slug: ProductSlug;
  id: string;
  name: string;
  logo: { src: string; w: number; h: number };
  tagline: string;
  tags: string[];
  pitch: string;
  domain: string;
  status: string;
  filters: FilterKey[];
  thumb: string;
  poster: string;
  actions: { demo: Action; pitch: Action; live: Action; code: Action };
  study: {
    lede: string;
    sticky: string;
    diorama: { src: string; w: number; h: number };
    shot?: { src: string; w: number; h: number; alt: string };
    metrics: Metric[];
    sections: Section[];
    unmeasured: string[];
    sources: SourceLink[];
    artifacts: string[];
    credit: string;
    evidence: { title: string; type: string; supports: string; href: string }[];
  };
};

export const PAGE = {
  eyebrow: "Portfolio",
  h1: ["Problems I ", "turned into products."] as const,
  sub: "Every product here started with someone stuck, and a question I couldn't let go of.",
  select: "Select a product",
  stageLabel: "Pitch video",
  videoSoon: "Pitch video · coming soon",
  star: "Every star on GitHub is a vote for the next version.",
  buttons: { demo: "Watch demo video", pitch: "Watch pitch", live: "Live product", code: "GitHub", study: "Case study" },
  caseLink: "Read the whole story",
  keyOutcomes: "Key outcomes",
  back: "Portfolio",
};

export const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "live", label: "Live" },
  { key: "in-progress", label: "In progress" },
  { key: "prototype", label: "Prototype" },
  { key: "has-video", label: "Has video" },
];

export const SECTION_LABELS: string[] = ["The problem", "Who it's for", "Key decisions", "What I built", "What changed", "What's next"];

export const EVIDENCE_LABEL: Record<Evidence, string> = {
  measured: "Measured",
  code: "Built into the code",
  sourced: "Sourced",
  live: "Live",
};

const SOON: Action = { label: "", href: null };

export const PRODUCTS: Product[] = [
  {
    slug: "invai",
    id: "IA-01",
    name: "InvAI",
    logo: { src: "/art/portfolio/logo-invai.webp", w: 811, h: 240 },
    tagline: "The stockroom that thinks one step ahead.",
    tags: ["AI", "SaaS", "Supply chain"],
    pitch: "AI-powered SaaS for supply chain intelligence, from single-store retailers to franchises.",
    domain: "Supply chain",
    status: "In progress",
    filters: ["all", "in-progress"],
    thumb: "/art/home/work-invai.webp",
    poster: "invai",
    actions: {
      demo: SOON,
      pitch: SOON,
      live: { label: "Live on localhost", href: "https://github.com/ShubhamY2712/InvAi#-quick-start" },
      code: { label: "Peek at the code", href: "https://github.com/ShubhamY2712/InvAi" },
    },
    study: {
      lede: "Small shops lose money where they can't see it: expired stock, oversold items, late suppliers. InvAI is my bet that big-retail stock intelligence can be simple enough for a kirana store. Phase 1, the backend, is built and tested.",
      sticky: "Trust first. Then the AI.",
      diorama: { src: "/art/portfolio/case-invai.webp", w: 1400, h: 689 },
      metrics: [
        { value: "373", label: "automated tests passing", evidence: "measured", icon: "check", note: "Run on 27 Nov 2026; 14 more need PostgreSQL and were skipped." },
        { value: "0", label: "oversells in 300 orders at once", evidence: "measured", icon: "layers", note: "Stress runs on PostgreSQL: no lost updates, no deadlocks." },
        { value: "Tamper-proof", label: "stock ledger", evidence: "code", icon: "shield", note: "Database triggers reject any edit or deletion of past stock records." },
      ],
      sections: [
        { label: SECTION_LABELS[0], title: "Every expired box is money in the bin.", body: "Stockouts, overstock, spoilage and unreliable suppliers hit a corner shop as hard as a national chain. The difference is tooling: enterprise inventory software is priced and built for companies with operations teams, so most shops still run on a register, memory and phone calls. The opportunity is a product whose complexity grows with the business, from one shop to a chain." },
        { label: SECTION_LABELS[1], title: "Shops that outgrew the notebook.", body: "Three users with different jobs: the owner who needs to know what's losing money, the manager who reorders, and the staff who sell and restock. Each sees only what their role needs, and each business's data stays walled off from every other, so one product can safely serve many shops." },
        { label: SECTION_LABELS[2], title: "Trust first, AI second.", body: "The tempting place to start was the AI Co-Pilot. I sequenced it last. An assistant that reorders from wrong numbers loses a shopkeeper's trust for good, so Phase 1 had one job: make stock numbers impossible to get wrong. That meant selling the soonest-expiring batch first, exact decimals for money and weight, and a stock ledger the database refuses to let anyone edit." },
        { label: SECTION_LABELS[3], title: "The backbone: stock, batches, roles and orders.", body: "A FastAPI and PostgreSQL backend with isolated business workspaces, Owner/Manager/Staff access, batch and expiry tracking, audits, a purchase-order lifecycle, a supplier scorecard (lead time, on-time and fill rates), daily sales reports in India time and a nightly expiry check. Business logic sits in its own services layer, so the future AI will call the same tested code as the app." },
        { label: SECTION_LABELS[4], title: "300 orders at once. Not one oversold.", body: "I defined \"done\" as correctness under pressure, not features shipped. Stress runs pushed 300 mixed sales, audits and expiry checks through parallel threads on PostgreSQL: zero overselling, zero lost updates, zero deadlocks. 373 automated tests pass, including checks that every product's stock equals the sum of its batches." },
        { label: SECTION_LABELS[5], title: "Teaching the stockroom to see ahead.", body: "With numbers a shop can trust, the AI can start earning its place. Next comes the web dashboard, then a Co-Pilot that answers \"What's running low?\" in plain language, demand forecasts from each shop's own sales, and an agent that drafts purchase orders for one-click approval. The first metric to prove: less stock thrown away each month." },
      ],
      unmeasured: [
        "No real shops use it yet; every result above comes from tests and stress runs.",
        "The dashboard and every AI feature are planned, not built.",
        "Before going public it still needs login rate limiting, pagination on large lists and CI on every push.",
        "Waste is recorded in quantities only, so it has no money value yet.",
      ],
      sources: [
        { label: "GitHub repo", hint: "Code, tests and roadmap", href: "https://github.com/ShubhamY2712/InvAi" },
        { label: "Run it locally", hint: "Setup steps in the README", href: "https://github.com/ShubhamY2712/InvAi#-quick-start" },
        { label: "Known gaps", hint: "What's left before going public", href: "https://github.com/ShubhamY2712/InvAi/blob/main/TODO.md" },
      ],
      artifacts: ["FastAPI", "PostgreSQL 17", "Alembic", "pytest", "JWT auth"],
      credit: "Solo build · Product, backend and tests by me · Phase 1 complete",
      evidence: [
        { title: "Test suite (tests/)", type: "Measured", supports: "373 automated tests passing", href: "https://github.com/ShubhamY2712/InvAi#-testing" },
        { title: "README: Engineering highlights", type: "Measured", supports: "0 oversells in 300 orders at once", href: "https://github.com/ShubhamY2712/InvAi#-engineering-highlights" },
        { title: "Append-only ledger migration", type: "Built into the code", supports: "Tamper-proof stock ledger", href: "https://github.com/ShubhamY2712/InvAi/blob/main/migrations/versions/20ef20ef2e0a_integrity_foreign_keys_and_append_only_ledger.py" },
        { title: "TODO.md: known gaps", type: "Document", supports: "What isn't measured yet", href: "https://github.com/ShubhamY2712/InvAi/blob/main/TODO.md" },
      ],
    },
  },
  {
    slug: "creditsaathi",
    id: "CS-02",
    name: "CreditSaathi",
    logo: { src: "/art/portfolio/logo-creditsaathi.webp", w: 1179, h: 240 },
    tagline: "AI that reads trust where banks see blanks.",
    tags: ["AI", "ML", "FinTech"],
    pitch: "Alternative credit scoring for gig workers and MSMEs, with a fairness audit built in.",
    domain: "FinTech",
    status: "Prototype",
    filters: ["all", "live", "prototype"],
    thumb: "/art/home/work-creditsaathi.webp",
    poster: "creditsaathi",
    actions: {
      demo: SOON,
      pitch: SOON,
      // Live link arrives later; until then the button shows "link coming soon".
      live: { label: "Take it for a spin", href: null, note: "Link coming soon" },
      code: { label: "Peek at the code", href: "https://github.com/ShubhamY2712/Creditsaathi" },
    },
    study: {
      lede: "More than half the borrowers in our data had no usable credit score, and a typical bank rule turns almost all of them away. CreditSaathi is an AI credit-scoring prototype that finds the good borrowers in that blind spot without taking on more risk. It's our final-year project: I led a team of four and built the risk model.",
      sticky: "No score shouldn't mean no loan.",
      diorama: { src: "/art/portfolio/case-creditsaathi.webp", w: 1400, h: 768 },
      metrics: [
        { value: "2.4×", label: "more repayers approved", evidence: "measured", icon: "up", note: "62.4% instead of 25.6%, at the same default rate as the bank rule." },
        { value: "233,154", label: "real borrowers", evidence: "measured", icon: "people", note: "Vehicle-loan records the model learned from." },
        { value: "16×", label: "more no-score repayers approved", evidence: "measured", icon: "spark", note: "53.6% instead of 3.2%, on 34,974 held-out borrowers." },
      ],
      sections: [
        { label: SECTION_LABELS[0], title: "Good borrowers, invisible to the bureau.", body: "In 233,154 real vehicle loans, 55.7% of borrowers had no usable bureau score. A common bank rule (approve at 700 or above) approved just 3.2% of those who went on to repay. That's lost business for lenders, and lost access for people whose only gap is a missing credit file." },
        { label: SECTION_LABELS[1], title: "Gig workers and shop owners the bureau can't see.", body: "The borrower is a first-time or self-employed applicant with a thin or missing file. The buyer is a loan officer who wants to say yes safely. So the product works one applicant at a time: the bank rule and CreditSaathi side by side, each with a plain-language \"why\"." },
        { label: SECTION_LABELS[2], title: "Fairness gets tested, not assumed.", body: "Three rules shaped the model. Age, state and group details never go in; they're used only to audit it. Common-sense limits are locked: more missed payments or more debt can never raise a score. And every comparison holds risk equal, so a higher approval rate means better decisions, not looser lending." },
        { label: SECTION_LABELS[3], title: "A risk model that learned from 233,154 real loans.", body: "An XGBoost model that scores applicants from 300 to 900 using 29 inputs: loan details, employment, KYC documents and repayment history. It was tuned over 60 trials and is checked by automated tests. For self-employed applicants, where data is scarce, a transfer-learning version borrows patterns from salaried borrowers and beat the plain model in 5 out of 5 samples." },
        { label: SECTION_LABELS[4], title: "2.4× more good borrowers hear \"yes\".", body: "On 34,974 borrowers the model never saw, at the same default rate as the bank rule (16.1% against 16.2%), CreditSaathi approves 62.4% of repayers instead of 25.6%. Among repayers with no bureau score, approvals rise from 3.2% to 53.6%, and the approval gap between under-30s and older borrowers shrinks from 7.3 to 3.9 points. Our research paper is submitted to IEEE SANKALP 2027." },
        { label: SECTION_LABELS[5], title: "From a live prototype to real lenders.", body: "Next, the data the model doesn't have yet (income, UPI and bank statements), more loan types than two-wheelers, and a pilot with a lender to measure real repayment, not just test-set results." },
      ],
      unmeasured: [
        "Accuracy is modest (AUC about 0.63); the gain comes from repayment history and loan details, not alternative data.",
        "It learned from two-wheeler loans only; bigger loans get a warning.",
        "Gender, rural/urban, MSMEs and farmers can't be tested on this data.",
        "No lender has used it on real applicants yet.",
      ],
      sources: [
        { label: "GitHub repo", hint: "Model, data notes and build guide", href: "https://github.com/ShubhamY2712/Creditsaathi" },
        { label: "Model card", hint: "Results, fairness and limits", href: "https://github.com/ShubhamY2712/Creditsaathi/blob/main/ml/reports/MODEL_CARD.md" },
      ],
      artifacts: ["XGBoost", "Optuna", "Python", "pytest", "FastAPI", "Next.js"],
      credit: "Team of 4 · I led the project and built the model · Live prototype",
      evidence: [
        { title: "Model card: results at equal risk", type: "Measured", supports: "2.4× more repayers approved; 16× more no-score repayers approved", href: "https://github.com/ShubhamY2712/Creditsaathi/blob/main/ml/reports/MODEL_CARD.md" },
        { title: "Model card: data", type: "Measured", supports: "233,154 real borrowers", href: "https://github.com/ShubhamY2712/Creditsaathi/blob/main/ml/reports/MODEL_CARD.md" },
        { title: "Model card: limitations", type: "Document", supports: "What isn't measured yet", href: "https://github.com/ShubhamY2712/Creditsaathi/blob/main/ml/reports/MODEL_CARD.md" },
      ],
    },
  },
  {
    slug: "groundtruth",
    id: "GT-03",
    name: "Groundtruth",
    logo: { src: "/art/portfolio/logo-groundtruth.webp", w: 1143, h: 240 },
    tagline: "Your first India GCC, planned with receipts.",
    tags: ["AI", "Data", "Strategy"],
    pitch: "Helps companies pick their first India GCC city, with every number linked to its source.",
    domain: "GCC strategy",
    status: "Live prototype",
    filters: ["all", "live", "prototype"],
    thumb: "/art/home/work-groundtruth.webp",
    poster: "groundtruth",
    actions: {
      demo: SOON,
      pitch: SOON,
      live: { label: "Take it for a spin", href: "https://groundtruth-bay.vercel.app" },
      code: { label: "Peek at the code", href: "https://github.com/ShubhamY2712/Groundtruth" },
    },
    study: {
      lede: "Picking a city for a first Global Capability Centre (GCC) in India locks in years of cost, yet the public numbers disagree wildly. Groundtruth is a planner that ranks cities by the true cost of your team, counts only the incentives you qualify for, and traces every figure to its source. Built for an AI Product internship challenge.",
      sticky: "Every number has a receipt.",
      diorama: { src: "/art/portfolio/case-groundtruth.webp", w: 1400, h: 743 },
      shot: { src: "/art/casestudy/groundtruth-plan.webp", w: 1200, h: 717, alt: "Groundtruth's Plan tab ranking Indian cities by 3-year cost" },
      metrics: [
        { value: "30", label: "public sources", evidence: "sourced", icon: "pin", note: "Every sourced figure in the app links to one." },
        { value: "1", label: "live app anyone can try", evidence: "live", icon: "globe", note: "Deployed and public, with tests on every push." },
        { value: "1,800+", label: "GCCs mapped across 11 cities", evidence: "sourced", icon: "layers", note: "Sum of the published counts, from Bengaluru's 437 to Ahmedabad's 45-plus." },
      ],
      sections: [
        { label: SECTION_LABELS[0], title: "Choosing a GCC city on gut feel is a costly guess.", body: "India has more than 2,000 GCCs, but even the basics depend on who you ask: published GCC counts range from 536 to 2,117, and office rents for the same city differ by up to 37%. First-time, mid-market companies make this call on referrals, without an India team or a Big 4 budget." },
        { label: SECTION_LABELS[1], title: "Leaders planning their first India GCC.", body: "The founder, CFO or operations head who has to pick a city and defend it to a board. They don't need another report; they need a plan they can check line by line and change when their assumptions change." },
        { label: SECTION_LABELS[2], title: "When sources disagree, show both. Never average.", body: "Averaging two conflicting numbers looks tidy but hides the risk. I chose transparency over one neat answer: Groundtruth shows every value, explains which one it uses by default and why, flags sources with commercial interests, and counts unverified or draft incentives as ₹0. Ask follows the same rule: it answers from your plan and the sourced facts, and says so when the data isn't there." },
        { label: SECTION_LABELS[3], title: "A live planner with a receipt behind every number.", body: "Six tabs for one decision: a city ranking by 3-year cost or talent depth (list or India map), a week-by-week setup roadmap with a break-even chart, incentives at your headcount, a \"where sources disagree\" view, providers graded A to D by evidence, and Ask for plain-English questions. Built with Next.js and TypeScript, with automated tests on every push." },
        { label: SECTION_LABELS[4], title: "1,800+ GCCs mapped, 30 sources cited.", body: "The 11 cities already host more than 1,800 GCCs between them, from Bengaluru's 437 to Ahmedabad's 45-plus. Every sourced figure links to one of 30 public sources, and eight contested numbers are shown with their full spread instead of a single guess. It's live, so anyone can check the work." },
        { label: SECTION_LABELS[5], title: "More cities, fresher data, sharper answers.", body: "Add more tier-2 cities, refresh rents and pay every quarter, let Ask answer more questions straight from the sourced facts, and test the planner with a company making a real GCC decision." },
      ],
      unmeasured: [
        "Tier-2 pay and most tier-2 rents are estimates from the nearest metro, shown as editable assumptions.",
        "Incentive amounts are indicative, not legal or tax advice.",
        "It hasn't been tested with a real company planning a GCC.",
      ],
      sources: [
        { label: "Live app", hint: "Try the planner", href: "https://groundtruth-bay.vercel.app" },
        { label: "GitHub repo", hint: "Code, data and tests", href: "https://github.com/ShubhamY2712/Groundtruth" },
        { label: "Pitch deck", hint: "PDF in the repo", href: "https://github.com/ShubhamY2712/Groundtruth/blob/main/docs/Groundtruth-deck.pdf" },
      ],
      artifacts: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vitest", "d3-geo"],
      credit: "Solo build · Product, data and code by me · Live prototype",
      evidence: [
        { title: "Source register in the app", type: "Sourced", supports: "30 public sources", href: "https://groundtruth-bay.vercel.app" },
        { title: "City data (lib/data/cities.ts)", type: "Sourced", supports: "1,800+ GCCs mapped across 11 cities", href: "https://github.com/ShubhamY2712/Groundtruth/blob/main/lib/data/cities.ts" },
        { title: "Live deployment", type: "Live", supports: "1 live app anyone can try", href: "https://groundtruth-bay.vercel.app" },
      ],
    },
  },
];

export function productBySlug(slug: string | undefined): Product | undefined {
  return PRODUCTS.find((p: Product) => p.slug === slug);
}

export function nextProduct(slug: ProductSlug): Product {
  const i: number = PRODUCTS.findIndex((p: Product) => p.slug === slug);
  return PRODUCTS[(i + 1) % PRODUCTS.length];
}
