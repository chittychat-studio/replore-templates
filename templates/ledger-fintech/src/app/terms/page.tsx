import type { Metadata } from "next";
import { site } from "@/config/site";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: site.legal.terms.title };

export default function TermsPage() {
  return <LegalPage doc={site.legal.terms} />;
}
