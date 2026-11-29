"use client"

import { useEffect, useState } from "react"

import type { CarouselApi } from "@/components/ui/carousel"

/**
 * Track the selected snap from a carousel API.
 * Docs use this for the slide count and the dot controls.
 */
const useCarouselSelection = () => {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!api) {
      return
    }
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

  return { api, setApi, current, count }
}

export { useCarouselSelection }
