import { AccordionPreviews } from "@/components/docs/accordion-previews"
import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { siteConfig } from "@/config/site"
import {
  accordionDocsDescription,
  accordionDocsMarkdown,
  accordionDocsTitle,
  accordionDocsUpdatedAt,
} from "@/content/docs/accordion"

/**
 * Accordion component detail page.
 */
export default function AccordionDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={accordionDocsTitle}
        description={accordionDocsDescription}
        updatedAt={accordionDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={accordionDocsMarkdown}
              url={`${siteConfig.url}/docs/components/accordion`}
              markdownUrl="/docs/components/accordion.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="accordion" />

      <AccordionPreviews />
    </article>
  )
}
