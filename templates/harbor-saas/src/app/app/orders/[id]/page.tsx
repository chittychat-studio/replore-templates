import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { app, orders, stageLabels } from "@/config/site";
import { StageChip } from "@/components/app/parts";
import { OrderActions } from "@/components/app/order-actions";
import { formatMoney } from "@/lib/format";
import { cn } from "@/lib/cn";

// Every sample order is built at build time; unknown ids are a 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return orders.map((o) => ({ id: o.id }));
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: id };
}

export default async function OrderPage({ params }: Props) {
  const { id } = await params;
  const order = orders.find((o) => o.id === id);
  if (!order) notFound();
  const l = app.order.labels;
  const details: Array<[string, string]> = [
    [l.customer, order.customer],
    [l.channel, order.channel],
    [l.site, order.site],
    [l.carrier, order.carrier],
    [l.cutoff, order.cutoff],
    [l.lines, String(order.lines)],
    [l.units, String(order.units)],
    [l.value, formatMoney(order.value)],
  ];

  return (
    <>
      <Link href="/app/orders" className="inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-muted underline-offset-4 hover:text-ink">
        {app.order.back}
      </Link>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <h1 className="ui-num text-[clamp(1.75rem,1.4rem+1vw,2.25rem)] leading-tight">{order.id}</h1>
        <StageChip stage={order.stage} />
        {order.priority ? <span className="chip chip-plain bg-ink text-bg">Priority</span> : null}
      </div>
      {order.issue ? (
        <p role="status" className="mt-4 max-w-none rounded-(--radius-m) bg-danger-wash px-4 py-3 font-semibold text-danger">
          {order.issue}
        </p>
      ) : null}

      <div className="mt-6 grid gap-3 xl:grid-cols-[1fr_22rem]">
        <section className="ui-panel p-5" aria-labelledby="timeline-title">
          <h2 id="timeline-title" className="font-body text-[0.9375rem] font-semibold tracking-normal">
            {app.order.timeline}
          </h2>
          <ol role="list" className="mt-4 grid gap-0">
            {order.events.map((e, i) => (
              <li key={i} className="grid grid-cols-[3.5rem_1fr] gap-4">
                <time className="pt-0.5 text-[0.8125rem] text-muted">{e.at}</time>
                <div className={cn("relative pb-5 pl-5", i < order.events.length - 1 && "before:absolute before:left-[4px] before:top-4 before:bottom-0 before:w-0.5 before:bg-surface-2")}>
                  <span className={cn("absolute left-0 top-1.5 size-2.5", e.stage === "held" ? "bg-danger" : i === order.events.length - 1 ? "bg-accent" : "bg-ink")} aria-hidden="true" />
                  <p className="font-semibold">{e.text}</p>
                  <p className="mt-0.5 text-[0.8125rem] text-muted">
                    {stageLabels[e.stage]} · {e.by}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <div className="grid content-start gap-3">
          <section className="ui-panel p-5" aria-labelledby="details-title">
            <h2 id="details-title" className="font-body text-[0.9375rem] font-semibold tracking-normal">
              {app.order.details}
            </h2>
            <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2.5">
              {details.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="text-muted">{k}</dt>
                  <dd className="ui-num text-right font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </section>
          <OrderActions held={order.stage === "held"} />
        </div>
      </div>
    </>
  );
}
