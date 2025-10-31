import { generateText } from "ai"
import { LogoRequestSchema, type LogoResponseSchema } from "@/app/lib/poru-schema"
import { LOGO_SYSTEM_PROMPT } from "@/app/lib/master-prompts"
import { createSuccessResponse, createErrorResponse, validateRequest, logApiCall } from "@/app/lib/api-utils"
import type { z } from "zod"

export const runtime = "edge"

export async function POST(req: Request) {
  const startTime = performance.now()

  try {
    const payload = await validateRequest(req, LogoRequestSchema)
    const { brand_name, description, color_palette } = payload

    const colorContext = color_palette
      ? `Primary color: ${color_palette.primary}${color_palette.accent ? `, Accent: ${color_palette.accent}` : ""}`
      : ""

    const { text } = await generateText({
      model: "openai/gpt-4o-mini",
      system: LOGO_SYSTEM_PROMPT,
      prompt: `Create a logo prompt for: ${brand_name}
Description: ${description}
${colorContext}

Return a detailed, vivid prompt suitable for DALL-E (50-100 words).`,
      temperature: 0.8,
      maxTokens: 150,
    })

    const response: z.infer<typeof LogoResponseSchema> = {
      logo_prompt: text.trim(),
    }

    const duration = performance.now() - startTime
    logApiCall("/api/logo", "POST", 200, duration)

    return createSuccessResponse(response)
  } catch (error) {
    const duration = performance.now() - startTime
    logApiCall("/api/logo", "POST", 500, duration)
    return createErrorResponse(error)
  }
}
