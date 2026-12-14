import Link from "next/link"

import { ComponentInstall } from "@/components/docs/component-install"
import { DocsComposition } from "@/components/docs/docs-composition"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { docsType } from "@/lib/docs-typography"
import { PasswordInputPreviews } from "@/components/docs/password-input-previews"
import { siteConfig } from "@/config/site"
import {
  passwordInputDocsDescription,
  passwordInputDocsMarkdown,
  passwordInputDocsTitle,
  passwordInputDocsUpdatedAt,
} from "@/content/docs/password-input"

/**
 * Password Input composite detail page.
 */
export default function PasswordInputDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Composites", href: "/docs/composites" }}
        title={passwordInputDocsTitle}
        description={passwordInputDocsDescription}
        updatedAt={passwordInputDocsUpdatedAt}
        actions={
          <DocsCopyPage
            page={passwordInputDocsMarkdown}
            url={`${siteConfig.url}/docs/composites/password-input`}
            markdownUrl="/docs/composites/password-input.md"
            className="shrink-0"
          />
        }
      />

      <ComponentInstall name="password-input" />

      <section className={docsType.sectionStack}>
        <h2 className={docsType.section}>Show / hide</h2>
        <p className={docsType.body}>
          The toggle switches the control between{" "}
          <code className={docsType.inlineCode}>type=&quot;password&quot;</code>{" "}
          and{" "}
          <code className={docsType.inlineCode}>type=&quot;text&quot;</code>.
          Only the typed{" "}
          <strong className="font-medium text-foreground">value</strong> is
          masked — placeholders never are.
        </p>
      </section>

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
            part: "PasswordInput",
            role: (
              <>
                Input + show / hide Button (
                <code className={docsType.inlineCode}>@nk/password-input</code>
                ).
              </>
            ),
          },
        ]}
      />

      <PasswordInputPreviews />
    </article>
  )
}
