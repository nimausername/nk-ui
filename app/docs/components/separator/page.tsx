import { ComponentInstall } from "@/components/docs/component-install"
import { SeparatorPreviews } from "@/components/docs/separator-previews"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { siteConfig } from "@/config/site"
import {
  separatorDocsDescription,
  separatorDocsMarkdown,
  separatorDocsTitle,
  separatorDocsUpdatedAt,
} from "@/content/docs/separator"

/**
 * Separator component detail page.
 */
export default function SeparatorDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={separatorDocsTitle}
        description={separatorDocsDescription}
        updatedAt={separatorDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={separatorDocsMarkdown}
              url={`${siteConfig.url}/docs/components/separator`}
              markdownUrl="/docs/components/separator.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="separator" />

      <SeparatorPreviews />
    </article>
  )
}
