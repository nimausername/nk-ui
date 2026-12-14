import { CalendarPreviews } from "@/components/docs/calendar-previews"
import { ComponentInstall } from "@/components/docs/component-install"
import { DocsCopyPage } from "@/components/docs/docs-copy-page"
import { DocsArticleHeader } from "@/components/docs/docs-article-header"
import { siteConfig } from "@/config/site"
import {
  calendarDocsDescription,
  calendarDocsMarkdown,
  calendarDocsTitle,
  calendarDocsUpdatedAt,
} from "@/content/docs/calendar"

/**
 * Calendar component detail page.
 */
export default function CalendarDocsPage() {
  return (
    <article className="space-y-12">
      <DocsArticleHeader
        breadcrumb={{ label: "Components", href: "/docs/components" }}
        title={calendarDocsTitle}
        description={calendarDocsDescription}
        updatedAt={calendarDocsUpdatedAt}
        actions={
          <DocsCopyPage
              page={calendarDocsMarkdown}
              url={`${siteConfig.url}/docs/components/calendar`}
              markdownUrl="/docs/components/calendar.md"
              className="shrink-0"
            />
        }
      />

      <ComponentInstall name="calendar" />

      <CalendarPreviews />
    </article>
  )
}
