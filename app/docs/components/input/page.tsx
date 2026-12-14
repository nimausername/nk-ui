import Link from "next/link"

import { ComponentInstall } from "@/components/docs/component-install"
import { DocsComposition } from "@/components/docs/docs-composition"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { docsType } from "@/lib/docs-typography"
import { InputPreviews } from "@/components/docs/input-previews"
import { siteConfig } from "@/config/site"
import {
  inputDocsDescription,
  inputDocsMarkdown,
  inputDocsTitle,
  inputDocsUpdatedAt,
} from "@/content/docs/input"

/**
 * Input component detail page.
 */
export default function InputDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={inputDocsTitle}
        description={inputDocsDescription}
        updatedAt={inputDocsUpdatedAt}
        actions={
          <DocsCopyPage
            page={inputDocsMarkdown}
            url={`${siteConfig.url}/docs/components/input`}
            markdownUrl="/docs/components/input.md"
            className="shrink-0"
          />
        }
      />

      <ComponentInstall name="input" />

      <DocsComposition
        items={[
          {
            part: "Input",
            role: (
              <>
                The control (
                <code className={docsType.inlineCode}>@nk/input</code>).
              </>
            ),
          },
          {
            part: "Field",
            role: (
              <>
                Label / description / error — see{" "}
                <Link
                  href="/docs/components/field"
                  className="underline underline-offset-4"
                >
                  Field
                </Link>
                .
              </>
            ),
          },
          {
            part: "PasswordInput",
            role: (
              <>
                Show / hide toggle — see{" "}
                <Link
                  href="/docs/composites/password-input"
                  className="underline underline-offset-4"
                >
                  Composites → Password Input
                </Link>
                .
              </>
            ),
          },
        ]}
        note={
          <>
            Width, size tweaks, and adornments: compose with{" "}
            <code className={docsType.inlineCode}>className</code> or wrappers.
          </>
        }
      />

      <InputPreviews />
    </article>
  )
}
