import { ComponentInstall } from "@/components/docs/component-install"
import { ChartPreviews } from "@/components/docs/chart-previews"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { siteConfig } from "@/config/site"
import {
  chartDocsDescription,
  chartDocsMarkdown,
  chartDocsTitle,
  chartDocsUpdatedAt,
} from "@/content/docs/chart"

/**
 * Chart component detail page.
 */
export default function ChartDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={chartDocsTitle}
        description={chartDocsDescription}
        updatedAt={chartDocsUpdatedAt}
        actions={
          <DocsCopyPage
            page={chartDocsMarkdown}
            url={`${siteConfig.url}/docs/components/chart`}
            markdownUrl="/docs/components/chart.md"
            className="shrink-0"
          />
        }
      />

      <ComponentInstall name="chart" />

      <ChartPreviews />
    </article>
  )
}
