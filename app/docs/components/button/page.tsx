import { ButtonPreviews } from "@/components/docs/button-previews"
import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { siteConfig } from "@/config/site"
import {
  buttonDocsDescription,
  buttonDocsMarkdown,
  buttonDocsTitle,
  buttonDocsUpdatedAt,
} from "@/content/docs/button"

/**
 * Button component detail page.
 */
export default function ButtonDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={buttonDocsTitle}
        description={buttonDocsDescription}
        updatedAt={buttonDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={buttonDocsMarkdown}
              url={`${siteConfig.url}/docs/components/button`}
              markdownUrl="/docs/components/button.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="button" />

      <ButtonPreviews />
    </article>
  )
}
