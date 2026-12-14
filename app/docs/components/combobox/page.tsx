import { ComponentInstall } from "@/components/docs/component-install"
import { ComboboxPreviews } from "@/components/docs/combobox-previews"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { siteConfig } from "@/config/site"
import {
  comboboxDocsDescription,
  comboboxDocsMarkdown,
  comboboxDocsTitle,
  comboboxDocsUpdatedAt,
} from "@/content/docs/combobox"

/**
 * Combobox component detail page.
 */
export default function ComboboxDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={comboboxDocsTitle}
        description={comboboxDocsDescription}
        updatedAt={comboboxDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={comboboxDocsMarkdown}
              url={`${siteConfig.url}/docs/components/combobox`}
              markdownUrl="/docs/components/combobox.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="combobox" />

      <ComboboxPreviews />
    </article>
  )
}
