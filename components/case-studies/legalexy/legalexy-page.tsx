import type { ComponentType } from "react";
import LegalexyContext, {
  caseSections as contextSections,
} from "../../../content/case-studies/legalexy-context.mdx";
import { CaseStudyChapter } from "../shared/case-study-content";
import { CaseStudyContent } from "../shared/case-study-content-shell";
import { CaseStudyHeader } from "../shared/case-study-header";

const sections = contextSections.map((section) => ({
  ...section,
  chapter: "Context",
  chapterId: "context",
}));

const LegalexyContextComponent = LegalexyContext as unknown as ComponentType;

export function LegalexyPage() {
  return (
    <main>
      <CaseStudyHeader
        title="Legalexy"
        category="LegalTech"
        description="A digital business-registration workflow that collects information and documents, verifies public records, and consolidates legal-service checkout."
        svg={{
          src: "/assets/legalexy.svg",
          alt: "Line drawing of scales of justice connected to documents, e-signature, security, and compliance icons.",
          width: 900,
          height: 600,
        }}
        role="Full-stack engineer"
        scope="Database design, authentication, form workflows, integrations, and document processing"
        techStack={[
          "Next.js",
          "Stripe",
          "HubSpot",
          "OCR",
          "Public data APIs",
        ]}
        responsibilities={[
          "Database conception",
          "Authentication",
          "Multi-step forms",
          "HubSpot integration",
          "OCR implementation",
        ]}
      />

      <CaseStudyContent
        title="Legalexy"
        category="LegalTech"
        description="A guided legal-registration application for collecting customer information and documents, verifying public data, and purchasing legal services."
        leftTheme="light"
        rightTheme="light"
        image={{
          src: "/assets/legalexy-cover.jpeg",
          alt: "Black-and-white portrait of a man in a suit.",
          width: 495,
          height: 619,
        }}
        sections={sections}
      >
        <CaseStudyChapter
          id="context"
          title="Context"
          summary="The legal service, the original lead-generation model, the multi-step application concept, and the responsibilities I held in the first phase."
        >
          <LegalexyContextComponent />
        </CaseStudyChapter>
      </CaseStudyContent>
    </main>
  );
}
