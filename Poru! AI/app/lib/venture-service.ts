export interface VentureData {
  id: string
  idea: string
  name: string
  tagline: string
  description: string
  businessModel: string
  targetMarket: string
  targetMarketSize: string
  revenue1Y: number
  revenue3Y: number
  revenue5Y: number
  marketSize: string
  launchDate: string
  fundingTarget: string
  competitiveAdvantage: string
  gtmStrategy: string[]
  keyMetrics: Array<{
    label: string
    value: string
    description: string
  }>
  teamSize: string
  runway: string
  logo: string
  mockup: string
  projections: {
    monthlyRevenue: number[]
    monthlyUsers: number[]
    churnRate: number
    ltv: number
    cac: number
    burnRate: number
    runway: number
    breakEvenMonth: number
    keyAssumptions: string[]
    riskFactors: string[]
    growthLevers: string[]
  }
  createdAt: string
  updatedAt: string
}

export async function generateVenture(idea: string): Promise<VentureData> {
  try {
    // Generate base venture data
    const ventureRes = await fetch("/api/ventures/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idea }),
    })

    if (!ventureRes.ok) throw new Error("Failed to generate venture")
    const ventureData = await ventureRes.json()

    // Generate logo in parallel
    const logoRes = await fetch("/api/ventures/logo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ventureName: ventureData.name,
        description: ventureData.description,
      }),
    })

    const logoData = logoRes.ok ? await logoRes.json() : { logo: "∞" }

    // Generate mockup in parallel
    const mockupRes = await fetch("/api/ventures/mockup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ventureName: ventureData.name,
        tagline: ventureData.tagline,
        description: ventureData.description,
        primaryColor: "#00FFC8",
      }),
    })

    const mockupData = mockupRes.ok ? await mockupRes.json() : { mockup: "" }

    // Generate projections in parallel
    const projectionsRes = await fetch("/api/ventures/projections", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ventureName: ventureData.name,
        businessModel: ventureData.businessModel,
        targetMarket: ventureData.targetMarket,
        fundingAmount: Number.parseInt(ventureData.fundingTarget),
      }),
    })

    const projectionsData = projectionsRes.ok
      ? await projectionsRes.json()
      : {
          monthlyRevenue: [],
          monthlyUsers: [],
          churnRate: 0,
          ltv: 0,
          cac: 0,
          burnRate: 0,
          runway: 0,
          breakEvenMonth: 0,
          keyAssumptions: [],
          riskFactors: [],
          growthLevers: [],
        }

    const completeVenture: VentureData = {
      id: `venture-${Date.now()}`,
      idea,
      ...ventureData,
      logo: logoData.logo || "∞",
      mockup: mockupData.mockup || "",
      projections: projectionsData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    // Store in sessionStorage for demo
    if (typeof window !== "undefined") {
      sessionStorage.setItem("currentVenture", JSON.stringify(completeVenture))
    }

    return completeVenture
  } catch (error) {
    console.error("Error generating venture:", error)
    throw error
  }
}

export function getCurrentVenture(): VentureData | null {
  if (typeof window === "undefined") return null
  const stored = sessionStorage.getItem("currentVenture")
  return stored ? JSON.parse(stored) : null
}
