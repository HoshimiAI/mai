import type { Meta, StoryObj } from "@storybook/react-vite"

import { Badge } from "./badge.js"

const meta = {
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  args: { children: "In progress" },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "secondary",
        "destructive",
        "outline",
        "ghost",
        "link",
      ],
    },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Secondary: Story = {
  args: { variant: "secondary", children: "Complete" },
}
export const Destructive: Story = {
  args: { variant: "destructive", children: "Failed" },
}
export const Outline: Story = {
  args: { variant: "outline", children: "Draft" },
}
