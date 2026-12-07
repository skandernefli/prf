import type { ComponentType } from "react";
import ShopOpsContext, {
  caseSections as contextSections,
} from "../../../content/case-studies/shopops-context.mdx";
import { CaseStudyChapter } from "../shared/case-study-content";
import { CaseStudyContent } from "../shared/case-study-content-shell";
import { CaseStudyHeader } from "../shared/case-study-header";

const sections = contextSections.map((section) => ({
  ...section,
  chapter: "Context",
  chapterId: "context",
}));

const ShopOpsContextComponent = ShopOpsContext as unknown as ComponentType;

export function ShopOpsPage() {
  return (
    <main>
      <CaseStudyHeader
        title="ShopOps"
        category="E-commerce and assistive healthcare equipment"
        description="Three e-commerce projects covering assistive-equipment retail, a focused full-stack build, and the synchronization between online catalogues and physical stores."
        svg={{
          src: "/assets/shopops.svg",
          alt: "Line drawing of a shopping cart connected to store, payment, shipping, and inventory icons.",
          width: 900,
          height: 600,
        }}
        role="Full-stack engineer"
        scope="E-commerce application development and retail-system integration"
        techStack={[
          "Next.js",
          "WordPress",
          "PHP",
          "Stripe",
          "Service Center",
        ]}
        responsibilities={[
          "Product catalogue and filtering",
          "Product display and variations",
          "Authentication and checkout",
          "Rental workflow",
          "Retail synchronization",
        ]}
      />

      <CaseStudyContent
        title="ShopOps"
        category="E-commerce and assistive healthcare equipment"
        description="A grouped e-commerce case study spanning a medical equipment storefront, a full-stack build, and synchronization with physical retail systems."
        leftTheme="light"
        rightTheme="light"
        image={{
          src: "/assets/shopops-cover.jpg",
          alt: "A warehouse worker packing customer orders at a desk surrounded by boxes.",
          width: 1200,
          height: 1800,
        }}
        sections={sections}
      >
        <CaseStudyChapter
          id="context"
          title="Context"
          summary="The businesses, the original e-commerce environments, the disconnected retail systems, and the integration problem that shaped the work."
        >
          <ShopOpsContextComponent />
        </CaseStudyChapter>
      </CaseStudyContent>
    </main>
  );
}
