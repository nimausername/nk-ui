import { CommandPreviews } from "@/components/docs/command-previews"
import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { siteConfig } from "@/config/site"
import {
  commandDocsDescription,
  commandDocsMarkdown,
  commandDocsTitle,
  commandDocsUpdatedAt,
} from "@/content/docs/command"

/**
 * Command component detail page.
 */
export default function CommandDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={commandDocsTitle}
        description={commandDocsDescription}
        updatedAt={commandDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={commandDocsMarkdown}
              url={`${siteConfig.url}/docs/components/command`}
              markdownUrl="/docs/components/command.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="command" />

      <CommandPreviews />
    </article>
  )
}
