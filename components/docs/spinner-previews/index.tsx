"use client"

import { docsType } from "@/lib/docs-typography"
import Link from "next/link"

import { DocsComposition } from "@/components/docs/docs-composition"
import { SpinnerBadgesPreview } from "@/components/docs/spinner-previews/badges"
import { SpinnerButtonsPreview } from "@/components/docs/spinner-previews/buttons"
import { SpinnerCenteredPreview } from "@/components/docs/spinner-previews/centered"
import { SpinnerColorsPreview } from "@/components/docs/spinner-previews/colors"
import { SpinnerDefaultPreview } from "@/components/docs/spinner-previews/default"
import { SpinnerEmptyPreview } from "@/components/docs/spinner-previews/empty"
import { SpinnerIconsPreview } from "@/components/docs/spinner-previews/icons"
import { SpinnerInlinePreview } from "@/components/docs/spinner-previews/inline"
import { SpinnerInputPreview } from "@/components/docs/spinner-previews/input"
import { SpinnerOverlayPreview } from "@/components/docs/spinner-previews/overlay"
import { SpinnerSizesPreview } from "@/components/docs/spinner-previews/sizes"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { DocsCategoryTabsList, DocsCategoryTabsTrigger } from "@/components/docs/docs-category-tabs"

/**
 * Spinner docs examples — one category at a time so the page stays scannable.
 * Mark is the default; Compose and Surfaces stay one click away.
 */
const SpinnerPreviews = () => {
  return (
    <Tabs defaultValue="mark">
      <DocsCategoryTabsList>
          <DocsCategoryTabsTrigger value="mark">Mark</DocsCategoryTabsTrigger>
          <DocsCategoryTabsTrigger value="compose">Compose</DocsCategoryTabsTrigger>
          <DocsCategoryTabsTrigger value="surfaces">Surfaces</DocsCategoryTabsTrigger>
        </DocsCategoryTabsList>

      <TabsContent value="mark" className="space-y-10">
        <DocsComposition
          items={[
            {
              part: "Spinner",
              role: "One mark — glyph, size, and color are props or classes, not variants.",
            },
          ]}
          note={
            <>
              Known-shape placeholders belong on{" "}
              <Link
                href="/docs/components/skeleton"
                className="underline underline-offset-4 hover:text-foreground"
              >
                Skeleton
              </Link>
              .
            </>
          }
        />
        <SpinnerDefaultPreview />
        <SpinnerIconsPreview />
        <SpinnerSizesPreview />
        <SpinnerColorsPreview />
      </TabsContent>

      <TabsContent value="compose" className="space-y-10">
        <p className={docsType.body}>
          The same mark next to copy, inside buttons, badges, and a field.
        </p>
        <SpinnerInlinePreview />
        <SpinnerButtonsPreview />
        <SpinnerBadgesPreview />
        <SpinnerInputPreview />
      </TabsContent>

      <TabsContent value="surfaces" className="space-y-10">
        <p className={docsType.body}>
          Empty, overlays, and a centered first-load panel.
        </p>
        <SpinnerEmptyPreview />
        <SpinnerOverlayPreview />
        <SpinnerCenteredPreview />
      </TabsContent>
    </Tabs>
  )
}

export { SpinnerPreviews }
