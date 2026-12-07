import type { Metadata } from "next";
import { ShopOpsPage as ShopOpsCaseStudyPage } from "@/components/case-studies/shopops/shopops-page";

export const metadata: Metadata = { title: "ShopOps Case Study" };

export default function ShopopsPage() {
  return <ShopOpsCaseStudyPage />;
}
