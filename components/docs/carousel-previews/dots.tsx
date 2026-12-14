"use client"

import { docsType } from "@/lib/docs-typography"
import { ComponentPreview } from "@/components/docs/component-preview"
import { useCarouselSelection } from "@/components/docs/carousel-previews/use-carousel-selection"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { cn } from "@/lib/utils"

const slides = ["One", "Two", "Three", "Four", "Five"] as const
const slidesRtl = ["یک", "دو", "سه", "چهار", "پنج"] as const

/**
 * Dot buttons that jump to a slide.
 */
const CarouselDotsDemo = ({ labels }: { readonly labels: readonly string[] }) => {
  const { api, setApi, current, count } = useCarouselSelection()

  return (
    <div className="w-full max-w-sm space-y-2">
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
      <div className="flex justify-center" role="group" aria-label="Choose a slide">
        {Array.from({ length: count }, (_, index) => (
          <Button
            key={index}
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={`Slide ${index + 1}`}
            aria-current={index === current ? "true" : undefined}
            onClick={() => api?.scrollTo(index)}
          >
            <span
              aria-hidden="true"
              className={cn(
                "size-2 rounded-full",
                index === current ? "bg-foreground" : "bg-muted-foreground/40"
              )}
            />
          </Button>
        ))}
      </div>
    </div>
  )
}

/**
 * Dots under the frame. The current dot is filled.
 */
const CarouselDotsPreview = () => {
  return (
    <section className="space-y-4">
      <h2 className={docsType.section}>Dots</h2>
      <p className={docsType.body}>
        Each dot jumps straight to that slide.
      </p>
      <ComponentPreview
        code={`"use client"

import { useEffect, useState } from "react"

import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import { cn } from "@/lib/utils"

const slides = ["One", "Two", "Three", "Four", "Five"]

export function CarouselDots() {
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
    <div className="w-full max-w-sm space-y-2">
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
      <div className="flex justify-center" role="group" aria-label="Choose a slide">
        {Array.from({ length: count }, (_, index) => (
          <Button
            key={index}
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={\`Slide \${index + 1}\`}
            aria-current={index === current ? "true" : undefined}
            onClick={() => api?.scrollTo(index)}
          >
            <span
              aria-hidden="true"
              className={cn(
                "size-2 rounded-full",
                index === current ? "bg-foreground" : "bg-muted-foreground/40"
              )}
            />
          </Button>
        ))}
      </div>
    </div>
  )
}`}
      >
        {(direction) => (
          <CarouselDotsDemo
            key={direction}
            labels={direction === "rtl" ? slidesRtl : slides}
          />
        )}
      </ComponentPreview>
    </section>
  )
}

export { CarouselDotsPreview }
