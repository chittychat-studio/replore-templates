/*
  content.js: everything the pages show, in one place.
  Gridnine is an invented exchange. Every price, change, volume, fee and order on this site is SAMPLE data for
  the Gridnine template, not live market data and not advice. Prices move on the page with a seeded random walk so
  the demo feels alive; wire `js/market.js` to your own feed to show real numbers.
  Original work for Cardzo. MIT licence.
*/
window.GN = {
  brand: "Gridnine",
  quote: "USD",
  // pair, base name, sample last price, sample 24h change %, sample 24h volume (USD millions), tick size, tag
  pairs: [
    ["BTC/USD", "Bitcoin", 64210.5, 2.41, 841.2, 0.5, "spot"],
    ["ETH/USD", "Ether", 3118.4, -1.14, 312.8, 0.05, "spot"],
    ["SOL/USD", "Solana", 148.62, 6.42, 148.9, 0.01, "spot"],
    ["XRP/USD", "XRP", 0.5821, -0.62, 96.4, 0.0001, "spot"],
    ["LTC/USD", "Litecoin", 71.36, 0.88, 41.7, 0.01, "spot"],
    ["LINK/USD", "Chainlink", 13.92, 3.75, 38.1, 0.001, "spot"],
    ["DOT/USD", "Polkadot", 5.874, -2.18, 22.6, 0.001, "spot"],
    ["ATOM/USD", "Cosmos", 6.412, 1.32, 18.3, 0.001, "new"],
    ["AVAX/USD", "Avalanche", 27.84, 4.2, 35.2, 0.01, "spot"],
    ["ADA/USD", "Cardano", 0.3912, -0.4, 30.9, 0.0001, "spot"],
    ["NEAR/USD", "Near", 4.762, -3.05, 14.1, 0.001, "new"],
    ["ARB/USD", "Arbitrum", 0.7134, -1.6, 12.7, 0.0001, "new"],
    ["DOGE/USD", "Dogecoin", 0.1218, 5.11, 64.5, 0.00001, "spot"],
    ["UNI/USD", "Uniswap", 7.418, 0.21, 11.9, 0.001, "spot"],
    ["FIL/USD", "Filecoin", 3.902, -0.95, 8.4, 0.001, "spot"],
    ["ETH/BTC", "Ether in bitcoin", 0.04857, -3.44, 26.3, 0.00001, "spot"],
  ],
  homePairs: 8,
  heroPair: "SOL/USD",

  // 30-day volume tiers (USD), maker and taker fee in percent; sample schedule
  tiers: [
    { name: "Tier 01", from: 0, to: 50000, maker: 0.1, taker: 0.2 },
    { name: "Tier 02", from: 50000, to: 1000000, maker: 0.08, taker: 0.16 },
    { name: "Tier 03", from: 1000000, to: 10000000, maker: 0.05, taker: 0.1 },
    { name: "Tier 04", from: 10000000, to: Infinity, maker: 0.02, taker: 0.06 },
  ],

  cold: [
    ["01", "Withdrawals sign offline", "Customer funds sit in offline wallets. Each withdrawal batch is signed on machines with no network connection, by more than one person."],
    ["02", "Your address book, your rules", "Turn on the allow-list and money can only leave to addresses you have saved and confirmed with a second factor."],
    ["03", "A 24 hour lock on new addresses", "A newly added address waits a full day before it can receive anything, and we email you the moment it is added."],
  ],

  keys: [
    ["/", "Search markets", "Jump to the market search"],
    ["B", "Buy side", "Switch the ticket to buy"],
    ["S", "Sell side", "Switch the ticket to sell"],
    ["Enter", "Place order", "Send the ticket as it stands"],
    ["Esc", "Cancel last", "Cancel your newest open order"],
    ["Tab", "Next field", "Walk the ticket field by field"],
  ],

  faq: [
    ["Are the prices on this page live?", "No. This is a sample site: prices, changes and the order book move with a random walk so you can see the interface working. Nothing here is market data or advice."],
    ["How long does opening an account take?", "About ten minutes: email, a password and a second factor, then the identity check your country requires. Trading opens when the check clears."],
    ["What does the 24 hour address lock do?", "A new withdrawal address cannot receive funds for 24 hours after you add it. If someone else adds one, you get the email and a day to stop it."],
    ["How are fee tiers worked out?", "From your trading volume over the last 30 days, recalculated every night at 00:00 UTC. The tier table shows the sample schedule."],
    ["Can I use Gridnine with the keyboard only?", "Yes. Every control on the trading screen has a key, and the ticket can be filled and sent without touching the mouse."],
  ],
};
