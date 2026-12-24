"use client";

import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { orders, product } from "@/config/site";
import { Cutoffs, Exceptions, LaneCounts, OnTime, StageChip, Throughput } from "@/components/app/parts";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatMoney } from "@/lib/format";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * The real app, framed: tabs switch between the overview, the order queue and the exceptions.
 * Radix Tabs (shadcn pattern) handles the keyboard and ARIA; Motion glides the pill between tabs
 * and brings each view in with a short rise.
 */
export function ProductTour() {
  const [active, setActive] = useState<string>(product.tabs[0].id);
  // The first view is in the HTML as it is (visible without script); only views chosen later rise in.
  const [switched, setSwitched] = useState(false);
  const choose = (id: string) => {
    setSwitched(true);
    setActive(id);
  };
  const tab = product.tabs.find((t) => t.id === active) ?? product.tabs[0];

  return (
    <Tabs value={active} onValueChange={choose}>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <LayoutGroup id="product-tour">
          <TabsList aria-label="Product views" className="self-start">
            {product.tabs.map((t) => (
              <TabsTrigger key={t.id} value={t.id}>
                {active === t.id ? <motion.span layoutId="tour-pill" className="tabs-pill" transition={{ duration: 0.28, ease: EASE }} /> : null}
                {t.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </LayoutGroup>
        <div className="md:max-w-[48ch] md:text-right" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={tab.id}
              className="text-muted"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
            >
              {tab.caption}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {product.tabs.map((t) => (
        <TabsContent key={t.id} value={t.id} className="mt-6 rounded-panel bg-surface p-2 sm:p-3">
          <motion.div
            className="ui grid gap-3 rounded-(--radius-m) bg-bg p-3 sm:p-5"
            initial={switched ? { opacity: 0, y: 8 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: EASE }}
          >
            {t.id === "overview" ? (
              <>
                <LaneCounts />
                <div className="grid gap-3 lg:grid-cols-[1.6fr_1fr]">
                  <Throughput />
                  <div className="grid content-start gap-3">
                    <OnTime />
                    <Cutoffs />
                  </div>
                </div>
              </>
            ) : null}
            {t.id === "orders" ? <QueuePreview /> : null}
            {t.id === "exceptions" ? (
              <div className="grid gap-3 lg:grid-cols-[1fr_1fr]">
                <Exceptions linked={false} />
                <Cutoffs />
              </div>
            ) : null}
          </motion.div>
        </TabsContent>
      ))}
    </Tabs>
  );
}

/** A read-only slice of the order queue, sorted by cut-off. */
function QueuePreview() {
  const rows = [...orders].filter((o) => o.stage !== "dispatched").sort((a, b) => a.cutoff.localeCompare(b.cutoff)).slice(0, 7);
  return (
    <div className="ui-panel overflow-x-auto">
      <table className="data-table min-w-[40rem]">
        <caption className="sr-only">Open orders sorted by cut-off, sample data</caption>
        <thead>
          <tr>
            <th scope="col">Order</th>
            <th scope="col">Customer</th>
            <th scope="col">Channel</th>
            <th scope="col">Stage</th>
            <th scope="col">Cut-off</th>
            <th scope="col" className="num">Value</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((o) => (
            <tr key={o.id}>
              <td className="font-semibold">{o.id}</td>
              <td>{o.customer}</td>
              <td className="text-muted">{o.channel}</td>
              <td>
                <StageChip stage={o.stage} />
              </td>
              <td>
                {o.cutoff} <span className="text-muted">{o.carrier}</span>
              </td>
              <td className="num">{formatMoney(o.value)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
