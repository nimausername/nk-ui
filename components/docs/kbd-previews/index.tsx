"use client"

import { docsType } from "@/lib/docs-typography"
import { KbdButtonPreview } from "@/components/docs/kbd-previews/button"
import { KbdCommandPreview } from "@/components/docs/kbd-previews/command"
import { KbdKeysPreview } from "@/components/docs/kbd-previews/keys"
import { KbdTooltipPreview } from "@/components/docs/kbd-previews/tooltip"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { DocsCategoryTabsList, DocsCategoryTabsTrigger } from "@/components/docs/docs-category-tabs"

/**
 * Kbd docs examples — keys first, then the surfaces that host a shortcut.
 */
const KbdPreviews = () => {
  return (
    <Tabs defaultValue="keys">
      <DocsCategoryTabsList>
          <DocsCategoryTabsTrigger value="keys">Keys</DocsCategoryTabsTrigger>
          <DocsCategoryTabsTrigger value="surfaces">Surfaces</DocsCategoryTabsTrigger>
        </DocsCategoryTabsList>

      <TabsContent value="keys" className="space-y-10">
        <p className={docsType.body}>
          One keycap, a chord, and a key that holds an icon.
        </p>
        <KbdKeysPreview />
      </TabsContent>

      <TabsContent value="surfaces" className="space-y-10">
        <p className={docsType.body}>
          The same keycaps on a button, in a tooltip, and on a command row.
        </p>
        <KbdButtonPreview />
        <KbdTooltipPreview />
        <KbdCommandPreview />
      </TabsContent>
    </Tabs>
  )
}

export { KbdPreviews }
