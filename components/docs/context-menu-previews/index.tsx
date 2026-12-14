"use client"

import { docsType } from "@/lib/docs-typography"
import { ContextMenuBasicPreview } from "@/components/docs/context-menu-previews/basic"
import { ContextMenuCheckboxesPreview } from "@/components/docs/context-menu-previews/checkboxes"
import { ContextMenuComplexPreview } from "@/components/docs/context-menu-previews/complex"
import { ContextMenuControlledPreview } from "@/components/docs/context-menu-previews/controlled"
import { ContextMenuLinksInsetPreview } from "@/components/docs/context-menu-previews/links-inset"
import { ContextMenuNestedSubmenusPreview } from "@/components/docs/context-menu-previews/nested-submenus"
import { ContextMenuOnCardPreview } from "@/components/docs/context-menu-previews/on-card"
import { ContextMenuRadiosPreview } from "@/components/docs/context-menu-previews/radios"
import { ContextMenuShortcutsPreview } from "@/components/docs/context-menu-previews/shortcuts"
import { ContextMenuSubmenuPreview } from "@/components/docs/context-menu-previews/submenu"
import { ContextMenuWithDropdownPreview } from "@/components/docs/context-menu-previews/with-dropdown"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { DocsCategoryTabsList, DocsCategoryTabsTrigger } from "@/components/docs/docs-category-tabs"

/**
 * Context Menu docs examples — one category at a time so the page stays scannable.
 * Actions is the default; Selection, Nested, and Patterns stay one click away.
 */
const ContextMenuPreviews = () => {
  return (
    <Tabs defaultValue="actions">
      <DocsCategoryTabsList>
          <DocsCategoryTabsTrigger value="actions">Actions</DocsCategoryTabsTrigger>
          <DocsCategoryTabsTrigger value="selection">Selection</DocsCategoryTabsTrigger>
          <DocsCategoryTabsTrigger value="nested">Nested</DocsCategoryTabsTrigger>
          <DocsCategoryTabsTrigger value="patterns">Patterns</DocsCategoryTabsTrigger>
        </DocsCategoryTabsList>

      <TabsContent value="actions" className="space-y-10">
        <p className={docsType.body}>
          Everyday right-click menus — basic rows, icons, shortcuts, and links.
        </p>
        <ContextMenuBasicPreview />
        <ContextMenuShortcutsPreview />
        <ContextMenuLinksInsetPreview />
      </TabsContent>

      <TabsContent value="selection" className="space-y-10">
        <p className={docsType.body}>
          Toggleable rows — checkboxes and radios.
        </p>
        <ContextMenuCheckboxesPreview />
        <ContextMenuRadiosPreview />
      </TabsContent>

      <TabsContent value="nested" className="space-y-10">
        <p className={docsType.body}>
          Nested surfaces — submenus, multi-level nesting, and dense compositions.
        </p>
        <ContextMenuSubmenuPreview />
        <ContextMenuNestedSubmenusPreview />
        <ContextMenuComplexPreview />
      </TabsContent>

      <TabsContent value="patterns" className="space-y-10">
        <p className={docsType.body}>
          Product surfaces — controlled open, card media, and paired Dropdown Menu.
        </p>
        <ContextMenuControlledPreview />
        <ContextMenuOnCardPreview />
        <ContextMenuWithDropdownPreview />
      </TabsContent>
    </Tabs>
  )
}

export { ContextMenuPreviews }
