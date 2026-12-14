import { ComponentInstall } from "@/components/docs/component-install"
import { ResizablePreviews } from "@/components/docs/resizable-previews"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { siteConfig } from "@/config/site"
import {
  resizableDocsDescription,
  resizableDocsMarkdown,
  resizableDocsTitle,
  resizableDocsUpdatedAt,
} from "@/content/docs/resizable"

/**
 * Resizable component detail page.
 */
export default function ResizableDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={resizableDocsTitle}
        description={resizableDocsDescription}
        updatedAt={resizableDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={resizableDocsMarkdown}
              url={`${siteConfig.url}/docs/components/resizable`}
              markdownUrl="/docs/components/resizable.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="resizable" />

      <ResizablePreviews />
    </article>
  )
}
