import type { Meta, StoryObj } from "@storybook/react-vite"

import { Label } from "./label.js"
import {
  NativeSelect,
  NativeSelectOption,
  NativeSelectOptGroup,
} from "./native-select.js"

const meta = {
  title: "Components/Native select",
  component: NativeSelect,
  tags: ["autodocs"],
} satisfies Meta<typeof NativeSelect>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="native-timezone">Time zone</Label>
      <NativeSelect id="native-timezone" defaultValue="asia-bangkok">
        <NativeSelectOptGroup label="Asia">
          <NativeSelectOption value="asia-bangkok">
            Bangkok (UTC+7)
          </NativeSelectOption>
          <NativeSelectOption value="asia-tokyo">
            Tokyo (UTC+9)
          </NativeSelectOption>
        </NativeSelectOptGroup>
        <NativeSelectOptGroup label="Europe">
          <NativeSelectOption value="europe-london">
            London (UTC+0)
          </NativeSelectOption>
        </NativeSelectOptGroup>
      </NativeSelect>
    </div>
  ),
}
