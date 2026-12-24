/*
  content.js: every word, number, date and link on the site lives here.
  Edit this file and reload; nothing else needs to change.

  A classic script (not a module) on purpose: it also loads when a page is opened straight
  from disk (file://), so every page still renders there.

  Everything below is SAMPLE CONTENT. Kite, its team, figures, dates, prices and quotes are
  fictional. Replace them before you publish, and set site.sampleNote to "".
*/
window.KITE = {
  site: {
    name: "Kite",
    tagline: "Your whole trip on one page",
    description: "Kite turns your booking emails into one itinerary the whole group can open, even offline. Join the waitlist for the first wave of invites.",
    url: "https://kite.example",
    email: "hello@kite.example",
    sampleNote: "Sample content. Kite, its team, figures and dates are fictional.",
    year: 2026,
    social: [
      { label: "Newsletter archive", href: "updates.html" },
      { label: "Mastodon", href: "https://example.com/mastodon" },
      { label: "Bluesky", href: "https://example.com/bluesky" },
    ],
  },

  nav: [
    { label: "How it works", href: "index.html#how" },
    { label: "The first wave", href: "index.html#wave" },
    { label: "Build notes", href: "updates.html" },
    { label: "Questions", href: "index.html#faq" },
  ],

  // The waitlist itself.
  // endpoint: a URL that accepts a JSON POST { email, ref, source, company } (company is a
  //   hidden honeypot; drop the request when it is filled). Reply with JSON
  //   { position: 8413, code: "ab12cd" } and status 200 or 201; status 409 means "already on
  //   the list" (send the same JSON if you can). Leave "" to run in demo mode: the form
  //   validates, waits a moment and stores the result in this browser only.
  // taken / seats: the figures behind the 3D word and the counter. Update them by hand,
  //   or let the endpoint's position replace "taken" after someone joins.
  waitlist: {
    endpoint: "",
    taken: 8412,
    seats: 10000,
    opens: "March 2027",
    opensISO: "2027-03-01",
    label: "Email address",
    placeholder: "you@example.com",
    button: "Join the waitlist",
    buttonBusy: "Saving your place",
    reassurance: "One email when your invite is ready. No newsletter unless you ask.",
    errors: {
      empty: "Enter your email address to save a place.",
      invalid: "That address is missing something. Check it reads like name@example.com.",
      network: "We could not reach the list just now. Your address is still in the box: try again in a moment.",
      offline: "You are offline. Connect and press the button again; nothing was lost.",
      server: "Something went wrong on our side. Try again, or write to hello@kite.example.",
    },
    already: "You were already on the list, so we kept your original place.",
  },

  hero: {
    title: "Your whole trip on one page.",
    intro: "Forward your booking emails to Kite. It builds one itinerary the whole group can open, at the gate, with no signal.",
    // The offer, right above the form: the first part is set strong, the rest quiet.
    offer: { strong: "First wave opens March 2027, free for a year.", rest: "Then 3 dollars a month, for life." },
    // The line under the form: initials (never photos) and figures the caption does not repeat.
    // {left} (first-wave places left) and {taken} (people in line) are filled in and stay live.
    proofLine: "41 countries, {left} first-wave places left.",
    proofInitials: ["AN", "SM", "JO", "PR"],
    sceneWord: "Kite",
    sceneCaption: "Every point is one place in line. The word fills as the first wave does.",
    sceneAlt: "The word Kite drawn in thousands of points, most of them in place, the rest drifting in from the right.",
  },

  proof: [
    { value: "8,412", label: "people in line today" },
    { value: "1,588", label: "first-wave places left" },
    { value: "41", label: "countries on the list" },
  ],
  proofNote: "Sample figures. Replace them in content.js.",

  how: {
    title: "Forward it. Kite reads it. Everyone sees it.",
    intro: "No new habits. You already get a confirmation for every flight, room and table. Kite turns them into a day-by-day plan.",
    steps: [
      { title: "Forward the email", text: "Send any booking confirmation to trips@kite.example, or let Kite watch one folder in your inbox." },
      { title: "Kite sorts the trip", text: "Times, addresses, confirmation codes and check-in windows land on the right day, in local time." },
      { title: "Share one link", text: "Your group opens the same page, adds their own bookings and sees changes the moment they happen." },
    ],
  },

  // The product preview in "How it works": a real itinerary fragment, built in HTML.
  preview: {
    trip: "Lisbon and Sintra",
    dates: "4 to 9 May",
    people: "4 people",
    day: "Thursday 4 May",
    items: [
      { time: "07:40", title: "Flight to Lisbon", meta: "Gate B12, seat 14C", code: "QX7R2M", kind: "Flight" },
      { time: "11:15", title: "Taxi to Alfama", meta: "About 25 minutes, booked by Ana", code: "", kind: "Transfer" },
      { time: "15:00", title: "Casa do Largo, check in", meta: "Rua da Regueira 12, door code in the app", code: "CDL-4471", kind: "Stay" },
      { time: "20:30", title: "Dinner at Tasca Velha", meta: "Table for four, under Sam", code: "", kind: "Table" },
    ],
    offline: "Saved for offline",
    note: "Sample itinerary. Places and codes are made up.",
  },

  // The features deck: four cards that shuffle (see js/deck.js). Each card shows one small piece
  // of the product, drawn in HTML. ui.type is one of "pass", "people", "change", "export".
  featuresTitle: "Built for the gate, not the desk.",
  featuresIntro: "Four things Kite does that a shared document cannot.",
  features: [
    {
      title: "Works with no signal",
      text: "Every trip is stored on the phone. Boarding passes and addresses open in airplane mode.",
      ui: { type: "pass", from: "LGW", to: "LIS", flight: "QX 412", time: "07:40", gate: "B12", seat: "14C", status: "Airplane mode. Saved 06:10" },
    },
    {
      title: "One plan, many travellers",
      text: "Each person adds their own bookings. Kite shows who is where, and when you meet again.",
      ui: { type: "people", rows: [
        { who: "AN", where: "Landed in Lisbon", when: "11:02" },
        { who: "SM", where: "In the air, lands", when: "12:40" },
        { who: "JO", where: "At Casa do Largo", when: "now" },
        { who: "PR", where: "Meets you at dinner", when: "20:30" },
      ] },
    },
    {
      title: "Changes, not chaos",
      text: "A delayed flight moves the taxi and warns the host. You get one quiet note, not five alerts.",
      ui: { type: "change", note: "QX 412 is 40 minutes late", rows: [
        { what: "Flight lands", was: "10:55", now: "11:35" },
        { what: "Taxi to Alfama", was: "11:15", now: "11:55" },
        { what: "Host told", was: "", now: "sent" },
      ] },
    },
    {
      title: "Yours to export",
      text: "Print a one-page summary, add it to your calendar, or download everything as a file.",
      ui: { type: "export", rows: [
        { what: "One-page summary", kind: "PDF", size: "84 KB" },
        { what: "Calendar, 11 events", kind: "ICS", size: "6 KB" },
        { what: "Everything", kind: "JSON", size: "31 KB" },
      ] },
    },
  ],
  deckControls: { prev: "Previous", next: "Next", pause: "Pause", play: "Play", label: "Kite features, one card at a time" },

  wave: {
    title: "How the waitlist works",
    intro: "Kite opens in waves so the first trips go smoothly. Your place decides your wave. Inviting friends moves you up.",
    // Counted from waitlist.opensISO on the visitor's own clock. {days} is filled in; the
    // line hides itself once the date has passed.
    countdown: "{days} days until the first invites",
    waves: [
      { name: "First wave", when: "March 2027", text: "The first 10,000 places. Free for a year, then the founding price for good." },
      { name: "Second wave", when: "May 2027", text: "Everyone else on the list, in order, a few thousand a week." },
      { name: "Open to all", when: "Summer 2027", text: "Anyone can sign up. The founding price ends here." },
    ],
    perksTitle: "Why being early is worth it",
    perks: [
      { title: "Founding price, for life", text: "3 dollars a month instead of 6, for as long as you keep your account." },
      { title: "A say in what we build", text: "Monthly calls with the team and a vote on the next three features." },
      { title: "Your trips, first", text: "Import past trips before launch so Kite already knows how you travel." },
    ],
  },

  // The page people see after joining.
  joined: {
    title: "You are in line.",
    positionLabel: "Your place",
    waveLabel: "Your wave",
    intro: "We sent a note to {email}. Open it and press confirm so we know the address is yours.",
    shareTitle: "Move up the line",
    shareIntro: "Each friend who joins with your link moves you up 250 places.",
    copy: "Copy link",
    copied: "Link copied",
    copyFailed: "Select the link and copy it by hand",
    emailSubject: "A trip planner worth the wait",
    emailBody: "I joined the waitlist for Kite, which turns booking emails into one itinerary for the whole group. Join with my link and we both move up: {link}",
    ladder: [
      { invites: 1, reward: "Up 250 places" },
      { invites: 3, reward: "Into the first wave" },
      { invites: 5, reward: "A year of Kite, free" },
    ],
    emptyTitle: "You are not on the list yet.",
    emptyText: "This page shows your place once you have joined. It takes one email address.",
    referralBase: "https://kite.example/?ref=",
  },

  updates: {
    title: "Build notes",
    intro: "What we shipped, what broke and what is next, every two weeks until launch.",
    empty: "No notes yet. The first one goes out the week the waitlist opens.",
    posts: [
      {
        date: "2026-10-20",
        title: "Offline mode, for real this time",
        text: "Trips now save in full on the phone, including boarding passes as images. We flew to Porto and back in airplane mode to prove it. Two bugs found on the way home, both fixed.",
        tag: "Shipped",
      },
      {
        date: "2026-10-06",
        title: "Reading 312 kinds of booking email",
        text: "Our test set has grown to 312 confirmation layouts from airlines, rail, hotels and restaurants in nine languages. Kite reads 296 of them without help. The rest go to a person, and you see the result within the hour.",
        tag: "Progress",
      },
      {
        date: "2026-09-22",
        title: "Why we are opening in waves",
        text: "A trip planner that fails at the gate loses you forever. Waves let us watch the first trips closely and fix what breaks before the next group arrives.",
        tag: "Decision",
      },
      {
        date: "2026-09-08",
        title: "The waitlist is open",
        text: "Seven hundred people joined in the first day, mostly from one post by a frequent traveller we have never met. Thank you, whoever you are.",
        tag: "Milestone",
      },
    ],
  },

  quote: {
    text: "We were six people across three flights and two flats. For the first time nobody asked me for the address.",
    name: "Priya, beta tester",
    note: "Sample quote.",
    // The photo beside the quote. Demo content from Pixabay (see IMAGES.md); "" hides it.
    photo: "assets/photos/gate-640.webp",
    photoSmall: "assets/photos/gate-400.webp",
    photoAlt: "Travellers in silhouette crossing a terminal with their bags, the runway beyond the glass.",
  },

  faq: [
    { q: "When do I get my invite?", a: "The first 10,000 places get invites in March 2027. Everyone else follows in order through May. We email you the day your wave opens." },
    { q: "What does it cost?", a: "Free for your first year if you are in the first wave. After that, the founding price is 3 dollars a month, for as long as you keep your account." },
    { q: "Which bookings does Kite read?", a: "Flights, trains, buses, ferries, hotels, rentals, restaurants and event tickets, in nine languages so far. If Kite cannot read one, a person checks it within the hour." },
    { q: "What do you do with my email address?", a: "We store it to send your invite and, if you ask, the build notes. We never sell it or share it. Leave the list any time from the link in any email." },
    { q: "Does it work on Android?", a: "Yes. Kite launches on iPhone, Android and the web on the same day." },
  ],

  closing: {
    title: "Save your place before the first wave fills.",
    text: "It takes one email address. You can leave the list whenever you like.",
  },

  privacy: {
    title: "Privacy, in plain words",
    updated: "2026-10-01",
    sections: [
      { title: "What we keep", text: "Your email address, the date you joined, your place in line and, if you joined through a friend, their referral code. Nothing else." },
      { title: "Why we keep it", text: "To send your invite when your wave opens, to count referrals, and to send build notes only if you ask for them." },
      { title: "Who sees it", text: "The two people who run the waitlist, and the email service that sends your invite. We never sell or rent the list." },
      { title: "How long", text: "Until you have an account, or until you leave the list. Leaving deletes your address within 30 days." },
      { title: "No tracking", text: "This site sets no cookies and loads nothing from other sites. Your theme choice and your place in line are stored in your own browser." },
      { title: "Questions", text: "Write to hello@kite.example. A person answers within two working days." },
    ],
  },

  notFound: {
    title: "This page drifted off.",
    text: "The link may be old, or the page moved. The waitlist is still where it was.",
    cta: "Back to the waitlist",
  },
};
