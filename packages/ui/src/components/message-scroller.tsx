"use client"

import * as React from "react"
import { cn } from "cn"

import { Button } from "@mai-agent/ui/components/button"
import { ArrowDownIcon } from "lucide-react"

type MessageScrollerContextValue = {
  viewport: HTMLDivElement | null
  setViewport: (viewport: HTMLDivElement | null) => void
  visible: boolean
  setVisible: (visible: boolean) => void
  autoScroll: boolean
}

const MessageScrollerContext =
  React.createContext<MessageScrollerContextValue | null>(null)

function useScrollerContext() {
  const context = React.useContext(MessageScrollerContext)
  if (!context)
    throw new Error(
      "MessageScroller components must be inside MessageScrollerProvider"
    )
  return context
}

function MessageScrollerProvider({
  autoScroll = false,
  children,
}: React.PropsWithChildren<{ autoScroll?: boolean }>) {
  const [viewport, setViewport] = React.useState<HTMLDivElement | null>(null)
  const [visible, setVisible] = React.useState(false)
  const value = React.useMemo(
    () => ({ viewport, setViewport, visible, setVisible, autoScroll }),
    [viewport, visible, autoScroll]
  )
  return (
    <MessageScrollerContext.Provider value={value}>
      {children}
    </MessageScrollerContext.Provider>
  )
}

function MessageScroller({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-scroller"
      className={cn(
        "group/message-scroller relative flex size-full min-h-0 flex-col overflow-hidden",
        className
      )}
      {...props}
    />
  )
}

function MessageScrollerViewport({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const { setViewport, setVisible } = useScrollerContext()
  const ref = React.useCallback(
    (node: HTMLDivElement | null) => {
      setViewport(node)
      if (!node) return
      const update = () =>
        setVisible(node.scrollHeight - node.scrollTop - node.clientHeight > 24)
      update()
      node.addEventListener("scroll", update, { passive: true })
      return () => node.removeEventListener("scroll", update)
    },
    [setViewport, setVisible]
  )
  return (
    <div
      ref={ref}
      data-slot="message-scroller-viewport"
      className={cn(
        "scroll-fade-b size-full min-h-0 min-w-0 scrollbar-thin scrollbar-gutter-stable overflow-y-auto overscroll-contain contain-content data-autoscrolling:scrollbar-thumb-transparent data-autoscrolling:scrollbar-track-transparent data-pending-scroll:invisible",
        className
      )}
      {...props}
    />
  )
}

function MessageScrollerContent({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  const { viewport, autoScroll } = useScrollerContext()
  React.useEffect(() => {
    if (!autoScroll || !viewport) return
    const nearEnd =
      viewport.scrollHeight - viewport.scrollTop - viewport.clientHeight < 80
    if (nearEnd) viewport.scrollTo({ top: viewport.scrollHeight })
  }, [autoScroll, viewport, children])
  return (
    <div
      data-slot="message-scroller-content"
      className={cn("flex h-max min-h-full flex-col gap-6", className)}
      {...props}
    />
  )
}

function MessageScrollerItem({
  className,
  scrollAnchor = false,
  ...props
}: React.ComponentProps<"div"> & { scrollAnchor?: boolean }) {
  return (
    <div
      data-slot="message-scroller-item"
      data-scroll-anchor={scrollAnchor || undefined}
      className={cn(
        "min-w-0 shrink-0 [contain-intrinsic-size:auto_10rem] [content-visibility:auto]",
        className
      )}
      {...props}
    />
  )
}

function MessageScrollerButton({
  direction = "end",
  className,
  children,
  variant = "secondary",
  size = "icon-sm",
  ...props
}: React.ComponentProps<"button"> & { direction?: "start" | "end" } & Pick<
    React.ComponentProps<typeof Button>,
    "variant" | "size"
  >) {
  return (
    <ScrollerButton
      data-slot="message-scroller-button"
      data-direction={direction}
      data-variant={variant}
      data-size={size}
      direction={direction}
      className={cn(
        "absolute inset-s-1/2 -translate-x-1/2 border-border bg-background text-foreground transition-[translate,scale,opacity] duration-200 hover:bg-muted hover:text-foreground data-[active=false]:pointer-events-none data-[active=false]:scale-95 data-[active=false]:opacity-0 data-[active=false]:duration-400 data-[active=false]:ease-[cubic-bezier(0.7,0,0.84,0)] data-[active=true]:translate-y-0 data-[active=true]:scale-100 data-[active=true]:opacity-100 data-[active=true]:ease-[cubic-bezier(0.23,1,0.32,1)] data-[direction=end]:bottom-4 data-[direction=end]:data-[active=false]:translate-y-full data-[direction=start]:top-4 data-[direction=start]:data-[active=false]:-translate-y-full rtl:translate-x-1/2 data-[direction=start]:[&_svg]:rotate-180",
        className
      )}
      variant={variant}
      size={size}
      {...props}
    >
      {children ?? (
        <>
          <ArrowDownIcon />
          <span className="sr-only">
            {direction === "end" ? "Scroll to end" : "Scroll to start"}
          </span>
        </>
      )}
    </ScrollerButton>
  )
}

function ScrollerButton({
  direction,
  children,
  variant,
  size,
  ...props
}: React.ComponentProps<typeof Button> & { direction: "start" | "end" }) {
  const { viewport, visible } = useScrollerContext()
  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      hidden={!visible}
      onClick={() =>
        viewport?.scrollTo({
          top: direction === "end" ? viewport.scrollHeight : 0,
          behavior: "smooth",
        })
      }
      {...props}
    >
      {children}
    </Button>
  )
}

function useMessageScroller() {
  const { viewport } = useScrollerContext()
  return React.useMemo(
    () => ({
      scrollToStart: () => viewport?.scrollTo({ top: 0, behavior: "smooth" }),
      scrollToEnd: () =>
        viewport?.scrollTo({ top: viewport.scrollHeight, behavior: "smooth" }),
    }),
    [viewport]
  )
}

function useMessageScrollerScrollable() {
  const { viewport } = useScrollerContext()
  return !!viewport && viewport.scrollHeight > viewport.clientHeight
}

function useMessageScrollerVisibility() {
  return useScrollerContext().visible
}

export {
  MessageScrollerProvider,
  MessageScroller,
  MessageScrollerViewport,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerButton,
  useMessageScroller,
  useMessageScrollerScrollable,
  useMessageScrollerVisibility,
}
