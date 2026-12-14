import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { TogglePreviews } from "@/components/docs/toggle-previews"
import { siteConfig } from "@/config/site"
import {
  toggleDocsDescription,
  toggleDocsMarkdown,
  toggleDocsTitle,
  toggleDocsUpdatedAt,
} from "@/content/docs/toggle"

/**
 * Toggle component detail page.
 */
export default function ToggleDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={toggleDocsTitle}
        description={toggleDocsDescription}
        updatedAt={toggleDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={toggleDocsMarkdown}
              url={`${siteConfig.url}/docs/components/toggle`}
              markdownUrl="/docs/components/toggle.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="toggle" />

      <TogglePreviews />
    </article>
  )
}
