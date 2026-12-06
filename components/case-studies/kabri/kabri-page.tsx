import type { ComponentType } from "react";
import KabriContext, {
  caseSections as contextSections,
} from "../../../content/case-studies/kabri-context.mdx";
import KabriEngineering, {
  caseSections as engineeringSections,
} from "../../../content/case-studies/kabri-engineering.mdx";
import { CaseStudyChapter } from "../shared/case-study-content";
import { CaseStudyContent } from "../shared/case-study-content-shell";
import { CaseStudyHeader } from "../shared/case-study-header";

const sections = [
  ...contextSections.map((section) => ({
    ...section,
    chapter: "Context",
    chapterId: "context",
  })),
  ...engineeringSections.map((section) => ({
    ...section,
    chapter: "Engineering",
    chapterId: "engineering",
  })),
];

const KabriContextComponent = KabriContext as unknown as ComponentType;
const KabriEngineeringComponent = KabriEngineering as unknown as ComponentType;

export function KabriPage() {
  return (
    <main>
      <CaseStudyHeader
        title="Kabri"
        category="Business process automation"
        description="A centralized platform connecting customers, configurable products, quotations, manufacturing orders, and billing for a manufacturer of custom outdoor structures."
        svg={{
          src: "/shed.svg",
          alt: "Architectural section drawing of a modern shed with construction dimensions.",
          width: 900,
          height: 600,
        }}
        role="Full-stack engineer"
        scope="Architecture, application engineering, and delivery"
        techStack={[
          "Next.js",
          "React",
          "Node.js",
          "Express",
          "GraphQL",
          "MySQL",
          "Docker",
        ]}
        responsibilities={[
          "Product architecture",
          "API and data integrations",
          "Workflow automation",
          "End-to-end delivery",
        ]}
      />

      <CaseStudyContent
        title="Kabri"
        category="Business process automation"
        description="Automated product configuration, quotation generation, and order management for a manufacturing business."
        leftTheme="light"
        rightTheme="light"
        image={{
          src: "/assets/test.jpg",
          alt: "Technical illustration of the Kabri factory building and production floor.",
          width: 1536,
          height: 1024,
        }}
        sections={sections}
      >
        <CaseStudyChapter
          id="context"
          title="Context"
          summary="The business environment, its existing processes, and the decisions that shaped the direction of the work."
        >
          <KabriContextComponent />
        </CaseStudyChapter>

        <CaseStudyChapter
          id="engineering"
          title="Engineering"
          summary="The architecture, technical investigation, implementation, and decisions behind the application."
          tone="dark"
        >
          <KabriEngineeringComponent />
        </CaseStudyChapter>
      </CaseStudyContent>
    </main>
  );
}
