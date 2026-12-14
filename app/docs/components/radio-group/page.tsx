import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { RadioGroupPreviews } from "@/components/docs/radio-group-previews"
import { siteConfig } from "@/config/site"
import {
  radioGroupDocsDescription,
  radioGroupDocsMarkdown,
  radioGroupDocsTitle,
  radioGroupDocsUpdatedAt,
} from "@/content/docs/radio-group"

/**
 * Radio Group component detail page.
 */
export default function RadioGroupDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={radioGroupDocsTitle}
        description={radioGroupDocsDescription}
        updatedAt={radioGroupDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={radioGroupDocsMarkdown}
              url={`${siteConfig.url}/docs/components/radio-group`}
              markdownUrl="/docs/components/radio-group.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="radio-group" />
      <RadioGroupPreviews />
    </article>
  )
}
