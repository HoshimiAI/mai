import type { Meta, StoryObj } from "@storybook/react-vite"

import { Label } from "./label.js"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "./input-group.js"

const meta = {
  title: "Components/Input group",
  component: InputGroup,
  tags: ["autodocs"],
} satisfies Meta<typeof InputGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="w-full max-w-sm space-y-2">
      <Label htmlFor="website-url">Website</Label>
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput id="website-url" placeholder="example.com" />
      </InputGroup>
    </div>
  ),
}
