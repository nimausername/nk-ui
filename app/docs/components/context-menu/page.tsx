import { ComponentInstall } from "@/components/docs/component-install"
import { ContextMenuPreviews } from "@/components/docs/context-menu-previews"
import { DocsComposition } from "@/components/docs/docs-composition"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { docsType } from "@/lib/docs-typography"
import { siteConfig } from "@/config/site"
import {
  contextMenuDocsDescription,
  contextMenuDocsMarkdown,
  contextMenuDocsTitle,
  contextMenuDocsUpdatedAt,
} from "@/content/docs/context-menu"

/**
 * Context Menu component detail page.
 */
export default function ContextMenuDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={contextMenuDocsTitle}
        description={contextMenuDocsDescription}
        updatedAt={contextMenuDocsUpdatedAt}
        actions={
          <DocsCopyPage
            page={contextMenuDocsMarkdown}
            url={`${siteConfig.url}/docs/components/context-menu`}
            markdownUrl="/docs/components/context-menu.md"
            className="shrink-0"
          />
        }
      />

      <ComponentInstall name="context-menu" />

      <DocsComposition
        items={[
          {
            part: "ContextMenu",
            role: "Root.",
          },
          {
            part: "ContextMenuTrigger",
            role: "Right click / long press surface.",
          },
          {
            part: "ContextMenuContent",
            role: "Popup positioned at the pointer.",
          },
          {
            part: "ContextMenuItem",
            role: (
              <>
                Action row —{" "}
                <code className={docsType.inlineCode}>
                  variant=&quot;destructive&quot;
                </code>
                ,{" "}
                <code className={docsType.inlineCode}>inset</code>,{" "}
                <code className={docsType.inlineCode}>disabled</code>.
              </>
            ),
          },
          {
            part: "ContextMenuLabel",
            role: (
              <>
                Must sit inside{" "}
                <code className={docsType.inlineCode}>ContextMenuGroup</code>.
              </>
            ),
          },
          {
            part: "ContextMenuSub",
            role: (
              <>
                Nested submenu — also{" "}
                <code className={docsType.inlineCode}>
                  ContextMenuCheckboxItem
                </code>{" "}
                /{" "}
                <code className={docsType.inlineCode}>
                  ContextMenuRadioGroup
                </code>
                .
              </>
            ),
          },
        ]}
      />

      <ContextMenuPreviews />
    </article>
  )
}
