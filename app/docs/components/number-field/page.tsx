import { ComponentInstall } from "@/components/docs/component-install"
import { DocsComposition } from "@/components/docs/docs-composition"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { NumberFieldPreviews } from "@/components/docs/number-field-previews"
import { siteConfig } from "@/config/site"
import {
  numberFieldDocsDescription,
  numberFieldDocsMarkdown,
  numberFieldDocsTitle,
  numberFieldDocsUpdatedAt,
} from "@/content/docs/number-field"

/**
 * Number Field component detail page.
 */
export default function NumberFieldDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={numberFieldDocsTitle}
        description={numberFieldDocsDescription}
        updatedAt={numberFieldDocsUpdatedAt}
        actions={
          <DocsCopyPage
            page={numberFieldDocsMarkdown}
            url={`${siteConfig.url}/docs/components/number-field`}
            markdownUrl="/docs/components/number-field.md"
            className="shrink-0"
          />
        }
      />

      <ComponentInstall name="number-field" />

      <DocsComposition
        items={[
          {
            part: "NumberField",
            role: "Root — value / min / max / step.",
          },
          {
            part: "NumberFieldGroup",
            role: "Decrement + Input + Increment.",
          },
          {
            part: "NumberFieldScrubArea",
            role: "Optional drag-to-adjust (often wraps the label).",
          },
        ]}
      />

      <NumberFieldPreviews />
    </article>
  )
}
