import { generateObject } from "ai"
import { z } from "zod"
import { createSuccessResponse, createErrorResponse, validateRequest, logApiCall } from "@/app/lib/api-utils"
import type { ProjectionsRequest } from "@/app/lib/api-types"

export const runtime = "edge"

const RequestSchema = z.object({
  ventureName: z.string().min(1).max(100),
  businessModel: z.enum(["SaaS", "Marketplace", "B2B", "B2C", "Content", "Freemium"]),
  targetMarket: z.string().max(300).optional(),
  fundingAmount: z.number().min(0).optional(),
  assumptions: z
    .object({
      monthlyGrowthRate: z.number().min(0).max(0.5).optional(),
      churnRate: z.number().min(0).max(0.1).optional(),
      customerAcquisitionCost: z.number().min(0).optional(),
    })
    .optional(),
})

const ProjectionsSchema = z.object({
  monthlyRevenue: z.array(z.number()).describe("Monthly revenue projection for first 24 months"),
  monthlyUsers: z.array(z.number()).describe("Monthly active users projection for first 24 months"),
  churnRate: z.number().describe("Monthly churn rate as percentage"),
  ltv: z.number().describe("Lifetime value per customer"),
  cac: z.number().describe("Customer acquisition cost"),
  burnRate: z.number().describe("Monthly burn rate in thousands"),
  runway: z.number().describe("Months of runway with current burn rate"),
  breakEvenMonth: z.number().describe("Month when venture reaches break-even"),
  keyAssumptions: z.array(z.string()).describe("Key assumptions underlying projections"),
  riskFactors: z.array(z.string()).describe("Key risk factors to monitor"),
  growthLevers: z.array(z.string()).describe("Potential growth accelerators"),
})

export async function POST(req: Request) {
  const startTime = Date.now()

  try {
    const payload = await validateRequest<ProjectionsRequest>(req, RequestSchema)

    const assumptionsStr = payload.assumptions
      ? `
Monthly growth rate: ${(payload.assumptions.monthlyGrowthRate || 0.1) * 100}%
Churn rate: ${(payload.assumptions.churnRate || 0.05) * 100}%
CAC: $${payload.assumptions.customerAcquisitionCost || 500}
      `.trim()
      : ""

    const { object: projections } = await generateObject({
      model: "openai/gpt-4o",
      schema: ProjectionsSchema,
      prompt: `You are a financial forecasting expert for early-stage startups.

Company: ${payload.ventureName}
Business Model: ${payload.businessModel}
Target Market: ${payload.targetMarket || "TAM varies by region"}
Initial Funding: $${payload.fundingAmount || 250}K

${assumptionsStr ? `Custom Assumptions:\n${assumptionsStr}\n` : ""}

Generate realistic 24-month financial projections:
- Conservative but ambitious growth for ${payload.businessModel} model
- Industry-standard metrics (LTV, CAC, churn)
- Monthly granularity
- Clear, documented assumptions
- Identified risk factors and growth opportunities

Base all calculations on:
- Comparable company benchmarks
- Market adoption curves for the ${payload.businessModel} model
- Realistic operational scaling
- Standard SaaS/marketplace metrics where applicable

Ensure projections are achievable with proper execution.`,
      temperature: 0.7,
    })

    logApiCall("/api/ventures/projections", "POST", 200, Date.now() - startTime)
    return createSuccessResponse(projections, 201)
  } catch (error) {
    logApiCall("/api/ventures/projections", "POST", 500, Date.now() - startTime)
    return createErrorResponse(error)
  }
}

