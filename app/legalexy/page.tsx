import type { Metadata } from "next";
import { LegalexyPage as LegalexyCaseStudyPage } from "@/components/case-studies/legalexy/legalexy-page";

export const metadata: Metadata = { title: "Legalexy Case Study" };

export default function LegalexyPage() {
  return <LegalexyCaseStudyPage />;
}
