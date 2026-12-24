import type { Metadata } from "next";
import { site } from "@/config/site";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: site.legal.privacy.title };

export default function PrivacyPage() {
  return <LegalPage doc={site.legal.privacy} />;
}
