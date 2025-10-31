import { generateText } from "ai"
import { z } from "zod"
import { createSuccessResponse, createErrorResponse, validateRequest, logApiCall } from "@/app/lib/api-utils"
import type { LogoGenerationRequest } from "@/app/lib/api-types"

export const runtime = "edge"

const RequestSchema = z.object({
  ventureName: z.string().min(1).max(100),
  description: z.string().max(500).optional(),
  style: z.enum(["minimal", "modern", "bold"]).default("modern"),
  colors: z
    .object({
      primary: z.string().regex(/^#[0-9A-F]{6}$/i),
      secondary: z
        .string()
        .regex(/^#[0-9A-F]{6}$/i)
        .optional(),
    })
    .optional(),
})

export async function POST(req: Request) {
  const startTime = Date.now()

  try {
    const payload = await validateRequest<LogoGenerationRequest>(req, RequestSchema)

    const colorSpec = payload.colors
      ? `Primary brand color: ${payload.colors.primary}${payload.colors.secondary ? `, Secondary: ${payload.colors.secondary}` : ""}`
      : "Use modern gradient with teal (#00FFC8) and electric blue (#0077FF)"

    const { text: svgLogo } = await generateText({
      model: "openai/gpt-4o",
      prompt: `You are an expert minimalist logo designer specializing in tech startups.

Create a ${payload.style} SVG logo for: ${payload.ventureName}
${payload.description ? `Business: ${payload.description}` : ""}
${colorSpec}

Requirements:
- Return ONLY valid SVG code wrapped in <svg> tags
- Dimensions: 200x200 viewBox
- ${payload.style === "minimal" ? "Extremely simple and iconic, single or dual color" : "Professional and modern"}
- Scalable vector design
- Company name or clever initials integration
- No text explanations, only SVG code

Output format: <svg>...complete valid SVG...</svg>`,
      maxOutputTokens: 1500,
      temperature: 0.8,
    })

    const cleanedSvg = svgLogo
      .replace(/^```svg\n?|\n?```$/g, "")
      .replace(/^```\n?|\n?```$/g, "")
      .trim()

    if (!cleanedSvg.includes("<svg")) {
      throw new Error("Failed to generate valid SVG logo")
    }

    logApiCall("/api/ventures/logo", "POST", 200, Date.now() - startTime)
    return createSuccessResponse({ logo: cleanedSvg }, 201)
  } catch (error) {
    logApiCall("/api/ventures/logo", "POST", 500, Date.now() - startTime)
    return createErrorResponse(error)
  }
}
