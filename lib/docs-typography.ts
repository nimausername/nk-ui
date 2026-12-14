/**
 * Shared docs typography class names — quiet monochrome hierarchy.
 * Docs-site only; not part of the @nk registry.
 */
const docsType = {
  /** Article H1 */
  title: "min-w-0 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl",
  /** Section H2 */
  section: "text-lg font-semibold tracking-tight text-foreground",
  /** Lead / page description */
  lead: "text-base text-muted-foreground text-pretty sm:text-[0.9375rem] sm:leading-relaxed",
  /** Body copy */
  body: "text-sm text-muted-foreground text-pretty leading-relaxed",
  /** Breadcrumb / version / last-updated */
  meta: "text-sm text-muted-foreground",
  /** Inline code chip */
  inlineCode:
    "rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[0.8125rem] text-foreground",
  /** Preview / install toolbar labels */
  caption: "text-xs font-medium tracking-wide text-muted-foreground",
  /** Vertical rhythm between major article sections */
  article: "space-y-12",
  /** Tight stack inside a section */
  sectionStack: "space-y-3",
} as const

export { docsType }
