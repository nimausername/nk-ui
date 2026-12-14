import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { ScrollFadePreviews } from "@/components/docs/scroll-fade-previews"
import { siteConfig } from "@/config/site"
import {
  scrollFadeDocsDescription,
  scrollFadeDocsMarkdown,
  scrollFadeDocsTitle,
  scrollFadeDocsUpdatedAt,
} from "@/content/docs/scroll-fade"

/**
 * Scroll Fade utility detail page.
 */
export default function ScrollFadeDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={scrollFadeDocsTitle}
        description={scrollFadeDocsDescription}
        updatedAt={scrollFadeDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={scrollFadeDocsMarkdown}
              url={`${siteConfig.url}/docs/components/scroll-fade`}
              markdownUrl="/docs/components/scroll-fade.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="scroll-fade" />

      <ScrollFadePreviews />
    </article>
  )
}
