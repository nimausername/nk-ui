import { ComponentInstall } from "@/components/docs/component-install"
import { DocsComposition } from "@/components/docs/docs-composition"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { docsType } from "@/lib/docs-typography"
import { DropdownMenuPreviews } from "@/components/docs/dropdown-menu-previews"
import { siteConfig } from "@/config/site"
import {
  dropdownMenuDocsDescription,
  dropdownMenuDocsMarkdown,
  dropdownMenuDocsTitle,
  dropdownMenuDocsUpdatedAt,
} from "@/content/docs/dropdown-menu"

/**
 * Dropdown Menu component detail page.
 */
export default function DropdownMenuDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={dropdownMenuDocsTitle}
        description={dropdownMenuDocsDescription}
        updatedAt={dropdownMenuDocsUpdatedAt}
        actions={
          <DocsCopyPage
            page={dropdownMenuDocsMarkdown}
            url={`${siteConfig.url}/docs/components/dropdown-menu`}
            markdownUrl="/docs/components/dropdown-menu.md"
            className="shrink-0"
          />
        }
      />

      <ComponentInstall name="dropdown-menu" />

      <DocsComposition
        items={[
          {
            part: "DropdownMenu",
            role: "Root.",
          },
          {
            part: "DropdownMenuTrigger",
            role: "Opens the menu.",
          },
          {
            part: "DropdownMenuContent",
            role: (
              <>
                Popup —{" "}
                <code className={docsType.inlineCode}>align</code>,{" "}
                <code className={docsType.inlineCode}>side</code>.
              </>
            ),
          },
          {
            part: "DropdownMenuItem",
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
            part: "DropdownMenuLabel",
            role: (
              <>
                Must sit inside{" "}
                <code className={docsType.inlineCode}>DropdownMenuGroup</code>.
              </>
            ),
          },
          {
            part: "DropdownMenuSub",
            role: "Nested submenu — checkboxes, radios, shortcuts, separators.",
          },
        ]}
      />

      <DropdownMenuPreviews />
    </article>
  )
}
