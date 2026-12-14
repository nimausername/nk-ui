import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { ProgressButtonPreviews } from "@/components/docs/progress-button-previews"
import { siteConfig } from "@/config/site"
import {
  progressButtonDocsDescription,
  progressButtonDocsMarkdown,
  progressButtonDocsTitle,
  progressButtonDocsUpdatedAt,
} from "@/content/docs/progress-button"

/**
 * Progress Button composite detail page.
 */
export default function ProgressButtonDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Composites", href: "/docs/composites" }}
        title={progressButtonDocsTitle}
        description={progressButtonDocsDescription}
        updatedAt={progressButtonDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={progressButtonDocsMarkdown}
              url={`${siteConfig.url}/docs/composites/progress-button`}
              markdownUrl="/docs/composites/progress-button.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="progress-button" />

      <ProgressButtonPreviews />
    </article>
  )
}
