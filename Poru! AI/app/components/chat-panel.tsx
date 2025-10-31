use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Send } from "lucide-react"

interface ChatMessage {
  role: "user" | "assistant"
  content: string
}

interface ChatPanelProps {
  venture: {
    ventureId: string
    brand: string
    summary: string
    targetAudience: string
    businessModel: string
    financials?: {
      currentRevenue?: number
      goal?: number
    }
  }
  isOpen: boolean
  onClose: () => void
}

interface ChatAction {
  action: string
}

export function ChatPanel({ venture, isOpen, onClose }: ChatPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [actions, setActions] = useState<ChatAction[]>([])
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage = input.trim()
    setInput("")
    setMessages((prev) => [...prev, { role: "user", content: userMessage }])
    setIsLoading(true)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage,
          context: {
            ventureId: venture.ventureId,
            brand: venture.brand,
            summary: venture.summary,
            targetAudience: venture.targetAudience,
            businessModel: venture.businessModel,
            financials: venture.financials,
          },
        }),
      })

      if (!response.ok) throw new Error("Failed to get response")

      const reader = response.body?.getReader()
      if (!reader) throw new Error("No response body")

      let fullResponse = ""
      const decoder = new TextDecoder()

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value)
        fullResponse += chunk
      }

      setMessages((prev) => [...prev, { role: "assistant", content: fullResponse }])

      try {
        const parsed = JSON.parse(fullResponse)
        if (parsed.actions && Array.isArray(parsed.actions)) {
          setActions(parsed.actions.map((a: string) => ({ action: a })))
        }
      } catch {
        // If not JSON, just display as text
      }
    } catch (error) {
      console.error("[v0] Chat error:", error)
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Sorry, I encountered an error. Please try again." },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm">
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-gradient-to-b from-[#0b0b0d] to-[#1a1a1f] border-l border-[#00FFC8]/20 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-[#00FFC8]/20 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-white">Poru! AI</h3>
            <p className="text-xs text-[#00FFC8]">Your Co-Founder Mentor</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
            ✕
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 && (
            <div className="text-center py-8">
              <p className="text-[#00FFC8] text-sm mb-2">👋 Welcome back!</p>
              <p className="text-gray-400 text-xs">Ask me anything about scaling {venture.brand}</p>
            </div>
          )}

          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-xs p-3 rounded-lg text-sm ${
                  msg.role === "user"
                    ? "bg-[#0077FF] text-white"
                    : "bg-[#1a1a1f] border border-[#00FFC8]/30 text-gray-200"
                }`}
              >
                {msg.role === "assistant" ? (
                  (() => {
                    try {
                      const parsed = JSON.parse(msg.content)
                      return <p>{parsed.reply}</p>
                    } catch {
                      return <p>{msg.content}</p>
                    }
                  })()
                ) : (
                  <p>{msg.content}</p>
                )}
              </div>
            </div>
          ))}

          {/* Actions */}
          {actions.length > 0 && (
            <div className="space-y-2 mt-4 pt-2 border-t border-[#00FFC8]/20">
              <p className="text-xs text-[#00FFC8] font-semibold">Next Steps:</p>
              {actions.map((action, i) => (
                <button
                  key={i}
                  className="w-full text-left p-2 rounded-lg bg-[#00FFC8]/10 hover:bg-[#00FFC8]/20 text-xs text-[#00FFC8] transition-colors"
                >
                  ✓ {action.action}
                </button>
              ))}
            </div>
          )}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-[#1a1a1f] border border-[#00FFC8]/30 p-3 rounded-lg">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-[#00FFC8] rounded-full animate-bounce"></div>
                  <div
                    className="w-2 h-2 bg-[#00FFC8] rounded-full animate-bounce"
                    style={{ animationDelay: "0.1s" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-[#00FFC8] rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                </div>
              </div>
            </div>
          )}

          <div ref={scrollRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-[#00FFC8]/20">
          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything..."
              className="flex-1 bg-[#1a1a1f] border border-[#00FFC8]/30 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#00FFC8] transition-colors"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="p-2 bg-[#0077FF] hover:bg-[#0077FF]/80 disabled:opacity-50 rounded-lg transition-colors"
            >
              <Send size={16} className="text-white" />
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
