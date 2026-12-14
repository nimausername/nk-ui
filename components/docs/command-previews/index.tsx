"use client"

import { docsType } from "@/lib/docs-typography"
import { CommandAnatomyPreview } from "@/components/docs/command-previews/anatomy"
import { CommandControlledPreview } from "@/components/docs/command-previews/controlled"
import { CommandDescriptionsPreview } from "@/components/docs/command-previews/descriptions"
import { CommandDestructivePreview } from "@/components/docs/command-previews/destructive"
import { CommandDisabledPreview } from "@/components/docs/command-previews/disabled"
import { CommandEmptyPreview } from "@/components/docs/command-previews/empty"
import { CommandGroupsPreview } from "@/components/docs/command-previews/groups"
import { CommandInlinePreview } from "@/components/docs/command-previews/inline"
import { CommandInPopoverPreview } from "@/components/docs/command-previews/in-popover"
import { CommandKeywordsPreview } from "@/components/docs/command-previews/keywords"
import { CommandLoadingPreview } from "@/components/docs/command-previews/loading"
import { CommandPalettePreview } from "@/components/docs/command-previews/palette"
import { CommandScrollablePreview } from "@/components/docs/command-previews/scrollable"
import { CommandShortcutsPreview } from "@/components/docs/command-previews/shortcuts"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { DocsCategoryTabsList, DocsCategoryTabsTrigger } from "@/components/docs/docs-category-tabs"

/**
 * Command docs examples — one category at a time so the page stays scannable.
 * Palette is the default; Patterns and Composition stay one click away.
 */
const CommandPreviews = () => {
  return (
    <Tabs defaultValue="palette">
      <DocsCategoryTabsList>
          <DocsCategoryTabsTrigger value="palette">Palette</DocsCategoryTabsTrigger>
          <DocsCategoryTabsTrigger value="patterns">Patterns</DocsCategoryTabsTrigger>
          <DocsCategoryTabsTrigger value="composition">Composition</DocsCategoryTabsTrigger>
        </DocsCategoryTabsList>

      <TabsContent value="palette" className="space-y-10">
        <p className={docsType.body}>
          Everyday palettes — anatomy, ⌘K dialog, shortcuts, and grouped icons.
        </p>
        <CommandAnatomyPreview />
        <CommandPalettePreview />
        <CommandShortcutsPreview />
        <CommandGroupsPreview />
      </TabsContent>

      <TabsContent value="patterns" className="space-y-10">
        <p className={docsType.body}>
          Filter and state patterns — scrollable lists, disabled rows,
          keywords, empty, loading, and controlled highlight.
        </p>
        <CommandScrollablePreview />
        <CommandDisabledPreview />
        <CommandKeywordsPreview />
        <CommandEmptyPreview />
        <CommandLoadingPreview />
        <CommandControlledPreview />
      </TabsContent>

      <TabsContent value="composition" className="space-y-10">
        <p className={docsType.body}>
          How Command composes with other surfaces — Popover pickers,
          descriptions, destructive actions, and inline embeds.
        </p>
        <CommandInPopoverPreview />
        <CommandDescriptionsPreview />
        <CommandDestructivePreview />
        <CommandInlinePreview />
      </TabsContent>
    </Tabs>
  )
}

export { CommandPreviews }
