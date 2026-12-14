import { ComponentInstall } from "@/components/docs/component-install"
import { DocsComposition } from "@/components/docs/docs-composition"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { NavigationMenuPreviews } from "@/components/docs/navigation-menu-previews"
import { siteConfig } from "@/config/site"
import {
  navigationMenuDocsDescription,
  navigationMenuDocsMarkdown,
  navigationMenuDocsTitle,
  navigationMenuDocsUpdatedAt,
} from "@/content/docs/navigation-menu"

/**
 * Navigation Menu component detail page.
 */
export default function NavigationMenuDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={navigationMenuDocsTitle}
        description={navigationMenuDocsDescription}
        updatedAt={navigationMenuDocsUpdatedAt}
        actions={
          <DocsCopyPage
            page={navigationMenuDocsMarkdown}
            url={`${siteConfig.url}/docs/components/navigation-menu`}
            markdownUrl="/docs/components/navigation-menu.md"
            className="shrink-0"
          />
        }
      />

      <ComponentInstall name="navigation-menu" />

      <DocsComposition
        items={[
          {
            part: "NavigationMenu",
            role: "Root — mounts one shared viewport for panel transitions.",
          },
          {
            part: "NavigationMenuList",
            role: "Horizontal list of top-level items.",
          },
          {
            part: "NavigationMenuItem",
            role: "Wraps a trigger/content pair or a top-level link.",
          },
          {
            part: "NavigationMenuTrigger",
            role: "Opens the associated content panel.",
          },
          {
            part: "NavigationMenuContent",
            role: "Panel body — links and nested layouts.",
          },
          {
            part: "NavigationMenuLink",
            role: "Top-level or in-panel navigable link.",
          },
        ]}
        note="Same tree as shadcn Navigation Menu — list → item → trigger / content or a top-level link."
      />

      <NavigationMenuPreviews />
    </article>
  )
}
