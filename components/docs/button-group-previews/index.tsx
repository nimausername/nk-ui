"use client"

import { ButtonGroupBasicPreview } from "@/components/docs/button-group-previews/basic"
import { ButtonGroupComposePreview } from "@/components/docs/button-group-previews/compose"
import { ButtonGroupStackPreview } from "@/components/docs/button-group-previews/stack"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { DocsCategoryTabsList, DocsCategoryTabsTrigger } from "@/components/docs/docs-category-tabs"

/**
 * Button Group docs examples — a joined row first, then stacks and compositions.
 */
const ButtonGroupPreviews = () => {
  return (
    <Tabs defaultValue="row">
      <DocsCategoryTabsList>
          <DocsCategoryTabsTrigger value="row">Row</DocsCategoryTabsTrigger>
          <DocsCategoryTabsTrigger value="stack">Stack</DocsCategoryTabsTrigger>
          <DocsCategoryTabsTrigger value="compose">Compose</DocsCategoryTabsTrigger>
        </DocsCategoryTabsList>

      <TabsContent value="row" className="space-y-10">
        <ButtonGroupBasicPreview />
      </TabsContent>

      <TabsContent value="stack" className="space-y-10">
        <ButtonGroupStackPreview />
      </TabsContent>

      <TabsContent value="compose" className="space-y-10">
        <ButtonGroupComposePreview />
      </TabsContent>
    </Tabs>
  )
}

export { ButtonGroupPreviews }
