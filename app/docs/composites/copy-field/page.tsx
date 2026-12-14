import Link from "next/link"

import { ComponentInstall } from "@/components/docs/component-install"
import { CopyFieldPreviews } from "@/components/docs/copy-field-previews"
import { DocsComposition } from "@/components/docs/docs-composition"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { docsType } from "@/lib/docs-typography"
import { siteConfig } from "@/config/site"
import {
  copyFieldDocsDescription,
  copyFieldDocsMarkdown,
  copyFieldDocsTitle,
  copyFieldDocsUpdatedAt,
} from "@/content/docs/copy-field"

/**
 * Copy Field composite detail page.
 */
export default function CopyFieldDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Composites", href: "/docs/composites" }}
        title={copyFieldDocsTitle}
        description={copyFieldDocsDescription}
        updatedAt={copyFieldDocsUpdatedAt}
        actions={
          <DocsCopyPage
            page={copyFieldDocsMarkdown}
            url={`${siteConfig.url}/docs/composites/copy-field`}
            markdownUrl="/docs/composites/copy-field.md"
            className="shrink-0"
          />
        }
      />

      <ComponentInstall name="copy-field" />

      <DocsComposition
        items={[
          {
            part: "Input",
            role: (
              <>
                Bare control —{" "}
                <Link
                  href="/docs/components/input"
                  className="underline underline-offset-4"
                >
                  Components → Input
                </Link>
                .
              </>
            ),
          },
          {
            part: "Toast",
            role: (
              <>
                Mount{" "}
                <code className={docsType.inlineCode}>Toaster</code> —{" "}
                <Link
                  href="/docs/components/toast"
                  className="underline underline-offset-4"
                >
                  Components → Toast
                </Link>
                .
              </>
            ),
          },
          {
            part: "CopyField",
            role: (
              <>
                Input + copy Button + optional toast (
                <code className={docsType.inlineCode}>@nk/copy-field</code>
                ).
              </>
            ),
          },
        ]}
        note={
          <>
            Copy control disables when value is empty or the field is{" "}
            <code className={docsType.inlineCode}>disabled</code>. Skip toast
            with{" "}
            <code className={docsType.inlineCode}>
              successToastTitle=&#123;null&#125;
            </code>
            ; hook{" "}
            <code className={docsType.inlineCode}>onCopied</code> for side
            effects.
          </>
        }
      />

      <CopyFieldPreviews />
    </article>
  )
}
