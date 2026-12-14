"use client"

import { docsType } from "@/lib/docs-typography"
import { ComponentPreview } from "@/components/docs/component-preview"
import { useCarouselSelection } from "@/components/docs/carousel-previews/use-carousel-selection"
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
 * Live slide index under the frame.
 */
const CarouselCountDemo = ({ labels }: { readonly labels: readonly string[] }) => {
  const { setApi, current, count } = useCarouselSelection()

  return (
    <div className="w-full max-w-sm space-y-3">
      <Carousel setApi={setApi}>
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
      <p className="min-h-5 text-center text-sm text-muted-foreground" aria-live="polite">
        {count > 0 ? current + 1 + " / " + count : null}
      </p>
    </div>
  )
}

/**
 * The number under the carousel is the current slide.
 */
const CarouselCountPreview = () => {
  return (
    <section className="space-y-4">
      <h2 className={docsType.section}>Slide count</h2>
      <p className={docsType.body}>
        Read the current slide from the carousel and show it underneath.
      </p>
      <ComponentPreview
        code={`"use client"

import { useEffect, useState } from "react"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"

const slides = ["One", "Two", "Three", "Four", "Five"]

export function CarouselCount() {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!api) return
    const notify = () => {
      setCurrent(api.selectedScrollSnap())
      setCount(api.scrollSnapList().length)
    }
    api.on("select", notify)
    api.on("reInit", notify)
    const frame = requestAnimationFrame(notify)
    return () => {
      cancelAnimationFrame(frame)
      api.off("select", notify)
      api.off("reInit", notify)
    }
  }, [api])

  return (
    <div className="w-full max-w-sm space-y-3">
      <Carousel setApi={setApi}>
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
      <p className="min-h-5 text-center text-sm text-muted-foreground" aria-live="polite">
        {count > 0 ? current + 1 + " / " + count : null}
      </p>
    </div>
  )
}`}
      >
        {(direction) => (
          <CarouselCountDemo
            key={direction}
            labels={direction === "rtl" ? slidesRtl : slides}
          />
        )}
      </ComponentPreview>
    </section>
  )
}

export { CarouselCountPreview }
