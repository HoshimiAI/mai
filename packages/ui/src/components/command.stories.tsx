import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
  CommandSeparator,
} from "./command.js"

const meta = {
  title: "Components/Command",
  component: Command,
  tags: ["autodocs"],
} satisfies Meta<typeof Command>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Command className="w-full max-w-md border">
      <CommandInput
        aria-label="Search commands"
        placeholder="Search commands…"
      />
      <CommandList>
        <CommandEmpty>No commands found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem value="new-file">
            Create new file<CommandShortcut>⌘N</CommandShortcut>
          </CommandItem>
          <CommandItem value="open-project">
            Open project<CommandShortcut>⌘O</CommandShortcut>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem value="preferences">Preferences</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
}
