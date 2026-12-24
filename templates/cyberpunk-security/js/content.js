/*
  content.js: the one file to edit for the product's details. index.html, report.html and the scripts read the
  radar assets, findings, the 03:12 timeline, checks, pricing, the never list and the sample report from here.
  Plain script (window.SENTINEL), so it also works when a page is opened from disk.
  Everything is sample content: Nightjar Security, Sentinel, sample-co.example and every figure below are invented.
  Original work for Cardzo. MIT licence.
*/
window.SENTINEL = {
  company: "Nightjar Security",
  product: "Sentinel",
  domain: "sample-co.example",

  // Hero readouts. "watched" and "open" are counted from the assets below; the sweep time is the visitor's clock.
  // Radar assets: angle in degrees (0 = east, counter-clockwise), r = distance from the centre (0 to 1),
  // h = tower height (how many things answer on it). One asset may be open: it shows red with the callout.
  assets: [
    { name: "www", a: 18, r: 0.42, h: 0.9 },
    { name: "api", a: 40, r: 0.5, h: 1.4 },
    { name: "mail", a: 96, r: 0.55, h: 0.7 },
    { name: "vpn", a: 128, r: 0.82, h: 1.1 },
    { name: "rdp-01", a: 162, r: 0.62, h: 1.6, open: true, port: 3389, note: "Remote desktop answering the whole internet" },
    { name: "staging", a: 196, r: 0.36, h: 0.8 },
    { name: "files", a: 226, r: 0.78, h: 1.2 },
    { name: "status", a: 258, r: 0.5, h: 0.5 },
    { name: "auth", a: 292, r: 0.68, h: 1.3 },
    { name: "cdn", a: 322, r: 0.86, h: 0.6 },
    { name: "git", a: 344, r: 0.3, h: 1.0 },
    { name: "shop", a: 74, r: 0.28, h: 0.6 }
  ],

  // Tonight's findings (the inbox). sev: critical | high | info. Times are sample.
  findings: [
    { id: "F-0412", sev: "critical", asset: "rdp-01.sample-co.example", title: "Remote desktop open to the internet", seen: "03:12",
      evidence: "tcp/3389 open from 0.0.0.0/0\nTLS cert: self-signed, CN=RDP-01\nFirst answer: 03:11:48", fix: "Close 3389 at the firewall and reach the machine through the VPN instead." },
    { id: "F-0409", sev: "high", asset: "files.sample-co.example", title: "Storage bucket lists its contents", seen: "01:40",
      evidence: "GET / returned 200 and an index of 312 objects\nNo sign-in asked", fix: "Turn off public listing on the bucket; keep public read only on the files that need it." },
    { id: "F-0406", sev: "high", asset: "staging.sample-co.example", title: "Staging login page with no rate limit", seen: "00:22",
      evidence: "40 wrong passwords in 60 s, no lockout, no delay\nLogin form served over HTTPS", fix: "Put staging behind the company sign-in, or add a lockout after ten tries." },
    { id: "F-0401", sev: "info", asset: "www.sample-co.example", title: "Certificate renews in 9 days", seen: "23:05",
      evidence: "Not after: 02 Nov, 23:59 UTC\nIssuer auto-renew: on", fix: "Nothing to do if auto-renew works. We check again the night after renewal." },
    { id: "F-0398", sev: "info", asset: "status.sample-co.example", title: "New subdomain seen for the first time", seen: "22:41",
      evidence: "status.sample-co.example resolves to a new address\nAdded to the map, swept at 22:44", fix: "Confirm it is yours. If it is, nothing to do: it is now watched every night." },
    { id: "F-0395", sev: "info", asset: "mail.sample-co.example", title: "Mail server still offers an old protocol", seen: "22:10",
      evidence: "TLS 1.0 accepted on port 587\nTLS 1.2 and 1.3 also offered", fix: "Turn off TLS 1.0 and 1.1 in the mail server's settings when you next restart it." }
  ],

  // How a sweep runs (the circuit).
  pipeline: [
    { k: "Discover", t: "Starts from your domain and finds every name, address and service that answers for you, including the ones nobody wrote down." },
    { k: "Probe", t: "Knocks on each door the way a stranger would: read-only, no passwords tried, no exploits sent." },
    { k: "Rank", t: "Weighs what is open against what it exposes. A forgotten remote desktop outranks a certificate that renews next week." },
    { k: "Wake one person", t: "Only a critical door wakes anyone, and only the one person on call. Everything else waits for the morning summary." }
  ],

  // 03:12, one night (sample).
  night: [
    { t: "03:11", k: "Door opens", d: "A contractor turns on remote desktop on rdp-01 to finish a job from home." },
    { t: "03:12", k: "Found", d: "The sweep reaches rdp-01 and gets an answer on port 3389 from the open internet." },
    { t: "03:12", k: "Ranked critical", d: "Remote desktop, reachable by anyone, no network rule in front of it." },
    { t: "03:13", k: "One phone buzzes", d: "Priya, on call this week, gets the finding, the evidence and the one-line fix.", hot: true },
    { t: "03:17", k: "Closed", d: "She adds the firewall rule from her phone." },
    { t: "03:19", k: "Checked again", d: "Sentinel re-sweeps rdp-01 on its own: no answer. The finding closes itself." },
    { t: "07:30", k: "Morning summary", d: "Everyone else reads about it over coffee." }
  ],

  // What it checks.
  checks: [
    { name: "Domains and subdomains", what: "New names, dangling records, names pointing at services you no longer pay for", how: "Every night" },
    { name: "Open ports", what: "Remote desktop, databases, admin panels and anything else answering the whole internet", how: "Every night" },
    { name: "Login pages", what: "Sign-in pages with no lockout, no HTTPS or a default product password page", how: "Every night" },
    { name: "Certificates", what: "Expiry, weak keys, names that do not match", how: "Every night" },
    { name: "Cloud storage", what: "Buckets that list their contents or allow anyone to write", how: "Every night" },
    { name: "Leaked keys", what: "Your domain's keys and tokens in public code and paste sites", how: "Every hour" }
  ],

  // Pricing (sample, EUR before tax). price = base + perAsset x assets, rounded.
  pricing: { base: 39, perAsset: 1.4, min: 10, max: 500, step: 10, start: 60 },
  includes: ["Nightly sweep of every asset", "Hourly leaked-key search", "One on-call phone per team", "Morning summary by email", "Read-only: nothing installed"],

  never: [
    "Install an agent on your machines",
    "Try a password, or send an exploit",
    "Keep a copy of what your servers return",
    "Sell, share or publish what we find",
    "Wake a second person for the same door"
  ],

  // The sample report on report.html.
  report: {
    date: "Saturday 24 October, 03:00 to 03:41",
    rows: [
      { asset: "rdp-01", type: "Host", sev: "critical", status: "Fixed 03:17", detail: "tcp/3389 was open to the internet" },
      { asset: "files", type: "Storage", sev: "high", status: "Open", detail: "Bucket lists 312 objects" },
      { asset: "staging", type: "Login", sev: "high", status: "Open", detail: "No lockout after 40 tries" },
      { asset: "www", type: "Certificate", sev: "info", status: "Watching", detail: "Renews in 9 days" },
      { asset: "status", type: "Domain", sev: "info", status: "New", detail: "First seen 22:41" },
      { asset: "mail", type: "Host", sev: "info", status: "Open", detail: "TLS 1.0 still accepted" },
      { asset: "api", type: "Host", sev: "ok", status: "Clean", detail: "443 only, modern TLS" },
      { asset: "auth", type: "Login", sev: "ok", status: "Clean", detail: "Lockout after 10 tries" },
      { asset: "vpn", type: "Host", sev: "ok", status: "Clean", detail: "Only the VPN port answers" },
      { asset: "cdn", type: "Certificate", sev: "ok", status: "Clean", detail: "Valid 71 more days" },
      { asset: "git", type: "Domain", sev: "ok", status: "Clean", detail: "Points at the code host you use" },
      { asset: "shop", type: "Host", sev: "ok", status: "Clean", detail: "443 only, modern TLS" }
    ]
  }
};
