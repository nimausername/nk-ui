import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { docsType } from "@/lib/docs-typography"
import { ShaderBackgroundPreviews } from "@/components/docs/shader-background-previews"
import { siteConfig } from "@/config/site"
import {
  shaderBackgroundDocsDescription,
  shaderBackgroundDocsEngine,
  shaderBackgroundDocsInspiration,
  shaderBackgroundDocsMarkdown,
  shaderBackgroundDocsTitle,
  shaderBackgroundDocsUpdatedAt,
} from "@/content/docs/shader-background"

/**
 * Shader Background component detail page.
 */
export default function ShaderBackgroundDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={shaderBackgroundDocsTitle}
        description={shaderBackgroundDocsDescription}
        updatedAt={shaderBackgroundDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={shaderBackgroundDocsMarkdown}
              url={`${siteConfig.url}/docs/components/shader-background`}
              markdownUrl="/docs/components/shader-background.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="shader-background" />

      <ShaderBackgroundPreviews />

      <section className="space-y-3">
        <h2 className={docsType.section}>Performance</h2>
        <ul className="list-disc space-y-1 ps-5 text-sm text-muted-foreground">
          <li>
            WebGL effect — use{" "}
            <strong className="font-medium text-foreground">one instance</strong>{" "}
            per view for full-bleed atmospheres.
          </li>
          <li>
            Fine as a bounded-height hero on modern phones; always-on full
            viewport costs more GPU on low-end devices.
          </li>
          <li>
            Pauses off-screen, in a hidden tab, under{" "}
            <code className={docsType.inlineCode}>
              prefers-reduced-motion
            </code>
            , or when you set{" "}
            <code className={docsType.inlineCode}>paused</code>.
          </li>
        </ul>
      </section>

      <section className="space-y-2 border-t border-border pt-8">
        <h2 className={docsType.section}>Credits</h2>
        <p className={docsType.body}>
          Idea inspired by{" "}
          <a
            href={shaderBackgroundDocsInspiration.href}
            target="_blank"
            rel="noreferrer noopener"
            className="underline underline-offset-4 hover:text-foreground"
          >
            {shaderBackgroundDocsInspiration.label}
          </a>{" "}
          (
          <a
            href={shaderBackgroundDocsInspiration.authorHref}
            target="_blank"
            rel="noreferrer noopener"
            className="underline underline-offset-4 hover:text-foreground"
          >
            {shaderBackgroundDocsInspiration.author}
          </a>
          ). Shader Background is an original nk catalog — its own atmosphere
          names, palettes, and controls — not a port of beUI’s effect list.
        </p>
        <p className={docsType.body}>
          Rendering engines from{" "}
          <a
            href={shaderBackgroundDocsEngine.href}
            target="_blank"
            rel="noreferrer noopener"
            className="underline underline-offset-4 hover:text-foreground"
          >
            {shaderBackgroundDocsEngine.label}
          </a>{" "}
          by{" "}
          <a
            href={shaderBackgroundDocsEngine.authorHref}
            target="_blank"
            rel="noreferrer noopener"
            className="underline underline-offset-4 hover:text-foreground"
          >
            {shaderBackgroundDocsEngine.author}
          </a>
          .
        </p>
      </section>
    </article>
  )
}
