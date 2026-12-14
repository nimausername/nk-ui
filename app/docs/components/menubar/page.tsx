import Link from "next/link"

import { ComponentInstall } from "@/components/docs/component-install"
import { DocsComposition } from "@/components/docs/docs-composition"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { MenubarPreviews } from "@/components/docs/menubar-previews"
import { siteConfig } from "@/config/site"
import {
  menubarDocsDescription,
  menubarDocsMarkdown,
  menubarDocsTitle,
  menubarDocsUpdatedAt,
} from "@/content/docs/menubar"

/**
 * Menubar component detail page.
 */
export default function MenubarDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={menubarDocsTitle}
        description={menubarDocsDescription}
        updatedAt={menubarDocsUpdatedAt}
        actions={
          <DocsCopyPage
            page={menubarDocsMarkdown}
            url={`${siteConfig.url}/docs/components/menubar`}
            markdownUrl="/docs/components/menubar.md"
            className="shrink-0"
          />
        }
      />

      <ComponentInstall name="menubar" />

      <DocsComposition
        items={[
          {
            part: "Menubar",
            role: "Root bar.",
          },
          {
            part: "MenubarMenu",
            role: "One top-level menu (trigger + content).",
          },
          {
            part: "MenubarTrigger",
            role: "Opens the menu content.",
          },
          {
            part: "MenubarContent",
            role: "Popup — groups, items, checkboxes, radios, and subs.",
          },
          {
            part: "MenubarItem",
            role: "Action row — also Label, LinkItem, CheckboxItem, RadioGroup.",
          },
          {
            part: "MenubarSub",
            role: "Nested submenu — SubTrigger / SubContent.",
          },
        ]}
        note={
          <>
            Same tree as shadcn Menubar. Popup chrome comes from{" "}
            <Link
              href="/docs/components/dropdown-menu"
              className="underline underline-offset-4"
            >
              Dropdown Menu
            </Link>
            .
          </>
        }
      />

      <MenubarPreviews />
    </article>
  )
}
