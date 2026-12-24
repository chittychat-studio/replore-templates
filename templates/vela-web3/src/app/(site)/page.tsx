import { Hero } from "@/components/home/hero";
import { SettleTimeline } from "@/components/home/settle-timeline";
import { SpecSheet } from "@/components/home/spec-sheet";
import { Developers } from "@/components/home/developers";
import { Network } from "@/components/home/network";
import { EcosystemPreview } from "@/components/home/ecosystem-preview";
import { Security } from "@/components/home/security";
import { GovernancePreview } from "@/components/home/governance-preview";
import { Faq } from "@/components/home/faq";
import { Closing } from "@/components/home/closing";
import { MotionRoot } from "@/components/motion-root";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SettleTimeline />
      <SpecSheet />
      <Developers />
      <Network />
      <EcosystemPreview />
      <Security />
      <GovernancePreview />
      <Faq />
      <Closing />
      <MotionRoot />
    </>
  );
}
