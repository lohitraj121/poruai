import { generateObject } from "ai"
import { DomainRequestSchema, DomainResponseSchema } from "@/app/lib/poru-schema"
import { DOMAIN_SYSTEM_PROMPT } from "@/app/lib/master-prompts"
import { createSuccessResponse, createErrorResponse, validateRequest, logApiCall } from "@/app/lib/api-utils"

export const runtime = "edge"

export async function POST(req: Request) {
  const startTime = performance.now()

  try {
    const payload = await validateRequest(req, DomainRequestSchema)
    const { brand_name, preferences } = payload

    const tldPreference = preferences?.tlds?.join(", ") || ".ai, .io, .app, .com"

    const { object } = await generateObject({
      model: "openai/gpt-4o-mini",
      schema: DomainResponseSchema,
      system: DOMAIN_SYSTEM_PROMPT,
      prompt: `Suggest 3-5 creative domain names for "${brand_name}".
Prefer these TLDs: ${tldPreference}
Make them memorable, brandable, and suitable for a tech venture.`,
      temperature: 0.8,
    })

    const duration = performance.now() - startTime
    logApiCall("/api/domain", "POST", 200, duration)

    return createSuccessResponse(object)
  } catch (error) {
    const duration = performance.now() - startTime
    logApiCall("/api/domain", "POST", 500, duration)
    return createErrorResponse(error)
  }
}
