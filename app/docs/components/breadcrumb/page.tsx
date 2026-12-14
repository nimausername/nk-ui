import { BreadcrumbPreviews } from "@/components/docs/breadcrumb-previews"
import { ComponentInstall } from "@/components/docs/component-install"
import { DocsComposition } from "@/components/docs/docs-composition"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { siteConfig } from "@/config/site"
import {
  breadcrumbDocsDescription,
  breadcrumbDocsMarkdown,
  breadcrumbDocsTitle,
  breadcrumbDocsUpdatedAt,
} from "@/content/docs/breadcrumb"

/**
 * Breadcrumb component detail page.
 */
export default function BreadcrumbDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={breadcrumbDocsTitle}
        description={breadcrumbDocsDescription}
        updatedAt={breadcrumbDocsUpdatedAt}
        actions={
          <DocsCopyPage
            page={breadcrumbDocsMarkdown}
            url={`${siteConfig.url}/docs/components/breadcrumb`}
            markdownUrl="/docs/components/breadcrumb.md"
            className="shrink-0"
          />
        }
      />

      <ComponentInstall name="breadcrumb" />

      <DocsComposition
        items={[
          {
            part: "Breadcrumb",
            role: "Root nav landmark.",
          },
          {
            part: "BreadcrumbList",
            role: "Ordered list of trail items.",
          },
          {
            part: "BreadcrumbItem",
            role: "Single trail step (li).",
          },
          {
            part: "BreadcrumbLink",
            role: "Navigable ancestor step.",
          },
          {
            part: "BreadcrumbPage",
            role: "Current page (non-link).",
          },
          {
            part: "BreadcrumbSeparator",
            role: "Chevron by default — pass children for slash or custom marks.",
          },
          {
            part: "BreadcrumbEllipsis",
            role: "Collapsed middle (compose a menu later).",
          },
        ]}
      />

      <BreadcrumbPreviews />
    </article>
  )
}
