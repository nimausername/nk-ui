import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { TablePreviews } from "@/components/docs/table-previews"
import { siteConfig } from "@/config/site"
import {
  tableDocsDescription,
  tableDocsMarkdown,
  tableDocsTitle,
  tableDocsUpdatedAt,
} from "@/content/docs/table"

/**
 * Table component detail page.
 */
export default function TableDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={tableDocsTitle}
        description={tableDocsDescription}
        updatedAt={tableDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={tableDocsMarkdown}
              url={`${siteConfig.url}/docs/components/table`}
              markdownUrl="/docs/components/table.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="table" />

      <TablePreviews />
    </article>
  )
}
