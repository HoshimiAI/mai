import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "./button.js"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "./popover.js"

const meta = {
  title: "Components/Popover",
  component: Popover,
  tags: ["autodocs"],
} satisfies Meta<typeof Popover>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger
        render={<Button variant="outline">View project details</Button>}
      />
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Website refresh</PopoverTitle>
          <PopoverDescription>Project status and ownership</PopoverDescription>
        </PopoverHeader>
        <div className="grid gap-1 text-sm">
          <p>
            <span className="font-medium">Status:</span> In progress
          </p>
          <p>
            <span className="font-medium">Owner:</span> Product design
          </p>
        </div>
      </PopoverContent>
    </Popover>
  ),
}
