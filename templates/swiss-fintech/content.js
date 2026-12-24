/*
  content.js: the numbers and lists Saldo's pages are built from. Edit this file to make the site yours.
  All of it is SAMPLE content for the template: Saldo is an invented company, and every balance,
  rate, fee and plan below is made up. The rates are not live. Replace them before you publish,
  and wire rates to your own provider (see README).
*/
window.CONTENT = {
  site: {
    name: "Saldo",
    city: "Business accounts, Zurich",
    sample: "Saldo is an invented company. Every name, rate, fee and balance on this site is sample content for the Raster template by Cardzo.",
  },

  // Base currency for cross rates. A rate is how many CHF one unit buys.
  base: "CHF",
  currencies: [
    { code: "CHF", name: "Swiss franc", inChf: 1, balance: 48200, account: "Swiss IBAN", arrives: "Same day", fee: "Free" },
    { code: "EUR", name: "Euro", inChf: 0.9384, balance: 31650, account: "SEPA IBAN", arrives: "Within hours", fee: "Free" },
    { code: "USD", name: "US dollar", inChf: 0.8712, balance: 12400, account: "ACH and wire", arrives: "1 working day", fee: "CHF 4 per wire" },
    { code: "GBP", name: "Pound sterling", inChf: 1.1205, balance: 6180, account: "Sort code and number", arrives: "Within hours", fee: "Free" },
  ],
  fee: 0.0035, // 0.35% on conversions (Studio plan)

  // Today's rates table: 30 sample closes per pair for the small line charts, oldest first.
  rates: [
    { pair: "EUR / CHF", buy: 0.9361, sell: 0.9407, change: -0.12, series: [0.941,0.942,0.940,0.939,0.941,0.943,0.944,0.942,0.940,0.939,0.938,0.940,0.941,0.939,0.937,0.936,0.938,0.939,0.940,0.938,0.937,0.936,0.935,0.937,0.938,0.939,0.938,0.937,0.939,0.938] },
    { pair: "USD / CHF", buy: 0.8690, sell: 0.8734, change: 0.31, series: [0.861,0.862,0.864,0.863,0.862,0.865,0.866,0.865,0.867,0.868,0.866,0.865,0.867,0.869,0.870,0.868,0.867,0.869,0.870,0.871,0.869,0.868,0.870,0.872,0.871,0.870,0.872,0.873,0.871,0.871] },
    { pair: "GBP / CHF", buy: 1.1177, sell: 1.1233, change: 0.08, series: [1.118,1.117,1.119,1.120,1.121,1.119,1.118,1.120,1.122,1.121,1.120,1.119,1.118,1.120,1.121,1.122,1.120,1.119,1.121,1.122,1.123,1.121,1.120,1.119,1.121,1.122,1.120,1.121,1.120,1.120] },
    { pair: "EUR / USD", buy: 1.0749, sell: 1.0793, change: -0.43, series: [1.088,1.087,1.085,1.086,1.084,1.083,1.085,1.084,1.082,1.081,1.083,1.082,1.080,1.081,1.079,1.080,1.078,1.079,1.080,1.078,1.077,1.078,1.079,1.077,1.076,1.077,1.078,1.076,1.077,1.077] },
    { pair: "EUR / GBP", buy: 0.8356, sell: 0.8392, change: -0.20, series: [0.840,0.841,0.840,0.839,0.840,0.841,0.840,0.839,0.838,0.839,0.840,0.839,0.838,0.837,0.838,0.839,0.838,0.837,0.838,0.837,0.836,0.837,0.838,0.837,0.836,0.837,0.838,0.837,0.837,0.837] },
  ],
  ratesNote: "Sample rates, not live. Mid-market close, 17:30 Zurich.",

  features: [
    { n: "01", title: "Four local accounts", text: "Clients pay you like a local in Zurich, Frankfurt, New York and London. No correspondent banks in the middle." },
    { n: "02", title: "Convert at the rate you see", text: "One fee, shown before you confirm. The amount that arrives is the amount on the screen." },
    { n: "03", title: "Invoices that match themselves", text: "Every payment carries its invoice number, so the statement closes the invoice on its own." },
    { n: "04", title: "Cards per person, limits per project", text: "Give a freelancer a card for one job, with a cap and an end date." },
    { n: "05", title: "A statement your accountant can read", text: "Monthly PDF and CSV in your bookkeeping tool's format, sent on the first working day." },
  ],

  statement: [
    { date: "24.10", what: "Studio Lenz, invoice 2026-118", cur: "EUR", amount: 4800.00 },
    { date: "23.10", what: "Converted EUR to CHF", cur: "CHF", amount: 2805.62 },
    { date: "23.10", what: "Office rent, Langstrasse", cur: "CHF", amount: -3200.00 },
    { date: "22.10", what: "Harbour Press, invoice 2026-115", cur: "GBP", amount: 1950.00 },
    { date: "21.10", what: "Card 4, typefaces for project Alto", cur: "USD", amount: -420.00 },
    { date: "20.10", what: "Salaries, October", cur: "CHF", amount: -18400.00 },
  ],

  plans: {
    names: ["Solo", "Studio", "Firm"],
    price: ["CHF 0", "CHF 19", "CHF 59"],
    per: ["per month", "per month", "per month"],
    highlight: 1,
    rows: [
      ["People", "1", "Up to 10", "Unlimited"],
      ["Local accounts", "CHF and EUR", "All four", "All four"],
      ["Conversion fee", "0.6%", "0.35%", "0.2%"],
      ["Cards", "1", "10", "Unlimited"],
      ["Bookkeeping export", "CSV", "CSV and two tools", "Every tool, daily"],
      ["Approvals", "", "Two-person for payments over a limit", "Rules per project"],
    ],
  },
};
