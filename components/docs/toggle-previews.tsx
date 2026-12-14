"use client"

import { docsType } from "@/lib/docs-typography"
import { Bold, Italic, Underline } from "lucide-react"
import Link from "next/link"

import { ComponentPreview } from "@/components/docs/component-preview"
import { DocsComposition } from "@/components/docs/docs-composition"
import { Toggle } from "@/components/ui/toggle"

/**
 * Toggle docs examples — variants, sizes, icons, text, disabled, controlled pressed.
 */
const TogglePreviews = () => {
  return (
    <div className="space-y-12">
      <DocsComposition
        items={[
          {
            part: "Toggle",
            role: (
              <>
                <code className={docsType.inlineCode}>variant</code>,{" "}
                <code className={docsType.inlineCode}>size</code>,{" "}
                <code className={docsType.inlineCode}>pressed</code> /{" "}
                <code className={docsType.inlineCode}>defaultPressed</code>,{" "}
                <code className={docsType.inlineCode}>disabled</code>.
              </>
            ),
          },
        ]}
        note={
          <>
            For grouped toggles, see{" "}
            <Link
              href="/docs/components/toggle-group"
              className="underline underline-offset-4"
            >
              Toggle Group
            </Link>
            .
          </>
        }
      />

      <section className="space-y-4">
        <h2 className={docsType.section}>Variants</h2>
        <ComponentPreview
          className="w-full"
          code={`import { Bold } from "lucide-react"
import { Toggle } from "@/components/ui/toggle"

export function ToggleVariants() {
  return (
    <div className="flex flex-wrap gap-2">
      <Toggle aria-label="Bold default">
        <Bold />
      </Toggle>
      <Toggle variant="outline" aria-label="Bold outline" defaultPressed>
        <Bold />
      </Toggle>
    </div>
  )
}`}
        >
          <div className="flex flex-wrap gap-2">
            <Toggle aria-label="Bold default">
              <Bold />
            </Toggle>
            <Toggle variant="outline" aria-label="Bold outline" defaultPressed>
              <Bold />
            </Toggle>
          </div>
        </ComponentPreview>
      </section>

      <section className="space-y-4">
        <h2 className={docsType.section}>Sizes</h2>
        <ComponentPreview
          className="w-full"
          code={`import { Italic } from "lucide-react"
import { Toggle } from "@/components/ui/toggle"

export function ToggleSizes() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle size="sm" aria-label="Italic small">
        <Italic />
      </Toggle>
      <Toggle aria-label="Italic default">
        <Italic />
      </Toggle>
      <Toggle size="lg" aria-label="Italic large">
        <Italic />
      </Toggle>
    </div>
  )
}`}
        >
          <div className="flex flex-wrap items-center gap-2">
            <Toggle size="sm" aria-label="Italic small">
              <Italic />
            </Toggle>
            <Toggle aria-label="Italic default">
              <Italic />
            </Toggle>
            <Toggle size="lg" aria-label="Italic large">
              <Italic />
            </Toggle>
          </div>
        </ComponentPreview>
      </section>

      <section className="space-y-4">
        <h2 className={docsType.section}>With text</h2>
        <ComponentPreview
          className="w-full"
          code={`import { Underline } from "lucide-react"
import { Toggle } from "@/components/ui/toggle"

export function ToggleWithText() {
  return (
    <Toggle variant="outline" aria-label="Underline">
      <Underline />
      Underline
    </Toggle>
  )
}`}
        >
          {(direction) => (
            <Toggle variant="outline" aria-label="Underline">
              <Underline />
              {direction === "rtl" ? "زیرخط" : "Underline"}
            </Toggle>
          )}
        </ComponentPreview>
      </section>

      <section className="space-y-4">
        <h2 className={docsType.section}>Disabled</h2>
        <ComponentPreview
          className="w-full"
          code={`import { Bold } from "lucide-react"
import { Toggle } from "@/components/ui/toggle"

export function ToggleDisabled() {
  return (
    <div className="flex flex-wrap gap-2">
      <Toggle disabled aria-label="Bold disabled">
        <Bold />
      </Toggle>
      <Toggle disabled defaultPressed aria-label="Bold disabled pressed">
        <Bold />
      </Toggle>
    </div>
  )
}`}
        >
          <div className="flex flex-wrap gap-2">
            <Toggle disabled aria-label="Bold disabled">
              <Bold />
            </Toggle>
            <Toggle disabled defaultPressed aria-label="Bold disabled pressed">
              <Bold />
            </Toggle>
          </div>
        </ComponentPreview>
      </section>
    </div>
  )
}

export { TogglePreviews }
