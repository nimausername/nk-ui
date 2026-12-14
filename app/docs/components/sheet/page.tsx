import { ComponentInstall } from "@/components/docs/component-install"
import { DocsComposition } from "@/components/docs/docs-composition"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { docsType } from "@/lib/docs-typography"
import { SheetPreviews } from "@/components/docs/sheet-previews"
import { siteConfig } from "@/config/site"
import {
  sheetDocsDescription,
  sheetDocsMarkdown,
  sheetDocsTitle,
  sheetDocsUpdatedAt,
} from "@/content/docs/sheet"

/**
 * Sheet component detail page.
 */
export default function SheetDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={sheetDocsTitle}
        description={sheetDocsDescription}
        updatedAt={sheetDocsUpdatedAt}
        actions={
          <DocsCopyPage
            page={sheetDocsMarkdown}
            url={`${siteConfig.url}/docs/components/sheet`}
            markdownUrl="/docs/components/sheet.md"
            className="shrink-0"
          />
        }
      />

      <ComponentInstall name="sheet" />

      <DocsComposition
        items={[
          {
            part: "Sheet",
            role: (
              <>
                Root —{" "}
                <code className={docsType.inlineCode}>open</code> /{" "}
                <code className={docsType.inlineCode}>onOpenChange</code>.
              </>
            ),
          },
          {
            part: "SheetTrigger",
            role: "Opens the sheet.",
          },
          {
            part: "SheetClose",
            role: "Dismisses the sheet.",
          },
          {
            part: "SheetContent",
            role: (
              <>
                Surface —{" "}
                <code className={docsType.inlineCode}>side</code> (default{" "}
                <code className={docsType.inlineCode}>end</code>),{" "}
                <code className={docsType.inlineCode}>size</code> (default{" "}
                <code className={docsType.inlineCode}>sm</code>),{" "}
                <code className={docsType.inlineCode}>showCloseButton</code>.
              </>
            ),
          },
          {
            part: "SheetHeader",
            role: "Title and description block.",
          },
          {
            part: "SheetBody",
            role: "Scrollable body section.",
          },
          {
            part: "SheetFooter",
            role: "Action row.",
          },
        ]}
        note={
          <>
            <code className={docsType.inlineCode}>start</code> /{" "}
            <code className={docsType.inlineCode}>end</code> are logical (flip
            in RTL).{" "}
            <code className={docsType.inlineCode}>left</code> /{" "}
            <code className={docsType.inlineCode}>right</code> are physical
            (never flip).
          </>
        }
      />

      <SheetPreviews />
    </article>
  )
}
