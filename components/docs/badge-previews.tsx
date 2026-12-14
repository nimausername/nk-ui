"use client"

import { docsType } from "@/lib/docs-typography"
import { Check, X } from "lucide-react"

import { ComponentPreview } from "@/components/docs/component-preview"
import { DocsComposition } from "@/components/docs/docs-composition"
import { Badge } from "@/components/ui/badge"

/**
 * Badge docs examples — variants, sizes, icons, counts, asChild.
 */
const BadgePreviews = () => {
  return (
    <div className="space-y-12">
      <DocsComposition
        items={[
          {
            part: "Badge",
            role: (
              <>
                <code className={docsType.inlineCode}>variant</code>,{" "}
                <code className={docsType.inlineCode}>size</code>,{" "}
                <code className={docsType.inlineCode}>asChild</code>.
              </>
            ),
          },
        ]}
        note={
          <>
            Icons / pill / counts: compose with children or{" "}
            <code className={docsType.inlineCode}>className</code>.
          </>
        }
      />

      <section className="space-y-4">
        <h2 className={docsType.section}>Variants</h2>
        <ComponentPreview
          className="w-full"
          code={`import { Badge } from "@/components/ui/badge"

export function BadgeVariants() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="soft">Soft</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="success">Success</Badge>
    </div>
  )
}`}
        >
          {(direction) => (
            <div className="flex flex-wrap gap-2">
              <Badge>{direction === "rtl" ? "پیش‌فرض" : "Default"}</Badge>
              <Badge variant="secondary">
                {direction === "rtl" ? "ثانویه" : "Secondary"}
              </Badge>
              <Badge variant="soft">{direction === "rtl" ? "ملایم" : "Soft"}</Badge>
              <Badge variant="outline">
                {direction === "rtl" ? "حاشیه‌دار" : "Outline"}
              </Badge>
              <Badge variant="destructive">
                {direction === "rtl" ? "مخرب" : "Destructive"}
              </Badge>
              <Badge variant="success">
                {direction === "rtl" ? "موفق" : "Success"}
              </Badge>
            </div>
          )}
        </ComponentPreview>
      </section>

      <section className="space-y-4">
        <h2 className={docsType.section}>Sizes</h2>
        <ComponentPreview
          className="w-full"
          code={`import { Badge } from "@/components/ui/badge"

export function BadgeSizes() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge size="sm">Small</Badge>
      <Badge>Default</Badge>
      <Badge size="lg">Large</Badge>
    </div>
  )
}`}
        >
          {(direction) => (
            <div className="flex flex-wrap items-center gap-2">
              <Badge size="sm">{direction === "rtl" ? "کوچک" : "Small"}</Badge>
              <Badge>{direction === "rtl" ? "پیش‌فرض" : "Default"}</Badge>
              <Badge size="lg">{direction === "rtl" ? "بزرگ" : "Large"}</Badge>
            </div>
          )}
        </ComponentPreview>
      </section>

      <section className="space-y-4">
        <h2 className={docsType.section}>With icon</h2>
        <ComponentPreview
          className="w-full"
          code={`import { Check, X } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export function BadgeWithIcon() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge variant="secondary">
        <Check />
        Verified
      </Badge>
      <Badge variant="destructive">
        <X />
        Failed
      </Badge>
    </div>
  )
}`}
        >
          {(direction) => (
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">
                <Check />
                {direction === "rtl" ? "تأییدشده" : "Verified"}
              </Badge>
              <Badge variant="destructive">
                <X />
                {direction === "rtl" ? "ناموفق" : "Failed"}
              </Badge>
            </div>
          )}
        </ComponentPreview>
      </section>

      <section className="space-y-4">
        <h2 className={docsType.section}>Counts &amp; pill</h2>
        <ComponentPreview
          className="w-full"
          code={`import { Badge } from "@/components/ui/badge"

export function BadgeCounts() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge className="rounded-full tabular-nums">12</Badge>
      <Badge variant="outline" className="rounded-full tabular-nums">
        99+
      </Badge>
      <span className="inline-flex items-center gap-2 text-sm">
        Inbox
        <Badge variant="destructive" className="rounded-full tabular-nums">
          3
        </Badge>
      </span>
    </div>
  )
}`}
        >
          {(direction) => (
            <div className="flex flex-wrap items-center gap-3">
              <Badge className="rounded-full tabular-nums">12</Badge>
              <Badge variant="outline" className="rounded-full tabular-nums">
                99+
              </Badge>
              <span className="inline-flex items-center gap-2 text-sm">
                {direction === "rtl" ? "صندوق ورودی" : "Inbox"}
                <Badge variant="destructive" className="rounded-full tabular-nums">
                  3
                </Badge>
              </span>
            </div>
          )}
        </ComponentPreview>
      </section>

      <section className="space-y-4">
        <h2 className={docsType.section}>As child link</h2>
        <ComponentPreview
          className="w-full"
          code={`import { Badge } from "@/components/ui/badge"

export function BadgeAsChild() {
  return (
    <Badge asChild variant="outline">
      <a href="#docs">Docs</a>
    </Badge>
  )
}`}
        >
          {(direction) => (
            <Badge asChild variant="outline">
              <a href="#docs">{direction === "rtl" ? "اسناد" : "Docs"}</a>
            </Badge>
          )}
        </ComponentPreview>
      </section>
    </div>
  )
}

export { BadgePreviews }
