"use client"

import { ArrowRight, Download, Plus, Trash2 } from "lucide-react"
import Link from "next/link"

import { ComponentPreview } from "@/components/docs/component-preview"
import { DocsComposition } from "@/components/docs/docs-composition"
import { Button } from "@/components/ui/button"
import { docsType } from "@/lib/docs-typography"
import { cn } from "@/lib/utils"

/**
 * Button docs examples — core Button variants, sizes, and composition.
 */
const ButtonPreviews = () => {
  return (
    <div className="space-y-12">
      <DocsComposition
        items={[
          {
            part: "Button",
            role: (
              <>
                Core control —{" "}
                <code className={docsType.inlineCode}>variant</code>,{" "}
                <code className={docsType.inlineCode}>size</code>,{" "}
                <code className={docsType.inlineCode}>loading</code>.
              </>
            ),
          },
          {
            part: "ProgressButton",
            role: (
              <>
                Download progress composite —{" "}
                <Link
                  href="/docs/composites/progress-button"
                  className="underline underline-offset-4"
                >
                  Progress Button
                </Link>
                .
              </>
            ),
          },
        ]}
        note={
          <>
            Icons, full width, and pill shapes compose via children or{" "}
            <code className={docsType.inlineCode}>className</code>.
          </>
        }
      />

      <section className="space-y-4">
        <div className={docsType.sectionStack}>
          <h2 className={docsType.section}>Variants</h2>
          <p className={docsType.body}>Seven looks on one surface language.</p>
        </div>
        <ComponentPreview
          code={`import { Button } from "@/components/ui/button"

export function ButtonVariants() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="soft">Soft</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="link">Link</Button>
    </div>
  )
}`}
        >
          {(direction) =>
            direction === "rtl" ? (
              <>
                <Button type="button">پیش‌فرض</Button>
                <Button type="button" variant="secondary">
                  ثانویه
                </Button>
                <Button type="button" variant="soft">
                  ملایم
                </Button>
                <Button type="button" variant="outline">
                  حاشیه‌دار
                </Button>
                <Button type="button" variant="ghost">
                  شفاف
                </Button>
                <Button type="button" variant="destructive">
                  حذف
                </Button>
                <Button type="button" variant="link">
                  پیوند
                </Button>
              </>
            ) : (
              <>
                <Button type="button">Default</Button>
                <Button type="button" variant="secondary">
                  Secondary
                </Button>
                <Button type="button" variant="soft">
                  Soft
                </Button>
                <Button type="button" variant="outline">
                  Outline
                </Button>
                <Button type="button" variant="ghost">
                  Ghost
                </Button>
                <Button type="button" variant="destructive">
                  Destructive
                </Button>
                <Button type="button" variant="link">
                  Link
                </Button>
              </>
            )
          }
        </ComponentPreview>
      </section>

      <section className="space-y-4">
        <div className={docsType.sectionStack}>
          <h2 className={docsType.section}>Sizes</h2>
          <p className={docsType.body}>
            <code className={docsType.inlineCode}>sm</code>, default,{" "}
            <code className={docsType.inlineCode}>lg</code>.
          </p>
        </div>
        <ComponentPreview
          code={`import { Button } from "@/components/ui/button"

export function ButtonSizes() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm">Small</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large</Button>
    </div>
  )
}`}
        >
          {(direction) =>
            direction === "rtl" ? (
              <>
                <Button type="button" size="sm">
                  کوچک
                </Button>
                <Button type="button" size="default">
                  پیش‌فرض
                </Button>
                <Button type="button" size="lg">
                  بزرگ
                </Button>
              </>
            ) : (
              <>
                <Button type="button" size="sm">
                  Small
                </Button>
                <Button type="button" size="default">
                  Default
                </Button>
                <Button type="button" size="lg">
                  Large
                </Button>
              </>
            )
          }
        </ComponentPreview>
      </section>

      <section className="space-y-4">
        <div className={docsType.sectionStack}>
          <h2 className={docsType.section}>Icon buttons</h2>
          <p className={docsType.body}>
            Square hit targets — always set an accessible name.
          </p>
        </div>
        <ComponentPreview
          code={`import { Download, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ButtonIcons() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="icon-sm" aria-label="Add">
        <Plus />
      </Button>
      <Button size="icon" aria-label="Add">
        <Plus />
      </Button>
      <Button size="icon-lg" aria-label="Add">
        <Plus />
      </Button>
      <Button size="icon" variant="outline" aria-label="Delete">
        <Trash2 />
      </Button>
      <Button size="icon" variant="ghost" aria-label="Download">
        <Download />
      </Button>
    </div>
  )
}`}
        >
          <Button type="button" size="icon-sm" aria-label="Add">
            <Plus />
          </Button>
          <Button type="button" size="icon" aria-label="Add">
            <Plus />
          </Button>
          <Button type="button" size="icon-lg" aria-label="Add">
            <Plus />
          </Button>
          <Button type="button" size="icon" variant="outline" aria-label="Delete">
            <Trash2 />
          </Button>
          <Button type="button" size="icon" variant="ghost" aria-label="Download">
            <Download />
          </Button>
        </ComponentPreview>
      </section>

      <section className="space-y-4">
        <div className={docsType.sectionStack}>
          <h2 className={docsType.section}>With icons</h2>
          <p className={docsType.body}>Lead or trail an icon beside the label.</p>
        </div>
        <ComponentPreview
          code={`import { ArrowRight, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ButtonWithIcons() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button>
        Continue
        <ArrowRight />
      </Button>
      <Button variant="outline">
        <Download />
        Download
      </Button>
    </div>
  )
}`}
        >
          {(direction) =>
            direction === "rtl" ? (
              <>
                <Button type="button">
                  ادامه
                  <ArrowRight className="rotate-180" aria-hidden="true" />
                </Button>
                <Button type="button" variant="outline">
                  <Download aria-hidden="true" />
                  دانلود
                </Button>
              </>
            ) : (
              <>
                <Button type="button">
                  Continue
                  <ArrowRight aria-hidden="true" />
                </Button>
                <Button type="button" variant="outline">
                  <Download aria-hidden="true" />
                  Download
                </Button>
              </>
            )
          }
        </ComponentPreview>
      </section>

      <section className="space-y-4">
        <div className={docsType.sectionStack}>
          <h2 className={docsType.section}>Loading</h2>
          <p className={docsType.body}>
            Set <code className={docsType.inlineCode}>loading</code> — optional{" "}
            <code className={docsType.inlineCode}>loadingLabel</code>.
          </p>
        </div>
        <ComponentPreview
          code={`import { Button } from "@/components/ui/button"

export function ButtonLoading() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button loading>Saving</Button>
      <Button variant="outline" loading loadingLabel="Please wait">
        Submit
      </Button>
    </div>
  )
}`}
        >
          {(direction) =>
            direction === "rtl" ? (
              <>
                <Button type="button" loading>
                  در حال ذخیره
                </Button>
                <Button type="button" variant="outline" loading loadingLabel="لطفا صبر کنید">
                  ارسال
                </Button>
              </>
            ) : (
              <>
                <Button type="button" loading>
                  Saving
                </Button>
                <Button type="button" variant="outline" loading loadingLabel="Please wait">
                  Submit
                </Button>
              </>
            )
          }
        </ComponentPreview>
      </section>

      <section className="space-y-4">
        <div className={docsType.sectionStack}>
          <h2 className={docsType.section}>Full width &amp; pill</h2>
          <p className={docsType.body}>
            Layout via <code className={docsType.inlineCode}>className</code> — not
            extra variants.
          </p>
        </div>
        <ComponentPreview
          className="w-full"
          code={`import { Button } from "@/components/ui/button"

export function ButtonLayout() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Button className="w-full">Full width</Button>
      <Button variant="outline" className="w-full rounded-full">
        Pill
      </Button>
    </div>
  )
}`}
        >
          {(direction) => (
            <div className="flex w-full max-w-sm flex-col gap-3">
              <Button type="button" className="w-full">
                {direction === "rtl" ? "تمام‌عرض" : "Full width"}
              </Button>
              <Button type="button" variant="outline" className={cn("w-full rounded-full")}>
                {direction === "rtl" ? "قرصی" : "Pill"}
              </Button>
            </div>
          )}
        </ComponentPreview>
      </section>

      <section className="space-y-4">
        <div className={docsType.sectionStack}>
          <h2 className={docsType.section}>Disabled</h2>
          <p className={docsType.body}>
            Native <code className={docsType.inlineCode}>disabled</code> — works
            across variants.
          </p>
        </div>
        <ComponentPreview
          code={`import { Button } from "@/components/ui/button"

export function ButtonDisabled() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button disabled>Disabled</Button>
      <Button variant="outline" disabled>
        Disabled
      </Button>
    </div>
  )
}`}
        >
          {(direction) => (
            <>
              <Button type="button" disabled>
                {direction === "rtl" ? "غیرفعال" : "Disabled"}
              </Button>
              <Button type="button" variant="outline" disabled>
                {direction === "rtl" ? "غیرفعال" : "Disabled"}
              </Button>
            </>
          )}
        </ComponentPreview>
      </section>
    </div>
  )
}

export { ButtonPreviews }
