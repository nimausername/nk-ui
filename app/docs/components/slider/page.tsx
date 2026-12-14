import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { SliderPreviews } from "@/components/docs/slider-previews"
import { siteConfig } from "@/config/site"
import {
  sliderDocsDescription,
  sliderDocsMarkdown,
  sliderDocsTitle,
  sliderDocsUpdatedAt,
} from "@/content/docs/slider"

/**
 * Slider component detail page.
 */
export default function SliderDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={sliderDocsTitle}
        description={sliderDocsDescription}
        updatedAt={sliderDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={sliderDocsMarkdown}
              url={`${siteConfig.url}/docs/components/slider`}
              markdownUrl="/docs/components/slider.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="slider" />

      <SliderPreviews />
    </article>
  )
}
