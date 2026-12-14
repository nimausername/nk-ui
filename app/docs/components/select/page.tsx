import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { SelectPreviews } from "@/components/docs/select-previews"
import { siteConfig } from "@/config/site"
import {
  selectDocsDescription,
  selectDocsMarkdown,
  selectDocsTitle,
  selectDocsUpdatedAt,
} from "@/content/docs/select"

/**
 * Select component detail page.
 */
export default function SelectDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={selectDocsTitle}
        description={selectDocsDescription}
        updatedAt={selectDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={selectDocsMarkdown}
              url={`${siteConfig.url}/docs/components/select`}
              markdownUrl="/docs/components/select.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="select" />
      <SelectPreviews />
    </article>
  )
}
