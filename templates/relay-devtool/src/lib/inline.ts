/*
  inline.ts: the two small marks content.ts allows in running text, turned into safe HTML.
    `code`              -> <code>code</code>
    [link text](/path/) -> <a href="/path/">link text</a>  (site paths and https links only)
  Everything else is escaped, so copy can never inject markup.
*/

export function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

const SAFE_HREF = /^(\/[^\s"]*|https:\/\/[^\s"]+|#[\w-]+)$/;

export function inline(text: string): string {
  let out = "";
  const re = /`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    out += escapeHtml(text.slice(last, m.index));
    if (m[1] !== undefined) out += `<code>${escapeHtml(m[1])}</code>`;
    else if (m[2] !== undefined && m[3] !== undefined && SAFE_HREF.test(m[3])) out += `<a href="${escapeHtml(m[3])}">${escapeHtml(m[2])}</a>`;
    else out += escapeHtml(m[0]);
    last = re.lastIndex;
  }
  return out + escapeHtml(text.slice(last));
}

/** The text without marks, for meta descriptions and the docs filter. */
export function plain(text: string): string {
  return text.replace(/`([^`]+)`/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}

/** 1,234,567 */
export const formatNumber = (n: number) => n.toLocaleString("en-US");

/** 100,000 / 5 million / 2.5 million */
export function formatEvents(n: number): string {
  if (n >= 1_000_000) {
    const m = n / 1_000_000;
    return `${Number.isInteger(m) ? m : m.toFixed(1)} million`;
  }
  return formatNumber(n);
}

/** "2026-10-20" -> "20 October 2026" (fixed, so builds do not depend on the machine's locale). */
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export function formatDate(iso: string): string {
  const [y, mo, d] = iso.slice(0, 10).split("-").map(Number);
  return `${d} ${MONTHS[(mo ?? 1) - 1]} ${y}`;
}
