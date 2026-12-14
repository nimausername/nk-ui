import Link from "next/link"

import { ComponentInstall } from "@/components/docs/component-install"
import { DocsComposition } from "@/components/docs/docs-composition"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { docsType } from "@/lib/docs-typography"
import { FormPreviews } from "@/components/docs/form-previews"
import { siteConfig } from "@/config/site"
import {
  formDocsDescription,
  formDocsMarkdown,
  formDocsTitle,
  formDocsUpdatedAt,
} from "@/content/docs/form"

/**
 * Form component detail page.
 */
export default function FormDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={formDocsTitle}
        description={formDocsDescription}
        updatedAt={formDocsUpdatedAt}
        actions={
          <DocsCopyPage
            page={formDocsMarkdown}
            url={`${siteConfig.url}/docs/components/form`}
            markdownUrl="/docs/components/form.md"
            className="shrink-0"
          />
        }
      />

      <ComponentInstall name="form" />

      <DocsComposition
        items={[
          {
            part: "Form",
            role: (
              <>
                Root —{" "}
                <code className={docsType.inlineCode}>onSubmit</code>,{" "}
                <code className={docsType.inlineCode}>errors</code>.
              </>
            ),
          },
          {
            part: "Field",
            role: (
              <>
                Nest{" "}
                <Link
                  href="/docs/components/field"
                  className="underline underline-offset-4"
                >
                  Field
                </Link>{" "}
                children with{" "}
                <code className={docsType.inlineCode}>
                  validationMode=&quot;onSubmit&quot;
                </code>
                .
              </>
            ),
          },
          {
            part: "Submit",
            role: (
              <>
                <code className={docsType.inlineCode}>
                  type=&quot;submit&quot;
                </code>{" "}
                control (e.g.{" "}
                <Link
                  href="/docs/components/button"
                  className="underline underline-offset-4"
                >
                  Button
                </Link>
                ).
              </>
            ),
          },
        ]}
      />

      <FormPreviews />
    </article>
  )
}
