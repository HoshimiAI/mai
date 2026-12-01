import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "./button.js"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./sheet.js"

const meta = {
  title: "Components/Sheet",
  component: Sheet,
  tags: ["autodocs"],
} satisfies Meta<typeof Sheet>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger render={<Button variant="outline">Edit profile</Button>} />
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Edit profile</SheetTitle>
          <SheetDescription>
            Update your profile details and save your changes.
          </SheetDescription>
        </SheetHeader>
        <div className="grid gap-4 px-4 text-sm">
          <p>
            <span className="font-medium">Name</span>
            <br />
            Taylor Morgan
          </p>
          <p>
            <span className="font-medium">Email</span>
            <br />
            taylor@example.com
          </p>
        </div>
        <SheetFooter>
          <SheetClose render={<Button>Save changes</Button>} />
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
}
