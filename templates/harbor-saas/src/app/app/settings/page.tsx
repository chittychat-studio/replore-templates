import type { Metadata } from "next";
import { app } from "@/config/site";
import { SettingsForm } from "@/components/app/settings-form";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <>
      <h1 className="text-[clamp(1.75rem,1.4rem+1vw,2.25rem)] leading-tight">{app.settings.title}</h1>
      <div className="mt-6">
        <SettingsForm />
      </div>
    </>
  );
}
