import type { Metadata } from "next";
import { app } from "@/config/site";
import { OrdersTable } from "@/components/app/orders-table";

export const metadata: Metadata = { title: "Orders" };

export default function OrdersPage() {
  return (
    <>
      <h1 className="text-[clamp(1.75rem,1.4rem+1vw,2.25rem)] leading-tight">{app.orders.title}</h1>
      <div className="mt-6">
        <OrdersTable />
      </div>
    </>
  );
}
