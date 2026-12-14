import { ComponentInstall } from "@/components/docs/component-install"
import { DatePickerPreviews } from "@/components/docs/date-picker-previews"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { siteConfig } from "@/config/site"
import {
  datePickerDocsDescription,
  datePickerDocsMarkdown,
  datePickerDocsTitle,
  datePickerDocsUpdatedAt,
} from "@/content/docs/date-picker"

/**
 * Date Picker composite detail page.
 */
export default function DatePickerDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Composites", href: "/docs/composites" }}
        title={datePickerDocsTitle}
        description={datePickerDocsDescription}
        updatedAt={datePickerDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={datePickerDocsMarkdown}
              url={`${siteConfig.url}/docs/composites/date-picker`}
              markdownUrl="/docs/composites/date-picker.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="date-picker" />

      <DatePickerPreviews />
    </article>
  )
}
