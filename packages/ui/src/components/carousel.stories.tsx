import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./carousel.js"
import { Card, CardContent } from "./card.js"

const meta = {
  title: "Components/Carousel",
  component: Carousel,
  tags: ["autodocs"],
} satisfies Meta<typeof Carousel>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Carousel className="w-full max-w-xs" opts={{ loop: true }}>
      <CarouselContent>
        {["Overview", "Activity", "Settings"].map((title, index) => (
          <CarouselItem key={title}>
            <Card>
              <CardContent className="flex aspect-video flex-col justify-center gap-2 p-6">
                <p className="text-sm text-muted-foreground">
                  Section {index + 1}
                </p>
                <h2 className="text-lg font-medium">{title}</h2>
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious aria-label="Previous slide" />
      <CarouselNext aria-label="Next slide" />
    </Carousel>
  ),
}
