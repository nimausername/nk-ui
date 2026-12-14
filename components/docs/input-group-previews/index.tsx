"use client"

import { InputGroupBlockPreview } from "@/components/docs/input-group-previews/block"
import { InputGroupInlinePreview } from "@/components/docs/input-group-previews/inline"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { DocsCategoryTabsList, DocsCategoryTabsTrigger } from "@/components/docs/docs-category-tabs"

/**
 * Input Group docs examples — addons beside the text, then a note with an action below.
 */
const InputGroupPreviews = () => {
  return (
    <Tabs defaultValue="inline">
      <DocsCategoryTabsList>
          <DocsCategoryTabsTrigger value="inline">Inline</DocsCategoryTabsTrigger>
          <DocsCategoryTabsTrigger value="block">Note</DocsCategoryTabsTrigger>
        </DocsCategoryTabsList>

      <TabsContent value="inline" className="space-y-10">
        <InputGroupInlinePreview />
      </TabsContent>

      <TabsContent value="block" className="space-y-10">
        <InputGroupBlockPreview />
      </TabsContent>
    </Tabs>
  )
}

export { InputGroupPreviews }
