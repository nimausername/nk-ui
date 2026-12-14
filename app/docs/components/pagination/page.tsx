import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { PaginationPreviews } from "@/components/docs/pagination-previews"
import { siteConfig } from "@/config/site"
import {
  paginationDocsDescription,
  paginationDocsMarkdown,
  paginationDocsTitle,
  paginationDocsUpdatedAt,
} from "@/content/docs/pagination"

/**
 * Pagination component detail page.
 */
export default function PaginationDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={paginationDocsTitle}
        description={paginationDocsDescription}
        updatedAt={paginationDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={paginationDocsMarkdown}
              url={`${siteConfig.url}/docs/components/pagination`}
              markdownUrl="/docs/components/pagination.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="pagination" />

      <PaginationPreviews />
    </article>
  )
}
