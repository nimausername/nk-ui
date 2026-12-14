import Link from "next/link"

import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsIndexList } from "@/components/docs/docs-index-list"
import { componentItems } from "@/config/docs"
import { siteConfig } from "@/config/site"
import {
  componentsDocsDescription,
  componentsDocsMarkdown,
  componentsDocsTitle,
  componentsDocsUpdatedAt,
} from "@/content/docs/components"

/**
 * Components index — list of all documented nk components.
 */
export default function ComponentsIndexPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        title={componentsDocsTitle}
        description={componentsDocsDescription}
        updatedAt={componentsDocsUpdatedAt}
        actions={
          <DocsCopyPage
            page={componentsDocsMarkdown}
            url={`${siteConfig.url}/docs/components`}
            markdownUrl="/docs/components.md"
            className="shrink-0"
          />
        }
      />

      <DocsIndexList
        items={componentItems}
        footer={
          <p className="text-sm text-muted-foreground text-pretty">
            Composed pieces live under{" "}
            <Link href="/docs/composites" className="underline underline-offset-4">
              Composites
            </Link>
            . Registry setup:{" "}
            <Link href="/docs/installation" className="underline underline-offset-4">
              Installation
            </Link>
            .
          </p>
        }
      />
    </article>
  )
}
