import { AnimatedCounterPreviews } from "@/components/docs/animated-counter-previews"
import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { siteConfig } from "@/config/site"
import {
  animatedCounterDocsDescription,
  animatedCounterDocsMarkdown,
  animatedCounterDocsTitle,
  animatedCounterDocsUpdatedAt,
} from "@/content/docs/animated-counter"

/**
 * Animated Counter component detail page.
 */
export default function AnimatedCounterDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={animatedCounterDocsTitle}
        description={animatedCounterDocsDescription}
        updatedAt={animatedCounterDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={animatedCounterDocsMarkdown}
              url={`${siteConfig.url}/docs/components/animated-counter`}
              markdownUrl="/docs/components/animated-counter.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="animated-counter" />

      <AnimatedCounterPreviews />
    </article>
  )
}
