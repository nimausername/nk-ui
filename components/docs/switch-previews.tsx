"use client"

import { docsType } from "@/lib/docs-typography"
import { ComponentPreview } from "@/components/docs/component-preview"
import { DocsComposition } from "@/components/docs/docs-composition"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Switch, SwitchThumb } from "@/components/ui/switch"

/**
 * Switch docs examples — basic, Field, disabled.
 */
const SwitchPreviews = () => {
  return (
    <div className="space-y-12">
      <DocsComposition
        items={[
          {
            part: "Switch",
            role: (
              <>
                Root —{" "}
                <code className={docsType.inlineCode}>checked</code> /{" "}
                <code className={docsType.inlineCode}>defaultChecked</code>.
              </>
            ),
          },
          {
            part: "SwitchThumb",
            role: "Sliding thumb with mid-travel stretch morph (RTL-aware).",
          },
        ]}
      />

      <section className="space-y-4">
        <h2 className={docsType.section}>Basic</h2>
        <p className={docsType.body}>
          Toggle to see the thumb morph — it stretches mid-travel, then settles.
        </p>
        <ComponentPreview
          className="w-full"
          code={`import { Switch, SwitchThumb } from "@/components/ui/switch"

export function SwitchBasic() {
  return (
    <label className="flex items-center gap-2 text-sm">
      <Switch defaultChecked>
        <SwitchThumb />
      </Switch>
      Airplane mode
    </label>
  )
}`}
        >
          {(direction) => (
            <label className="flex items-center gap-2 text-sm">
              <Switch defaultChecked>
                <SwitchThumb />
              </Switch>
              {direction === "rtl" ? "حالت هواپیما" : "Airplane mode"}
            </label>
          )}
        </ComponentPreview>
      </section>

      <section className="space-y-4">
        <h2 className={docsType.section}>With Field</h2>
        <ComponentPreview
          className="w-full"
          code={`import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Switch, SwitchThumb } from "@/components/ui/switch"

export function SwitchWithField() {
  return (
    <Field
      name="marketing"
      className="max-w-sm flex-row items-start justify-between gap-4"
    >
      <div className="space-y-1">
        <FieldLabel>Marketing emails</FieldLabel>
        <FieldDescription>Receive occasional product news.</FieldDescription>
      </div>
      <Switch>
        <SwitchThumb />
      </Switch>
    </Field>
  )
}`}
        >
          {(direction) => (
            <Field
              name="marketing"
              className="max-w-sm flex-row items-start justify-between gap-4"
            >
              <div className="space-y-1">
                <FieldLabel>
                  {direction === "rtl" ? "ایمیل‌های بازاریابی" : "Marketing emails"}
                </FieldLabel>
                <FieldDescription>
                  {direction === "rtl"
                    ? "گاه‌به‌گاه اخبار محصول را دریافت کنید."
                    : "Receive occasional product news."}
                </FieldDescription>
              </div>
              <Switch>
                <SwitchThumb />
              </Switch>
            </Field>
          )}
        </ComponentPreview>
      </section>

      <section className="space-y-4">
        <h2 className={docsType.section}>Disabled</h2>
        <ComponentPreview
          className="w-full"
          code={`import { Switch, SwitchThumb } from "@/components/ui/switch"

export function SwitchDisabled() {
  return (
    <label className="flex items-center gap-2 text-sm">
      <Switch disabled defaultChecked>
        <SwitchThumb />
      </Switch>
      Always on
    </label>
  )
}`}
        >
          {(direction) => (
            <label className="flex items-center gap-2 text-sm">
              <Switch disabled defaultChecked>
                <SwitchThumb />
              </Switch>
              {direction === "rtl" ? "همیشه روشن" : "Always on"}
            </label>
          )}
        </ComponentPreview>
      </section>
    </div>
  )
}

export { SwitchPreviews }
