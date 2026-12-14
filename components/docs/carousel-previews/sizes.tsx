"use client"

import { docsType } from "@/lib/docs-typography"
import { ComponentPreview } from "@/components/docs/component-preview"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const slides = ["One", "Two", "Three", "Four", "Five"] as const
const slidesRtl = ["یک", "دو", "سه", "چهار", "پنج"] as const

/**
 * Several slides visible, aligned to the start.
 */
const CarouselSizesPreview = () => {
  return (
    <section className="space-y-4">
      <h2 className={docsType.section}>Several at once</h2>
      <p className={docsType.body}>
        Give each slide a smaller basis so the next one peeks in.
      </p>
      <ComponentPreview
        code={`import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const slides = ["One", "Two", "Three", "Four", "Five"]

export function CarouselSizes() {
  return (
    <Carousel opts={{ align: "start" }} className="w-full max-w-sm">
      <CarouselContent>
        {slides.map((slide) => (
          <CarouselItem key={slide} className="basis-1/2">
            <div className="flex h-32 items-center justify-center rounded-lg border text-sm">
              {slide}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="start-3" />
      <CarouselNext className="end-3" />
    </Carousel>
  )
}`}
      >
        {(direction) => {
          const labels = direction === "rtl" ? slidesRtl : slides
          return (
            <Carousel key={direction} opts={{ align: "start" }} className="w-full max-w-sm">
              <CarouselContent>
                {labels.map((slide) => (
                  <CarouselItem key={slide} className="basis-1/2">
                    <div className="flex h-32 items-center justify-center rounded-lg border text-sm">
                      {slide}
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="start-3" />
              <CarouselNext className="end-3" />
            </Carousel>
          )
        }}
      </ComponentPreview>
    </section>
  )
}

export { CarouselSizesPreview }
