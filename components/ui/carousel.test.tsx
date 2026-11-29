import { describe, expect, it } from "vitest"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { render, screen } from "@/test/render"

const renderCarousel = () => {
  render(
    <Carousel>
      <CarouselContent>
        <CarouselItem>One</CarouselItem>
        <CarouselItem>Two</CarouselItem>
        <CarouselItem>Three</CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}

describe("Carousel", () => {
  it("renders a carousel region and its slides", () => {
    renderCarousel()

    const carousel = document.querySelector("[data-slot=carousel]")
    expect(carousel).toHaveAttribute("aria-roledescription", "carousel")
    expect(screen.getAllByRole("group")).toHaveLength(3)
    expect(screen.getByText("One")).toHaveAttribute("data-slot", "carousel-item")
  })

  it("exposes previous and next controls", () => {
    renderCarousel()

    expect(screen.getByRole("button", { name: "Previous slide" })).toHaveAttribute(
      "data-slot",
      "carousel-previous"
    )
    expect(screen.getByRole("button", { name: "Next slide" })).toHaveClass("-end-12")
  })

  it("stacks slides when orientation is vertical", () => {
    render(
      <Carousel orientation="vertical">
        <CarouselContent>
          <CarouselItem>Top</CarouselItem>
        </CarouselContent>
      </Carousel>
    )

    expect(document.querySelector("[data-slot=carousel]")).toHaveAttribute(
      "data-orientation",
      "vertical"
    )
    expect(document.querySelector("[data-slot=carousel-content]")).toHaveClass("flex-col")
  })
})
