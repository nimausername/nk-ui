import Link from "next/link"
import type { ReactNode } from "react"

import { DocsPageHeader } from "@/components/docs/docs-page-header"
import { docsType } from "@/lib/docs-typography"
import { DocsLastUpdated } from "@/components/shared/docs-last-updated"
import { cn } from "@/lib/utils"

type DocsBreadcrumb = {
  readonly label: string
  readonly href: string
}

type DocsArticleHeaderProps = {
  readonly title: ReactNode
  readonly description?: ReactNode
  /** ISO date (`YYYY-MM-DD`) for the last-updated line. */
  readonly updatedAt?: string
  /** Optional parent crumb (e.g. Components → Card). */
  readonly breadcrumb?: DocsBreadcrumb
  readonly actions?: ReactNode
  readonly className?: string
}

/**
 * Unified docs article header: optional crumb, title row, description, meta.
 */
const DocsArticleHeader = ({
  title,
  description,
  updatedAt,
  breadcrumb,
  actions,
  className,
}: DocsArticleHeaderProps) => {
  return (
    <header className={cn("space-y-4", className)}>
      {breadcrumb ? (
        <p className={docsType.meta}>
          <Link
            href={breadcrumb.href}
            className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            {breadcrumb.label}
          </Link>
          <span aria-hidden="true"> / </span>
          <span className="text-foreground/80">{title}</span>
        </p>
      ) : null}
      <DocsPageHeader title={title} actions={actions} />
      {description ? <p className={docsType.lead}>{description}</p> : null}
      {updatedAt ? <DocsLastUpdated date={updatedAt} className={docsType.meta} /> : null}
    </header>
  )
}

export { DocsArticleHeader }
export type { DocsArticleHeaderProps, DocsBreadcrumb }
