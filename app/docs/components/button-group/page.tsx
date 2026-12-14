import { ButtonGroupPreviews } from "@/components/docs/button-group-previews"
import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { siteConfig } from "@/config/site"
import {
  buttonGroupDocsDescription,
  buttonGroupDocsMarkdown,
  buttonGroupDocsTitle,
  buttonGroupDocsUpdatedAt,
} from "@/content/docs/button-group"

/**
 * Button Group component detail page.
 */
export default function ButtonGroupDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={buttonGroupDocsTitle}
        description={buttonGroupDocsDescription}
        updatedAt={buttonGroupDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={buttonGroupDocsMarkdown}
              url={`${siteConfig.url}/docs/components/button-group`}
              markdownUrl="/docs/components/button-group.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="button-group" />

      <ButtonGroupPreviews />
    </article>
  )
}
