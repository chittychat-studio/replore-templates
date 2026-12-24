/*
  notes.js: the four sample notes shown on note.html (?n=<key>). Edit or add notes here.
  Each body is trusted HTML written by the site owner. All content is sample content.
  Original work for Cardzo. MIT licence.
*/
export const NOTES = {
  merge: {
    title: "Conflict-free is not free",
    date: "12 Sep 2026",
    len: "7 min",
    body: `
<p class="lead">A merge that never conflicts can still be wrong. The data converges, and nobody in the room agrees with the answer.</p>
<p>On Tidewater, two skippers edited the same catch log while both were out of signal. The library merged their edits cleanly: no conflict, no error, a perfectly tidy document. It also listed the same crate of mackerel twice, because each of them had added it.</p>
<h2>Convergence is a promise about bytes</h2>
<p>Conflict-free data types promise that every copy ends in the same state. They say nothing about whether that state makes sense to a person. That part is still ours to design.</p>
<p>So before writing any merge code, we wrote the stories. "Two people add the same crate." "One person deletes a page the other is still writing on." Each story got a plain-words answer agreed with the crew, and only then a test.</p>
<blockquote><p>The library settles the bytes. The team settles the meaning.</p></blockquote>
<h2>What we changed</h2>
<ul>
<li>Crates got a stable id from the label printer, so two adds of the same crate became one.</li>
<li>Deletes became a soft mark with a name and a time, shown to the other person on their next sync.</li>
<li>Anything the rules could not settle went to a short review list, not a silent winner.</li>
</ul>
<p class="note">Sample note for the Margin template. Names and details are invented.</p>`,
  },
  clocks: {
    title: "Clocks lie, so we stopped asking them",
    date: "30 Jul 2026",
    len: "5 min",
    body: `
<p class="lead">A phone that has been at sea for a week has opinions about the time. Most of them are wrong by a few minutes, some by a day.</p>
<p>Ordering edits by the device clock looks simple and works in the office. Out on the water, a tablet whose battery died and came back on in 2001 wrote the newest edit of the season, and it won every merge for a week.</p>
<h2>Order by what happened, not when</h2>
<p>We moved to logical clocks: each edit carries a counter and the id of the device that made it. An edit that has seen another edit always sorts after it. Wall-clock time stays on the record, for people to read, but it no longer decides anything.</p>
<pre><code>edit.order = max(seen.order) + 1
tie-break  = device id, then edit id</code></pre>
<p>The one place we still show a time is the history panel, and there it says "about" and gives the device name, so nobody takes it as gospel.</p>
<p class="note">Sample note for the Margin template. Names and details are invented.</p>`,
  },
  queue: {
    title: "A queue that forgives bad wifi",
    date: "18 May 2026",
    len: "6 min",
    body: `
<p class="lead">Marina wifi drops for half a second every time a boat engine starts. A booking form has to treat that as normal weather.</p>
<p>On Quayside, every booking went into a local queue first and was shown as booked straight away, marked "sending". The queue retried with a growing wait, and every request carried an id so the server could ignore a second copy.</p>
<h2>Three rules for the outbox</h2>
<ul>
<li>Write locally first, then send. The screen never waits for the network.</li>
<li>Every request can be sent twice without harm.</li>
<li>After a day without success, tell a person, in words, what is stuck.</li>
</ul>
<p>The harbour office stopped phoning to ask whether a booking had gone through. That was the whole brief.</p>
<p class="note">Sample note for the Margin template. Names and details are invented.</p>`,
  },
  estimate: {
    title: "How I price a fixed week",
    date: "2 Mar 2026",
    len: "4 min",
    body: `
<p class="lead">I sell weeks, not hours. A week has a written goal, a demo on Friday and a price agreed before Monday.</p>
<p>Hourly billing makes every question to me cost the client money, so they ask fewer of them. A fixed week turns that around: questions are free, and the risk of a slow week is mine.</p>
<h2>How the number is set</h2>
<p>The first week is always a plan: reading the code, talking to the people who use it, and writing down what the next weeks should deliver. After that, each week's goal is small enough that I would bet on it.</p>
<p>If a week's goal slips, the next week is shorter or cheaper, and we say so in writing.</p>
<p class="note">Sample note for the Margin template. No real prices are shown.</p>`,
  },
};
