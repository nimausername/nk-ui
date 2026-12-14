import { ComponentInstall } from "@/components/docs/component-install"
import { DocsComposition } from "@/components/docs/docs-composition"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { PhoneInputPreviews } from "@/components/docs/phone-input-previews"
import { siteConfig } from "@/config/site"
import {
  phoneInputDocsDescription,
  phoneInputDocsMarkdown,
  phoneInputDocsTitle,
  phoneInputDocsUpdatedAt,
} from "@/content/docs/phone-input"

/**
 * Phone Input component detail page.
 */
export default function PhoneInputDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={phoneInputDocsTitle}
        description={phoneInputDocsDescription}
        updatedAt={phoneInputDocsUpdatedAt}
        actions={
          <DocsCopyPage
            page={phoneInputDocsMarkdown}
            url={`${siteConfig.url}/docs/components/phone-input`}
            markdownUrl="/docs/components/phone-input.md"
            className="shrink-0"
          />
        }
      />

      <ComponentInstall name="phone-input" />

      <DocsComposition
        items={[
          {
            part: "PhoneInput",
            role: "Root — country + E.164 value.",
          },
          {
            part: "PhoneInputGroup",
            role: "Country selector + control row.",
          },
          {
            part: "PhoneInputField",
            role: "Compact label + group + error helper.",
          },
        ]}
      />

      <PhoneInputPreviews />
    </article>
  )
}
