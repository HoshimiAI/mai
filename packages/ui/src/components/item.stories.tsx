import type { Meta, StoryObj } from "@storybook/react-vite"

import { FolderKanbanIcon } from "lucide-react"

import { Button } from "./button.js"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "./item.js"

const meta = {
  title: "Components/Item",
  component: Item,
  tags: ["autodocs"],
} satisfies Meta<typeof Item>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <ItemGroup className="max-w-lg">
      <Item role="listitem" variant="outline">
        <ItemMedia variant="icon">
          <FolderKanbanIcon aria-hidden="true" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Design system refresh</ItemTitle>
          <ItemDescription>
            Updated 12 minutes ago · 4 contributors
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            Open
          </Button>
        </ItemActions>
      </Item>
    </ItemGroup>
  ),
}
