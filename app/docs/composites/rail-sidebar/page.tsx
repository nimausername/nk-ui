import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { docsType } from "@/lib/docs-typography"
import { RailSidebarPreviews } from "@/components/docs/rail-sidebar-previews"
import { siteConfig } from "@/config/site"
import {
  railSidebarDocsDescription,
  railSidebarDocsMarkdown,
  railSidebarDocsTitle,
  railSidebarDocsUpdatedAt,
} from "@/content/docs/rail-sidebar"

/**
 * Rail Sidebar composite detail page.
 */
export default function RailSidebarDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Composites", href: "/docs/composites" }}
        title={railSidebarDocsTitle}
        description={railSidebarDocsDescription}
        updatedAt={railSidebarDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={railSidebarDocsMarkdown}
              url={`${siteConfig.url}/docs/composites/rail-sidebar`}
              markdownUrl="/docs/composites/rail-sidebar.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="rail-sidebar" />

      <RailSidebarPreviews />

      <section className="space-y-3">
        <h2 className={docsType.section}>Credits</h2>
        <p className={docsType.body}>
          Interaction and visual concept adapted from{" "}
          <a
            href="https://www.rareui.com/components/hooksidebar"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4"
          >
            Rare UI HookSidebar
          </a>{" "}
          by{" "}
          <a
            href="https://swamii.me/"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4"
          >
            Swami Malode
          </a>{" "}
          (
          <a
            href="https://github.com/swamimalode07/rare-ui"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4"
          >
            rare-ui
          </a>
          ). nk ships this as{" "}
          <code className={docsType.inlineCode}>Rail Sidebar</code> (
          <code className={docsType.inlineCode}>@nk/rail-sidebar</code>
          ) to keep a distinct identity.
        </p>
      </section>
    </article>
  )
}
