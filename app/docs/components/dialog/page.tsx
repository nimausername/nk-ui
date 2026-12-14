import { ComponentInstall } from "@/components/docs/component-install"
import { DialogPreviews } from "@/components/docs/dialog-previews"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { siteConfig } from "@/config/site"
import {
  dialogDocsDescription,
  dialogDocsMarkdown,
  dialogDocsTitle,
  dialogDocsUpdatedAt,
} from "@/content/docs/dialog"

/**
 * Dialog component detail page.
 */
export default function DialogDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={dialogDocsTitle}
        description={dialogDocsDescription}
        updatedAt={dialogDocsUpdatedAt}
        actions={
          <DocsCopyPage
            page={dialogDocsMarkdown}
            url={`${siteConfig.url}/docs/components/dialog`}
            markdownUrl="/docs/components/dialog.md"
            className="shrink-0"
          />
        }
      />

      <ComponentInstall name="dialog" />

      <DialogPreviews />
    </article>
  )
}
