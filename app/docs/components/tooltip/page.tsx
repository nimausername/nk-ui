import { ComponentInstall } from "@/components/docs/component-install"
import { DocsComposition } from "@/components/docs/docs-composition"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { docsType } from "@/lib/docs-typography"
import { TooltipPreviews } from "@/components/docs/tooltip-previews"
import { siteConfig } from "@/config/site"
import {
  tooltipDocsDescription,
  tooltipDocsMarkdown,
  tooltipDocsTitle,
  tooltipDocsUpdatedAt,
} from "@/content/docs/tooltip"

/**
 * Tooltip component detail page.
 */
export default function TooltipDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={tooltipDocsTitle}
        description={tooltipDocsDescription}
        updatedAt={tooltipDocsUpdatedAt}
        actions={
          <DocsCopyPage
            page={tooltipDocsMarkdown}
            url={`${siteConfig.url}/docs/components/tooltip`}
            markdownUrl="/docs/components/tooltip.md"
            className="shrink-0"
          />
        }
      />

      <ComponentInstall name="tooltip" />

      <DocsComposition
        items={[
          {
            part: "TooltipProvider",
            role: "Shared delay for a subtree.",
          },
          {
            part: "Tooltip",
            role: "Root.",
          },
          {
            part: "TooltipTrigger",
            role: (
              <>
                Compose with{" "}
                <code className={docsType.inlineCode}>
                  {"render={<Button />}"}
                </code>
                .
              </>
            ),
          },
          {
            part: "TooltipContent",
            role: (
              <>
                Panel —{" "}
                <code className={docsType.inlineCode}>variant</code>,{" "}
                <code className={docsType.inlineCode}>side</code>,{" "}
                <code className={docsType.inlineCode}>align</code>,{" "}
                <code className={docsType.inlineCode}>showArrow</code>.
              </>
            ),
          },
        ]}
      />

      <TooltipPreviews />
    </article>
  )
}
