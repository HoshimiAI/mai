import { Geist_Mono } from "next/font/google"
import localFont from "next/font/local"

import "@mai/ui/globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@mai/ui/lib/utils";

const satoshi = localFont({
  src: [
    { path: "../fonts/Satoshi-Variable.ttf", style: "normal" },
    { path: "../fonts/Satoshi-VariableItalic.ttf", style: "italic" },
  ],
  fallback: ["Inter", "sans-serif"],
  variable: "--font-sans",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", satoshi.variable)}
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
