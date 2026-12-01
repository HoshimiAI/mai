import type { Preview } from "@storybook/react-vite"
import { createElement } from "react"

import "../src/styles/globals.css"

const preview: Preview = {
  globalTypes: {
    theme: {
      name: "Theme",
      description: "Preview components in light or dark mode",
      defaultValue: "light",
      toolbar: {
        title: "Theme",
        icon: "circlehollow",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
      },
    },
  },
  initialGlobals: { theme: "light" },
  decorators: [
    (Story, context) =>
      createElement(
        "div",
        {
          className: `min-h-screen bg-background text-foreground${context.globals.theme === "dark" ? " dark" : ""}`,
        },
        createElement(Story)
      ),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
}

export default preview
