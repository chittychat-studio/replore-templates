// A static build of one Next.js or Astro template, for its live preview: node scripts/build-live.mjs <slug> [<slug> ...]
// Works in a scratch folder, writes site/live/<slug>/ (git-ignored) and removes the scratch folder afterwards.
// The templates pin the same versions, so all the Next.js ones share one install, and so do all the Astro ones.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";
// Some Astro templates link to "/menu/" without the base path: prefix root-relative URLs in the built HTML and CSS.
function rebase(root, base) {
  const fix = (u) => (!u.startsWith("/") || u.startsWith("//") || u === base || u.startsWith(base + "/") ? u : base + u);
  for (const f of fs.readdirSync(root, { recursive: true }).map((x) => path.join(root, x)).filter((x) => /\.(html|css)$/.test(x))) {
    const before = fs.readFileSync(f, "utf8");
    let s = before.replace(/url\(\s*(["']?)(\/[^)"']*)\1\s*\)/g, (_, q, u) => `url(${q}${fix(u)}${q})`);
    if (f.endsWith(".html")) s = s.replace(/(\s(?:href|src|action|poster|data-src|data-href)\s*=\s*)(["'])(\/[^"']*)\2/gi, (_, a, q, u) => a + q + fix(u) + q)
      .replace(/(\s(?:srcset|imagesrcset)\s*=\s*)(["'])([^"']*)\2/gi, (_, a, q, l) => a + q + l.split(",").map((x) => x.replace(/^(\s*)(\S+)/, (_, sp, u) => sp + fix(u))).join(",") + q);
    if (s !== before) fs.writeFileSync(f, s);
  }
}
// Next.js on Windows writes __next.a/b/c.txt where the pages ask for __next.a.b.c.txt: put those files where they are asked for.
function flatten(root) {
  for (const d of fs.readdirSync(root, { recursive: true, withFileTypes: true }).filter((x) => x.isDirectory() && x.name.startsWith("__next."))) {
    const dir = path.join(d.parentPath, d.name);
    for (const f of fs.readdirSync(dir, { recursive: true, withFileTypes: true }).filter((x) => x.isFile())) {
      const from = path.join(f.parentPath, f.name);
      fs.renameSync(from, path.join(d.parentPath, path.relative(d.parentPath, from).split(path.sep).join(".")));
    }
    fs.rmSync(dir, { recursive: true, force: true });
  }
}
const slugs = process.argv.slice(2), KEEP = new Set(["node_modules", "package.json"]);
const srcOf = (slug) => path.resolve("../templates", slug), pkg = (dir) => JSON.parse(fs.readFileSync(path.join(dir, "package.json"), "utf8"));
const groups = { next: slugs.filter((s) => fs.existsSync(path.join(srcOf(s), "next.config.ts"))) };
groups.astro = slugs.filter((s) => !groups.next.includes(s));
// the real temp path matters: with a short Windows name (NAME~1) Astro builds the pages without their styles
for (const [kind, list] of Object.entries(groups)) {
  if (!list.length) continue;
  const work = path.join(fs.realpathSync.native(os.tmpdir()), "rt-" + kind), deps = {};
  for (const s of list) for (const [n, v] of Object.entries({ ...pkg(srcOf(s)).dependencies, ...pkg(srcOf(s)).devDependencies })) {
    if (/^eslint/.test(n)) continue;
    if (deps[n] && deps[n] !== v) throw new Error(`${s} wants ${n} ${v}, another template wants ${deps[n]}: build it on its own`);
    deps[n] = v;
  }
  // one step at a time with a time limit; on a timeout the whole process tree is stopped, so nothing is left holding the folder
  const run = (cmd, ms, base = "") => new Promise((ok, fail) => {
    const c = spawn(cmd, { cwd: work, shell: true, stdio: ["ignore", "pipe", "pipe"], detached: process.platform !== "win32", env: { ...process.env, NODE_OPTIONS: "--max-old-space-size=1100", NEXT_TELEMETRY_DISABLED: "1", ASTRO_TELEMETRY_DISABLED: "1", DEMO_EXPORT: "1", DEMO_BASE_PATH: base, BASE_PATH: base } });
    let log = "";
    c.stdout.on("data", (d) => { log += d; }); c.stderr.on("data", (d) => { log += d; });
    const t = setTimeout(() => { log += "\ntimed out"; if (process.platform === "win32") spawnSync("taskkill", ["/pid", String(c.pid), "/T", "/F"]); else process.kill(-c.pid, "SIGKILL"); }, ms);
    c.on("close", (code) => { clearTimeout(t); code === 0 ? ok() : fail(new Error(log.slice(-1500))); });
  });
  try {
    fs.mkdirSync(work, { recursive: true });
    const has = (n) => { try { return pkg(path.join(work, "node_modules", n)).version === deps[n]; } catch { return false; } };
    if (!fs.existsSync(path.join(work, "node_modules/.package-lock.json")) || !Object.keys(deps).every(has)) {
      fs.writeFileSync(path.join(work, "package.json"), JSON.stringify({ name: "live-" + kind, private: true, dependencies: deps }));
      await run("npm install --no-package-lock --no-audit --no-fund --prefer-offline --loglevel=error", 900000);
    }
    for (const slug of list) {
      const src = srcOf(slug), out = path.resolve("live", slug), base = `/templates/live/${slug}`;
      try {
        for (const f of fs.readdirSync(work)) if (!KEEP.has(f)) fs.rmSync(path.join(work, f), { recursive: true, force: true, maxRetries: 5, retryDelay: 1000 });
        fs.cpSync(src, work, { recursive: true, filter: (f) => !/[\\/](docs|node_modules|\.next[^\\/]*)$/.test(f) || /[\\/]src[\\/]/.test(f) });
        await run(kind === "next" ? "npx next build" : `npx astro build --base ${base}`, 600000, base);
        const made = ["out", "dist", ".next-demo"].map((d) => path.join(work, d)).find((d) => fs.existsSync(path.join(d, "index.html")));
        if (!made) throw new Error("no index.html in the build");
        if (!/<style|rel="stylesheet"/.test(fs.readFileSync(path.join(made, "index.html"), "utf8"))) throw new Error("the home page has no styles");
        fs.rmSync(out, { recursive: true, force: true });
        fs.cpSync(made, out, { recursive: true, filter: (f) => !/\.map$|[\\/](cache|server|types)$/.test(f) });
        rebase(out, base);
        flatten(out);
        console.log(slug, "ok");
      } catch (e) { console.log(slug, "FAILED", e.message); }
    }
  } catch (e) { console.log(kind, "FAILED", e.message); } finally {
    fs.rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 1000 });
  }
}
