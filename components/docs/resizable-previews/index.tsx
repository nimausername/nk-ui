"use client"

import { ResizableHorizontalPreview } from "@/components/docs/resizable-previews/horizontal"
import { ResizableNestedPreview } from "@/components/docs/resizable-previews/nested"
import { ResizableVerticalPreview } from "@/components/docs/resizable-previews/vertical"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { DocsCategoryTabsList, DocsCategoryTabsTrigger } from "@/components/docs/docs-category-tabs"

/**
 * Resizable docs examples — a row, a stack, then a nested layout.
 */
const ResizablePreviews = () => {
  return (
    <Tabs defaultValue="horizontal">
      <DocsCategoryTabsList>
          <DocsCategoryTabsTrigger value="horizontal">Side by side</DocsCategoryTabsTrigger>
          <DocsCategoryTabsTrigger value="vertical">Stacked</DocsCategoryTabsTrigger>
          <DocsCategoryTabsTrigger value="nested">Nested</DocsCategoryTabsTrigger>
        </DocsCategoryTabsList>

      <TabsContent value="horizontal" className="space-y-10">
        <ResizableHorizontalPreview />
      </TabsContent>

      <TabsContent value="vertical" className="space-y-10">
        <ResizableVerticalPreview />
      </TabsContent>

      <TabsContent value="nested" className="space-y-10">
        <ResizableNestedPreview />
      </TabsContent>
    </Tabs>
  )
}

export { ResizablePreviews }
