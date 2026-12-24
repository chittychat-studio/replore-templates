/*
  content.ts: every word, number and link on the site lives here. Edit this file to make the
  template yours; no page needs touching for a content change.

  Everything below is SAMPLE CONTENT for a fictional company, Ward. The people, figures, prices,
  advisories, phone numbers and addresses are invented to show the design at real density.
  Set `site.sample` to false once your own content is in; the sample notices disappear.

  Phone numbers use the UK range set aside for drama (0113 496 0xxx), so none of them ring a
  real line. Replace them before you publish.
*/

/* Site ------------------------------------------------------------------------------------- */

export const site = {
  /** true while any sample content is left: shows the sample notices in the footer and pages */
  sample: true,
  name: "Ward",
  legalName: "Ward Security Ltd (sample company)",
  description:
    "Ward is a managed detection and response team for companies of 50 to 2,000 people: 24/7 watch over endpoints, identity, email and cloud, and attacks contained in minutes.",
  nav: [
    { label: "Platform", href: "/platform/" },
    { label: "Pricing", href: "/pricing/" },
    { label: "Advisories", href: "/advisories/" },
    { label: "Contact", href: "/contact/" },
  ],
  primaryCta: { label: "Book an assessment", href: "/contact/" },
  emergency: {
    label: "Under attack?",
    href: "/emergency/",
    phone: "+44 113 496 0000",
    phoneHref: "tel:+441134960000",
    line: "Day or night, a person answers within three rings.",
  },
  email: { sales: "hello@ward.example", incidents: "incident@ward.example" },
  offices: [
    { city: "Leeds", lines: ["Floor 4, 12 Example Row", "Leeds LS1 0AA"], phone: "+44 113 496 0001" },
    { city: "Rotterdam", lines: ["Voorbeeldkade 40", "3011 AA Rotterdam"], phone: "+31 10 000 0000" },
  ],
  footerLine: "Managed detection and response for companies that cannot staff a security team around the clock.",
};

/* Home ------------------------------------------------------------------------------------- */

export const home = {
  title: "Round-the-clock threat response",
  intro:
    "Ward is a managed detection and response team for companies of 50 to 2,000 people. We watch your laptops, accounts, email and cloud every hour of the year, contain an attack in minutes, then tell you plainly what happened.",
  secondary: { label: "See how it works", href: "/platform/" },
  /** Three short facts under the intro, on the first screen. */
  facts: [
    { value: "14 min", label: "median time from alert to contained" },
    { value: "24/7", label: "analysts on shift, every day of the year" },
    { value: "3 weeks", label: "from signature to fully watched" },
  ],
  sceneCaption:
    "The field is your network. Probes arrive from the open side and break on the rim; inside it, nothing moves.",

  /** The product card over the hero scene. Its rows come from the first playbook below. */
  heroConsole: {
    label: "Live console",
    incident: "WRD-2291",
    device: "FIN-LT-07, finance laptop, Leeds",
    rows: 3,
    footer: ["2 analysts on shift", "612 devices watched"],
    note: "Sample",
  },

  stats: {
    heading: "What the last twelve months looked like",
    note: "Sample figures, sectors and quotes for the fictional company in this template.",
    items: [
      { value: "1.9 billion", label: "events read across all customers" },
      { value: "41,300", label: "alerts a person looked at" },
      { value: "212", label: "real incidents contained" },
      { value: "0", label: "customers who paid a ransom" },
    ],
    sectorsLabel: "140 companies watched, in",
    sectors: ["law", "logistics", "private healthcare", "manufacturing", "housing", "software"],
  },

  /** Quotes for the card deck in the proof band. Attributed by role only. */
  quotes: {
    label: "What customers say after their first incident",
    items: [
      {
        quote: "The call came at 02:20 on a Sunday. By the time I was dressed, the laptop was cut off and they had a plan for Monday.",
        who: "IT lead",
        org: "Logistics company, 380 people",
        figure: "4 min",
        figureLabel: "alert to contained",
      },
      {
        quote: "Our board reads the monthly page. No security report has managed that before.",
        who: "Finance director",
        org: "Law firm, 140 people",
        figure: "12",
        figureLabel: "monthly reviews a year",
      },
      {
        quote: "They pulled the phishing email from 61 inboxes before anyone clicked the link.",
        who: "Operations manager",
        org: "Private clinic group, 520 people",
        figure: "61",
        figureLabel: "inboxes cleaned",
      },
      {
        quote: "Onboarding took two afternoons of my time. They did the rest, including the night shift.",
        who: "Head of IT",
        org: "Manufacturer, 900 devices",
        figure: "19 days",
        figureLabel: "from signature to live",
      },
    ],
  },

  /** The console section: the customer's own view, the dashboard that pairs with the site. */
  console: {
    heading: "The view your IT lead gets",
    intro: "Every customer gets the console our analysts use, read-only: what we watched, what a person looked at, what we did, and what is left for you.",
    org: "Northfield Freight",
    period: "Last 7 days",
    kpis: [
      { label: "Devices watched", value: "612" },
      { label: "Alerts reviewed", value: "118" },
      { label: "Incidents", value: "2" },
      { label: "Median to contain", value: "6 min" },
    ],
    chart: {
      label: "Alerts a person looked at, per day",
      normalLabel: "Your normal",
      incidentLabel: "Incident",
      days: [
        { day: "Mon", alerts: 14 },
        { day: "Tue", alerts: 22, incident: true },
        { day: "Wed", alerts: 17 },
        { day: "Thu", alerts: 12 },
        { day: "Fri", alerts: 26, incident: true },
        { day: "Sat", alerts: 9 },
        { day: "Sun", alerts: 18 },
      ],
    },
    left: {
      heading: "Left for you",
      items: [
        { text: "Patch the VPN appliance", state: "Due Friday" },
        { text: "Turn on number matching", state: "Done" },
        { text: "Retire the old file server", state: "In progress" },
      ],
    },
    actions: {
      heading: "We may do without calling",
      items: [
        { text: "Isolate a device", allowed: true },
        { text: "End sessions, reset a password", allowed: true },
        { text: "Pull an email from every inbox", allowed: true },
        { text: "Close public cloud access", allowed: false },
      ],
      allowedLabel: "Agreed",
      askLabel: "Call first",
    },
    note: "Sample console for a fictional customer.",
  },

  coverage: {
    heading: "Five places attacks start. We watch all five.",
    intro: "One agent on each device and read access to the services you already use. No new hardware, no second inbox of alerts for your team.",
    items: [
      {
        name: "Endpoints",
        what: "Laptops, desktops and servers on Windows, macOS and Linux.",
        catch: "Ransomware, remote access tools, credential theft, living-off-the-land commands.",
        act: "We isolate the device from the network in seconds; it can still reach us and nothing else.",
      },
      {
        name: "Identity",
        what: "Your sign-in provider, single sign-on and admin accounts.",
        catch: "Stolen passwords, sign-in prompt flooding, impossible travel, new admin grants.",
        act: "We end every session, reset the password and lock the account until you say otherwise.",
      },
      {
        name: "Email",
        what: "Every mailbox in your cloud email suite.",
        catch: "Phishing, invoice fraud, look-alike domains, silent forwarding rules.",
        act: "We pull the message from every inbox it reached and remove rules an attacker added.",
      },
      {
        name: "Cloud",
        what: "Accounts on the major public clouds and the apps your teams sign up for.",
        catch: "Public storage, leaked keys, unusual spending, new users in the middle of the night.",
        act: "We close public access and revoke keys with changes your engineers approved in advance.",
      },
      {
        name: "Network edge",
        what: "VPN, firewalls and anything you have open to the internet.",
        catch: "Exploited appliances, brute force against remote access, forgotten test servers.",
        act: "We block the source and tell you which patch to apply first, in that order.",
      },
    ],
  },

  playbook: {
    heading: "Pick an attack. See our first hour.",
    intro: "Every customer agrees in advance what we may do without asking. This is what that looks like on the clock.",
    note: "Times are from alert. Sample incidents, based on common attack patterns.",
  },

  onboarding: {
    heading: "Fully watched in three weeks",
    intro: "You keep your tools. We bring the people, the playbooks and the night shift.",
    steps: [
      {
        name: "Week one: connect",
        text: "We roll the agent out to your devices with your IT lead, and connect email, identity and cloud with read access. Most companies are done in two afternoons.",
      },
      {
        name: "Week two: learn your normal",
        text: "We study a week of your traffic, quiet the alerts that are just how you work, and agree a written list of actions we may take without calling you first.",
      },
      {
        name: "Week three: live",
        text: "The 24/7 watch starts. You get the incident line, a named lead analyst and a first monthly review in the diary.",
      },
    ],
  },

  pricing: {
    heading: "Priced per device, with nothing hidden",
    intro: "Every plan includes the 24/7 watch, the incident line and a monthly review. No setup fee, no charge per alert.",
    link: { label: "Compare plans", href: "/pricing/" },
  },

  advisories: {
    heading: "What we are seeing this month",
    intro: "Short, plain advisories from our analysts. Free to read, no sign-up.",
    link: { label: "All advisories", href: "/advisories/" },
  },

  faq: {
    heading: "Questions buyers ask first",
    items: [
      {
        q: "Do we need our own security team?",
        a: "No. Most of our customers have an IT lead and no dedicated security staff. We are the security team for detection and response, and we work through your IT lead for anything that needs a change on your side.",
      },
      {
        q: "What can you do without asking us?",
        a: "Only what you sign off in week two. Typical lists include isolating a device, ending sessions, resetting a password and pulling a phishing email. Anything else, we call your named contacts first, in the order you choose.",
      },
      {
        q: "Will the agent slow our laptops down?",
        a: "It uses about 1% of a processor at rest and around 150 MB of memory. We roll it out to a test group first so you can check for yourself.",
      },
      {
        q: "Where is our data kept?",
        a: "In the UK or the EU, your choice, for 13 months by default. Our analysts work from our own offices, never from personal devices.",
      },
      {
        q: "What happens if we are already breached when we sign?",
        a: "We start with an incident response engagement on the first day and fold the onboarding into it. Call the incident line rather than filling in a form.",
      },
      {
        q: "Can we leave?",
        a: "Yes. Contracts are 12 months, and at the end we hand over every report and remove the agent with you. No exit fee.",
      },
    ],
  },

  closing: {
    heading: "Know who is watching tonight",
    text: "A 45 minute call with an analyst. We look at what you run, show you where an attack would most likely start, and leave you with a written summary whether you buy or not.",
  },
};

/* The live thing on the home page: pick an attack, read the first hour ---------------------- */

export type PlaybookStep = { at: string; title: string; text: string; contained?: boolean };
export type Playbook = { id: string; label: string; summary: string; containedIn: string; steps: PlaybookStep[] };

export const playbooks: Playbook[] = [
  {
    id: "ransomware",
    label: "Ransomware on a laptop",
    summary: "An unsigned program starts encrypting files on a finance laptop at 02:14 on a Sunday.",
    containedIn: "4 minutes",
    steps: [
      { at: "00:00", title: "Alert", text: "The agent flags hundreds of files being rewritten in a minute by a program nobody installed." },
      { at: "00:02", title: "A person looks", text: "The analyst on shift confirms it is real and not a backup job, and opens the incident." },
      { at: "00:04", title: "Device isolated", text: "The laptop is cut off from the network. It can still reach us, so we keep working on it.", contained: true },
      { at: "00:09", title: "Account locked", text: "The user's sessions are ended and their password reset, in case it was taken first." },
      { at: "00:21", title: "Everything checked", text: "Every other device is searched for the same file and the same behaviour. None found." },
      { at: "00:48", title: "You hear from us", text: "Your on-call contact gets a call, then a written report: what happened, what we did, what to do on Monday." },
    ],
  },
  {
    id: "account",
    label: "A stolen password",
    summary: "Someone signs in as your finance lead from another country, six minutes after they signed in at the office.",
    containedIn: "5 minutes",
    steps: [
      { at: "00:00", title: "Alert", text: "Two sign-ins for one person, 1,400 km apart, six minutes from each other." },
      { at: "00:03", title: "A person looks", text: "The analyst finds a new inbox rule forwarding every email with \"invoice\" in it to an outside address." },
      { at: "00:05", title: "Account locked", text: "All sessions ended, the password reset and the forwarding rule removed.", contained: true },
      { at: "00:14", title: "Damage checked", text: "Sent mail read back: two fraudulent payment requests went out. Both recalled from the recipients' inboxes." },
      { at: "00:30", title: "You hear from us", text: "Your finance lead gets a phone call by name, and the two suppliers get a warning from your team." },
      { at: "00:55", title: "Report", text: "A written timeline, and a one-page guide for the person whose password was taken." },
    ],
  },
  {
    id: "cloud",
    label: "Storage left public",
    summary: "A deploy on Friday evening makes a cloud storage bucket of customer exports readable by anyone.",
    containedIn: "8 minutes",
    steps: [
      { at: "00:00", title: "Alert", text: "A storage bucket's access setting changes to public, outside any change window." },
      { at: "00:06", title: "A person looks", text: "The analyst checks what is inside: customer exports from the billing system." },
      { at: "00:08", title: "Access closed", text: "Public access is switched off with the change your engineers approved in week two.", contained: true },
      { at: "00:20", title: "Logs read", text: "Every request in the access logs is checked. No downloads from outside your company." },
      { at: "00:35", title: "Cause found", text: "The deploy that changed the setting is traced, and the one-line fix goes to your engineering lead." },
      { at: "00:50", title: "Report", text: "A written record of what was exposed, for how long, and that nothing left: what your data protection officer needs." },
    ],
  },
];

/* Platform page ---------------------------------------------------------------------------- */

export const platform = {
  title: "One team between you and the attack",
  intro:
    "Ward is people first: analysts on shift in our own operations rooms, working from playbooks you agreed in advance, with software that reads your telemetry so they only look at what matters.",
  loop: {
    heading: "Watch, decide, contain, explain",
    intro: "Every alert goes through the same four steps, in the same order, every time.",
    steps: [
      { name: "Watch", text: "The agent and the connections to your services send us events around the clock. Our rules and models turn about 5 million events a day into a few alerts worth a person's time." },
      { name: "Decide", text: "An analyst opens every alert within five minutes. Is it real, how far has it gone, who needs to know. Two analysts are on shift at all times, so nobody decides alone on a hard call." },
      { name: "Contain", text: "If it is real, we act from your agreed list: isolate the device, end the sessions, pull the email, close the access. Stopping the attack comes before finding out who." },
      { name: "Explain", text: "You get a phone call when it matters and a written report every time, in plain words: what happened, what we did, what you should change." },
    ],
  },
  coverageTable: {
    heading: "What each plan covers",
    columns: ["Watch", "Respond", "Retain"],
    rows: [
      { label: "24/7 detection on endpoints and identity", cells: [true, true, true] },
      { label: "Every alert triaged by a person", cells: [true, true, true] },
      { label: "Email and cloud coverage", cells: [false, true, true] },
      { label: "We contain the attack for you", cells: [false, true, true] },
      { label: "Monthly review with your analyst", cells: [true, true, true] },
      { label: "Named lead analyst", cells: [false, false, true] },
      { label: "Incident response hours a year", cells: ["Paid by the hour", "8 hours", "40 hours"] },
      { label: "Tabletop exercise with your leadership", cells: [false, "Yearly", "Quarterly"] },
    ],
  },
  reports: {
    heading: "Reports your board will actually read",
    intro: "A monthly page you can forward as it is. This is the summary block from a sample report.",
    sample: {
      period: "September (sample)",
      rows: [
        { label: "Devices watched", value: "612" },
        { label: "Alerts a person looked at", value: "118" },
        { label: "Real incidents", value: "2" },
        { label: "Median time to contain", value: "6 minutes" },
        { label: "Patches we asked for", value: "9, of which 7 are done" },
      ],
      advice: [
        "Turn on number matching for sign-in prompts. Both incidents this month started with a prompt someone approved by mistake.",
        "Retire the old file server in the Leeds office. It is still reachable from the internet and no longer backed up.",
      ],
    },
  },
  people: {
    heading: "Who is on the other end",
    intro: "The figures below describe the sample company in this template.",
    photo: {
      src: "/images/analyst-night",
      alt: "An analyst in headphones, seen from behind, reading alerts on two screens in a dark operations room.",
      caption: "The night shift in the Leeds operations room. Demo photo (Pixabay).",
    },
    facts: [
      { value: "34", label: "analysts across two operations rooms" },
      { value: "2", label: "analysts on every shift, minimum" },
      { value: "9 years", label: "average experience of a lead analyst" },
    ],
  },
  integrations: {
    heading: "Works with what you already run",
    intro: "Read access only, set up with your IT lead in week one. Ask us about anything not on this list.",
    groups: [
      { name: "Devices", items: ["Windows 10 and 11", "Windows Server 2016 and later", "macOS, the last three versions", "Ubuntu, Debian and Red Hat family Linux"] },
      { name: "Identity and email", items: ["The two major cloud office suites", "Single sign-on providers using SAML or OIDC", "On-premises directory through a small connector"] },
      { name: "Cloud", items: ["The three largest public clouds", "Container platforms through their audit logs", "Any service that can send logs over syslog or HTTPS"] },
    ],
  },
};

/* Pricing page ----------------------------------------------------------------------------- */

export type Plan = {
  id: string;
  name: string;
  price: number;
  for: string;
  includes: string[];
  recommended?: boolean;
};

export const pricing = {
  title: "Plans by the device",
  intro: "Pay per device per month, billed yearly. Phones and printers are free. Minimum 50 devices. Prices exclude VAT.",
  currency: "£",
  minDevices: 50,
  maxDevices: 5000,
  plans: [
    {
      id: "watch",
      name: "Watch",
      price: 6,
      for: "For teams with an IT lead who can act on our call.",
      includes: [
        "24/7 detection on endpoints and identity",
        "Every alert triaged by a person within five minutes",
        "A phone call and step-by-step guidance when it is real",
        "Monthly review and report",
      ],
    },
    {
      id: "respond",
      name: "Respond",
      price: 11,
      recommended: true,
      for: "For companies who want the attack stopped, not reported.",
      includes: [
        "Everything in Watch",
        "We contain the attack for you, from your agreed list",
        "Email and cloud coverage",
        "8 hours of incident response a year",
        "A yearly tabletop exercise",
      ],
    },
    {
      id: "retain",
      name: "Retain",
      price: 17,
      for: "For regulated companies and those who have been hit before.",
      includes: [
        "Everything in Respond",
        "A named lead analyst who knows your estate",
        "40 hours of incident response a year",
        "A quarterly tabletop exercise",
        "We coordinate with your insurer and breach counsel",
      ],
    },
  ] as Plan[],
  calculator: {
    heading: "What it would cost you",
    intro: "Count laptops, desktops and servers. Phones and printers are free.",
    defaultDevices: 250,
  },
  faq: [
    { q: "What counts as a device?", a: "A laptop, desktop, server or virtual machine with the agent on it. Phones, tablets and printers are covered at no charge." },
    { q: "What if we grow mid-year?", a: "Add devices any time; we bill the difference at the next quarter. If you shrink, the lower count applies at renewal." },
    { q: "Is incident response extra?", a: "Hours in your plan cover most incidents. Beyond them, it is £180 an hour, and we tell you before we start using paid hours." },
    { q: "Do you offer a trial?", a: "We offer the free assessment instead: it shows you more about your exposure than a trial week would, and nothing gets installed." },
  ],
};

/* Advisories ------------------------------------------------------------------------------- */

export type Severity = "critical" | "high" | "medium";
export type Advisory = {
  slug: string;
  title: string;
  severity: Severity;
  date: string; // YYYY-MM-DD
  affects: string;
  summary: string;
  body: string[];
  actions: string[];
};

export const severityLabel: Record<Severity, string> = { critical: "Critical", high: "High", medium: "Medium" };

export const advisoriesPage = {
  title: "Advisories",
  intro: "What our analysts are seeing across customers, written for the person who has to act on it. Sample advisories in this template.",
  empty: "No advisories at this level right now. That is good news.",
};

export const advisories: Advisory[] = [
  {
    slug: "remote-access-appliance-flaw",
    title: "A remote access appliance flaw is being used within hours of disclosure",
    severity: "critical",
    date: "2026-10-21",
    affects: "Companies running a self-hosted VPN or remote access appliance",
    summary: "Attackers are scanning for an unpatched sign-in flaw in a widely used class of VPN appliance and getting in before most teams have read the vendor notice.",
    body: [
      "On Tuesday a vendor published a fix for a flaw that lets anyone reach the appliance's admin functions without signing in. By Wednesday morning we saw scanning for it against 31% of the customers who run that kind of appliance.",
      "Where an attacker got in, the pattern was the same: a new local admin account on the appliance, then sign-ins to internal file servers using a service account, all within the first hour.",
    ],
    actions: [
      "Apply your appliance vendor's latest update today, not at the next maintenance window.",
      "List the local admin accounts on the appliance and remove any you did not create.",
      "Reset the passwords of service accounts the appliance uses.",
    ],
  },
  {
    slug: "invoice-fraud-lookalike-domains",
    title: "Invoice fraud from look-alike supplier domains is up again",
    severity: "high",
    date: "2026-10-14",
    affects: "Finance teams that pay suppliers by bank transfer",
    summary: "Fraudsters register a domain one letter off a real supplier's and reply inside a genuine email thread to change bank details.",
    body: [
      "The emails are convincing because the thread is real: the attacker has usually read it from a supplier's compromised mailbox. Only the sender's domain changes, often by a single letter.",
      "In the last month we pulled 46 of these messages from customer inboxes, and two were paid before anyone called us.",
    ],
    actions: [
      "Confirm every change of bank details by phone, on a number you already had.",
      "Turn on the warning your email service shows for first-time senders.",
      "Tell us your main suppliers' domains so we can watch for look-alikes being registered.",
    ],
  },
  {
    slug: "stolen-session-cookies",
    title: "Stolen session cookies are getting past sign-in checks",
    severity: "high",
    date: "2026-10-02",
    affects: "Anyone using cloud apps with single sign-on",
    summary: "Malware on a personal device copies the browser's sign-in cookies, and the attacker uses them from elsewhere without ever being asked for a password.",
    body: [
      "Two-step sign-in protects the moment you sign in, not the session afterwards. A copied cookie lets someone else carry on that session from their own machine.",
      "Most cases we handled began on a personal laptop used for work email, where our agent was not installed.",
    ],
    actions: [
      "Shorten session lifetimes for admin and finance roles.",
      "Require a managed device for access to email and files.",
      "Ask us to alert on sessions that change country mid-way.",
    ],
  },
  {
    slug: "sign-in-prompt-flooding",
    title: "Sign-in prompts at 3 a.m. are not a glitch",
    severity: "medium",
    date: "2026-09-24",
    affects: "Companies using push-notification two-step sign-in",
    summary: "Attackers with a stolen password send prompt after prompt until a tired person taps approve.",
    body: [
      "Prompt flooding was behind both incidents in our sample September report. In each case the person approved the prompt to make the notifications stop.",
      "Number matching, where the person types a number shown on the sign-in screen, ends this attack almost completely.",
    ],
    actions: [
      "Turn on number matching in your sign-in provider.",
      "Tell staff that an unexpected prompt means their password is known, and to call IT.",
    ],
  },
  {
    slug: "forgotten-backup-servers",
    title: "Old backup servers are still reachable from the internet",
    severity: "medium",
    date: "2026-09-11",
    affects: "Companies that changed backup provider in the last five years",
    summary: "Retired backup servers are often left running, unpatched and open to the internet, holding a full copy of the company's files.",
    body: [
      "In onboarding scans this quarter, one in nine new customers had a backup server nobody remembered, still answering on the internet.",
      "These machines are attractive because they hold everything in one place and nobody is watching them.",
    ],
    actions: [
      "Ask your previous backup provider for the addresses of every server they set up.",
      "Switch off and wipe any you no longer use.",
    ],
  },
  {
    slug: "fake-browser-update-pages",
    title: "Fake browser update pages are installing remote access tools",
    severity: "high",
    date: "2026-08-29",
    affects: "Every company with staff who browse the web at work",
    summary: "Hacked websites show a convincing \"your browser is out of date\" page whose download is a remote access tool.",
    body: [
      "The download is a legitimate remote support program, so some antivirus products let it through. The attacker then connects to the machine like a help desk would.",
      "Our agent blocks the program's first outbound connection on watched devices; the risk is on devices without it.",
    ],
    actions: [
      "Remind staff that browsers update themselves and never ask for a download.",
      "Block remote support tools you do not use at your firewall.",
    ],
  },
];

/* Emergency page --------------------------------------------------------------------------- */

export const emergency = {
  title: "Under attack right now?",
  intro: "Call the incident line. You do not need to be a customer. A responder answers, day or night, and stays on the line with you.",
  callLabel: "Call the incident line",
  steps: {
    heading: "While you wait for us: the next ten minutes",
    items: [
      { title: "Unplug, do not switch off", text: "Pull the network cable or turn off Wi-Fi on affected machines. Leave them powered on: memory holds evidence." },
      { title: "Do not pay, reply or negotiate", text: "Not yet, and not alone. Most demands come with deadlines that are softer than they look." },
      { title: "Talk by phone, not email", text: "Assume the attacker can read your email. Use phones and a chat app the company does not run." },
      { title: "Write down what you saw", text: "What, when and on which machine. A photo of a ransom note on screen is enough." },
    ],
  },
  form: {
    heading: "Or ask for a call back",
    intro: "A responder calls you within 15 minutes. Use this only if you cannot call us.",
    kinds: ["Files are being encrypted", "An account has been taken over", "Money was sent to a fraudster", "Data has been leaked", "Something else"],
  },
};

/* Contact page ----------------------------------------------------------------------------- */

export const contact = {
  title: "Book a free assessment",
  photo: {
    src: "/images/office-night",
    alt: "An office building at night, most floors dark, a few rows of windows still lit.",
    caption: "Someone is on shift on every floor that matters. Demo photo (Pixabay).",
  },
  intro: "A 45 minute call with an analyst, not a salesperson. We reply within one working day to set a time.",
  expect: {
    heading: "What happens on the call",
    items: [
      "We look at what you run: devices, accounts, email and cloud.",
      "We show you where an attack on a company like yours most likely starts.",
      "You get a written summary afterwards, whether you buy or not.",
    ],
  },
  form: {
    sizes: ["50 to 150 devices", "150 to 500 devices", "500 to 2,000 devices", "More than 2,000 devices"],
    success: "Thank you. An analyst will email you within one working day to set a time.",
    demoNote: "Demo mode: this form checks your entries and shows the result, and sends nothing until you connect it (see README).",
  },
};

/* Forms: where submissions go -------------------------------------------------------------- */

export const forms = {
  /** Your form endpoint (for example a form service or your own API). Empty runs demo mode. */
  contactAction: "",
  callbackAction: "",
};

/* 404 -------------------------------------------------------------------------------------- */

export const notFound = {
  title: "This page is outside the perimeter",
  text: "The address may be mistyped, or the page has moved. Nothing is wrong on your side.",
};
