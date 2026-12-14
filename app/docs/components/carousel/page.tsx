import { CarouselPreviews } from "@/components/docs/carousel-previews"
import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { siteConfig } from "@/config/site"
import {
  carouselDocsDescription,
  carouselDocsMarkdown,
  carouselDocsTitle,
  carouselDocsUpdatedAt,
} from "@/content/docs/carousel"

/**
 * Carousel component detail page.
 */
export default function CarouselDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={carouselDocsTitle}
        description={carouselDocsDescription}
        updatedAt={carouselDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={carouselDocsMarkdown}
              url={`${siteConfig.url}/docs/components/carousel`}
              markdownUrl="/docs/components/carousel.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="carousel" />

      <CarouselPreviews />
    </article>
  )
}
