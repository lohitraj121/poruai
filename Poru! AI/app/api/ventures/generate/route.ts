import { generateObject } from "ai"
import { z } from "zod"
import { createSuccessResponse, createErrorResponse, validateRequest, logApiCall } from "@/app/lib/api-utils"
import type { VentureGenerationRequest } from "@/app/lib/api-types"

export const runtime = "edge"

const RequestSchema = z.object({
  idea: z.string().min(10).max(1000),
  context: z
    .object({
      industry: z.string().optional(),
      targetMarket: z.string().optional(),
      fundingStage: z.string().optional(),
    })
    .optional(),
})

const VentureSchema = z.object({
  name: z.string().describe("Creative venture name based on the idea"),
  tagline: z.string().describe("Compelling one-line tagline"),
  description: z.string().describe("Detailed business description"),
  businessModel: z.string().describe("Type of business model (SaaS, Marketplace, etc)"),
  targetMarket: z.string().describe("Primary target market description"),
  targetMarketSize: z.string().describe("TAM estimate"),
  revenue1Y: z.number().describe("Year 1 revenue projection in thousands"),
  revenue3Y: z.number().describe("Year 3 revenue projection in thousands"),
  revenue5Y: z.number().describe("Year 5 revenue projection in thousands"),
  marketSize: z.string().describe("Total addressable market"),
  launchDate: z.string().describe("Suggested launch quarter and year"),
  fundingTarget: z.string().describe("Suggested seed funding amount"),
  competitiveAdvantage: z.string().describe("Key competitive advantages"),
  gtmStrategy: z.array(z.string()).describe("Go-to-market strategy points"),
  keyMetrics: z
    .array(
      z.object({
        label: z.string(),
        value: z.string(),
        description: z.string(),
      }),
    )
    .describe("Key success metrics"),
  teamSize: z.string().describe("Recommended team size to start"),
  runway: z.string().describe("Suggested runway before fundraising"),
})

export async function POST(req: Request) {
  const startTime = Date.now()

  try {
    const payload = await validateRequest<VentureGenerationRequest>(req, RequestSchema)

    if (!payload.idea.trim()) {
      throw new Error("Idea cannot be empty or only whitespace")
    }

    const contextStr = payload.context
      ? `
Industry context: ${payload.context.industry || "Not specified"}
Target market: ${payload.context.targetMarket || "Not specified"}
Funding stage: ${payload.context.fundingStage || "Seed"}
      `.trim()
      : ""

    const systemPrompt = `You are Poru! AI, an AI co-founder that transforms ideas into complete business blueprints.

${contextStr ? `Context:\n${contextStr}\n` : ""}

Based on the business idea provided, generate a comprehensive venture profile with:
- Realistic, ambitious revenue projections grounded in market data
- Thorough market analysis with TAM estimates and market penetration assumptions
- Practical, step-by-step go-to-market strategy
- Clear competitive positioning and differentiation
- Recommended team structure and hiring priorities
- Key metrics to track success

Make the venture name memorable and marketable, projections achievable yet ambitious, and strategies immediately actionable.
Tone: visionary yet grounded, like an experienced co-founder advising a new startup founder.`

    const { object: ventureData } = await generateObject({
      model: "openai/gpt-4o",
      schema: VentureSchema,
      prompt: `${systemPrompt}\n\nBusiness Idea: "${payload.idea}"`,
      temperature: 0.7,
    })

    logApiCall("/api/ventures/generate", "POST", 200, Date.now() - startTime)
    return createSuccessResponse(ventureData, 201)
  } catch (error) {
    logApiCall("/api/ventures/generate", "POST", 500, Date.now() - startTime)
    return createErrorResponse(error)
  }
}
