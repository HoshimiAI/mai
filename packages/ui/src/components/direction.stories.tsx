import type { Meta, StoryObj } from "@storybook/react-vite"

import { DirectionProvider } from "./direction.js"

const meta = {
  title: "Components/Direction provider",
  component: DirectionProvider,
  tags: ["autodocs"],
} satisfies Meta<typeof DirectionProvider>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <DirectionProvider direction="ltr">
      <p className="text-sm">Text direction follows the provider.</p>
    </DirectionProvider>
  ),
}

export const RightToLeft: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <p className="text-sm">اتجاه النص من اليمين إلى اليسار</p>
    </DirectionProvider>
  ),
}
