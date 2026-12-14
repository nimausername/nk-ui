import Link from "next/link"
import type { ReactNode } from "react"

import { docsType } from "@/lib/docs-typography"
import { cn } from "@/lib/utils"

type DocsIndexItem = {
  readonly href: string
  readonly title: string
  readonly description?: string
}

type DocsIndexListProps = {
  readonly items: readonly DocsIndexItem[]
  readonly className?: string
  readonly footer?: ReactNode
}

/**
 * Quiet catalog list for docs indexes — title + optional description.
 * Docs-site only — not part of the @nk registry.
 */
const DocsIndexList = ({ items, className, footer }: DocsIndexListProps) => {
  return (
    <div className={cn("space-y-6", className)}>
      <ul className="divide-y divide-border border-y border-border">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="group flex flex-col gap-0.5 py-3.5 transition-colors hover:bg-muted/30 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
            >
              <span className="font-medium text-foreground group-hover:underline group-hover:underline-offset-4">
                {item.title}
              </span>
              {item.description ? (
                <span className={cn(docsType.body, "sm:max-w-md sm:text-end")}>
                  {item.description}
                </span>
              ) : null}
            </Link>
          </li>
        ))}
      </ul>
      {footer}
    </div>
  )
}

export { DocsIndexList }
export type { DocsIndexItem, DocsIndexListProps }
