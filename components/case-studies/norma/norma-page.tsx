import type { ComponentType } from "react";
import NormaContext, {
  caseSections as contextSections,
} from "../../../content/case-studies/norma-context.mdx";
import { CaseStudyChapter } from "../shared/case-study-content";
import { CaseStudyContent } from "../shared/case-study-content-shell";
import { CaseStudyHeader } from "../shared/case-study-header";

const sections = contextSections.map((section) => ({
  ...section,
  chapter: "Context",
  chapterId: "context",
}));

const NormaContextComponent = NormaContext as unknown as ComponentType;

export function NormaPage() {
  return (
    <main>
      <CaseStudyHeader
        title="Norma"
        category="Real estate data intelligence and analytics"
        description="A real estate data platform connecting property transactions, municipal assessments, business intelligence, and credit-based access to public records."
        svg={{
          src: "/assets/norma.svg",
          alt: "Map of Quebec with fleur-de-lis symbols.",
          width: 391.5629,
          height: 503,
        }}
        illustrationVariant="portrait"
        role="Full-stack engineer"
        scope="Feature architecture, application engineering, data integration, and delivery"
        techStack={[
          "Neo4j",
          "MariaDB",
          "Azure Blob Storage",
          "Microsoft Azure",
        ]}
        responsibilities={[
          "Customer management",
          "Package management",
          "Management dashboard",
          "EvalGo delivery",
        ]}
      />

      <CaseStudyContent
        title="Norma"
        category="Real estate data intelligence and analytics"
        description="A credit-based real estate data platform with a graph database, a relational assessment dataset, and a product suite for property and business intelligence."
        leftTheme="light"
        rightTheme="light"
        image={{
          src: "/assets/norma-cover.webp",
          alt: "Night view of a city construction site with a crane and illuminated high-rise buildings.",
          width: 760,
          height: 760,
        }}
        sections={sections}
      >
        <CaseStudyChapter
          id="context"
          title="Context"
          summary="The business, the product suite, the inherited platform, the recovery that preceded my work, and the features I owned in the next phase."
        >
          <NormaContextComponent />
        </CaseStudyChapter>
      </CaseStudyContent>
    </main>
  );
}
