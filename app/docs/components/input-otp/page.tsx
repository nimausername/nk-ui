import { ComponentInstall } from "@/components/docs/component-install"
import { DocsComposition } from "@/components/docs/docs-composition"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { docsType } from "@/lib/docs-typography"
import { InputOtpPreviews } from "@/components/docs/input-otp-previews"
import { siteConfig } from "@/config/site"
import {
  inputOtpDocsDescription,
  inputOtpDocsMarkdown,
  inputOtpDocsTitle,
  inputOtpDocsUpdatedAt,
} from "@/content/docs/input-otp"

/**
 * Input OTP component detail page.
 */
export default function InputOtpDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={inputOtpDocsTitle}
        description={inputOtpDocsDescription}
        updatedAt={inputOtpDocsUpdatedAt}
        actions={
          <DocsCopyPage
            page={inputOtpDocsMarkdown}
            url={`${siteConfig.url}/docs/components/input-otp`}
            markdownUrl="/docs/components/input-otp.md"
            className="shrink-0"
          />
        }
      />

      <ComponentInstall name="input-otp" />

      <DocsComposition
        items={[
          {
            part: "InputOTP",
            role: (
              <>
                Root —{" "}
                <code className={docsType.inlineCode}>length</code> required.
              </>
            ),
          },
          {
            part: "InputOTPSlot",
            role: "Single digit cell.",
          },
          {
            part: "InputOTPSlots",
            role: "Renders a run of slots for the configured length.",
          },
          {
            part: "InputOTPGroup",
            role: (
              <>
                Groups slots with{" "}
                <code className={docsType.inlineCode}>InputOTPSeparator</code>{" "}
                — e.g. 3 + 3.
              </>
            ),
          },
        ]}
      />

      <InputOtpPreviews />
    </article>
  )
}
