import { generateText } from "ai"
import { z } from "zod"
import { createSuccessResponse, createErrorResponse, validateRequest, logApiCall } from "@/app/lib/api-utils"
import type { MockupGenerationRequest } from "@/app/lib/api-types"

export const runtime = "edge"

const RequestSchema = z.object({
  ventureName: z.string().min(1).max(100),
  tagline: z.string().max(200).optional(),
  description: z.string().max(500).optional(),
  primaryColor: z
    .string()
    .regex(/^#[0-9A-F]{6}$/i)
    .default("#00FFC8"),
  style: z.enum(["minimal", "modern", "bold"]).default("modern"),
})

export async function POST(req: Request) {
  const startTime = Date.now()

  try {
    const payload = await validateRequest<MockupGenerationRequest>(req, RequestSchema)

    const { text: htmlMockup } = await generateText({
      model: "openai/gpt-4o",
      prompt: `You are an expert web designer creating beautiful landing pages.

Company: ${payload.ventureName}
${payload.tagline ? `Tagline: ${payload.tagline}` : ""}
${payload.description ? `Description: ${payload.description}` : ""}
Brand Color: ${payload.primaryColor}
Style: ${payload.style}

Create a complete, professional HTML landing page mockup:
- Beautiful hero section with headline and CTA
- Features showcase section (3-4 key features)
- Social proof or testimonials
- Clear call-to-action
- Footer with links
- Modern ${payload.style} design
- Inline CSS (no external stylesheets)
- Mobile responsive
- Use the brand color throughout
- Glassmorphism and gradient effects for modern feel

Return ONLY complete HTML code wrapped in <html> tags:
<html>...complete valid HTML...</html>`,
      maxOutputTokens: 2500,
      temperature: 0.8,
    })

    const cleanedHtml = htmlMockup
      .replace(/^```html\n?|\n?```$/g, "")
      .replace(/^```\n?|\n?```$/g, "")
      .trim()

    if (!cleanedHtml.includes("<html") && !cleanedHtml.includes("<!DOCTYPE")) {
      throw new Error("Failed to generate valid HTML mockup")
    }

    logApiCall("/api/ventures/mockup", "POST", 200, Date.now() - startTime)
    return createSuccessResponse({ mockup: cleanedHtml }, 201)
  } catch (error) {
    logApiCall("/api/ventures/mockup", "POST", 500, Date.now() - startTime)
    return createErrorResponse(error)
  }
}
