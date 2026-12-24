/*
  content.js: every shared word and sample number for Teamhouse lives here (EDIT this file first).
  Teamhouse, its people, prices and dates are sample content for the template.
  Original work for the Cardzo template gallery. MIT licence.
*/
window.SITE = {
  brand: "Teamhouse",
  logo: '<svg class="logo" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><path d="M4 14 16 4l12 10v14H4z" fill="var(--cobalt)" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/><rect x="12.5" y="18" width="7" height="10" fill="var(--marigold)" stroke="var(--ink)" stroke-width="2.5"/></svg>',
  nav: [
    { label: "First month", href: "index.html#month", page: "" },
    { label: "Time off", href: "index.html#timeoff", page: "" },
    { label: "Team", href: "index.html#team", page: "" },
    { label: "Payroll", href: "index.html#payroll", page: "" },
    { label: "Pricing", href: "index.html#pricing", page: "" },
    { label: "Sample checklist", href: "onboarding.html", page: "onboarding" }
  ],
  cta: { label: "Try it free", href: "index.html#pricing" },

  // What it replaces: the files every small company keeps
  files: [
    { name: "offer_letter_FINAL_v3.docx", kind: "doc" },
    { name: "holidays 2026 (Ana's copy).xlsx", kind: "sheet" },
    { name: "who-approves-what.pdf", kind: "pdf" },
    { name: "laptop order thread (41 replies)", kind: "mail" },
    { name: "payroll_oct_check_again.xlsx", kind: "sheet" }
  ],

  // The first thirty days (pinned story)
  month: [
    { day: "Day 1", title: "A desk that is ready", text: "The laptop is set up, the badge is printed and the welcome note names who to ask. Nobody hunts for a charger." },
    { day: "Day 3", title: "Lunch with a buddy", text: "Teamhouse picks a buddy from another team and books the lunch in both calendars." },
    { day: "Day 10", title: "The first payslip, on time", text: "Bank details went in before Monday, so the first pay run simply includes them. The payslip lands in the app." },
    { day: "Day 30", title: "A real check-in", text: "Four questions from the manager, answered side by side. The plan for month two starts from the answers." }
  ],

  // Org chart (sample people; no real persons)
  team: [
    { id: "mara", name: "Mara Okafor", role: "Founder", team: "lead", parent: null, since: "2019", place: "Lisbon", tone: "cobalt" },
    { id: "joel", name: "Joel Brandt", role: "Head of Product", team: "product", parent: "mara", since: "2021", place: "Berlin", tone: "mint" },
    { id: "ines", name: "Ines Vidal", role: "Operations Lead", team: "ops", parent: "mara", since: "2020", place: "Lisbon", tone: "marigold" },
    { id: "sam", name: "Sam Lindqvist", role: "People Partner", team: "people", parent: "mara", since: "2023", place: "Remote", tone: "blush" },
    { id: "kai", name: "Kai Moreno", role: "Designer", team: "product", parent: "joel", since: "2022", place: "Berlin", tone: "mint" },
    { id: "rui", name: "Rui Tavares", role: "Engineer, new", team: "product", parent: "joel", since: "Monday", place: "Porto", tone: "marigold", isNew: true },
    { id: "lea", name: "Lea Novak", role: "Finance", team: "ops", parent: "ines", since: "2022", place: "Lisbon", tone: "blush" },
    { id: "omar", name: "Omar Haddad", role: "Support", team: "ops", parent: "ines", since: "2024", place: "Remote", tone: "cobalt" },
    { id: "tess", name: "Tess Carver", role: "Recruiter", team: "people", parent: "sam", since: "2024", place: "Remote", tone: "mint" }
  ],
  teams: [
    { id: "all", label: "Everyone" },
    { id: "product", label: "Product" },
    { id: "ops", label: "Operations" },
    { id: "people", label: "People" }
  ],

  // Time off (sample month: November 2026). Public holidays are not counted.
  timeoff: {
    year: 2026, month: 10, // 0-based: November
    allowance: 25, taken: 9,
    holidays: [{ d: 1, name: "All Saints' Day" }],
    away: [
      { who: "Lea", from: 9, to: 13, tone: "blush" },
      { who: "Omar", from: 23, to: 24, tone: "cobalt" }
    ]
  },

  // Payroll sample (one payslip; the numbers add up)
  payslip: {
    name: "Rui Tavares", period: "November 2026", payday: "Fri 27 Nov",
    lines: [
      { label: "Salary", amount: 3400.00 },
      { label: "Laptop stipend", amount: 60.00 },
      { label: "Income tax", amount: -612.00 },
      { label: "Social security", amount: -380.60 },
      { label: "Pension", amount: -102.00 }
    ]
  },

  plans: [
    { id: "core", name: "Core", price: 6, blurb: "Hiring, onboarding, time off and the org chart.", items: ["Offer letters and e-signing", "Onboarding checklists", "Time off with approvals", "Org chart and directory"] },
    { id: "plus", name: "Core + Payroll", price: 11, blurb: "Everything in Core, and payroll run from the same records.", items: ["Monthly pay runs", "Payslips in the app", "Tax and pension filings", "Exports for your accountant"], featured: true }
  ],

  faq: [
    { q: "How long does it take to move in?", a: "Most teams import their people from one spreadsheet in an afternoon. The import shows every row it could not read before anything is saved." },
    { q: "Can people see each other's salaries?", a: "No. Pay is visible to the person, their manager if you allow it, and whoever runs payroll. Every view of a payslip is logged." },
    { q: "Which countries does payroll cover?", a: "This sample lists Portugal, Spain and Germany. Edit the list in content.js to match the countries your product really supports." },
    { q: "What happens when someone leaves?", a: "An offboarding checklist mirrors the onboarding one: laptop back, access closed, final pay calculated, a goodbye note if they want one." },
    { q: "Is there a free trial?", a: "Thirty days with every feature and no card. Payroll runs in test mode until you connect a bank." }
  ],

  // Onboarding page: Rui's first week (sample)
  checklist: [
    { id: "t1", owner: "People", task: "Send the welcome note with the first-day plan", due: "Thu" , done: true },
    { id: "t2", owner: "People", task: "Collect bank details and tax number", due: "Thu", done: true },
    { id: "t3", owner: "IT", task: "Set up the laptop and ship it to Porto", due: "Fri", done: true },
    { id: "t4", owner: "IT", task: "Create accounts: email, chat, code", due: "Fri", done: false },
    { id: "t5", owner: "Manager", task: "Book the first one-to-one", due: "Mon", done: false },
    { id: "t6", owner: "Manager", task: "Pick the first small task", due: "Mon", done: false },
    { id: "t7", owner: "Buddy", task: "Lunch on Wednesday", due: "Wed", done: false },
    { id: "t8", owner: "Rui", task: "Read the team handbook", due: "Tue", done: false },
    { id: "t9", owner: "Rui", task: "Add a photo to the directory", due: "Tue", done: false }
  ],

  footer: {
    line: "HR for companies of ten to two hundred people. Sample brand.",
    columns: [
      { title: "Product", links: [{ label: "Onboarding", href: "onboarding.html" }, { label: "Time off", href: "index.html#timeoff" }, { label: "Payroll", href: "index.html#payroll" }, { label: "Pricing", href: "index.html#pricing" }] },
      { title: "Company", links: [{ label: "About", href: "https://example.com/about" }, { label: "Security", href: "https://example.com/security" }, { label: "Contact", href: "https://example.com/contact" }] }
    ],
    small: "Teamhouse is a sample brand. Names, prices and dates are sample content."
  }
};
