/**
 * Copy and facts for the InvAI case study (TeachSpark panel template).
 * Every number comes from the public InvAI repo (README, TODO.md, tests) as of 27 Nov 2026.
 */

export type StudyBadge = "measured" | "design";

export type StudyMetric = {
  value: string;
  label: string;
  badge: StudyBadge;
  note: string;
  icon: "check" | "layers" | "shield";
};

export type FlowStep = { title: string; caption: string };
export type Decision = { title: string; considered: string; why: string };
export type ArchNode = { label: string; note: string; planned?: boolean };
export type FunnelRow = { label: string; value: number; max: number; key?: boolean };
export type FunnelGroup = { title: string; rows: FunnelRow[] };
export type Callout = { value: string; label: string; badge: StudyBadge };
export type Learning = { title: string; body: string };
export type Tile = { label: string; hint: string; href: string | null };
export type EvidenceRow = { title: string; href: string; type: string; date: string; supports: string };

export type StudyPanel = { id: string; nav: string; chip: string; title: string };

const REPO: string = "https://github.com/ShubhamY2712/InvAi";

export const INVAI_STUDY = {
  asOf: "27 Nov 2026",
  crumb: "InvAI",
  kicker: "An intelligent brain for every shop",
  h1: ["Less running on memory.", "More running on intelligence."] as [string, string],
  lede: "An AI-powered SaaS that remembers a shop’s whole supply chain, and turns its own data into decisions it can trust.",
  sticky: "Trust first. Then the AI.",
  demoCta: "Watch demo",
  liveCta: "Live product",

  metrics: [
    { value: "373", label: "automated tests passing", badge: "measured", icon: "check", note: "Run on 27 Nov 2026; 14 more need PostgreSQL and were skipped." },
    { value: "0", label: "oversells in 300 orders at once", badge: "measured", icon: "layers", note: "Stress runs on PostgreSQL: no lost updates, no deadlocks." },
    { value: "Tamper-proof", label: "stock ledger", badge: "design", icon: "shield", note: "Database rules refuse any edit or deletion of past stock records." },
  ] satisfies StudyMetric[],

  problem: {
    title: "Every shop is a supply chain flying blind.",
    body: "A corner shop faces the same questions as a national chain: what will sell next, what to order and from whom, what to sell first and what has stopped selling. Big chains answer them with forecasting software and analysts. Most shops answer them from memory, and pay in empty shelves, expired goods and cash stuck in dead stock.",
    quote: "Every shopkeeper carries the whole supply chain in their head. InvAI gives that head a brain that never forgets and never sleeps.",
    cite: "Shubham Yawalkar, founder’s note",
  },

  panels: [
    { id: "workflow", nav: "Workflow", chip: "How it works", title: "From supplier’s truck to customer’s bag." },
    { id: "demo", nav: "Demo", chip: "Product demo", title: "From purchase order to sale, on screen." },
    { id: "decisions", nav: "Decisions", chip: "Key decisions", title: "Three calls made before any AI." },
    { id: "system", nav: "System", chip: "System architecture", title: "Five layers, one source of truth." },
    { id: "results", nav: "Results", chip: "Results so far", title: "Tested under pressure before any shop sees it." },
    { id: "learnings", nav: "Learnings", chip: "Key learnings", title: "What building the backbone taught me." },
    { id: "explore", nav: "Explore", chip: "Explore", title: "Check the work yourself." },
  ] satisfies StudyPanel[],

  flow: {
    steps: [
      { title: "What to order, and from whom?", caption: "Supplier scorecards and purchase orders, tracked end to end." },
      { title: "What to sell first?", caption: "Each sale takes the batch closest to expiry." },
      { title: "What’s about to go bad?", caption: "A daily check flags stock nearing its expiry date." },
    ] satisfies FlowStep[],
    body: "Today InvAI answers these questions with clear rules and clean records. The AI layer comes next, built on data the shop can already trust.",
    loopSummary: "See the full 7-step loop",
    loop: [
      "The owner sets up the shop and gives managers and staff their own roles.",
      "Supplier scorecards show who delivers on time and in full.",
      "A purchase order is raised and tracked until the stock arrives.",
      "Each delivery is booked as batches, each with its own expiry date.",
      "Every sale takes the batch closest to expiry, and two sales can never claim the same box.",
      "Every stock move is written to a ledger that can't be edited.",
      "A daily check flags stock that is close to expiring.",
    ],
    loopNote: "All seven run today. The AI layer is next on the roadmap.",
  },

  demo: {
    chip: "Demo video · coming soon",
    pitchChip: "Pitch video · coming soon",
    caption: "Demo video coming soon. The screens above list InvAI’s real API endpoints today.",
    screenA: {
      title: "Selling and stock",
      rows: [
        ["POST", "/checkout/"],
        ["GET", "/products/{id}/batches"],
        ["PUT", "/products/{id}/manual-audit"],
        ["GET", "/inventory/movements"],
        ["GET", "/alerts/expiring-soon/"],
      ] as [string, string][],
    },
    screenB: {
      title: "Buying and suppliers",
      rows: [
        ["POST", "/purchase-orders/"],
        ["PUT", "/purchase-orders/{id}/deliver"],
        ["PUT", "/purchase-orders/{id}/stock"],
        ["GET", "/suppliers/scorecards"],
        ["GET", "/reports/waste"],
      ] as [string, string][],
    },
  },

  decisions: [
    { title: "Batches, not parent and child items.", considered: "treating loose goods like sugar as a parent item with amounts taken out of it.", why: "batches with exact decimal quantities handle loose goods and expiry dates in one model." },
    { title: "The database guards the ledger.", considered: "blocking ledger edits in app code only.", why: "database rules refuse any edit or delete, even one made directly in SQL." },
    { title: "Real sales before forecasting.", considered: "training forecasts on made-up sales data.", why: "made-up data gives confident but wrong predictions, so forecasting waits for real shop history." },
  ] satisfies Decision[],

  system: {
    nodes: [
      { label: "Clients", note: "API docs today, web app next" },
      { label: "API", note: "sign-in and role checks" },
      { label: "Services", note: "every business rule in one place" },
      { label: "PostgreSQL", note: "batches and an edit-proof ledger" },
      { label: "AI layer", note: "Co-Pilot and forecasts, planned", planned: true },
    ] satisfies ArchNode[],
    caption: "Solid boxes run today. Dashed ones are planned.",
    notesSummary: "Technical notes",
    notes: [
      "FastAPI and SQLModel on Python, with business logic kept apart from the web layer.",
      "PostgreSQL 17, with schema changes managed by Alembic migrations.",
      "Passwords hashed with bcrypt, and sign-in tokens that expire after an hour.",
      "Every shop's data stays separate under its own business ID.",
      "373 automated tests passing.",
    ],
  },

  results: {
    groups: [
      {
        title: "Test suite",
        rows: [
          { label: "Tests written", value: 387, max: 387 },
          { label: "Passing", value: 373, max: 387, key: true },
          { label: "Need PostgreSQL, skipped", value: 14, max: 387 },
        ],
      },
      {
        title: "Stress run on PostgreSQL",
        rows: [
          { label: "Operations at once", value: 300, max: 300 },
          { label: "Oversold", value: 0, max: 300, key: true },
          { label: "Lost updates", value: 0, max: 300 },
          { label: "Deadlocks", value: 0, max: 300 },
        ],
      },
    ] satisfies FunnelGroup[],
    caption: "Test run on 27 Nov 2026. Stress run of mixed sales, audits and expiry checks across parallel threads, as reported in the README.",
    callouts: [
      { value: "Stock = sum of batches", label: "checked by the tests after stock operations", badge: "measured" },
      { value: "27", label: "API endpoints across 7 areas", badge: "design" },
      { value: "3 roles", label: "Owner, Manager and Staff, each with its own access", badge: "design" },
    ] satisfies Callout[],
    gapsTitle: "What this does not tell us",
    gaps: [
      "Whether shops will use it: no real shop has tried it yet.",
      "Anything about the AI: the dashboard and every AI feature are still planned.",
      "How it holds up online: it still needs login rate limiting, pagination on large lists and checks on every push.",
      "How much waste it saves: waste is counted in units, with no money value yet.",
    ],
  },

  learnings: [
    { title: "Correct before clever.", body: "An assistant that reorders from wrong numbers loses a shopkeeper’s trust for good, so the numbers came first." },
    { title: "Let the database say no.", body: "Rules in app code can be skipped. Rules in the database still hold when someone edits it directly." },
    { title: "Test the busy hour, not the quiet one.", body: "Stock bugs show up when many sales land at once, so the stress run mattered more than any single test." },
  ] satisfies Learning[],

  tiles: [
    { label: "Peek at the code", hint: "FastAPI backend on GitHub", href: REPO },
    { label: "Run it locally", hint: "Set up in three steps", href: `${REPO}#-quick-start` },
    { label: "Known gaps", hint: "What is left before launch", href: `${REPO}/blob/main/TODO.md` },
    { label: "Demo video", hint: "Coming soon", href: null },
  ] satisfies Tile[],
  evidenceCta: "View all evidence",
  meta: "Solo build · Started April 2026 · Backend done, dashboard next",

  live: {
    title: "Run InvAI on your computer",
    note: "InvAI's backend is complete and runs locally. The hosted web app comes with the dashboard.",
    steps: [
      "Install Python 3.10+ and PostgreSQL 17+.",
      "Clone the repo, install its packages and copy .env.example to .env.",
      "Run the database migrations, start the server and open /docs.",
    ],
    link: { label: "Full steps on GitHub", href: `${REPO}#-quick-start` },
  },

  evidence: [
    { title: "Automated tests", href: `${REPO}#-testing`, type: "Test run", date: "27 Nov 2026", supports: "373 tests passing, 14 skipped without PostgreSQL." },
    { title: "Engineering highlights (README)", href: `${REPO}#-engineering-highlights`, type: "README", date: "27 Nov 2026", supports: "300 operations at once with zero oversells, lost updates or deadlocks." },
    { title: "Append-only ledger migration", href: `${REPO}/blob/main/migrations/versions/20ef20ef2e0a_integrity_foreign_keys_and_append_only_ledger.py`, type: "Code", date: "27 Nov 2026", supports: "Database rules that refuse edits and deletes on the stock ledger." },
    { title: "Sign-in token lifetime", href: `${REPO}/blob/main/app/security.py`, type: "Code", date: "27 Nov 2026", supports: "Tokens expire after 60 minutes; passwords hashed with bcrypt." },
    { title: "Known gaps (TODO.md)", href: `${REPO}/blob/main/TODO.md`, type: "Roadmap", date: "27 Nov 2026", supports: "Everything listed under What this does not tell us." },
  ] satisfies EvidenceRow[],
};

export type InvaiStudy = typeof INVAI_STUDY;
