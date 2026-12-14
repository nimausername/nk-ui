import { AvatarPreviews } from "@/components/docs/avatar-previews"
import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { siteConfig } from "@/config/site"
import {
  avatarDocsDescription,
  avatarDocsMarkdown,
  avatarDocsTitle,
  avatarDocsUpdatedAt,
} from "@/content/docs/avatar"

/**
 * Avatar component detail page.
 */
export default function AvatarDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={avatarDocsTitle}
        description={avatarDocsDescription}
        updatedAt={avatarDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={avatarDocsMarkdown}
              url={`${siteConfig.url}/docs/components/avatar`}
              markdownUrl="/docs/components/avatar.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="avatar" />

      <AvatarPreviews />
    </article>
  )
}
