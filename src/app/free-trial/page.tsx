import EzidaPlanFrame from "@/components/EzidaPlanFrame";
import { heroDetails } from "@/data/hero";
import type { Metadata } from "next";
import { siteDetails } from "@/data/siteDetails";
import FreeTrialContent from "./FreeTrialContent";

export const metadata: Metadata = {
  title: `14 dagen voor €1 voor ${siteDetails.niche.toLowerCase()} | ${siteDetails.siteName}`,
  description: `Probeer ${siteDetails.siteName} 14 dagen voor €1. Je betaalt één keer en beslist daarna of je doorgaat. ${heroDetails.phoneOffer}`,
  openGraph: {
    title: `Start je proefperiode: 14 dagen voor €1 | ${siteDetails.siteName}`,
    description: `Probeer ${siteDetails.siteName} 14 dagen voor €1. Je betaalt één keer en beslist daarna of je doorgaat. ${heroDetails.phoneOffer}`,
    url: `${siteDetails.siteUrl}free-trial`,
    type: "website",
  },
  alternates: {
    canonical: `${siteDetails.siteUrl}free-trial`,
  },
};

export default function FreeTrialPage() {
  return (
    <>
      <FreeTrialContent />
      <EzidaPlanFrame />
    </>
  );
}
