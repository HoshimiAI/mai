import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "./button.js"
import { createToastManager, Toaster } from "./toast.js"

const toastManager = createToastManager()

const meta = {
  title: "Components/Toast",
  component: Toaster,
  tags: ["autodocs"],
} satisfies Meta<typeof Toaster>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Toaster toastManager={toastManager}>
      <Button
        onClick={() =>
          toastManager.add({
            type: "success",
            title: "Changes saved",
            description: "Your project settings are up to date.",
          })
        }
      >
        Show success toast
      </Button>
    </Toaster>
  ),
}
