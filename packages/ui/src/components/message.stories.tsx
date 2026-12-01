import type { Meta, StoryObj } from "@storybook/react-vite"

import { Bubble, BubbleContent } from "./bubble.js"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "./message.js"

const meta = {
  title: "Components/Message",
  component: MessageGroup,
  tags: ["autodocs"],
} satisfies Meta<typeof MessageGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <MessageGroup className="w-full max-w-lg">
      <Message>
        <MessageAvatar aria-hidden="true">AL</MessageAvatar>
        <MessageContent>
          <MessageHeader>Alex · 10:42 AM</MessageHeader>
          <Bubble variant="muted">
            <BubbleContent>Could you share the latest design link?</BubbleContent>
          </Bubble>
          <MessageFooter>Seen</MessageFooter>
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageAvatar aria-hidden="true">You</MessageAvatar>
        <MessageContent>
          <MessageHeader>You · 10:43 AM</MessageHeader>
          <Bubble>
            <BubbleContent>Of course. I’ll send it over now.</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </MessageGroup>
  ),
}
