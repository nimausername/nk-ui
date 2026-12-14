import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { TextareaPreviews } from "@/components/docs/textarea-previews"
import { siteConfig } from "@/config/site"
import {
  textareaDocsDescription,
  textareaDocsMarkdown,
  textareaDocsTitle,
  textareaDocsUpdatedAt,
} from "@/content/docs/textarea"

/**
 * Textarea component detail page.
 */
export default function TextareaDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={textareaDocsTitle}
        description={textareaDocsDescription}
        updatedAt={textareaDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={textareaDocsMarkdown}
              url={`${siteConfig.url}/docs/components/textarea`}
              markdownUrl="/docs/components/textarea.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="textarea" />
      <TextareaPreviews />
    </article>
  )
}
