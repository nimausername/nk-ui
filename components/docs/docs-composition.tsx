import type { ReactNode } from "react"

import { docsType } from "@/lib/docs-typography"
import { cn } from "@/lib/utils"

type DocsCompositionItem = {
  readonly part: string
  readonly role: ReactNode
}

type DocsCompositionProps = {
  readonly items: readonly DocsCompositionItem[]
  readonly title?: string
  /** Optional note under the map. */
  readonly note?: ReactNode
  readonly className?: string
}

/**
 * Dense part → role map for component docs (Card-style composition).
 * Docs-site only — not part of the @nk registry.
 */
const DocsComposition = ({
  items,
  title = "Composition",
  note,
  className,
}: DocsCompositionProps) => {
  return (
    <section className={cn(docsType.sectionStack, className)}>
      <h2 className={docsType.section}>{title}</h2>
      <dl className="divide-y divide-border border-y border-border">
        {items.map((item) => (
          <div
            key={item.part}
            className="grid gap-1 py-3 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6"
          >
            <dt>
              <code className={docsType.inlineCode}>{item.part}</code>
            </dt>
            <dd className={docsType.body}>{item.role}</dd>
          </div>
        ))}
      </dl>
      {note ? <p className={docsType.body}>{note}</p> : null}
    </section>
  )
}

export { DocsComposition }
export type { DocsCompositionItem, DocsCompositionProps }
