"use client"

import { CarouselBasicPreview } from "@/components/docs/carousel-previews/basic"
import { CarouselCountPreview } from "@/components/docs/carousel-previews/count"
import { CarouselDotsPreview } from "@/components/docs/carousel-previews/dots"
import { CarouselLoopPreview } from "@/components/docs/carousel-previews/loop"
import { CarouselPairPreview } from "@/components/docs/carousel-previews/pair"
import { CarouselSizesPreview } from "@/components/docs/carousel-previews/sizes"
import { CarouselVerticalPreview } from "@/components/docs/carousel-previews/vertical"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { DocsCategoryTabsList, DocsCategoryTabsTrigger } from "@/components/docs/docs-category-tabs"

/**
 * Carousel docs examples, grouped by what changes: the frame, the motion, or the controls.
 */
const CarouselPreviews = () => {
  return (
    <Tabs defaultValue="layout">
      <DocsCategoryTabsList>
          <DocsCategoryTabsTrigger value="layout">Layout</DocsCategoryTabsTrigger>
          <DocsCategoryTabsTrigger value="motion">Motion</DocsCategoryTabsTrigger>
          <DocsCategoryTabsTrigger value="controls">Controls</DocsCategoryTabsTrigger>
        </DocsCategoryTabsList>

      <TabsContent value="layout" className="space-y-10">
        <CarouselBasicPreview />
        <CarouselSizesPreview />
        <CarouselVerticalPreview />
      </TabsContent>

      <TabsContent value="motion" className="space-y-10">
        <CarouselLoopPreview />
        <CarouselPairPreview />
      </TabsContent>

      <TabsContent value="controls" className="space-y-10">
        <CarouselCountPreview />
        <CarouselDotsPreview />
      </TabsContent>
    </Tabs>
  )
}

export { CarouselPreviews }
