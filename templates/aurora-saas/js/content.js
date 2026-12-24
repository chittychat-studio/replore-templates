/*
  content.js: the sample data behind the working parts of the site. Edit here; the pages read it.
  Headlines and paragraphs live in the HTML pages, one commented block per section.
  Everything below is sample content for the fictional brand Fieldline.
  Original work for Cardzo. MIT licence.
*/

/* Hero console: the sample flag's audience (the slider shows this share of it). */
export const HERO = { flag: "new-checkout", users: 42000, start: 60 };

/* Flags ledger (index.html, section 03). state: rolling | full | off */
export const FLAGS = [
  { name: "new-checkout", team: "Payments", audience: "Everyone, random", pct: 60, state: "rolling" },
  { name: "search-v3", team: "Discovery", audience: "Beta list, then EU", pct: 25, state: "rolling" },
  { name: "dark-mode-app", team: "Mobile", audience: "Everyone", pct: 100, state: "full" },
  { name: "bulk-refunds", team: "Support tools", audience: "Staff only", pct: 4, state: "rolling" },
  { name: "invoice-pdf-new", team: "Billing", audience: "Everyone", pct: 100, state: "full" },
  { name: "live-chat-widget", team: "Growth", audience: "Paused after a held alert", pct: 0, state: "off" }
];

/* Code tabs (index.html, section 04). Plain text; the page escapes it. */
export const CODE = {
  js: `import { Fieldline } from "@fieldline/node";

const flags = await Fieldline.connect(process.env.FIELDLINE_KEY);

if (flags.on("new-checkout", { key: user.id })) {
  return renderNewCheckout(cart);
}
return renderCheckout(cart);`,
  py: `from fieldline import Fieldline

flags = Fieldline.connect(os.environ["FIELDLINE_KEY"])

if flags.on("new-checkout", key=user.id):
    return render_new_checkout(cart)
return render_checkout(cart)`,
  go: `flags, _ := fieldline.Connect(os.Getenv("FIELDLINE_KEY"))

if flags.On("new-checkout", fieldline.User{Key: user.ID}) {
    return renderNewCheckout(cart)
}
return renderCheckout(cart)`
};

/* Pricing (index.html, section 05). All prices are samples in US dollars. */
export const PRICING = {
  minUsers: 1000,
  maxUsers: 2000000,
  freeUpTo: 10000,
  team: { base: 49, included: 25000, step: 10000, perStep: 8, upTo: 1000000 },
  yearlyMonthsPaid: 10,
  includes: {
    Free: ["Unlimited flags and seats", "One project, two environments", "Seven days of rollout history"],
    Team: ["Everything in Free", "Guards that hold a rollout on an alert", "Unlimited projects", "A year of history and audit log"],
    Scale: ["Everything in Team", "Single sign-on and roles", "Your own data region", "A named engineer on call"]
  }
};

/* Changelog (changelog.html). tag: new | improved | fixed. pct: how far the change has rolled out to Fieldline users. */
export const CHANGELOG = [
  { date: "2026-10-21", tag: "new", title: "Guards can now hold on any metric you send", body: "Send a number from your own code, set a ceiling, and a rollout stops widening when it is crossed. The payments team on our sample shop uses it for card declines.", pct: 30 },
  { date: "2026-10-14", tag: "improved", title: "The stream reconnects in under two seconds after a network drop", body: "SDKs now keep the last rules on disk, so a restart in a tunnel or on a train still decides with yesterday's rules until the line is back.", pct: 100 },
  { date: "2026-10-02", tag: "new", title: "Schedules: widen at a time, not just by hand", body: "Plan 5 percent at 09:00, 25 at 13:00 and everyone at 17:00. Each step waits for the guards to be clear before it runs.", pct: 100 },
  { date: "2026-09-25", tag: "fixed", title: "Percentages over 99 rounded down in the ledger", body: "A flag at 99.5 percent showed as 99. The ledger now shows one decimal place above 99.", pct: 100 },
  { date: "2026-09-11", tag: "improved", title: "Go SDK: half the memory for large rule sets", body: "Rules are now stored as a compact table instead of a tree. Projects with thousands of flags see the biggest change.", pct: 100 },
  { date: "2026-08-28", tag: "new", title: "Audit log export to CSV", body: "Every change, who made it and why, from the ledger's menu. One file per project, one row per change.", pct: 100 },
  { date: "2026-08-14", tag: "fixed", title: "Kill switch confirmation could open twice on slow connections", body: "The second dialog no longer appears, and the switch shows its own state while the change is on its way.", pct: 100 }
];
