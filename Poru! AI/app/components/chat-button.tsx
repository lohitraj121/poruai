"use client"

import { useState } from "react"
import { MessageCircle } from "lucide-react"
import { ChatPanel } from "./chat-panel"

interface ChatButtonProps {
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
}

export function ChatButton({ venture }: ChatButtonProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 z-40 p-4 bg-[#00FFC8] hover:bg-[#00FFC8]/90 text-[#0b0b0d] rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110"
        title="Chat with Poru! AI"
      >
        <MessageCircle size={24} />
      </button>

      <ChatPanel venture={venture} isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  )
}
