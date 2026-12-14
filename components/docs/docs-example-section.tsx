import type { ReactNode } from "react"

import { docsType } from "@/lib/docs-typography"
import { cn } from "@/lib/utils"

type DocsExampleSectionProps = {
  readonly title: ReactNode
  readonly description?: ReactNode
  readonly children: ReactNode
  readonly className?: string
}

/**
 * Standard docs example block — section title, one-line rule, then preview.
 * Docs-site only — not part of the @nk registry.
 */
const DocsExampleSection = ({
  title,
  description,
  children,
  className,
}: DocsExampleSectionProps) => {
  return (
    <section className={cn("space-y-4", className)}>
      <div className={docsType.sectionStack}>
        <h2 className={docsType.section}>{title}</h2>
        {description ? <p className={docsType.body}>{description}</p> : null}
      </div>
      {children}
    </section>
  )
}

export { DocsExampleSection }
export type { DocsExampleSectionProps }
