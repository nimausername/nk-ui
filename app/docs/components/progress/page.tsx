import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { ProgressPreviews } from "@/components/docs/progress-previews"
import { siteConfig } from "@/config/site"
import {
  progressDocsDescription,
  progressDocsMarkdown,
  progressDocsTitle,
  progressDocsUpdatedAt,
} from "@/content/docs/progress"

/**
 * Progress component detail page.
 */
export default function ProgressDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={progressDocsTitle}
        description={progressDocsDescription}
        updatedAt={progressDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={progressDocsMarkdown}
              url={`${siteConfig.url}/docs/components/progress`}
              markdownUrl="/docs/components/progress.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="progress" />

      <ProgressPreviews />
    </article>
  )
}
