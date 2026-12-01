import type { Meta, StoryObj } from "@storybook/react-vite"

import { Marker, MarkerContent, MarkerIcon } from "./marker.js"
import { CheckIcon } from "lucide-react"

const meta = {
  title: "Components/Marker",
  component: Marker,
  tags: ["autodocs"],
} satisfies Meta<typeof Marker>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Marker className="max-w-sm text-foreground">
      <MarkerIcon>
        <CheckIcon aria-hidden="true" />
      </MarkerIcon>
      <MarkerContent>Deployment completed successfully</MarkerContent>
    </Marker>
  ),
}

export const Separator: Story = {
  render: () => (
    <Marker variant="separator">
      <MarkerContent>or continue with</MarkerContent>
    </Marker>
  ),
}
