import { BadgePreviews } from "@/components/docs/badge-previews"
import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { siteConfig } from "@/config/site"
import {
  badgeDocsDescription,
  badgeDocsMarkdown,
  badgeDocsTitle,
  badgeDocsUpdatedAt,
} from "@/content/docs/badge"

/**
 * Badge component detail page.
 */
export default function BadgeDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={badgeDocsTitle}
        description={badgeDocsDescription}
        updatedAt={badgeDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={badgeDocsMarkdown}
              url={`${siteConfig.url}/docs/components/badge`}
              markdownUrl="/docs/components/badge.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="badge" />

      <BadgePreviews />
    </article>
  )
}
