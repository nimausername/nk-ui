import Link from "next/link"

import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsIndexList } from "@/components/docs/docs-index-list"
import { compositeItems } from "@/config/docs"
import { siteConfig } from "@/config/site"
import {
  compositesDocsDescription,
  compositesDocsMarkdown,
  compositesDocsTitle,
  compositesDocsUpdatedAt,
} from "@/content/docs/composites"

/**
 * Composites index — composed multi-part components built on primitives.
 */
export default function CompositesIndexPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        title={compositesDocsTitle}
        description={compositesDocsDescription}
        updatedAt={compositesDocsUpdatedAt}
        actions={
          <DocsCopyPage
            page={compositesDocsMarkdown}
            url={`${siteConfig.url}/docs/composites`}
            markdownUrl="/docs/composites.md"
            className="shrink-0"
          />
        }
      />

      <DocsIndexList
        items={compositeItems}
        footer={
          <p className="text-sm text-muted-foreground text-pretty">
            Same install flow as{" "}
            <Link href="/docs/components" className="underline underline-offset-4">
              Components
            </Link>
            . See{" "}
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
