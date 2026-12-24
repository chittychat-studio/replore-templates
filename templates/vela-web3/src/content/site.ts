/*
  Every word, figure and link on the site lives in this file. Edit here; components only lay it out.

  SAMPLE CONTENT: Vela, its token, validators, apps, audits, proposals and every figure below are
  invented for this template. Replace them with your own network's facts before you publish.
*/

export type ValidatorStatus = "active" | "jailed" | "inactive";
export type Validator = {
  name: string;
  region: string;
  stake: number; // in VLA
  commission: number; // percent
  uptime: number; // percent, last 30 days
  status: ValidatorStatus;
  since: string; // ISO date the validator joined
};

export type ProjectCategory = "Payments" | "Wallets" | "Exchanges" | "Lending" | "Tooling";
export type Project = {
  name: string;
  category: ProjectCategory;
  summary: string;
  status: "Live" | "Testnet";
  href: string;
};

export type ProposalStatus = "Voting" | "Passed" | "Rejected" | "Draft";
export type Proposal = {
  id: string; // also the URL: /governance/<id>
  title: string;
  status: ProposalStatus;
  author: string;
  opened: string; // ISO date
  closes: string; // ISO date
  votes: { yes: number; no: number; abstain: number }; // percent of votes cast
  turnout: number; // percent of staked VLA that voted
  summary: string;
  body: string[];
  changes: { setting: string; from: string; to: string }[];
};

export const site = {
  name: "Vela",
  title: "Vela: stablecoin settlement, final in one second",
  description:
    "Vela is a proof-of-stake network for moving stablecoins between businesses. Payments are final in under a second and cost a fraction of a cent.",
  url: "https://vela.example",
  locale: "en",
  sampleNote: "Sample network and figures. Replace them in src/content/site.ts.",
};

export const nav = {
  links: [
    { label: "Network", href: "/validators" },
    { label: "Ecosystem", href: "/ecosystem" },
    { label: "Governance", href: "/governance" },
    { label: "Developers", href: "/#developers" },
  ],
  action: { label: "Start building", href: "/#developers" },
};

export const hero = {
  title: "Final in one second.",
  intro:
    "Vela is a proof-of-stake network for one job: moving stablecoins between businesses. Transfers are final in under a second and cost a fraction of a cent.",
  primary: { label: "Start building", href: "/#developers" },
  secondary: { label: "See the validators", href: "/validators" },
  /*
    The live panel under the buttons: a small block explorer. In this template the block number
    advances once per block time on the wall clock and the receipts take turns; wire both to your
    indexer (see README, "Live data").
  */
  pulse: {
    label: "Network, live (sample)",
    blockLabel: "Latest block",
    firstBlock: 18_402_113,
    blockMs: 940,
    finalityLabel: "Finality, last 32 blocks",
    finalityMedian: "0.94 s",
    // seconds to finality for the last 32 blocks, oldest first
    finality: [
      0.93, 0.95, 0.94, 0.92, 0.96, 0.94, 0.93, 0.97, 0.95, 0.94, 0.91, 0.93, 0.94, 0.98, 0.95, 0.93,
      0.94, 0.92, 0.94, 0.96, 0.93, 0.95, 0.94, 0.92, 0.93, 0.95, 0.99, 0.94, 0.93, 0.94, 0.92, 0.94,
    ],
    signedLabel: "Seats that signed it",
    signed: "509",
    seats: "512",
    receiptLabel: "Latest transfer",
    receipts: [
      { amount: "250.00 USDV", to: "vela1q8n4...7xk2", memo: "Invoice 2041", final: "0.91 s" },
      { amount: "1,840.50 EURV", to: "vela1r2dd...0hq9", memo: "Payroll, October", final: "0.94 s" },
      { amount: "12.75 USDV", to: "vela1m7tz...4vce", memo: "Card checkout", final: "0.93 s" },
      { amount: "96,000.00 USDV", to: "vela1k0aw...9jy3", memo: "Treasury sweep", final: "0.95 s" },
    ],
  },
  sceneLabel:
    "Five rings of dots orbit a solid sphere. Each dot is a validator seat; the orange seats signed the latest block.",
  caption: "Each dot is a validator seat. Orange seats signed the latest block.",
};

export const settle = {
  title: "What happens in 940 milliseconds",
  intro:
    "There is no waiting for confirmations on Vela. A transfer is either pending or final, and the gap between the two is shorter than a page load.",
  steps: [
    {
      at: "0 ms",
      offset: 0,
      title: "Sent",
      text: "A wallet or the API submits a signed transfer to any node. It is checked and shared with the round's leader.",
    },
    {
      at: "about 350 ms",
      offset: 37,
      title: "Ordered",
      text: "The leader proposes the next block. Validators holding two thirds of the stake attest to it.",
    },
    {
      at: "about 940 ms",
      offset: 100,
      title: "Final",
      text: "The block is final. It cannot be reorganised, so the receiver can ship goods or release funds at once.",
    },
  ],
};

export const spec = {
  title: "Built for payments only.",
  intro:
    "General-purpose chains make payments compete with everything else for block space. Vela keeps the instruction set small so the fee and the time to finality stay flat on the busiest day of the year.",
  rows: [
    { label: "Median fee", value: "$0.0004", note: "Paid in the stablecoin you send. No gas token to hold." },
    { label: "Sustained throughput", value: "4,000/s", note: "Measured over 72 hours on the public testnet." },
    { label: "Finality", value: "1 block", note: "Single-slot BFT finality. No probabilistic confirmations." },
    { label: "Stablecoins", value: "7", note: "Native USDV, plus six issuers bridged through audited routes." },
  ],
};

export const developers = {
  title: "A transfer in ten lines.",
  intro:
    "Typed SDKs for TypeScript and Rust, a plain JSON API for everything else, and a testnet faucet that refills every hour.",
  links: [
    { label: "Read the docs", href: "#" },
    { label: "Get testnet funds", href: "#" },
  ],
  samples: [
    {
      lang: "TypeScript",
      file: "send.ts",
      code: `import { Vela } from "@vela/sdk";

const vela = new Vela({ network: "testnet", key: process.env.VELA_KEY });

const receipt = await vela.transfer({
  to: "vela1q8n4...7xk2",
  amount: "250.00",
  asset: "USDV",
  memo: "Invoice 2041",
});

console.log(receipt.status, receipt.finalizedIn); // "final" 0.91`,
    },
    {
      lang: "Rust",
      file: "main.rs",
      code: `use vela_sdk::{Client, Network, Transfer};

let client = Client::new(Network::Testnet, std::env::var("VELA_KEY")?);

let receipt = client
    .transfer(Transfer::new("vela1q8n4...7xk2", "250.00", "USDV"))
    .memo("Invoice 2041")
    .send()
    .await?;

println!("{} in {}s", receipt.status, receipt.finalized_in);`,
    },
    {
      lang: "HTTP",
      file: "transfer.sh",
      code: `curl https://api.testnet.vela.example/v1/transfers \\
  -H "Authorization: Bearer $VELA_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "to": "vela1q8n4...7xk2",
    "amount": "250.00",
    "asset": "USDV",
    "memo": "Invoice 2041"
  }'

# 200 {"status":"final","finalized_in":0.93}`,
    },
  ],
};

export const network = {
  title: "512 validators, none in charge.",
  intro:
    "Seats are spread across 41 countries and 9 hosting providers. No operator may hold more than 2% of the stake, and the set rotates every epoch.",
  link: { label: "All validators", href: "/validators" },
  // All VLA staked across the 512 seats (sample). Each operator's share is worked out from this.
  totalStake: 252_000_000,
};

// Sample validator set (names and figures invented).
export const validators: Validator[] = [
  { name: "Kestrel Nodes", region: "Frankfurt, DE", stake: 4_812_400, commission: 5, uptime: 99.98, status: "active", since: "2025-03-11" },
  { name: "Lowland Stake", region: "Amsterdam, NL", stake: 4_655_120, commission: 4, uptime: 99.97, status: "active", since: "2025-03-11" },
  { name: "Puna Validator Co.", region: "Santiago, CL", stake: 4_301_880, commission: 6, uptime: 99.91, status: "active", since: "2025-04-02" },
  { name: "Halde Systems", region: "Oslo, NO", stake: 4_120_000, commission: 5, uptime: 99.99, status: "active", since: "2025-03-11" },
  { name: "Mbali Infrastructure", region: "Johannesburg, ZA", stake: 3_988_250, commission: 7, uptime: 99.88, status: "active", since: "2025-05-19" },
  { name: "Sora Ledger Works", region: "Osaka, JP", stake: 3_870_600, commission: 5, uptime: 99.95, status: "active", since: "2025-03-28" },
  { name: "Cedar Row", region: "Toronto, CA", stake: 3_402_900, commission: 3, uptime: 99.93, status: "active", since: "2025-06-07" },
  { name: "Atlas Quay", region: "Singapore, SG", stake: 3_215_480, commission: 6, uptime: 99.96, status: "active", since: "2025-04-15" },
  { name: "Rivermark", region: "Austin, US", stake: 2_998_000, commission: 5, uptime: 99.9, status: "active", since: "2025-07-01" },
  { name: "Nordlys Staking", region: "Reykjavik, IS", stake: 2_750_300, commission: 4, uptime: 99.97, status: "active", since: "2025-05-02" },
  { name: "Tamarind Nodes", region: "Bengaluru, IN", stake: 2_604_150, commission: 5, uptime: 99.86, status: "active", since: "2025-08-21" },
  { name: "Gull Point", region: "Lisbon, PT", stake: 2_410_700, commission: 8, uptime: 99.82, status: "active", since: "2025-09-09" },
  { name: "Okapi Cloudworks", region: "Nairobi, KE", stake: 2_188_400, commission: 5, uptime: 99.94, status: "active", since: "2025-10-30" },
  { name: "Ferrous Labs", region: "Warsaw, PL", stake: 1_904_000, commission: 10, uptime: 97.41, status: "jailed", since: "2025-06-23" },
  { name: "Bluewater Ops", region: "Sydney, AU", stake: 1_760_550, commission: 5, uptime: 99.89, status: "active", since: "2026-01-14" },
  { name: "Quarry Hill", region: "Denver, US", stake: 980_000, commission: 9, uptime: 0, status: "inactive", since: "2026-02-03" },
];

export const ecosystem = {
  title: "Already settling on Vela",
  intro:
    "Payment processors, wallets and treasury tools that move money on Vela today, and the ones testing on the public testnet.",
  link: { label: "The whole ecosystem", href: "/ecosystem" },
  categories: ["Payments", "Wallets", "Exchanges", "Lending", "Tooling"] as ProjectCategory[],
  deckLabel: "Featured apps",
  /*
    The featured deck on the home page (card shuffle). `name` must match a project below; the photo
    keys map to files in src/media (see src/components/home/app-deck.tsx). Figures are sample content.
    Photos are Pixabay demo content: IDs and links in IMAGES.md and NOTICE.md.
  */
  featured: [
    { name: "Tollgate", figure: "41,200", figureLabel: "checkouts settled last week", photo: "terminal", alt: "A card terminal on a wooden counter" },
    { name: "Remit Lane", figure: "30", figureLabel: "countries paid from one balance", photo: "map", alt: "Pins in a cork world map" },
    { name: "Harbor Wallet", figure: "2 of 3", figureLabel: "approvals on every team transfer", photo: "phone", alt: "A phone lying on the edge of a wooden desk" },
    { name: "Ledgerline Credit", figure: "$18.4M", figureLabel: "of invoices financed on chain", photo: "stamp", alt: "A rubber stamp and a pen on a printed form" },
  ] as { name: string; figure: string; figureLabel: string; photo: "terminal" | "map" | "phone" | "stamp"; alt: string }[],
};

// Sample projects (names invented).
export const projects: Project[] = [
  { name: "Tollgate", category: "Payments", summary: "Card-present checkout that settles to the merchant in USDV before the receipt prints.", status: "Live", href: "#" },
  { name: "Remit Lane", category: "Payments", summary: "Payroll for remote teams, paid out in 30 countries from one balance.", status: "Live", href: "#" },
  { name: "Invoicely Pay", category: "Payments", summary: "Send an invoice with a Vela address on it; it marks itself paid when the transfer is final.", status: "Testnet", href: "#" },
  { name: "Harbor Wallet", category: "Wallets", summary: "A self-custody wallet for teams, with spend limits and two-person approval.", status: "Live", href: "#" },
  { name: "Pebble", category: "Wallets", summary: "A phone wallet that hides addresses behind contacts and shows fees before you send.", status: "Live", href: "#" },
  { name: "Keyring Vault", category: "Wallets", summary: "Hardware-backed custody for treasuries, with a policy engine for every transfer.", status: "Testnet", href: "#" },
  { name: "Meridian FX", category: "Exchanges", summary: "Swap between Vela stablecoins at the issuers' redemption rate, minus a flat fee.", status: "Live", href: "#" },
  { name: "Openbook Spot", category: "Exchanges", summary: "An order book exchange whose trades settle in the same block they match.", status: "Testnet", href: "#" },
  { name: "Ledgerline Credit", category: "Lending", summary: "Invoice financing: borrow against receivables that are already on chain.", status: "Live", href: "#" },
  { name: "Float", category: "Lending", summary: "Overnight yield for idle treasury balances, with withdrawals final in one block.", status: "Testnet", href: "#" },
  { name: "Vela Explorer", category: "Tooling", summary: "Search any transfer, block or validator. Open source and self-hostable.", status: "Live", href: "#" },
  { name: "Reconcile", category: "Tooling", summary: "Matches on-chain transfers to your accounting system's invoices every night.", status: "Live", href: "#" },
  { name: "Signal Hooks", category: "Tooling", summary: "Webhooks for finalized transfers to any address, retried until you acknowledge them.", status: "Testnet", href: "#" },
];

export const security = {
  title: "Audited before every upgrade",
  intro:
    "Every change to consensus, staking or the bridge is reviewed by two independent firms before governance can vote on it. Reports are published in full, findings included.",
  audits: [
    { firm: "Halyard Review", scope: "Consensus and finality", date: "2026-08", findings: "2 medium, fixed" },
    { firm: "Stonecrop Security", scope: "Staking and slashing", date: "2026-06", findings: "1 high, fixed" },
    { firm: "Halyard Review", scope: "USDV bridge routes", date: "2026-03", findings: "No high or medium" },
    { firm: "Northlight Audits", scope: "TypeScript and Rust SDKs", date: "2026-01", findings: "3 low, fixed" },
  ],
  bounty: {
    amount: "$500,000",
    text: "The largest bug bounty payout for a critical consensus finding. Report privately; we answer within one business day.",
    link: { label: "Bounty rules", href: "#" },
  },
  auditNote: "Audit firms are fictional sample content.",
};

export const governanceIntro = {
  title: "Changed by the people who run it",
  intro:
    "Every network setting, from the fee floor to the size of the validator set, changes only through an on-chain vote of staked VLA. Proposals need 33% turnout and a simple majority.",
  link: { label: "All proposals", href: "/governance" },
};

// Sample proposals (all invented).
export const proposals: Proposal[] = [
  {
    id: "vip-48",
    title: "Raise the validator set from 512 to 640 seats",
    status: "Voting",
    author: "Halde Systems",
    opened: "2027-01-16",
    closes: "2027-01-30",
    votes: { yes: 61.4, no: 31.2, abstain: 7.4 },
    turnout: 38.9,
    summary:
      "Adds 128 seats so that operators in under-served regions can join without displacing anyone. Block times are unchanged on the testnet at 640 seats.",
    body: [
      "The set has been full since March, and the waiting list now holds 140 operators, 61 of them in regions with fewer than five validators today.",
      "On the public testnet a 640-seat set kept median finality at 0.95 seconds under full load, against 0.94 seconds at 512. Attestation bandwidth per validator rises by about 9%.",
      "If the vote passes, new seats open in four batches of 32, one per epoch, ordered by the waiting list.",
    ],
    changes: [
      { setting: "Maximum active validators", from: "512", to: "640" },
      { setting: "Seats opened per epoch", from: "n/a", to: "32" },
    ],
  },
  {
    id: "vip-47",
    title: "Lower the fee floor to $0.0002",
    status: "Voting",
    author: "Remit Lane",
    opened: "2027-01-12",
    closes: "2027-01-26",
    votes: { yes: 48.9, no: 44.6, abstain: 6.5 },
    turnout: 34.2,
    summary:
      "Halves the minimum fee per transfer. Payroll and remittance apps send millions of small transfers a day and pass the fee on to workers.",
    body: [
      "Fees have stayed at the floor for 11 of the last 12 months, so the floor is the fee. Halving it halves the cost of every small transfer.",
      "Validator income from fees would fall by an estimated 18% at current volume. Staking rewards are unchanged.",
    ],
    changes: [{ setting: "Fee floor per transfer", from: "$0.0004", to: "$0.0002" }],
  },
  {
    id: "vip-46",
    title: "Add the EURV stablecoin as a fee asset",
    status: "Passed",
    author: "Meridian FX",
    opened: "2026-12-06",
    closes: "2026-12-20",
    votes: { yes: 82.7, no: 9.8, abstain: 7.5 },
    turnout: 47.1,
    summary: "Lets senders pay fees in EURV, so euro balances no longer need a second asset just for fees.",
    body: [
      "EURV has been bridged since May and now carries 14% of transfer volume. Senders holding only EURV currently have to swap a small amount into USDV first.",
      "The fee is converted at the bridge's posted rate at the start of each epoch.",
    ],
    changes: [{ setting: "Fee assets", from: "USDV", to: "USDV, EURV" }],
  },
  {
    id: "vip-45",
    title: "Cap any single operator at 2% of stake",
    status: "Passed",
    author: "Kestrel Nodes",
    opened: "2026-11-12",
    closes: "2026-11-26",
    votes: { yes: 74.3, no: 19.9, abstain: 5.8 },
    turnout: 52.6,
    summary: "Stake above 2% of the total earns no extra rewards and gets no extra voting weight.",
    body: [
      "The three largest operators held 9.1% of stake between them in October. The cap keeps the set as spread out as it was at launch.",
    ],
    changes: [{ setting: "Maximum stake share per operator", from: "none", to: "2%" }],
  },
  {
    id: "vip-44",
    title: "Shorten unbonding from 21 days to 7",
    status: "Rejected",
    author: "Float",
    opened: "2026-10-16",
    closes: "2026-10-30",
    votes: { yes: 29.5, no: 63.0, abstain: 7.5 },
    turnout: 41.3,
    summary: "Would have let stakers withdraw faster, at the cost of a shorter window to slash misbehaving validators.",
    body: [
      "Most voters, and both audit firms, preferred to keep the longer window for slashing evidence to arrive.",
    ],
    changes: [{ setting: "Unbonding period", from: "21 days", to: "7 days" }],
  },
  {
    id: "vip-49",
    title: "Publish validator hosting providers on chain",
    status: "Draft",
    author: "Nordlys Staking",
    opened: "2027-01-21",
    closes: "2027-02-11",
    votes: { yes: 0, no: 0, abstain: 0 },
    turnout: 0,
    summary: "Asks each validator to declare its hosting provider, so concentration in one cloud is visible to delegators.",
    body: [
      "Open for comments until the author moves it to a vote. Declarations would be voluntary for the first two epochs.",
    ],
    changes: [{ setting: "Validator metadata", from: "name, region", to: "name, region, hosting provider" }],
  },
];

export const faq = {
  title: "Questions we hear first",
  items: [
    {
      q: "Do I need to hold a separate token to pay fees?",
      a: "No. Fees are paid in the stablecoin you send, USDV or EURV. VLA is only used for staking and voting.",
    },
    {
      q: "What does final mean on Vela?",
      a: "Once validators holding two thirds of the stake sign a block, it can never be reorganised. There is no number of confirmations to wait for.",
    },
    {
      q: "Who can run a validator?",
      a: "Anyone with the minimum self-stake of 50,000 VLA and hardware that passes the testnet benchmark. When the set is full, new operators join from a public waiting list.",
    },
    {
      q: "How do stablecoins get onto Vela?",
      a: "USDV is issued natively. Other issuers are bridged through routes that are audited before launch and capped in size until they have run for six months.",
    },
    {
      q: "Is there a testnet?",
      a: "Yes. It mirrors mainnet settings, resets every quarter and has a faucet that refills each hour.",
    },
    {
      q: "Is any of this financial advice?",
      a: "No. This page describes how the network works. Staking carries the risk of slashing and of price changes in VLA.",
    },
  ],
};

export const closing = {
  title: "Payments, minus the worry.",
  intro: "One email a month: protocol upgrades, new stablecoins and the apps that shipped.",
  form: {
    label: "Work email",
    placeholder: "you@company.com",
    button: "Subscribe",
    success: "Thanks. The next issue goes out on the first Monday of the month.",
    errorEmpty: "Enter your email address so we can send the update.",
    errorInvalid: "That email address looks incomplete. Check it and try again.",
    privacy: "No tracking pixels. Unsubscribe from any issue.",
  },
};

export const footer = {
  columns: [
    {
      title: "Network",
      links: [
        { label: "Validators", href: "/validators" },
        { label: "Governance", href: "/governance" },
        { label: "Status", href: "#" },
        { label: "Explorer", href: "#" },
      ],
    },
    {
      title: "Build",
      links: [
        { label: "Docs", href: "#" },
        { label: "SDKs", href: "/#developers" },
        { label: "Ecosystem", href: "/ecosystem" },
        { label: "Testnet faucet", href: "#" },
      ],
    },
    {
      title: "Foundation",
      links: [
        { label: "Security", href: "/#security" },
        { label: "Brand assets", href: "#" },
        { label: "Careers", href: "#" },
        { label: "Contact", href: "#" },
      ],
    },
  ],
  legal:
    "Vela is a sample brand made for this template. Nothing on this site is an offer to buy or sell any asset.",
  copyright: "Vela Foundation (sample)",
};

export const pages = {
  validators: {
    title: "Validators",
    intro:
      "Every operator signing blocks this epoch, with their stake, commission and uptime over the last 30 days.",
    searchLabel: "Search validators",
    searchPlaceholder: "Name or region",
    empty: "No validator matches that search. Try a city, a country code or part of a name.",
  },
  ecosystem: {
    title: "Ecosystem",
    intro: "Apps settling on Vela today and the ones testing on the public testnet.",
    searchLabel: "Search apps",
    searchPlaceholder: "Name or what it does",
    empty: "Nothing here matches yet. Clear the search or pick another category.",
    submit: { title: "Building on Vela?", text: "Add your app to this page with a short form. We list it once it has a public testnet build.", label: "Submit your app", href: "#" },
  },
  governance: {
    title: "Governance",
    intro:
      "Proposals to change network settings. Staked VLA votes; a proposal needs 33% turnout and more yes than no to pass.",
    empty: "No proposals with this status right now.",
  },
  notFound: {
    title: "No such block.",
    text: "The page may have moved, or the link was mistyped. Nothing was lost on the way.",
    action: { label: "Back to the home page", href: "/" },
  },
  error: {
    title: "Something failed to load.",
    text: "Your funds and data are not affected. Try again, and if it keeps happening, check the network status page.",
    action: "Try again",
  },
};
