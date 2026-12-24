import type { Metadata } from "next";
import Link from "next/link";
import { app } from "@/config/site";
import { Cutoffs, Exceptions, LaneCounts, OnTime, Throughput } from "@/components/app/parts";

export const metadata: Metadata = { title: "Overview" };

export default function OverviewPage() {
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[0.8125rem] text-muted">{app.overview.date}</p>
          <h1 className="mt-1 text-[clamp(1.75rem,1.4rem+1vw,2.25rem)] leading-tight">{app.overview.title}</h1>
        </div>
        <Link href="/app/orders" className="btn btn-primary btn-sm">
          View all orders
        </Link>
      </div>
      <LaneCounts className="mt-6" />
      <div className="mt-3 grid gap-3 xl:grid-cols-[1.6fr_1fr]">
        <Throughput />
        <div className="grid content-start gap-3">
          <OnTime />
          <Cutoffs />
        </div>
      </div>
      <Exceptions className="mt-3" />
    </>
  );
}
