import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./drawer.js"
import { Button } from "@mai-agent/ui/components/button"

const meta = {
  title: "Components/Drawer",
  component: Drawer,
  tags: ["autodocs"],
} satisfies Meta<typeof Drawer>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline" />}>
        Open details
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Project details</DrawerTitle>
          <DrawerDescription>
            Review the latest project information.
          </DrawerDescription>
        </DrawerHeader>
        <div className="p-4 text-sm">
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3">
            <dt className="text-muted-foreground">Status</dt>
            <dd>In progress</dd>
            <dt className="text-muted-foreground">Owner</dt>
            <dd>Jordan Lee</dd>
            <dt className="text-muted-foreground">Due date</dt>
            <dd>October 24</dd>
          </dl>
        </div>
        <DrawerFooter>
          <DrawerClose render={<Button />}>Done</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
}
