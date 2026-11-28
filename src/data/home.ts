// The home page's content, one source for index.astro and the /preview/
// variants. Types and facts only; layout helpers (shotVars, fitShot) stay
// with each page.

export type Track = { id: string; artist: string; title: string; def?: boolean };
export type Photo = { file: string; alt: string; cap: string; focus: string };
export type Link = { text: string; href: string };
export type Project = { id: string; name: string; desc: string; shot: string; shotAlt: string; side: number; links: Link[] };
export type Row = { id: string; name: string; meta: string; line: string; links: Link[] };
export type Group = { id: string; title: string; rows: Row[] };

export const name = 'Karan Kapur';
export const title = 'Karan Kapur. Engineer, co-founder of thaw.';
export const description =
  'Karan Kapur builds software with AI agents and the tooling around them. Co-founder of thaw, with projects in agent tooling, data systems and sports analytics.';
export const contact = {
  email: 'kapur04karan@gmail.com',
  github: 'https://github.com/karank2512',
  linkedin: 'https://www.linkedin.com/in/karankapur5',
};

export const gh = (repo: string): string => `https://github.com/karank2512/${repo}`;
const receipt = 'https://github.com/thaw-ai/thaw/blob/main/site/receipts/2026-04-20_h100_fork_pool_rl.json';
const resultsMd = 'https://github.com/karank2512/RelayIQ/blob/main/docs/benchmarks/results.md';

export const playlist = { label: 'The full playlist on Spotify', url: 'https://open.spotify.com/playlist/3RQb1MUtERqcwUlZdncPRN' };

export const tracks: Track[] = [
  { id: 'pretty-green-eyes', artist: 'KETTAMA', title: 'Pretty Green Eyes (Sunset Ibiza Mix)' },
  { id: 'on2nite', artist: 'Silva Bumpa', title: 'On2nite', def: true },
  { id: 'talk-to-you', artist: 'ANOTR', title: 'Talk To You (ft. 54 Ultra)' },
  { id: 'relax-my-eyes', artist: 'ANOTR, Abel Balder', title: 'Relax My Eyes' },
  { id: 'miracle-maker', artist: 'Dom Dolla', title: 'Miracle Maker (feat. Clementine Douglas)' },
  { id: 'left-to-right', artist: 'Odd Mob', title: 'Left To Right' },
  { id: 'if-u-need-it', artist: 'Sammy Virji', title: 'If U Need It' },
  { id: 'this-rhythm', artist: 'Prospa (feat. RAHH)', title: 'This Rhythm' },
];
export const defaultTrack = Math.max(0, tracks.findIndex((t) => t.def));

export const photos: Photo[] = [
  { file: 'graduation', alt: 'Karan popping champagne in a graduation gown in front of Bascom Hall', cap: 'graduation day.', focus: '50% 70%' },
  { file: 'atv-trail', alt: 'Karan riding an ATV down a dusty desert trail', cap: 'off trail.', focus: '50% 50%' },
  { file: 'christkindlmarket', alt: 'Karan smiling in the snow at Christkindlmarket Chicago', cap: 'christkindlmarket, chicago.', focus: '50% 30%' },
  { file: 'bar-night', alt: 'Karan at a neon-lit bar, mid gesture', cap: 'a good night.', focus: '50% 35%' },
];

export const selected: Project[] = [
  {
    id: 'thaw',
    name: 'thaw',
    desc: "Our team's warm pool forks a round of four branches from a running LLM session in a 0.885 s median (H100 80GB, Llama-3.1-8B). I own the storage layer that makes it possible: it saves and restores the live state - weights, KV cache, prefix-cache metadata, scheduler state. Open source, built with N. Matteson and M. Yu, and the fork time has a public receipt.",
    shot: 'thaw',
    shotAlt: "The thaw.sh homepage: Snapshot, branch, and diff a running LLM session.",
    side: 0.05,
    links: [
      { text: 'Code', href: 'https://github.com/thaw-ai/thaw' },
      { text: 'Receipt', href: receipt },
    ],
  },
  {
    id: 'akryth',
    name: 'Akryth',
    desc: "The disclosure-handling layer between a product and the people it cannot afford to miss: it reads the whole conversation, checks the assistant's draft before it is shown, and prepares a brief for a human to act on - a brief that can never leave, because the code that would send it does not exist. Live demo on the site; the contract is open.",
    shot: 'akryth',
    shotAlt: "The akryth.com hero: 'understanding, before action' - the disclosure layer between a product and the people it cannot afford to miss.",
    side: 0.04,
    links: [
      { text: 'Site', href: 'https://akryth.com/' },
      { text: 'Demo', href: 'https://akryth.com/demo/' },
      { text: 'Code', href: gh('akryth.com') },
    ],
  },
  {
    id: 'relayiq',
    name: 'RelayIQ',
    desc: 'RelayIQ decides whether a lead is worth enriching before a credit gets spent: on its own 495-submission benchmark with simulated providers, static field-level routing cut cost per usable lead 3.3x (13.24 to 4.07 credits). Measured against that synthetic truth, its confidence score is overconfident above 0.8 (Brier 0.164, ECE 0.091, 783 fields) while precision runs 0.682 to 0.784 across six strategies - so low-confidence HubSpot writes are gated for human approval, fixture-tested with live sync unverified.',
    shot: 'relayiq-entity',
    shotAlt: "RelayIQ's entity detail screen: a contact's canonical fields with confidence scores, staleness chips, and a per-field lineage view.",
    side: 0.008,
    links: [
      { text: 'Code', href: gh('RelayIQ') },
      { text: 'Benchmark', href: resultsMd },
      { text: 'Essay', href: '/essays/relayiq/' },
    ],
  },
  {
    id: 'foreman',
    name: 'Foreman',
    desc: "Foreman designs an AI worker from a plain-English job description: a pipeline of agent steps and plain-code steps, versioned at first run so two versions can be compared on the same job. Postgres is the queue, the lease manager and the ledger - the worker heartbeats, and a crashed run gets recovered, not silently rerun. Every tool call sits behind server-side permissions, and approval-gated actions wait for a person. Bring your own keys; with none, a simulated mode runs the whole thing free.",
    shot: 'foreman',
    shotAlt: "Foreman's demo poster: the Meet your new hire screen proposing an AI Market Researcher at $0.13 per run.",
    side: 0.15,
    links: [{ text: 'Code', href: gh('Foreman') }],
  },
  {
    id: 'tell',
    name: 'Tell',
    desc: "Tell reads public job boards, SEC filings and news, and turns them into buying signals where every score is a list of dated events, each linked to the posting or filing behind it. Collectors poll once a day on a free GitHub Actions schedule, and sha256 event IDs mean a rerun inserts zero rows. 40+ clients tracked funded companies and found customers with it and reported closing deals.",
    shot: 'tell-weekly',
    shotAlt: "Tell's live public data page: this week's top movers with scores, changes, and linked Form D signals.",
    side: 0.03,
    links: [
      { text: 'Live', href: 'https://karankapur.com/tell-data/' },
      { text: 'Code', href: gh('tell-ai') },
    ],
  },
  {
    id: 'delivery-doctor',
    name: 'Delivery Doctor',
    desc: "This names the hop it died at. Nine failure modes reproduced, from buffer drops and expired keys to 429s and queue overflows, by replaying tagged canary events and reading each one back from intake. The answer comes from a delivery ledger lined up against the server's own log, and the whole thing is one local command.",
    shot: 'delivery-doctor',
    shotAlt: "Delivery Doctor's own demo: one check command names the hop - 10 of 12 canary events landed, 2 never left the SDK buffer, with the fix.",
    side: 0.02,
    links: [{ text: 'Code', href: gh('delivery-doctor') }],
  },
  {
    id: 'evidelle',
    name: 'Evidelle',
    desc: 'What can provenance, watermarks and metadata actually establish about an image? An offline, synthetic-only experiment: toy schemes, real C2PA through c2patool, one production watermark and one detector - each result labeled with what it can and cannot support, abstaining where the signal runs out. The live check runs the verifier entirely on your device; nothing is uploaded.',
    shot: 'evidelle',
    shotAlt: "Evidelle's on-device C2PA evidence check: pick an image and the browser verifies the credential locally - nothing is uploaded.",
    side: 0.04,
    links: [
      { text: 'Live check', href: 'https://karankapur.com/Evidelle/' },
      { text: 'Code', href: gh('Evidelle') },
    ],
  },
  {
    id: 'build-mode',
    name: 'Build Mode for Claude',
    desc: 'One click turns a claude.ai chat into a Claude Code session on your machine: the conversation you are already in becomes the build context - file edits, shell commands, approvals, live progress in a docked panel - on your own plan quota, zero API credits.',
    shot: 'build-mode',
    shotAlt: "Build Mode's pitch: switch a Claude chat into a build session with one click - same page, same conversation, your own plan.",
    side: 0.04,
    links: [{ text: 'Code', href: gh('claude-build-mode') }],
  },
];

export const catalog: Group[] = [
  {
    id: 'agent-tooling',
    title: 'AI and data tooling',
    rows: [
      { id: 'all-thaw', name: 'thaw', meta: 'co-founder · Apr 2026 to present · Rust and CUDA', line: 'Snapshot, branch, and diff a running LLM session. I own the storage layer.', links: [{ text: 'Code', href: 'https://github.com/thaw-ai/thaw' }] },
      { id: 'all-relayiq', name: 'RelayIQ', meta: 'solo build · Jul 2026', line: 'Decides whether a lead is worth enriching before a credit gets spent.', links: [{ text: 'Code', href: gh('RelayIQ') }, { text: 'Essay', href: '/essays/relayiq/' }] },
      { id: 'all-foreman', name: 'Foreman', meta: 'solo build · Sep 2026 · open source', line: 'Describe a job in plain English and Foreman designs a worker for it.', links: [{ text: 'Code', href: gh('Foreman') }] },
      { id: 'all-tell', name: 'Tell', meta: 'solo build · Oct 2026 · live data page', line: 'Public job boards, filings and news turned into dated, linked buying signals. 40+ clients tracked funded companies and found customers with it and reported closing deals.', links: [{ text: 'Code', href: gh('tell-ai') }] },
      { id: 'all-delivery-doctor', name: 'Delivery Doctor', meta: 'solo build · Oct 2026', line: 'Names the hop where agent telemetry died in transit.', links: [{ text: 'Code', href: gh('delivery-doctor') }] },
      { id: 'more-refund', name: 'Refund fault injection', meta: 'solo build · Nov 2026 · open source', line: 'One refund lands exactly once even after a crash: on 40 seeded fault runs (faults on 40% of provider calls) the naive flow broke 36 times and the hardened one held all 40.', links: [{ text: 'Code', href: gh('refund-fault-injection') }, { text: 'Essay', href: '/essays/retries-mid-refund/' }] },
      { id: 'more-gtm-eval', name: 'GTM eval harness', meta: 'solo build · Nov 2026 · open source', line: 'Does your LLM lead qualification beat plain rules? v1, on a synthetic 120-lead PLG dataset (3 repeats, 720 model calls): the LLM qualifier tiers 99.2% of lead-runs correctly, but its routing beats a deterministic rules baseline by only 6 of 360 lead-runs, 89.2% to 87.5% - every miss over-routes toward sales, and the placebo arm scores 27.5%/25.0%. A preregistered v2 replication under stricter grading flipped that: tier 100%, routing 7 lead-runs worse than rules, 85.6% to 87.5%. An engineering replication on already-seen data, so no superiority claim either way.', links: [{ text: 'Code', href: gh('gtm-eval-harness') }, { text: 'v2 report', href: gh('gtm-eval-harness') + '/blob/master/REPORT-v2.md' }] },
      {
        id: 'more-postmaster',
        name: 'Postmaster',
        meta: '7 scenarios · 154 checks per run',
        line: "Reproduces the ways an agent's email send fails - schema rejections, dead tokens, inboxes that aren't ready - and reruns the whole suite every time.",
        links: [{ text: 'Code', href: gh('postmaster') }],
      },
      {
        id: 'more-sports',
        name: 'sports-data-mcp',
        meta: 'MLB first · public stats APIs',
        line: 'An MCP server that gives an agent players, teams, schedules, box scores and standings as tools.',
        links: [{ text: 'Code', href: gh('sports-data-mcp') }],
      },
      {
        id: 'more-imessage',
        name: 'imessage-mcp',
        meta: 'BlueBubbles · allowlist-only sending',
        line: 'An MCP server for iMessage: search and read threads, send only to approved contacts.',
        links: [{ text: 'Code', href: gh('imessage-mcp') }],
      },
      {
        id: 'more-evidelle',
        name: 'Evidelle',
        meta: 'solo build · Nov 2026 · open source · offline, synthetic only',
        line: 'What can provenance, watermarks and metadata actually establish about an image? Offline runs over toy schemes, real C2PA through c2patool, one production watermark and one detector - each result labeled with what it can and cannot support, abstaining where the signal runs out.',
        links: [{ text: 'Code', href: gh('Evidelle') }],
      },
      {
        id: 'more-agentweb',
        name: 'AgentWeb search_posts',
        meta: 'engineering proposal · Nov 2026 · no live calls',
        line: 'A proposed LinkedIn posts-search action for AgentWeb: the action contract, a 26-check black-box conformance kit, an idempotent execute client and a deterministic hiring-intent scorer, proven end to end only against a local mock. 117 tests.',
        links: [{ text: 'Code', href: gh('agentweb-linkedin-search-posts') }],
      },
      {
        id: 'more-build-mode',
        name: 'Build Mode for Claude',
        meta: 'Chrome extension · Nov 2026',
        line: "One click turns a claude.ai chat into a Claude Code session on your machine: the conversation you're already in becomes the build context - file edits, shell commands, approvals - on your own plan quota.",
        links: [{ text: 'Code', href: gh('claude-build-mode') }],
      },
      {
        id: 'more-akryth',
        name: 'Akryth',
        meta: 'live at akryth.com · Nov 2026',
        line: "The disclosure-handling layer between a product and the people it cannot afford to miss: reads the conversation, checks the assistant's draft, prepares a brief a human acts on - a brief that can never leave.",
        links: [
          { text: 'Site', href: 'https://akryth.com/' },
          { text: 'Demo', href: 'https://akryth.com/demo/' },
          { text: 'Code', href: gh('akryth.com') },
        ],
      },
    ],
  },
  {
    id: "in-progress",
    title: "In progress",
    rows: [{ id: "more-ledgewood", name: "Ledgewood", meta: "in progress · vendor evaluation", line: "Comparing data vendors field by field, starting with company data, to test which source fits a job at what cost.", links: [] }],
  },
  {
    id: 'in-use',
    title: 'Shipped and used',
    rows: [
      {
        id: 'more-union',
        name: 'Wisconsin Union',
        meta: 'Data Analyst · Aug 2026 to present · 250+ employees daily · 4,400+ shifts',
        line: "I shipped the Union's scheduling app in 2 days, and it runs their daily scheduling now.",
        links: [],
      },
      {
        id: 'more-eurofins',
        name: 'Eurofins',
        meta: 'senior capstone · 100,000+ records · 4+ business units · Jan to May 2026',
        line: 'A forecasting product lab technicians still use: messy records in, forecasts with confidence scores out.',
        links: [],
      },
      {
        id: 'more-sail',
        name: 'OpenAI x UW-Madison SAIL',
        meta: 'Summer of AI Laboratory · Software Engineer · summer 2025 · 60+ users',
        line: "A GPT-4 retrieval assistant built over one summer: manual lookup time down 40% and cloud cost down 25%.",
        links: [],
      },
    ],
  },
  {
    id: 'sports',
    title: 'Sports analytics',
    rows: [
      {
        id: 'more-pitchsmith',
        name: 'pitchsmith',
        meta: 'public release and spin data · uncertainty-aware',
        line: 'Pitch-quality models grade pitches that already exist. pitchsmith asks what a pitcher might test next, how it fits his arsenal, and how uncertain the recommendation is.',
        links: [{ text: 'Code', href: gh('pitchsmith') }],
      },
      {
        id: 'more-refball',
        name: 'Ref Ball',
        meta: 'NBA playoffs · Bayesian · observational',
        line: 'Asks whether certain referees are associated with playoff foul patterns, with full uncertainty and no claim of intent.',
        links: [{ text: 'Code', href: gh('refball') }],
      },
      {
        id: 'more-scoutboard',
        name: 'Illini ScoutBoard',
        meta: 'Streamlit · public college basketball data',
        line: 'Pick Illinois and an opponent and get a four-factor comparison, a transparent matchup advantage score, and game-plan bullets.',
        links: [{ text: 'Code', href: gh('illini-scoutboard') }],
      },
    ],
  },
  {
    id: 'prototypes',
    title: 'Prototypes',
    rows: [
      {
        id: 'more-torqueseal',
        name: 'TorqueSeal',
        meta: 'working prototype · synthetic data',
        line: 'Trace-before-bid: pass, hold or block every RFQ line on its certifications before a defense quote ships.',
        links: [{ text: 'Code', href: gh('torqueseal') }],
      },
      {
        id: 'more-soria',
        name: 'Reconciliation workbench',
        meta: 'solo build · Nov 2026 · synthetic data',
        line: 'Keeps a source-backed record current: an LLM pulls candidate updates, a deterministic rule pack applies, holds or rejects each one, and every value keeps its citation in an append-only audit log. Holds are the point - it abstains with a stated reason rather than write a bad value. 124 tests.',
        links: [{ text: 'Code', href: gh('soria-demo') }],
      },
      {
        id: 'more-ramain',
        name: 'Mortgage prospect workbench',
        meta: 'work sample · Nov 2026 · offline',
        line: 'Paste captured text, keep verbatim quotes as evidence, write inferences in their own fields; each account gets a review state with its reasons. It never fetches a URL and never sends - openers come out as drafts for review.',
        links: [{ text: 'Code', href: gh('ramain-prospect-workbench') }],
      },
      {
        id: 'more-nitor',
        name: 'Nitor',
        meta: 'original typeface · Nov 2026 · OFL',
        line: 'A reverse-contrast variable display face: verticals hairline, horizontals weighted, a band where strokes meet - across wght 100 to 900 the letters build up like stacked scanlines. 78 glyphs.',
        links: [{ text: 'Code', href: gh('nitor') }],
      },
    ],
  },
];

export const experience = [
  'UW-Madison ECE Computer Support, Jan 2025 to May 2026: 1,000+ time-sensitive issues resolved at 98% satisfaction across 1,500+ computers and servers.',
  'HCLSoftware, Noida: Automation and Compliance Engineering Intern, summer 2024.',
  'Kappa Eta Kappa: VP on the National Executive Council; before that, President of the Delta Chapter in Madison.',
];

// Honest numbers for the receipts ticker (bold-motion preview): each one is
// already on the page or in a linked receipt.
export const receipts = [
  '0.885 s median to fork a running LLM session',
  '3.3x cheaper per usable lead, 13.24 to 4.07 credits',
  '36 of 40 naive refund runs broke; the hardened flow held all 40',
  '99.2% of lead-runs tiered correctly; routing vs rules stayed honest about it',
  '154 checks per run on the ways an agent email send dies',
  '2 days to ship the scheduling app the Union runs on',
  'table tennis, national level, before any of this',
];
