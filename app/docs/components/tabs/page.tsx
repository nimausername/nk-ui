import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { TabsPreviews } from "@/components/docs/tabs-previews"
import { siteConfig } from "@/config/site"
import {
  tabsDocsDescription,
  tabsDocsMarkdown,
  tabsDocsTitle,
  tabsDocsUpdatedAt,
} from "@/content/docs/tabs"

/**
 * Tabs component detail page.
 */
export default function TabsDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={tabsDocsTitle}
        description={tabsDocsDescription}
        updatedAt={tabsDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={tabsDocsMarkdown}
              url={`${siteConfig.url}/docs/components/tabs`}
              markdownUrl="/docs/components/tabs.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="tabs" />

      <TabsPreviews />
    </article>
  )
}
