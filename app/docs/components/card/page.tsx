import { CardPreviews } from "@/components/docs/card-previews"
import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { siteConfig } from "@/config/site"
import {
  cardDocsDescription,
  cardDocsMarkdown,
  cardDocsTitle,
  cardDocsUpdatedAt,
} from "@/content/docs/card"

/**
 * Card component detail page.
 */
export default function CardDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={cardDocsTitle}
        description={cardDocsDescription}
        updatedAt={cardDocsUpdatedAt}
        actions={
          <DocsCopyPage
            page={cardDocsMarkdown}
            url={`${siteConfig.url}/docs/components/card`}
            markdownUrl="/docs/components/card.md"
            className="shrink-0"
          />
        }
      />

      <ComponentInstall name="card" />

      <CardPreviews />
    </article>
  )
}
