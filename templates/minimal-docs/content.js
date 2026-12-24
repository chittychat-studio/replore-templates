/*
  content.js: the docs live here. Every page, the sidebar, the search index, the home page's
  start-here steps, recipes and releases are built from this one file. Edit it to make the site yours.
  All of it is SAMPLE content for the template: Pallet is an invented library, and its API,
  versions and dates are made up. Replace them before you publish.

  A page body is a list of blocks:
    { h2: "Heading" }                     a section (it also goes in "On this page" and in search)
    { p: "Text with `code`" }             a paragraph; `backticks` become inline code, [text](page.html) a link
    { code: "...", file: "jobs.js" }      a code block with a copy button
    { note: "..." } / { warn: "..." }     a callout
    { list: ["...", "..."] }              a plain list
    { table: { head: [...], rows: [[...], ...] } }
*/
window.CONTENT = {
  site: {
    name: "Pallet",
    version: "v2.4",
    versions: ["v2.4", "v2.3", "v1.x"],
    repo: "https://example.com/pallet",
    discussions: "https://example.com/pallet/discussions",
    issues: "https://example.com/pallet/issues",
    sample: "Pallet is an invented library. Every page here is sample content for the Index template by Cardzo.",
  },

  install: "npm install @pallet/core",

  // The sidebar and the docs table of contents on the home page.
  sections: [
    {
      title: "Guides",
      pages: [
        { slug: "quick-start", title: "Quick start", blurb: "Install, define a job, run a worker." },
        { slug: "transactions", title: "Enqueue in a transaction", blurb: "Jobs that commit with your data." },
        { slug: "scheduling", title: "Scheduling", blurb: "Run later, or on a cron line." },
        { slug: "testing", title: "Testing jobs", blurb: "Run handlers inline in your tests." },
        { slug: "migrating", title: "Moving from Redis", blurb: "Drain the old queue, then switch." },
      ],
    },
    {
      title: "Concepts",
      pages: [
        { slug: "lifecycle", title: "A job's life", blurb: "Queued, running, done or failed." },
        { slug: "retries", title: "Retries and backoff", blurb: "What happens when a handler throws." },
        { slug: "queues", title: "Queues and priority", blurb: "Separate slow work from fast work." },
        { slug: "locking", title: "How locking works", blurb: "SKIP LOCKED, and why it is enough." },
        { slug: "idempotency", title: "Idempotent handlers", blurb: "Safe to run twice, by design." },
      ],
    },
    {
      title: "API reference",
      pages: [
        { slug: "api-pallet", title: "new Pallet()", blurb: "Connection and global options." },
        { slug: "api-define", title: "pallet.define()", blurb: "Register a handler by name." },
        { slug: "api-enqueue", title: "pallet.enqueue()", blurb: "Add a job, now or later." },
        { slug: "api-cancel", title: "pallet.cancel()", blurb: "Stop a job before it runs." },
        { slug: "api-cli", title: "pallet CLI", blurb: "work, migrate, inspect, retry." },
      ],
    },
    {
      title: "Operations",
      pages: [
        { slug: "deploy", title: "Deploying workers", blurb: "Processes, signals and shutdown." },
        { slug: "monitoring", title: "Monitoring", blurb: "The jobs table is the dashboard." },
        { slug: "cleanup", title: "Pruning old jobs", blurb: "Keep the table small." },
        { slug: "upgrading", title: "Upgrading", blurb: "Migrations between versions." },
        { slug: "limits", title: "Known limits", blurb: "When to reach for something else." },
      ],
    },
  ],

  // Home: the four start-here steps. The code shows in the panel beside the list.
  steps: [
    {
      n: "01", title: "Install", text: "One package and the Postgres you already run. Pallet creates two tables in its own schema.",
      file: "terminal",
      code: "npm install @pallet/core\nnpx pallet migrate --url $DATABASE_URL\n\n# Created schema pallet\n# Created table pallet.jobs\n# Created table pallet.schedules",
    },
    {
      n: "02", title: "Define a job", text: "A job is a name and an async handler. Throw to retry; return to finish.",
      file: "jobs.js",
      code: "import { Pallet } from \"@pallet/core\";\n\nexport const pallet = new Pallet({ url: process.env.DATABASE_URL });\n\npallet.define(\"send-receipt\", async (job) => {\n  const order = await orders.find(job.data.orderId);\n  await mail.send(order.email, receipt(order));\n}, { retries: 5, backoff: \"exponential\" });",
    },
    {
      n: "03", title: "Enqueue it", text: "Pass your transaction and the job commits with your data, or not at all.",
      file: "checkout.js",
      code: "await db.transaction(async (tx) => {\n  const order = await tx.orders.create(cart);\n\n  // Rolled back together if anything above throws\n  await pallet.enqueue(\"send-receipt\", { orderId: order.id }, { tx });\n});",
    },
    {
      n: "04", title: "Run a worker", text: "Start as many as you like. Each job is taken by exactly one of them.",
      file: "terminal",
      code: "npx pallet work --concurrency 8\n\n# worker 1 listening on queue default\n# send-receipt  job 4182  done   in 41 ms\n# send-receipt  job 4183  retry  1 of 5, next in 4 s",
    },
  ],

  recipes: {
    featured: {
      slug: "transactions",
      title: "Send the email only if the order saved",
      text: "The classic bug: the order rolls back, the receipt goes out anyway. Enqueue inside the same transaction and both happen, or neither does.",
      file: "checkout.js",
      code: "await db.transaction(async (tx) => {\n  const order = await tx.orders.create(cart);\n  await pallet.enqueue(\"send-receipt\", { orderId: order.id }, { tx });\n});",
    },
    more: [
      { slug: "scheduling", title: "A nightly report at 02:00 in your time zone", time: "4 min" },
      { slug: "queues", title: "Keep video encoding away from password emails", time: "6 min" },
      { slug: "idempotency", title: "Charge a card exactly once, even on retry", time: "7 min" },
      { slug: "testing", title: "Assert a job was enqueued, without a worker", time: "3 min" },
    ],
  },

  releases: [
    { v: "2.4.0", date: "2026-10-02", text: "Cron schedules take a time zone. `pallet inspect` shows the next ten runs." },
    { v: "2.3.2", date: "2026-09-11", text: "Workers finish the job in hand on SIGTERM before they exit." },
    { v: "2.3.0", date: "2026-08-20", text: "Named queues with priority. A slow queue no longer holds up a fast one." },
    { v: "2.2.1", date: "2026-07-29", text: "Fixed a retry delay that doubled twice after a worker restart." },
  ],

  // Full pages. Pages in `sections` without a body here show a designed "not written yet" state.
  pages: {
    "quick-start": {
      lead: "Ten minutes from an empty folder to a job that runs, retries and finishes. You need Node 20 or later and a Postgres database you can write to.",
      updated: "2026-10-02",
      body: [
        { h2: "Install" },
        { p: "Add the package, then run the migration. It creates a `pallet` schema with two tables, and never touches your own tables." },
        { code: "npm install @pallet/core\nnpx pallet migrate --url $DATABASE_URL", file: "terminal" },
        { note: "Run `pallet migrate` in the same deploy step as your own migrations. It is safe to run again; it only applies what is missing." },
        { h2: "Define a job" },
        { p: "A job has a name and a handler. The handler gets the job, with the `data` you enqueued. Return to finish it; throw to retry it." },
        { code: "import { Pallet } from \"@pallet/core\";\n\nexport const pallet = new Pallet({ url: process.env.DATABASE_URL });\n\npallet.define(\"send-receipt\", async (job) => {\n  const order = await orders.find(job.data.orderId);\n  await mail.send(order.email, receipt(order));\n}, { retries: 5, backoff: \"exponential\" });", file: "jobs.js" },
        { h2: "Enqueue it" },
        { p: "Call `enqueue` with the name and a small, serialisable payload. Store ids, not whole records: the handler should read fresh data when it runs." },
        { code: "await pallet.enqueue(\"send-receipt\", { orderId: 4182 });\n\n// or later\nawait pallet.enqueue(\"send-receipt\", { orderId: 4182 }, { runAt: \"in 5 minutes\" });", file: "checkout.js" },
        { warn: "Payloads are stored as JSON. Dates become strings and class instances lose their methods. Pass ids and look things up." },
        { h2: "Run a worker" },
        { p: "Workers are plain Node processes. Start one next to your app while you build, and as many as you need in production." },
        { code: "npx pallet work --concurrency 8", file: "terminal" },
        { table: { head: ["Flag", "Default", "What it does"], rows: [
          ["--concurrency", "4", "Jobs one worker runs at the same time."],
          ["--queue", "default", "Which named queue to take from. Repeat it for several."],
          ["--poll", "1s", "How often to look for work when LISTEN is unavailable."],
          ["--shutdown-grace", "30s", "How long to finish the job in hand after SIGTERM."],
        ] } },
        { h2: "Next steps" },
        { list: ["Read how [retries and backoff](doc.html?p=retries) decide when a failed job runs again.", "[Enqueue inside a transaction](doc.html?p=transactions) so jobs commit with your data.", "[Deploy workers](doc.html?p=deploy) with a clean shutdown."] },
      ],
    },
    "retries": {
      lead: "When a handler throws, Pallet records the error and puts the job back in the queue with a delay. After the last retry it is marked failed and kept for you to inspect.",
      updated: "2026-09-11",
      body: [
        { h2: "The default" },
        { p: "Every job gets three retries with exponential backoff: about 4 seconds, then 16, then 64, with a little jitter so a burst of failures does not retry in step." },
        { code: "pallet.define(\"sync-invoice\", handler, {\n  retries: 8,\n  backoff: \"exponential\", // or \"fixed\", or (attempt) => ms\n  maxDelay: \"1h\",\n});", file: "jobs.js" },
        { h2: "Errors that should not retry" },
        { p: "Some failures will never succeed: a deleted customer, a bad address. Throw `Pallet.fail(reason)` and the job goes straight to failed." },
        { code: "if (!customer) throw Pallet.fail(\"customer was deleted\");", file: "jobs.js" },
        { h2: "Seeing what failed" },
        { p: "Failed jobs stay in `pallet.jobs` with their last error and attempt count. Retry one by id, or every job of a name." },
        { code: "npx pallet inspect --state failed --name sync-invoice\nnpx pallet retry --name sync-invoice", file: "terminal" },
        { note: "Retries count attempts, not time. A job that fails eight times over three days is still one job with eight attempts." },
      ],
    },
    "api-enqueue": {
      lead: "Adds a job to a queue. Resolves with the job's id once the row is written, or once your transaction commits when you pass one.",
      updated: "2026-10-02",
      body: [
        { h2: "Signature" },
        { code: "pallet.enqueue(name, data?, options?) => Promise<{ id: number }>", file: "types" },
        { h2: "Options" },
        { table: { head: ["Option", "Type", "Default", "Meaning"], rows: [
          ["tx", "Transaction", "none", "Write the job inside this transaction."],
          ["runAt", "Date or string", "now", "A date, or \"in 5 minutes\", \"tomorrow 09:00\"."],
          ["queue", "string", "default", "The named queue a worker takes it from."],
          ["priority", "number", "0", "Higher runs first within a queue."],
          ["key", "string", "none", "A job with the same key is not enqueued twice."],
        ] } },
        { h2: "Example" },
        { code: "const { id } = await pallet.enqueue(\"export-csv\", { reportId }, {\n  queue: \"slow\",\n  key: `export-${reportId}`,\n});", file: "reports.js" },
        { warn: "A `key` only blocks duplicates while the first job is queued or running. Once it is done, the same key can be used again." },
      ],
    },
    "deploy": {
      lead: "A worker is a long-running Node process. Run it like any other: under your process manager, in its own container, or as a second process on the same machine.",
      updated: "2026-09-11",
      body: [
        { h2: "One process per container" },
        { p: "Give workers their own service so you can scale them apart from the web app. They need the same code and the same `DATABASE_URL`." },
        { code: "web:    node server.js\nworker: npx pallet work --concurrency 8 --queue default --queue slow", file: "Procfile" },
        { h2: "Shutting down cleanly" },
        { p: "On SIGTERM a worker stops taking new jobs and finishes the ones in hand, for up to `--shutdown-grace`. Jobs still running after that are released and picked up by another worker." },
        { note: "Set your platform's stop timeout a few seconds longer than `--shutdown-grace`, so the worker gets to release its jobs." },
        { h2: "How many workers" },
        { p: "Start with one worker per CPU and a concurrency of 4 to 8. Jobs that mostly wait on the network can take more; jobs that crunch numbers need fewer." },
      ],
    },
  },
};
