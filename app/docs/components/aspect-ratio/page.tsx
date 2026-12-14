import { AspectRatioPreviews } from "@/components/docs/aspect-ratio-previews"
import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { siteConfig } from "@/config/site"
import {
  aspectRatioDocsDescription,
  aspectRatioDocsMarkdown,
  aspectRatioDocsTitle,
  aspectRatioDocsUpdatedAt,
} from "@/content/docs/aspect-ratio"

/**
 * Aspect Ratio component detail page.
 */
export default function AspectRatioDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={aspectRatioDocsTitle}
        description={aspectRatioDocsDescription}
        updatedAt={aspectRatioDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={aspectRatioDocsMarkdown}
              url={`${siteConfig.url}/docs/components/aspect-ratio`}
              markdownUrl="/docs/components/aspect-ratio.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="aspect-ratio" />

      <AspectRatioPreviews />
    </article>
  )
}
