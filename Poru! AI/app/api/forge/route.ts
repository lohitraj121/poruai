import { streamObject } from "ai"
import { ForgeRequestSchema, ForgeResponseSchema } from "@/app/lib/poru-schema"
import { FORGE_SYSTEM_PROMPT } from "@/app/lib/master-prompts"
import { createErrorResponse, validateRequest, logApiCall } from "@/app/lib/api-utils"

export const runtime = "edge"

export async function POST(req: Request) {
  const startTime = performance.now()

  try {
    const payload = await validateRequest(req, ForgeRequestSchema)
    const { idea } = payload

    const response = await streamObject({
      model: "openai/gpt-4o-mini",
      schema: ForgeResponseSchema,
      system: FORGE_SYSTEM_PROMPT,
      prompt: `Transform this business idea into a complete venture blueprint:\n\n"${idea}"\n\nReturn structured JSON matching the schema exactly. Be strategic, concise, and actionable.`,
      temperature: 0.7,
    })

    const duration = performance.now() - startTime
    logApiCall("/api/forge", "POST", 200, duration)

    return response.toAIStreamResponse()
  } catch (error) {
    const duration = performance.now() - startTime
    logApiCall("/api/forge", "POST", 500, duration)
    return createErrorResponse(error)
  }
}
