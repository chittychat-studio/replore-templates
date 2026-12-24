import type { Validator } from "@/content/site";
import { formatPercent, formatWhole } from "@/lib/format";

const STATUS = {
  active: { label: "Active", cls: "pill-ok" },
  jailed: { label: "Jailed", cls: "pill-bad" },
  inactive: { label: "Inactive", cls: "" },
} as const;

export function ValidatorStatusPill({ status }: { status: Validator["status"] }) {
  const s = STATUS[status];
  return <span className={`pill ${s.cls}`}>{s.label}</span>;
}

/** One validator as a table row. `share` is its share of the listed stake, in percent. */
export function ValidatorRow({ v, share, compact = false }: { v: Validator; share: number; compact?: boolean }) {
  return (
    <tr>
      <th scope="row">
        <span className="block font-semibold">{v.name}</span>
        <span className="block text-caption font-normal text-muted">{v.region}</span>
      </th>
      <td className="num">{formatWhole(v.stake)}</td>
      {!compact ? <td className="num">{formatPercent(share, 2)}</td> : null}
      <td className="num">{v.commission}%</td>
      <td className="num">{v.status === "inactive" ? "None" : formatPercent(v.uptime, 2)}</td>
      {!compact ? (
        <td>
          <ValidatorStatusPill status={v.status} />
        </td>
      ) : null}
    </tr>
  );
}
