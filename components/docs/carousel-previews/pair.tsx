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

const slides = ["One", "Two", "Three", "Four", "Five", "Six"] as const
const slidesRtl = ["یک", "دو", "سه", "چهار", "پنج", "شش"] as const

/**
 * Next and previous move two slides, matching a row that shows a pair.
 */
const CarouselPairPreview = () => {
  return (
    <section className="space-y-4">
      <h2 className={docsType.section}>A pair at a time</h2>
      <p className={docsType.body}>
        Two slides stay in view. Next moves to the next pair.
      </p>
      <ComponentPreview
        code={`import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const slides = ["One", "Two", "Three", "Four", "Five", "Six"]

export function CarouselPage() {
  return (
    <Carousel
      opts={{ align: "start", slidesToScroll: 2 }}
      className="w-full max-w-sm"
    >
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
            <Carousel
              key={direction}
              opts={{ align: "start", slidesToScroll: 2 }}
              className="w-full max-w-sm"
            >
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

export { CarouselPairPreview }
