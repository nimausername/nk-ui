import { AlertPreviews } from "@/components/docs/alert-previews"
import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { siteConfig } from "@/config/site"
import {
  alertDocsDescription,
  alertDocsMarkdown,
  alertDocsTitle,
  alertDocsUpdatedAt,
} from "@/content/docs/alert"

/**
 * Alert component detail page.
 */
export default function AlertDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={alertDocsTitle}
        description={alertDocsDescription}
        updatedAt={alertDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={alertDocsMarkdown}
              url={`${siteConfig.url}/docs/components/alert`}
              markdownUrl="/docs/components/alert.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="alert" />

      <AlertPreviews />
    </article>
  )
}
