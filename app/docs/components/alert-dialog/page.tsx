import { AlertDialogPreviews } from "@/components/docs/alert-dialog-previews"
import { ComponentInstall } from "@/components/docs/component-install"
import { DocsComposition } from "@/components/docs/docs-composition"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { docsType } from "@/lib/docs-typography"
import { siteConfig } from "@/config/site"
import {
  alertDialogDocsDescription,
  alertDialogDocsMarkdown,
  alertDialogDocsTitle,
  alertDialogDocsUpdatedAt,
} from "@/content/docs/alert-dialog"

/**
 * Alert Dialog component detail page.
 */
export default function AlertDialogDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={alertDialogDocsTitle}
        description={alertDialogDocsDescription}
        updatedAt={alertDialogDocsUpdatedAt}
        actions={
          <DocsCopyPage
            page={alertDialogDocsMarkdown}
            url={`${siteConfig.url}/docs/components/alert-dialog`}
            markdownUrl="/docs/components/alert-dialog.md"
            className="shrink-0"
          />
        }
      />

      <ComponentInstall name="alert-dialog" />

      <DocsComposition
        items={[
          {
            part: "AlertDialog",
            role: "Root — always modal; no outside-click dismiss.",
          },
          {
            part: "AlertDialogTrigger",
            role: (
              <>
                Opens the dialog — compose with{" "}
                <code className={docsType.inlineCode}>
                  {'render={<Button />}'}
                </code>
                .
              </>
            ),
          },
          {
            part: "AlertDialogContent",
            role: "Portal + overlay + popup (no corner close).",
          },
          {
            part: "AlertDialogHeader",
            role: "Title and description block.",
          },
          {
            part: "AlertDialogFooter",
            role: (
              <>
                Actions —{" "}
                <code className={docsType.inlineCode}>AlertDialogCancel</code> /{" "}
                <code className={docsType.inlineCode}>AlertDialogAction</code>.
              </>
            ),
          },
          {
            part: "createAlertDialogHandle",
            role: (
              <>
                Detached / multi triggers; pair with{" "}
                <code className={docsType.inlineCode}>AlertDialogViewport</code>{" "}
                /{" "}
                <code className={docsType.inlineCode}>AlertDialogPopup</code> for
                custom shells.
              </>
            ),
          },
        ]}
      />

      <AlertDialogPreviews />
    </article>
  )
}
