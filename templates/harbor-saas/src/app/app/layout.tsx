import type { Metadata } from "next";
import { AppShell } from "@/components/app/app-shell";
import { MotionRoot } from "@/components/motion-root";

// The demo app is sample UI: keep it out of search results.
export const metadata: Metadata = { title: "App", robots: { index: false, follow: false } };

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell>
      {children}
      <MotionRoot />
    </AppShell>
  );
}
