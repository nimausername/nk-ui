import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { SpinnerPreviews } from "@/components/docs/spinner-previews"
import { siteConfig } from "@/config/site"
import {
  spinnerDocsDescription,
  spinnerDocsMarkdown,
  spinnerDocsTitle,
  spinnerDocsUpdatedAt,
} from "@/content/docs/spinner"

/**
 * Spinner component detail page.
 */
export default function SpinnerDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={spinnerDocsTitle}
        description={spinnerDocsDescription}
        updatedAt={spinnerDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={spinnerDocsMarkdown}
              url={`${siteConfig.url}/docs/components/spinner`}
              markdownUrl="/docs/components/spinner.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="spinner" />

      <SpinnerPreviews />
    </article>
  )
}
