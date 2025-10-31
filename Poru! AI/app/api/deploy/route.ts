import { generateObject } from "ai"
import { DeployRequestSchema, DeployResponseSchema } from "@/app/lib/poru-schema"
import { DEPLOY_SYSTEM_PROMPT } from "@/app/lib/master-prompts"
import { createSuccessResponse, createErrorResponse, validateRequest, logApiCall } from "@/app/lib/api-utils"

export const runtime = "edge"

export async function POST(req: Request) {
  const startTime = performance.now()

  try {
    const payload = await validateRequest(req, DeployRequestSchema)
    const { venture_name, template = "minimal" } = payload

    const { object } = await generateObject({
      model: "openai/gpt-4o-mini",
      schema: DeployResponseSchema,
      system: DEPLOY_SYSTEM_PROMPT,
      prompt: `Generate deployment instructions for deploying "${venture_name}" (${template} template) to Vercel.
Include framework, runtime, and step-by-step deployment process.`,
      temperature: 0.7,
    })

    const duration = performance.now() - startTime
    logApiCall("/api/deploy", "POST", 200, duration)

    return createSuccessResponse(object)
  } catch (error) {
    const duration = performance.now() - startTime
    logApiCall("/api/deploy", "POST", 500, duration)
    return createErrorResponse(error)
  }
}
