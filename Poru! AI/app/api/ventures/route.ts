import { generateVenture } from "@/app/lib/venture-service"

export async function POST(req: Request) {
  try {
    const { idea } = await req.json()

    if (!idea) {
      return Response.json({ error: "Idea is required" }, { status: 400 })
    }

    const ventureData = await generateVenture(idea)
    return Response.json(ventureData)
  } catch (error) {
    console.error("Error in ventures API:", error)
    return Response.json({ error: "Failed to generate venture" }, { status: 500 })
  }
}
