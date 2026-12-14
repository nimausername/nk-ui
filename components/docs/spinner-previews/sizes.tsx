"use client"

import { docsType } from "@/lib/docs-typography"
import { ComponentPreview } from "@/components/docs/component-preview"
import { Spinner } from "@/components/ui/spinner"

/**
 * Size scale via className.
 */
const SpinnerSizesPreview = () => {
  return (
    <section className="space-y-4">
      <h2 className={docsType.section}>Sizes</h2>
      <p className={docsType.body}>
        Default is{" "}
        <code className={docsType.inlineCode}>size-4</code>. Override
        with a Tailwind size class.
      </p>
      <ComponentPreview
        code={`import { Spinner } from "@/components/ui/spinner"

export function SpinnerSizes() {
  return (
    <div className="flex items-center gap-6 text-foreground">
      <Spinner className="size-3" aria-label="Small" />
      <Spinner aria-label="Default" />
      <Spinner className="size-6" aria-label="Large" />
      <Spinner className="size-8" aria-label="Extra large" />
    </div>
  )
}`}
      >
        {() => (
          <div className="flex items-center gap-6 text-foreground">
            <Spinner className="size-3" aria-label="Small" />
            <Spinner aria-label="Default" />
            <Spinner className="size-6" aria-label="Large" />
            <Spinner className="size-8" aria-label="Extra large" />
          </div>
        )}
      </ComponentPreview>
    </section>
  )
}

export { SpinnerSizesPreview }
