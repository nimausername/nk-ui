import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { EmptyPreviews } from "@/components/docs/empty-previews"
import { siteConfig } from "@/config/site"
import {
  emptyDocsDescription,
  emptyDocsMarkdown,
  emptyDocsTitle,
  emptyDocsUpdatedAt,
} from "@/content/docs/empty"

/**
 * Empty component detail page.
 */
export default function EmptyDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={emptyDocsTitle}
        description={emptyDocsDescription}
        updatedAt={emptyDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={emptyDocsMarkdown}
              url={`${siteConfig.url}/docs/components/empty`}
              markdownUrl="/docs/components/empty.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="empty" />

      <EmptyPreviews />
    </article>
  )
}
