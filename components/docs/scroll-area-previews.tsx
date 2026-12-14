"use client"

import { docsType } from "@/lib/docs-typography"
import type { ReactNode } from "react"

import { ComponentPreview } from "@/components/docs/component-preview"
import { DocsComposition } from "@/components/docs/docs-composition"
import {
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"

const DEMO_ITEMS = [
  "Inbox triage",
  "Design review",
  "API contract",
  "QA pass",
  "Launch notes",
  "Metrics follow-up",
  "Incident wrap-up",
  "Roadmap sync",
  "Partner brief",
  "Docs polish",
  "Release checklist",
  "Retro notes",
] as const

const DEMO_ITEMS_FA = [
  "مرتب‌سازی صندوق",
  "بازبینی طراحی",
  "قرارداد API",
  "گذر QA",
  "یادداشت انتشار",
  "پیگیری شاخص‌ها",
  "جمع‌بندی حادثه",
  "هم‌ترازی نقشه راه",
  "خلاصه شریک",
  "پرداخت اسناد",
  "چک‌لیست انتشار",
  "یادداشت گذشته‌نگر",
] as const

const DEMO_TAGS = [
  "Design",
  "Engineering",
  "Marketing",
  "Product",
  "Research",
  "Sales",
  "Support",
  "Operations",
  "Finance",
  "Legal",
] as const

const DEMO_TAGS_FA = [
  "طراحی",
  "مهندسی",
  "بازاریابی",
  "محصول",
  "تحقیق",
  "فروش",
  "پشتیبانی",
  "عملیات",
  "مالی",
  "حقوقی",
] as const

/**
 * Shared muted list rows.
 */
const ItemList = ({ items }: { readonly items: readonly string[] }) => {
  return (
    <div className="flex flex-col gap-1.5 p-1.5">
      {items.map((item) => (
        <div key={item} className="rounded-lg bg-muted px-3 py-2.5 text-sm">
          {item}
        </div>
      ))}
    </div>
  )
}

/**
 * Shared horizontal tags.
 */
const TagRow = ({ tags }: { readonly tags: readonly string[] }) => {
  return (
    <div className="flex w-max gap-1.5 p-1.5">
      {tags.map((tag) => (
        <div
          key={tag}
          className="shrink-0 rounded-lg bg-muted px-3 py-2.5 text-sm"
        >
          {tag}
        </div>
      ))}
    </div>
  )
}

type FrameProps = {
  readonly children: ReactNode
  readonly className?: string
}

/**
 * Fixed preview chrome so flex parents cannot grow with content.
 */
const PreviewFrame = ({ children, className }: FrameProps) => {
  return (
    <div
      className={cn(
        "w-full max-w-xs shrink-0 overflow-hidden rounded-2xl border",
        className
      )}
    >
      {children}
    </div>
  )
}

/**
 * Scroll Area docs examples.
 */
const ScrollAreaPreviews = () => {
  return (
    <div className="space-y-12">
      <DocsComposition
        items={[
          {
            part: "ScrollArea",
            role: "Root — height, border, radius.",
          },
          {
            part: "ScrollAreaViewport",
            role: (
              <>
                Real scroller — optional{" "}
                <code className={docsType.inlineCode}>scroll-fade</code>.
              </>
            ),
          },
          {
            part: "ScrollAreaContent",
            role: "Content wrapper.",
          },
          {
            part: "ScrollAreaScrollbar",
            role: (
              <>
                Track with{" "}
                <code className={docsType.inlineCode}>ScrollAreaThumb</code>.
              </>
            ),
          },
        ]}
      />

      <section className="space-y-4">
        <h2 className={docsType.section}>Vertical</h2>
        <p className={docsType.body}>
          Give the root a fixed height so the viewport can overflow. Hover or
          scroll to reveal the thumb.
        </p>
        <ComponentPreview
          code={`import {
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from "@/components/ui/scroll-area"

export function ScrollAreaVertical() {
  return (
    <ScrollArea className="h-72 w-full max-w-xs rounded-2xl border">
      <ScrollAreaViewport className="h-full">
        <ScrollAreaContent>{/* items */}</ScrollAreaContent>
      </ScrollAreaViewport>
      <ScrollAreaScrollbar>
        <ScrollAreaThumb />
      </ScrollAreaScrollbar>
    </ScrollArea>
  )
}`}
        >
          {(direction) => (
            <PreviewFrame className="h-72">
              <ScrollArea className="h-full">
                <ScrollAreaViewport className="h-full">
                  <ScrollAreaContent>
                    <ItemList
                      items={direction === "rtl" ? DEMO_ITEMS_FA : DEMO_ITEMS}
                    />
                  </ScrollAreaContent>
                </ScrollAreaViewport>
                <ScrollAreaScrollbar>
                  <ScrollAreaThumb />
                </ScrollAreaScrollbar>
              </ScrollArea>
            </PreviewFrame>
          )}
        </ComponentPreview>
      </section>

      <section className="space-y-4">
        <h2 className={docsType.section}>Horizontal</h2>
        <p className={docsType.body}>
          Use{" "}
          <code className={docsType.inlineCode}>
            orientation=&quot;horizontal&quot;
          </code>{" "}
          on the scrollbar.
        </p>
        <ComponentPreview
          code={`<ScrollArea className="w-full max-w-xs rounded-2xl border">
  <ScrollAreaViewport className="w-full">
    <ScrollAreaContent>{/* tags */}</ScrollAreaContent>
  </ScrollAreaViewport>
  <ScrollAreaScrollbar orientation="horizontal">
    <ScrollAreaThumb />
  </ScrollAreaScrollbar>
</ScrollArea>`}
        >
          {(direction) => (
            <PreviewFrame>
              <ScrollArea>
                <ScrollAreaViewport className="w-full">
                  <ScrollAreaContent>
                    <TagRow
                      tags={direction === "rtl" ? DEMO_TAGS_FA : DEMO_TAGS}
                    />
                  </ScrollAreaContent>
                </ScrollAreaViewport>
                <ScrollAreaScrollbar orientation="horizontal">
                  <ScrollAreaThumb />
                </ScrollAreaScrollbar>
              </ScrollArea>
            </PreviewFrame>
          )}
        </ComponentPreview>
      </section>

      <section className="space-y-4">
        <h2 className={docsType.section}>With Scroll Fade</h2>
        <p className={docsType.body}>
          Scroll Fade is a CSS effect (
          <code className={docsType.inlineCode}>@nk/scroll-fade</code>
          ). Put it on the viewport.
        </p>
        <ComponentPreview
          code={`<ScrollArea className="h-72 w-full max-w-xs rounded-2xl border">
  <ScrollAreaViewport className="scroll-fade h-full">
    <ScrollAreaContent>{/* items */}</ScrollAreaContent>
  </ScrollAreaViewport>
  <ScrollAreaScrollbar>
    <ScrollAreaThumb />
  </ScrollAreaScrollbar>
</ScrollArea>`}
        >
          {(direction) => (
            <PreviewFrame className="h-72">
              <ScrollArea className="h-full">
                <ScrollAreaViewport className="scroll-fade h-full">
                  <ScrollAreaContent>
                    <ItemList
                      items={direction === "rtl" ? DEMO_ITEMS_FA : DEMO_ITEMS}
                    />
                  </ScrollAreaContent>
                </ScrollAreaViewport>
                <ScrollAreaScrollbar>
                  <ScrollAreaThumb />
                </ScrollAreaScrollbar>
              </ScrollArea>
            </PreviewFrame>
          )}
        </ComponentPreview>
      </section>
    </div>
  )
}

export { ScrollAreaPreviews }
