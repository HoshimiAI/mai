import type { Meta, StoryObj } from "@storybook/react-vite"

import { HoverCard, HoverCardContent, HoverCardTrigger } from "./hover-card.js"
import { Button } from "@mai-agent/ui/components/button"
import { Avatar, AvatarFallback } from "./avatar.js"

const meta = {
  title: "Components/Hover card",
  component: HoverCard,
  tags: ["autodocs"],
} satisfies Meta<typeof HoverCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <HoverCard>
      <HoverCardTrigger render={<Button variant="link" className="px-0" />}>
        @jordanlee
      </HoverCardTrigger>
      <HoverCardContent className="flex gap-3 p-4">
        <Avatar aria-label="Jordan Lee">
          <AvatarFallback>JL</AvatarFallback>
        </Avatar>
        <div className="min-w-0 space-y-1">
          <p className="font-medium">Jordan Lee</p>
          <p className="text-xs text-muted-foreground">
            Product designer · 12 projects
          </p>
          <p className="text-sm text-muted-foreground">
            Designing clear, thoughtful product experiences.
          </p>
        </div>
      </HoverCardContent>
    </HoverCard>
  ),
}
