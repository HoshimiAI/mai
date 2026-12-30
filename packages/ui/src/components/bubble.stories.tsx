import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  Bubble,
  BubbleContent,
  BubbleGroup,
  BubbleReactions,
} from "./bubble.js"
import { Button } from "@mai-agent/ui/components/button"

const meta = {
  title: "Components/Bubble",
  component: Bubble,
  tags: ["autodocs"],
} satisfies Meta<typeof Bubble>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <BubbleGroup className="w-full max-w-md" aria-label="Conversation">
      <Bubble align="start" variant="secondary">
        <BubbleContent>Could you share the latest design update?</BubbleContent>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>
          I’ve added the revised screens. They’re ready for review.
        </BubbleContent>
        <BubbleReactions aria-label="Reactions">
          <Button variant="ghost" size="xs" aria-label="2 thumbs up reactions">
            👍 2
          </Button>
        </BubbleReactions>
      </Bubble>
    </BubbleGroup>
  ),
}
