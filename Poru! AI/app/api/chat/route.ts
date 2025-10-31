import { streamText } from "ai"
import { ChatRequestSchema } from "@/app/lib/poru-schema"
import { CHAT_SYSTEM_PROMPT } from "@/app/lib/master-prompts"
import { createErrorResponse, validateRequest, logApiCall } from "@/app/lib/api-utils"

export const runtime = "edge"

export async function POST(req: Request) {
  const startTime = performance.now()

  try {
    const payload = await validateRequest(req, ChatRequestSchema)
    const { message, context } = payload

    const conversationKey = `poru:chat:${context.brand}`
    let chatHistory: Array<{ role: "user" | "assistant"; content: string }> = []

    try {
      const kv = (globalThis as any).kv
      if (kv?.get) {
        const storedHistory = await kv.get(conversationKey)
        if (storedHistory && Array.isArray(storedHistory)) {
          chatHistory = storedHistory
        }
      }
    } catch (error) {
      console.log("[v0] Redis retrieval attempted, continuing with fresh context")
    }

    const recentHistory = chatHistory.slice(-8)

    const systemPrompt = `${CHAT_SYSTEM_PROMPT}

**Current Venture Context:**
- Name: ${context.brand}
- Sector: ${context.sector}
${context.summary ? `- Summary: ${context.summary}` : ""}`

    const messages = [
      {
        role: "system" as const,
        content: systemPrompt,
      },
      ...recentHistory,
      {
        role: "user" as const,
        content: message,
      },
    ]

    const { toAIStream } = await streamText({
      model: "openai/gpt-4o-mini",
      messages,
      temperature: 0.7,
      maxTokens: 500,
    })

    let fullResponse = ""

    const stream = toAIStream({
      onFinal: async (completion) => {
        fullResponse = completion

        try {
          const kv = (globalThis as any).kv
          if (kv?.setex) {
            const updatedHistory = [
              ...chatHistory,
              { role: "user" as const, content: message },
              { role: "assistant" as const, content: fullResponse },
            ]
            await kv.setex(conversationKey, 90 * 24 * 60 * 60, JSON.stringify(updatedHistory))
          }
        } catch (error) {
          console.log("[v0] Redis persistence failed, conversation not stored")
        }
      },
    })

    const duration = performance.now() - startTime
    logApiCall("/api/chat", "POST", 200, duration)

    return stream
  } catch (error) {
    const duration = performance.now() - startTime
    logApiCall("/api/chat", "POST", 500, duration)
    return createErrorResponse(error)
  }
}
