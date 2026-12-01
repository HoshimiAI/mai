import type { Meta, StoryObj } from "@storybook/react-vite"

import { Bubble, BubbleContent } from "./bubble.js"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "./message-scroller.js"

const meta = {
  title: "Components/Message scroller",
  component: MessageScrollerProvider,
  tags: ["autodocs"],
} satisfies Meta<typeof MessageScrollerProvider>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <MessageScrollerProvider>
      <MessageScroller className="h-80 w-full max-w-lg rounded-lg border">
        <MessageScrollerViewport aria-label="Conversation messages">
          <MessageScrollerContent className="justify-end p-4">
            {[
              "The new layout is ready for review.",
              "Looks good. I left two comments on the navigation.",
              "Thanks, I’ll update those before the next handoff.",
            ].map((message, index) => (
              <MessageScrollerItem key={message}>
                <Bubble align={index === 1 ? "end" : "start"}>
                  <BubbleContent>{message}</BubbleContent>
                </Bubble>
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton aria-label="Scroll to latest message" />
      </MessageScroller>
    </MessageScrollerProvider>
  ),
}
