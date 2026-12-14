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
 * Previous and next stay available. The last slide returns to the first.
 */
const CarouselLoopPreview = () => {
  return (
    <section className="space-y-4">
      <h2 className={docsType.section}>Loop</h2>
      <p className={docsType.body}>
        Next keeps going. After the last slide, it returns to the first.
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

export function CarouselLoop() {
  return (
    <Carousel opts={{ loop: true }} className="w-full max-w-sm">
      <CarouselContent>
        {slides.map((slide) => (
          <CarouselItem key={slide}>
            <div className="flex h-40 items-center justify-center rounded-lg border text-sm">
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
            <Carousel key={direction} opts={{ loop: true }} className="w-full max-w-sm">
              <CarouselContent>
                {labels.map((slide) => (
                  <CarouselItem key={slide}>
                    <div className="flex h-40 items-center justify-center rounded-lg border text-sm">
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

export { CarouselLoopPreview }
