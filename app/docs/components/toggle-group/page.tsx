import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { ToggleGroupPreviews } from "@/components/docs/toggle-group-previews"
import { siteConfig } from "@/config/site"
import {
  toggleGroupDocsDescription,
  toggleGroupDocsMarkdown,
  toggleGroupDocsTitle,
  toggleGroupDocsUpdatedAt,
} from "@/content/docs/toggle-group"

/**
 * Toggle Group component detail page.
 */
export default function ToggleGroupDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={toggleGroupDocsTitle}
        description={toggleGroupDocsDescription}
        updatedAt={toggleGroupDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={toggleGroupDocsMarkdown}
              url={`${siteConfig.url}/docs/components/toggle-group`}
              markdownUrl="/docs/components/toggle-group.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="toggle-group" />

      <ToggleGroupPreviews />
    </article>
  )
}
