import Link from "next/link"

import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsIndexList } from "@/components/docs/docs-index-list"
import { IntroductionBody } from "@/components/docs/introduction-body"
import { buttonVariants } from "@/components/ui/button-variants"
import { componentItems, compositeItems, docsGuideItems } from "@/config/docs"
import { docsType } from "@/lib/docs-typography"
import { siteConfig } from "@/config/site"
import {
  introductionDescription,
  introductionMarkdown,
  introductionTitle,
  introductionUpdatedAt,
} from "@/content/docs/introduction"
import { cn } from "@/lib/utils"

/**
 * Docs introduction — philosophy, getting started, and shipped components.
 */
export default function DocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        title={introductionTitle}
        description={introductionDescription}
        updatedAt={introductionUpdatedAt}
        actions={
          <DocsCopyPage
            page={introductionMarkdown}
            url={`${siteConfig.url}/docs`}
            markdownUrl="/docs.md"
            className="shrink-0"
          />
        }
      />

      <IntroductionBody />

      <section className="space-y-4">
        <h2 className={docsType.section}>Start here</h2>
        <DocsIndexList
          items={[
            ...docsGuideItems.map((item) => ({
              href: item.href,
              title: item.title,
              description: item.description,
            })),
            {
              href: "/docs/components",
              title: "Components",
              description: "Core primitives — install, compose, preview.",
            },
            {
              href: "/docs/composites",
              title: "Composites",
              description: "Multi-part patterns built from primitives.",
            },
          ]}
        />
      </section>

      <section className="space-y-4">
        <h2 className={docsType.section}>Available now</h2>
        <p className={docsType.body}>
          {componentItems.length} primitive
          {componentItems.length === 1 ? "" : "s"} and {compositeItems.length} composite
          {compositeItems.length === 1 ? "" : "s"} in the registry.
        </p>
        <DocsIndexList
          items={[...componentItems, ...compositeItems]}
          footer={
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/docs/installation" className={cn(buttonVariants(), "inline-flex")}>
                Installation
              </Link>
              <Link
                href="/docs/components"
                className={cn(buttonVariants({ variant: "outline" }), "inline-flex")}
              >
                Components
              </Link>
              <Link
                href="/docs/composites"
                className={cn(buttonVariants({ variant: "outline" }), "inline-flex")}
              >
                Composites
              </Link>
            </div>
          }
        />
      </section>
    </article>
  )
}
