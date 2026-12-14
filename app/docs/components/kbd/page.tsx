import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { KbdPreviews } from "@/components/docs/kbd-previews"
import { siteConfig } from "@/config/site"
import {
  kbdDocsDescription,
  kbdDocsMarkdown,
  kbdDocsTitle,
  kbdDocsUpdatedAt,
} from "@/content/docs/kbd"

/**
 * Kbd component detail page.
 */
export default function KbdDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={kbdDocsTitle}
        description={kbdDocsDescription}
        updatedAt={kbdDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={kbdDocsMarkdown}
              url={`${siteConfig.url}/docs/components/kbd`}
              markdownUrl="/docs/components/kbd.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="kbd" />

      <KbdPreviews />
    </article>
  )
}
