import type { Meta, StoryObj } from "@storybook/react-vite"

import { FilePlus2Icon } from "lucide-react"

import { Button } from "./button.js"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "./empty.js"

const meta = {
  title: "Components/Empty state",
  component: Empty,
  tags: ["autodocs"],
} satisfies Meta<typeof Empty>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Empty className="mx-auto max-w-lg">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FilePlus2Icon aria-hidden="true" />
        </EmptyMedia>
        <EmptyTitle>No projects yet</EmptyTitle>
        <EmptyDescription>
          Create a project to keep your team’s work organized in one place.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>Create project</Button>
      </EmptyContent>
    </Empty>
  ),
}
