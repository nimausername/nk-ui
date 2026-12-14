"use client"

import { CardMediaBackgroundPreview } from "@/components/docs/card-previews/media-background"
import { CardMediaCompactPreview } from "@/components/docs/card-previews/media-compact"
import { CardMediaCoverPreview } from "@/components/docs/card-previews/media-cover"
import { CardMediaHorizontalBlendPreview } from "@/components/docs/card-previews/media-horizontal-blend"
import { CardMediaHorizontalPreview } from "@/components/docs/card-previews/media-horizontal"
import { CardMediaInsetPreview } from "@/components/docs/card-previews/media-inset"
import { CardPricingPreview } from "@/components/docs/card-previews/pricing"
import { CardQuotePreview } from "@/components/docs/card-previews/quote"
import { CardStatPreview } from "@/components/docs/card-previews/stat"
import { CardStructurePreviews } from "@/components/docs/card-previews/structure"
import { DocsCategoryTabsList, DocsCategoryTabsTrigger } from "@/components/docs/docs-category-tabs"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { docsType } from "@/lib/docs-typography"

/**
 * Card docs examples — Structure by default; Product and Media one click away.
 */
const CardPreviews = () => {
  return (
    <Tabs defaultValue="structure" className="gap-8">
      <DocsCategoryTabsList>
        <DocsCategoryTabsTrigger value="structure">Structure</DocsCategoryTabsTrigger>
        <DocsCategoryTabsTrigger value="product">Product</DocsCategoryTabsTrigger>
        <DocsCategoryTabsTrigger value="media">Media</DocsCategoryTabsTrigger>
      </DocsCategoryTabsList>

      <TabsContent value="structure" className="space-y-12">
        <CardStructurePreviews />
      </TabsContent>

      <TabsContent value="product" className="space-y-12">
        <p className={docsType.body}>
          Type-led surfaces — one figure, one line, or one plan.
        </p>
        <CardStatPreview />
        <CardQuotePreview />
        <CardPricingPreview />
      </TabsContent>

      <TabsContent value="media" className="space-y-12">
        <p className={docsType.body}>
          Cover through compact. Swap the mist for your own imagery.
        </p>
        <CardMediaCoverPreview />
        <CardMediaBackgroundPreview />
        <CardMediaInsetPreview />
        <CardMediaHorizontalPreview />
        <CardMediaHorizontalBlendPreview />
        <CardMediaCompactPreview />
      </TabsContent>
    </Tabs>
  )
}

export { CardPreviews }
