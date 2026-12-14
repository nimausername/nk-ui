import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { ScrollAreaPreviews } from "@/components/docs/scroll-area-previews"
import { siteConfig } from "@/config/site"
import {
  scrollAreaDocsDescription,
  scrollAreaDocsMarkdown,
  scrollAreaDocsTitle,
  scrollAreaDocsUpdatedAt,
} from "@/content/docs/scroll-area"

/**
 * Scroll Area component detail page.
 */
export default function ScrollAreaDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={scrollAreaDocsTitle}
        description={scrollAreaDocsDescription}
        updatedAt={scrollAreaDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={scrollAreaDocsMarkdown}
              url={`${siteConfig.url}/docs/components/scroll-area`}
              markdownUrl="/docs/components/scroll-area.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="scroll-area" />

      <ScrollAreaPreviews />
    </article>
  )
}
