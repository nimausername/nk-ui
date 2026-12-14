import { ComponentInstall } from "@/components/docs/component-install"
import { DocsComposition } from "@/components/docs/docs-composition"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { docsType } from "@/lib/docs-typography"
import { HoverCardPreviews } from "@/components/docs/hover-card-previews"
import { siteConfig } from "@/config/site"
import {
  hoverCardDocsDescription,
  hoverCardDocsMarkdown,
  hoverCardDocsTitle,
  hoverCardDocsUpdatedAt,
} from "@/content/docs/hover-card"

/**
 * Hover Card component detail page.
 */
export default function HoverCardDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={hoverCardDocsTitle}
        description={hoverCardDocsDescription}
        updatedAt={hoverCardDocsUpdatedAt}
        actions={
          <DocsCopyPage
            page={hoverCardDocsMarkdown}
            url={`${siteConfig.url}/docs/components/hover-card`}
            markdownUrl="/docs/components/hover-card.md"
            className="shrink-0"
          />
        }
      />

      <ComponentInstall name="hover-card" />

      <DocsComposition
        items={[
          {
            part: "HoverCard",
            role: "Root.",
          },
          {
            part: "HoverCardTrigger",
            role: (
              <>
                Hover / focus —{" "}
                <code className={docsType.inlineCode}>href</code> or{" "}
                <code className={docsType.inlineCode}>
                  {'render={<Button />}'}
                </code>
                .
              </>
            ),
          },
          {
            part: "HoverCardContent",
            role: (
              <>
                Panel —{" "}
                <code className={docsType.inlineCode}>side</code> /{" "}
                <code className={docsType.inlineCode}>align</code>, optional
                arrow.
              </>
            ),
          },
          {
            part: "HoverCardHeader",
            role: "Title and description block.",
          },
          {
            part: "createHoverCardHandle",
            role: (
              <>
                Multi-trigger payloads — pair with{" "}
                <code className={docsType.inlineCode}>HoverCardViewport</code>.
              </>
            ),
          },
        ]}
      />

      <HoverCardPreviews />
    </article>
  )
}
