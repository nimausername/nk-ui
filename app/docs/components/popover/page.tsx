import { ComponentInstall } from "@/components/docs/component-install"
import { DocsComposition } from "@/components/docs/docs-composition"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { docsType } from "@/lib/docs-typography"
import { PopoverPreviews } from "@/components/docs/popover-previews"
import { siteConfig } from "@/config/site"
import {
  popoverDocsDescription,
  popoverDocsMarkdown,
  popoverDocsTitle,
  popoverDocsUpdatedAt,
} from "@/content/docs/popover"

/**
 * Popover component detail page.
 */
export default function PopoverDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={popoverDocsTitle}
        description={popoverDocsDescription}
        updatedAt={popoverDocsUpdatedAt}
        actions={
          <DocsCopyPage
            page={popoverDocsMarkdown}
            url={`${siteConfig.url}/docs/components/popover`}
            markdownUrl="/docs/components/popover.md"
            className="shrink-0"
          />
        }
      />

      <ComponentInstall name="popover" />

      <DocsComposition
        items={[
          {
            part: "Popover",
            role: (
              <>
                Root —{" "}
                <code className={docsType.inlineCode}>open</code> /{" "}
                <code className={docsType.inlineCode}>onOpenChange</code>.
              </>
            ),
          },
          {
            part: "PopoverTrigger",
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
            part: "PopoverContent",
            role: (
              <>
                Panel —{" "}
                <code className={docsType.inlineCode}>side</code>,{" "}
                <code className={docsType.inlineCode}>align</code>,{" "}
                <code className={docsType.inlineCode}>showArrow</code>.
              </>
            ),
          },
          {
            part: "PopoverHeader",
            role: "Title and description block.",
          },
          {
            part: "PopoverFooter",
            role: (
              <>
                Actions — pair with{" "}
                <code className={docsType.inlineCode}>PopoverClose</code>.
              </>
            ),
          },
        ]}
      />

      <PopoverPreviews />
    </article>
  )
}
