import type { Metadata } from "next";
import { NormaPage as NormaCaseStudyPage } from "@/components/case-studies/norma/norma-page";

export const metadata: Metadata = { title: "Norma Case Study" };

export default function NormaPage() {
  return <NormaCaseStudyPage />;
}
