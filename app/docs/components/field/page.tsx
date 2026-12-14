import Link from "next/link"

import { ComponentInstall } from "@/components/docs/component-install"
import { DocsComposition } from "@/components/docs/docs-composition"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { docsType } from "@/lib/docs-typography"
import { FieldPreviews } from "@/components/docs/field-previews"
import { siteConfig } from "@/config/site"
import {
  fieldDocsDescription,
  fieldDocsMarkdown,
  fieldDocsTitle,
  fieldDocsUpdatedAt,
} from "@/content/docs/field"

/**
 * Field component detail page.
 */
export default function FieldDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={fieldDocsTitle}
        description={fieldDocsDescription}
        updatedAt={fieldDocsUpdatedAt}
        actions={
          <DocsCopyPage
            page={fieldDocsMarkdown}
            url={`${siteConfig.url}/docs/components/field`}
            markdownUrl="/docs/components/field.md"
            className="shrink-0"
          />
        }
      />

      <ComponentInstall name="field" />

      <DocsComposition
        items={[
          {
            part: "Field",
            role: (
              <>
                Root —{" "}
                <code className={docsType.inlineCode}>name</code>,{" "}
                <code className={docsType.inlineCode}>disabled</code>,{" "}
                <code className={docsType.inlineCode}>validate</code>.
              </>
            ),
          },
          {
            part: "FieldLabel",
            role: "Visible label for the control.",
          },
          {
            part: "FieldDescription",
            role: "Supporting hint under the label.",
          },
          {
            part: "FieldError",
            role: "Failed validation message.",
          },
          {
            part: "FieldSuccess",
            role: "Approved / success message.",
          },
          {
            part: "Control",
            role: (
              <>
                <Link
                  href="/docs/components/input"
                  className="underline underline-offset-4"
                >
                  Input
                </Link>{" "}
                or other Base UI field-aware controls.
              </>
            ),
          },
        ]}
      />

      <FieldPreviews />
    </article>
  )
}
