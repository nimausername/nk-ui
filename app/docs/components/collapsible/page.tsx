import { CollapsiblePreviews } from "@/components/docs/collapsible-previews"
import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { siteConfig } from "@/config/site"
import {
  collapsibleDocsDescription,
  collapsibleDocsMarkdown,
  collapsibleDocsTitle,
  collapsibleDocsUpdatedAt,
} from "@/content/docs/collapsible"

/**
 * Collapsible component detail page.
 */
export default function CollapsibleDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={collapsibleDocsTitle}
        description={collapsibleDocsDescription}
        updatedAt={collapsibleDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={collapsibleDocsMarkdown}
              url={`${siteConfig.url}/docs/components/collapsible`}
              markdownUrl="/docs/components/collapsible.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="collapsible" />

      <CollapsiblePreviews />
    </article>
  )
}
