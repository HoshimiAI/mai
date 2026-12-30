import type { Meta, StoryObj } from "@storybook/react-vite"

import { ButtonGroup } from "./button-group.js"
import { Button } from "@mai-agent/ui/components/button"

const meta = {
  title: "Components/Button group",
  component: ButtonGroup,
  tags: ["autodocs"],
} satisfies Meta<typeof ButtonGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <ButtonGroup aria-label="Text formatting">
      <Button variant="outline" size="sm" aria-label="Align left">
        Left
      </Button>
      <Button variant="outline" size="sm" aria-label="Align center">
        Center
      </Button>
      <Button variant="outline" size="sm" aria-label="Align right">
        Right
      </Button>
    </ButtonGroup>
  ),
}
