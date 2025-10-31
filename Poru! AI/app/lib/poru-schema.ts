import { z } from "zod"

// ============================================================================
// REQUEST SCHEMAS
// ============================================================================

export const ForgeRequestSchema = z.object({
  idea: z.string().min(10).max(5000).describe("Business idea to transform into a venture"),
})

export const ChatRequestSchema = z.object({
  message: z.string().min(1).max(2000).describe("Mentorship question or statement"),
  context: z.object({
    brand: z.string().describe("Venture name"),
    sector: z.string().describe("Business sector/industry"),
    summary: z.string().optional().describe("Brief business summary"),
  }),
})

export const LogoRequestSchema = z.object({
  brand_name: z.string().describe("Brand name for logo"),
  description: z.string().optional().describe("Business description"),
  color_palette: z
    .object({
      primary: z.string().describe("Primary brand color hex"),
      accent: z.string().optional().describe("Accent color hex"),
    })
    .optional(),
})

export const DeployRequestSchema = z.object({
  venture_name: z.string().describe("Venture name to deploy"),
  template: z.enum(["minimal", "modern", "bold"]).default("minimal").describe("Website template style"),
})

export const DomainRequestSchema = z.object({
  brand_name: z.string().describe("Brand name for domain suggestions"),
  preferences: z
    .object({
      tlds: z.array(z.string()).optional().describe("Preferred TLDs (e.g., .ai, .io, .app)"),
    })
    .optional(),
})

// ============================================================================
// RESPONSE SCHEMAS
// ============================================================================

export const ForgeResponseSchema = z.object({
  brand: z.object({
    name: z.string().describe("Creative venture name"),
    tagline: z.string().describe("Compelling one-line tagline"),
    description: z.string().describe("Detailed business description"),
    logo_prompt: z.string().describe("Detailed prompt for AI logo generation"),
  }),
  business: z.object({
    summary: z.string().describe("Executive summary of the business"),
    target_audience: z.string().describe("Primary target market and audience"),
    unique_value: z.string().describe("Key unique value proposition"),
    revenue_model: z.string().describe("How the business makes money"),
  }),
  operations: z.object({
    launch_steps: z.array(z.string()).describe("Step-by-step launch roadmap (5-7 steps)"),
    team_roles: z.array(z.string()).describe("Essential team roles to hire (3-4 roles)"),
  }),
  financials: z.object({
    initial_budget_usd: z.number().describe("Initial budget needed in USD"),
    monthly_revenue_projection: z.array(z.number()).describe("Monthly revenue for first 12 months"),
    profit_break_even_month: z.number().describe("Month when venture reaches profitability"),
  }),
  website: z.object({
    theme_color: z.string().describe("Primary brand color in hex format"),
    sections: z.array(z.string()).describe("Key landing page sections"),
    tone: z.string().describe("Website voice and tone description"),
  }),
  advice: z.array(z.string()).describe("Top 3-5 strategic advice items for this venture"),
})

export const LogoResponseSchema = z.object({
  logo_prompt: z.string().describe("Detailed DALL-E prompt for logo generation"),
})

export const DeployResponseSchema = z.object({
  deploy_instructions: z.object({
    framework: z.string().describe("Web framework (Next.js, etc.)"),
    runtime: z.string().describe("Runtime environment (edge, nodejs, etc.)"),
    steps: z.array(z.string()).describe("Step-by-step deployment process"),
  }),
})

export const DomainResponseSchema = z.object({
  suggestions: z.array(z.string()).describe("3-5 suggested domain names"),
  notes: z.string().optional().describe("Additional domain strategy notes"),
})

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type ForgeRequest = z.infer<typeof ForgeRequestSchema>
export type ForgeResponse = z.infer<typeof ForgeResponseSchema>
export type ChatRequest = z.infer<typeof ChatRequestSchema>
export type LogoRequest = z.infer<typeof LogoRequestSchema>
export type LogoResponse = z.infer<typeof LogoResponseSchema>
export type DeployRequest = z.infer<typeof DeployRequestSchema>
export type DeployResponse = z.infer<typeof DeployResponseSchema>
export type DomainRequest = z.infer<typeof DomainRequestSchema>
export type DomainResponse = z.infer<typeof DomainResponseSchema>
