import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { SwitchPreviews } from "@/components/docs/switch-previews"
import { siteConfig } from "@/config/site"
import {
  switchDocsDescription,
  switchDocsMarkdown,
  switchDocsTitle,
  switchDocsUpdatedAt,
} from "@/content/docs/switch"

/**
 * Switch component detail page.
 */
export default function SwitchDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={switchDocsTitle}
        description={switchDocsDescription}
        updatedAt={switchDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={switchDocsMarkdown}
              url={`${siteConfig.url}/docs/components/switch`}
              markdownUrl="/docs/components/switch.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="switch" />
      <SwitchPreviews />
    </article>
  )
}
