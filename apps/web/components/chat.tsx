"use client"

import { useRef, useState } from "react"
import type { FormEvent, KeyboardEvent } from "react"
import { ArrowUp, Sparkles } from "lucide-react"
import {
  Bubble,
  BubbleContent,
} from "@mai/ui/components/bubble"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@mai/ui/components/input-group"
import { Button } from "@mai/ui/components/button"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageHeader,
} from "@mai/ui/components/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@mai/ui/components/message-scroller"
import { cn } from "@mai/ui/lib/utils"
import type { ComponentProps } from "react"

type ChatInputProps = {
  onSend?: (message: string) => void
  value?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  disabled?: boolean
  className?: string
}

export function ChatInput({
  onSend,
  value,
  onValueChange,
  placeholder = "Message Mai...",
  disabled = false,
  className,
}: ChatInputProps) {
  const [uncontrolledText, setUncontrolledText] = useState("")
  const text = value ?? uncontrolledText
  const formRef = useRef<HTMLFormElement>(null)
  const canSend = text.trim().length > 0 && !disabled

  function updateText(nextText: string) {
    if (value === undefined) setUncontrolledText(nextText)
    onValueChange?.(nextText)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const message = text.trim()
    if (!message || disabled) return

    onSend?.(message)
    updateText("")
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault()
      formRef.current?.requestSubmit()
    }
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit}>
      <InputGroup className={cn("rounded-2xl", className)}>
        <InputGroupTextarea
          aria-label="Message Mai"
          value={text}
          onChange={(event) => updateText(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          rows={2}
          disabled={disabled}
          className="min-h-14 p-3"
        />
        <InputGroupAddon align="block-end" className="justify-end border-t-0 px-2 pb-2">
          <InputGroupButton
            type="submit"
            size="icon-sm"
            variant="default"
            className="rounded-full !p-0"
            disabled={!canSend}
            aria-label="Send message"
          >
            <ArrowUp data-icon="inline-start" />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <p className="mt-2 text-xs text-muted-foreground">Enter to send · Shift+Enter for a new line</p>
    </form>
  )
}

type SuggestionProps = {
  suggestion: string
  onSelect: (suggestion: string) => void
}

export function Suggestions({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("flex gap-2 overflow-x-auto overscroll-x-contain", className)}
      {...props}
    />
  )
}

export function Suggestion({ suggestion, onSelect }: SuggestionProps) {
  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      className="shrink-0"
      onClick={() => onSelect(suggestion)}
    >
      {suggestion}
    </Button>
  )
}

const suggestions = ["Plan my day", "Summarize my tasks", "Help me get started"]

export function Chat({ onSend }: { onSend?: (message: string) => void }) {
  const [draft, setDraft] = useState("")

  return (
    <div className="mb-8 flex flex-col gap-3">
      <Suggestions aria-label="Suggested prompts">
        {suggestions.map((suggestion) => (
          <Suggestion
            key={suggestion}
            suggestion={suggestion}
            onSelect={(value) => {
              if (onSend) onSend(value)
              else setDraft(value)
            }}
          />
        ))}
      </Suggestions>
      <ChatInput value={draft} onValueChange={setDraft} onSend={onSend} />
    </div>
  )
}

type ConversationMessage = {
  id: number
  role: "assistant" | "user"
  text: string
  time: string
}

const starterMessages: ConversationMessage[] = [
  {
    id: 1,
    role: "assistant",
    text: "Good morning, Alex. What would you like to work on today?",
    time: "9:40 AM",
  },
  {
    id: 2,
    role: "user",
    text: "Help me prepare for the homepage wireframe review.",
    time: "9:41 AM",
  },
  {
    id: 3,
    role: "assistant",
    text: "Start with the page hierarchy, then check the key states and mobile layout. I can help you turn your notes into clear feedback as you review.",
    time: "9:41 AM",
  },
]

export function ChatPage() {
  const [messages, setMessages] = useState(starterMessages)
  const nextMessageId = useRef(starterMessages.length + 1)

  function handleSend(text: string) {
    setMessages((current) => [
      ...current,
      {
        id: nextMessageId.current++,
        role: "user",
        text,
        time: "Now",
      },
    ])
  }

  return (
    <div className="mx-auto flex h-[calc(100svh-3.5rem)] w-full max-w-4xl flex-col px-5 sm:px-8">
      <div className="shrink-0 py-5">
        <h1 className="text-lg font-semibold tracking-tight">Chat with Mai</h1>
        <p className="mt-1 text-sm text-muted-foreground">Your conversations, all in one place.</p>
      </div>
      <MessageScrollerProvider autoScroll>
        <MessageScroller className="min-h-0 flex-1">
          <MessageScrollerViewport aria-label="Chat conversation">
            <MessageScrollerContent className="justify-end gap-6 py-6">
              {messages.map((message) => {
                const isUser = message.role === "user"

                return (
                  <MessageScrollerItem
                    key={message.id}
                    messageId={String(message.id)}
                    scrollAnchor={isUser}
                  >
                    <Message align={isUser ? "end" : "start"}>
                      <MessageAvatar className="size-8 text-xs font-medium" aria-label={isUser ? "Alex Chen" : "Mai"}>
                        {isUser ? "AC" : <Sparkles aria-hidden="true" />}
                      </MessageAvatar>
                      <MessageContent className="max-w-[85%]">
                        <MessageHeader>{isUser ? `You · ${message.time}` : `Mai · ${message.time}`}</MessageHeader>
                        <Bubble align={isUser ? "end" : "start"} variant={isUser ? "muted" : "outline"}>
                          <BubbleContent>{message.text}</BubbleContent>
                        </Bubble>
                      </MessageContent>
                    </Message>
                  </MessageScrollerItem>
                )
              })}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton aria-label="Scroll to latest message" />
        </MessageScroller>
      </MessageScrollerProvider>
      <div className="shrink-0 py-4">
        <Chat onSend={handleSend} />
      </div>
    </div>
  )
}
