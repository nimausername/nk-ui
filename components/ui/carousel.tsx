"use client"

import useEmblaCarousel, { type UseEmblaCarouselType } from "embla-carousel-react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import {
  createContext,
  use,
  useCallback,
  useEffect,
  useState,
  type ComponentProps,
  type KeyboardEvent,
} from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type CarouselApi = UseEmblaCarouselType[1]
type CarouselOptions = Parameters<typeof useEmblaCarousel>[0]
type CarouselPlugin = Parameters<typeof useEmblaCarousel>[1]
type CarouselOrientation = "horizontal" | "vertical"
type ReadingDirection = "ltr" | "rtl"

/**
 * Props for the carousel root.
 */
type CarouselProps = ComponentProps<"div"> & {
  /** Embla options. `axis` and `direction` are set from `orientation` and writing direction. */
  readonly opts?: CarouselOptions
  /** Embla plugins. */
  readonly plugins?: CarouselPlugin
  /** Slide along x, or stack slides on y. */
  readonly orientation?: CarouselOrientation
  /** Receives the Embla API after init. */
  readonly setApi?: (api: CarouselApi) => void
}

type CarouselContextValue = {
  readonly carouselRef: UseEmblaCarouselType[0]
  readonly api: CarouselApi
  readonly orientation: CarouselOrientation
  readonly direction: ReadingDirection
  readonly scrollPrev: () => void
  readonly scrollNext: () => void
  readonly canScrollPrev: boolean
  readonly canScrollNext: boolean
}

const CarouselContext = createContext<CarouselContextValue | null>(null)

/**
 * Read carousel state. Throws when used outside `Carousel`.
 */
const useCarousel = () => {
  const context = use(CarouselContext)
  if (!context) {
    throw new Error("useCarousel must be used within Carousel")
  }
  return context
}

/**
 * A sliding set of items with previous and next controls.
 *
 * Horizontal carousels follow writing direction: the previous control stays at the start in RTL.
 */
const Carousel = ({
  orientation = "horizontal",
  opts,
  plugins,
  setApi,
  className,
  children,
  onKeyDown,
  ...props
}: CarouselProps) => {
  const [root, setRoot] = useState<HTMLDivElement | null>(null)
  const [direction, setDirection] = useState<ReadingDirection>("ltr")
  const [carouselRef, api] = useEmblaCarousel(
    {
      ...opts,
      axis: orientation === "horizontal" ? "x" : "y",
      direction:
        opts?.direction ?? (orientation === "horizontal" ? direction : "ltr"),
    },
    plugins
  )
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)

  useEffect(() => {
    if (!root) {
      return
    }
    const readDirection = () => {
      const next = getComputedStyle(root).direction === "rtl" ? "rtl" : "ltr"
      setDirection((current) => (current === next ? current : next))
    }
    readDirection()
    const observer = new MutationObserver(readDirection)
    let node: HTMLElement | null = root
    while (node) {
      observer.observe(node, { attributes: true, attributeFilter: ["dir"] })
      node = node.parentElement
    }
    return () => observer.disconnect()
  }, [root])

  const onSelect = useCallback((nextApi: CarouselApi) => {
    if (!nextApi) {
      return
    }
    setCanScrollPrev(nextApi.canScrollPrev())
    setCanScrollNext(nextApi.canScrollNext())
  }, [])

  const scrollPrev = useCallback(() => {
    api?.scrollPrev()
  }, [api])

  const scrollNext = useCallback(() => {
    api?.scrollNext()
  }, [api])

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event)
    if (event.defaultPrevented) {
      return
    }
    const horizontal = orientation === "horizontal"
    const rtl = horizontal && direction === "rtl"
    const previousKey = horizontal ? (rtl ? "ArrowRight" : "ArrowLeft") : "ArrowUp"
    const nextKey = horizontal ? (rtl ? "ArrowLeft" : "ArrowRight") : "ArrowDown"
    if (event.key === previousKey) {
      event.preventDefault()
      scrollPrev()
    } else if (event.key === nextKey) {
      event.preventDefault()
      scrollNext()
    }
  }

  useEffect(() => {
    if (!api || !setApi) {
      return
    }
    setApi(api)
  }, [api, setApi])

  useEffect(() => {
    if (!api) {
      return
    }
    const notify = () => onSelect(api)
    api.on("reInit", onSelect)
    api.on("select", onSelect)
    const frame = requestAnimationFrame(notify)
    return () => {
      cancelAnimationFrame(frame)
      api.off("select", onSelect)
      api.off("reInit", onSelect)
    }
  }, [api, onSelect])

  return (
    <CarouselContext
      value={{
        carouselRef,
        api,
        orientation,
        direction,
        scrollPrev,
        scrollNext,
        canScrollPrev,
        canScrollNext,
      }}
    >
      <div
        ref={setRoot}
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        data-orientation={orientation}
        onKeyDown={handleKeyDown}
        className={cn("relative", className)}
        {...props}
      >
        {children}
      </div>
    </CarouselContext>
  )
}

/**
 * Props for the scrolling track.
 */
type CarouselContentProps = ComponentProps<"div">

/**
 * The track that holds slides. Overflow is clipped.
 */
const CarouselContent = ({ className, ...props }: CarouselContentProps) => {
  const { carouselRef, orientation } = useCarousel()

  return (
    <div ref={carouselRef} className="overflow-hidden" data-slot="carousel-viewport">
      <div
        data-slot="carousel-content"
        className={cn(
          "flex",
          orientation === "horizontal" ? "gap-4" : "flex-col gap-4",
          className
        )}
        {...props}
      />
    </div>
  )
}

/**
 * Props for one slide.
 */
type CarouselItemProps = ComponentProps<"div">

/**
 * One slide. Set `basis-*` to show more than one slide at a time.
 */
const CarouselItem = ({ className, ...props }: CarouselItemProps) => {
  useCarousel()

  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn(
        "min-w-0 shrink-0 grow-0 basis-full",
        className
      )}
      {...props}
    />
  )
}

/**
 * Props for a previous or next control.
 */
type CarouselControlProps = ComponentProps<typeof Button>

/**
 * Moves to the previous slide. Sits at the start in a horizontal carousel.
 */
const CarouselPrevious = ({
  className,
  variant = "outline",
  size = "icon-sm",
  onClick,
  ...props
}: CarouselControlProps) => {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel()

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      data-slot="carousel-previous"
      className={cn(
        "absolute rounded-full",
        orientation === "horizontal"
          ? "top-1/2 -start-12 -translate-y-1/2"
          : "start-1/2 -top-12 -translate-x-1/2 rotate-90",
        className
      )}
      aria-label="Previous slide"
      {...props}
      disabled={!canScrollPrev}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) {
          scrollPrev()
        }
      }}
    >
      <ArrowLeft
        aria-hidden="true"
        className={orientation === "horizontal" ? "rtl:rotate-180" : undefined}
      />
    </Button>
  )
}

/**
 * Moves to the next slide. Sits at the end in a horizontal carousel.
 */
const CarouselNext = ({
  className,
  variant = "outline",
  size = "icon-sm",
  onClick,
  ...props
}: CarouselControlProps) => {
  const { orientation, scrollNext, canScrollNext } = useCarousel()

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      data-slot="carousel-next"
      className={cn(
        "absolute rounded-full",
        orientation === "horizontal"
          ? "top-1/2 -end-12 -translate-y-1/2"
          : "start-1/2 -bottom-12 -translate-x-1/2 rotate-90",
        className
      )}
      aria-label="Next slide"
      {...props}
      disabled={!canScrollNext}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) {
          scrollNext()
        }
      }}
    >
      <ArrowRight
        aria-hidden="true"
        className={orientation === "horizontal" ? "rtl:rotate-180" : undefined}
      />
    </Button>
  )
}

export {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  useCarousel,
}
export type {
  CarouselApi,
  CarouselContentProps,
  CarouselControlProps,
  CarouselItemProps,
  CarouselOptions,
  CarouselPlugin,
  CarouselProps,
}
