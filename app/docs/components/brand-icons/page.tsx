import Link from "next/link"

import { BrandIconsPreviews } from "@/components/docs/brand-icons-previews"
import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { docsType } from "@/lib/docs-typography"
import { siteConfig } from "@/config/site"
import {
  brandIconsDocsDescription,
  brandIconsDocsMarkdown,
  brandIconsDocsTitle,
  brandIconsDocsUpdatedAt,
} from "@/content/docs/brand-icons"

/**
 * Brand Icons component detail page.
 */
export default function BrandIconsDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={brandIconsDocsTitle}
        description={brandIconsDocsDescription}
        updatedAt={brandIconsDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={brandIconsDocsMarkdown}
              url={`${siteConfig.url}/docs/components/brand-icons`}
              markdownUrl="/docs/components/brand-icons.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="brand-icons" />

      <p className={docsType.body}>
        Also installed automatically with{" "}
        <Link href="/docs/components/select" className="underline underline-offset-4">
          Select
        </Link>{" "}
        (
        <code className={docsType.inlineCode}>@nk/select</code>
        ).
      </p>

      <BrandIconsPreviews />
    </article>
  )
}
