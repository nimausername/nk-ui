import Link from "next/link"

import { CarouselPreviews } from "@/components/docs/carousel-previews"
import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsPageHeader } from "@/components/docs/docs-page-header"
import { DocsLastUpdated } from "@/components/shared/docs-last-updated"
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
    <article className="space-y-10">
      <header className="space-y-4">
        <p className="text-sm text-muted-foreground">
          <Link href="/docs/components" className="underline-offset-4 hover:underline">
            Components
          </Link>
          <span aria-hidden="true"> / </span>
          {carouselDocsTitle}
        </p>
        <DocsPageHeader
          title={carouselDocsTitle}
          actions={
            <DocsCopyPage
              page={carouselDocsMarkdown}
              url={`${siteConfig.url}/docs/components/carousel`}
              markdownUrl="/docs/components/carousel.md"
              className="shrink-0"
            />
          }
        />
        <p className="text-muted-foreground text-pretty">{carouselDocsDescription}</p>
        <DocsLastUpdated date={carouselDocsUpdatedAt} />
      </header>

      <ComponentInstall name="carousel" />

      <CarouselPreviews />
    </article>
  )
}
