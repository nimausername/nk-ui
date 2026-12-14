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

const slides = ["One", "Two", "Three"] as const
const slidesRtl = ["یک", "دو", "سه"] as const

/**
 * Slides stacked on the vertical axis.
 */
const CarouselVerticalPreview = () => {
  return (
    <section className="space-y-4">
      <h2 className={docsType.section}>Stacked</h2>
      <p className={docsType.body}>
        Set the carousel to vertical when slides sit one above the other.
      </p>
      <ComponentPreview
        code={`import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const slides = ["One", "Two", "Three"]

export function CarouselVertical() {
  return (
    <Carousel orientation="vertical" className="w-full max-w-sm">
      <CarouselContent className="h-40">
        {slides.map((slide) => (
          <CarouselItem key={slide}>
            <div className="flex h-full items-center justify-center rounded-lg border text-sm">
              {slide}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="top-3" />
      <CarouselNext className="bottom-3" />
    </Carousel>
  )
}`}
      >
        {(direction) => {
          const labels = direction === "rtl" ? slidesRtl : slides
          return (
            <Carousel key={direction} orientation="vertical" className="w-full max-w-sm">
              <CarouselContent className="h-40">
                {labels.map((slide) => (
                  <CarouselItem key={slide}>
                    <div className="flex h-full items-center justify-center rounded-lg border text-sm">
                      {slide}
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="top-3" />
              <CarouselNext className="bottom-3" />
            </Carousel>
          )
        }}
      </ComponentPreview>
    </section>
  )
}

export { CarouselVerticalPreview }
