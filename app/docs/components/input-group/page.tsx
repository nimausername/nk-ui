import { ComponentInstall } from "@/components/docs/component-install"
import { InputGroupPreviews } from "@/components/docs/input-group-previews"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { siteConfig } from "@/config/site"
import {
  inputGroupDocsDescription,
  inputGroupDocsMarkdown,
  inputGroupDocsTitle,
  inputGroupDocsUpdatedAt,
} from "@/content/docs/input-group"

/**
 * Input Group component detail page.
 */
export default function InputGroupDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={inputGroupDocsTitle}
        description={inputGroupDocsDescription}
        updatedAt={inputGroupDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={inputGroupDocsMarkdown}
              url={`${siteConfig.url}/docs/components/input-group`}
              markdownUrl="/docs/components/input-group.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="input-group" />

      <InputGroupPreviews />
    </article>
  )
}
