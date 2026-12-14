import { CheckboxPreviews } from "@/components/docs/checkbox-previews"
import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { siteConfig } from "@/config/site"
import {
  checkboxDocsDescription,
  checkboxDocsMarkdown,
  checkboxDocsTitle,
  checkboxDocsUpdatedAt,
} from "@/content/docs/checkbox"

/**
 * Checkbox component detail page.
 */
export default function CheckboxDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={checkboxDocsTitle}
        description={checkboxDocsDescription}
        updatedAt={checkboxDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={checkboxDocsMarkdown}
              url={`${siteConfig.url}/docs/components/checkbox`}
              markdownUrl="/docs/components/checkbox.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="checkbox" />
      <CheckboxPreviews />
    </article>
  )
}
