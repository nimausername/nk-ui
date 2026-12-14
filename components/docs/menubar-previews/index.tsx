"use client"

import { docsType } from "@/lib/docs-typography"
import { MenubarAnatomyPreview } from "@/components/docs/menubar-previews/anatomy"
import { MenubarCheckboxesPreview } from "@/components/docs/menubar-previews/checkboxes"
import { MenubarControlledPreview } from "@/components/docs/menubar-previews/controlled"
import { MenubarDisabledPreview } from "@/components/docs/menubar-previews/disabled"
import { MenubarIconsPreview } from "@/components/docs/menubar-previews/icons"
import { MenubarRadiosPreview } from "@/components/docs/menubar-previews/radios"
import { MenubarRegistryStudioPreview } from "@/components/docs/menubar-previews/registry-studio"
import { MenubarRootOptionsPreview } from "@/components/docs/menubar-previews/root-options"
import { MenubarSubmenusPreview } from "@/components/docs/menubar-previews/submenus"
import { MenubarVerticalPreview } from "@/components/docs/menubar-previews/vertical"
import { MenubarWorkspacePreview } from "@/components/docs/menubar-previews/workspace"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { DocsCategoryTabsList, DocsCategoryTabsTrigger } from "@/components/docs/docs-category-tabs"

/**
 * Menubar docs examples — API coverage (shadcn-aligned) plus nk product patterns.
 * Preview is the default; Selection, Nested, Patterns, and Advanced stay one click away.
 */
const MenubarPreviews = () => {
  return (
    <Tabs defaultValue="preview">
      <DocsCategoryTabsList>
          <DocsCategoryTabsTrigger value="preview">Preview</DocsCategoryTabsTrigger>
          <DocsCategoryTabsTrigger value="selection">Selection</DocsCategoryTabsTrigger>
          <DocsCategoryTabsTrigger value="nested">Nested</DocsCategoryTabsTrigger>
          <DocsCategoryTabsTrigger value="patterns">Patterns</DocsCategoryTabsTrigger>
          <DocsCategoryTabsTrigger value="advanced">Advanced</DocsCategoryTabsTrigger>
        </DocsCategoryTabsList>

      <TabsContent value="preview" className="space-y-10">
        <p className={docsType.body}>
          Start here — basic menu, a full workspace bar, and icon-led rows.
        </p>
        <MenubarAnatomyPreview />
        <MenubarWorkspacePreview />
        <MenubarIconsPreview />
      </TabsContent>

      <TabsContent value="selection" className="space-y-10">
        <p className={docsType.body}>
          Toggleable rows — checkboxes and radios (same surface as shadcn docs).
        </p>
        <MenubarCheckboxesPreview />
        <MenubarRadiosPreview />
      </TabsContent>

      <TabsContent value="nested" className="space-y-10">
        <p className={docsType.body}>
          Nested flyouts — Export / Insert style submenus.
        </p>
        <MenubarSubmenusPreview />
      </TabsContent>

      <TabsContent value="patterns" className="space-y-10">
        <p className={docsType.body}>
          nk product usage — registry studio chrome with links and publish
          toggles.
        </p>
        <MenubarRegistryStudioPreview />
      </TabsContent>

      <TabsContent value="advanced" className="space-y-10">
        <p className={docsType.body}>
          Root props — vertical orientation, disabled bar, controlled open, and
          modal / loopFocus.
        </p>
        <MenubarVerticalPreview />
        <MenubarDisabledPreview />
        <MenubarControlledPreview />
        <MenubarRootOptionsPreview />
      </TabsContent>
    </Tabs>
  )
}

export { MenubarPreviews }
