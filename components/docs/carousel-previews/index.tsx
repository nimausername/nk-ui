"use client"

import { CarouselBasicPreview } from "@/components/docs/carousel-previews/basic"
import { CarouselCountPreview } from "@/components/docs/carousel-previews/count"
import { CarouselDotsPreview } from "@/components/docs/carousel-previews/dots"
import { CarouselLoopPreview } from "@/components/docs/carousel-previews/loop"
import { CarouselPairPreview } from "@/components/docs/carousel-previews/pair"
import { CarouselSizesPreview } from "@/components/docs/carousel-previews/sizes"
import { CarouselVerticalPreview } from "@/components/docs/carousel-previews/vertical"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

/**
 * Carousel docs examples, grouped by what changes: the frame, the motion, or the controls.
 */
const CarouselPreviews = () => {
  return (
    <Tabs defaultValue="layout">
      <div className="sticky top-14 z-30 -mx-1 bg-background/80 py-2 backdrop-blur-md">
        <TabsList>
          <TabsTrigger value="layout">Layout</TabsTrigger>
          <TabsTrigger value="motion">Motion</TabsTrigger>
          <TabsTrigger value="controls">Controls</TabsTrigger>
        </TabsList>
      </div>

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
