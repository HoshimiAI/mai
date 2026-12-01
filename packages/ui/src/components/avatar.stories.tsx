import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "./avatar.js"

const meta = {
  title: "Components/Avatar",
  component: Avatar,
  tags: ["autodocs"],
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <AvatarGroup aria-label="Project team">
      <Avatar aria-label="Alex Morgan">
        <AvatarFallback>AM</AvatarFallback>
        <AvatarBadge aria-label="Online" />
      </Avatar>
      <Avatar aria-label="Jamie Lee">
        <AvatarFallback>JL</AvatarFallback>
      </Avatar>
      <Avatar aria-label="Taylor Kim">
        <AvatarFallback>TK</AvatarFallback>
      </Avatar>
      <AvatarGroupCount aria-label="2 more team members">+2</AvatarGroupCount>
    </AvatarGroup>
  ),
}
