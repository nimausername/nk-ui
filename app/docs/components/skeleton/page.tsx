import { ComponentInstall } from "@/components/docs/component-install"
import { SkeletonPreviews } from "@/components/docs/skeleton-previews"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { siteConfig } from "@/config/site"
import {
  skeletonDocsDescription,
  skeletonDocsMarkdown,
  skeletonDocsTitle,
  skeletonDocsUpdatedAt,
} from "@/content/docs/skeleton"

/**
 * Skeleton component detail page.
 */
export default function SkeletonDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={skeletonDocsTitle}
        description={skeletonDocsDescription}
        updatedAt={skeletonDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={skeletonDocsMarkdown}
              url={`${siteConfig.url}/docs/components/skeleton`}
              markdownUrl="/docs/components/skeleton.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="skeleton" />

      <SkeletonPreviews />
    </article>
  )
}
