import type React from "react"

export interface DashboardCard {
  icon: React.ReactNode
  title: string
  description: string
  value: string
  color: "accent" | "primary" | "secondary"
  trend?: number
  trendLabel?: string
}

export interface DashboardSection {
  title: string
  description: string
  content: any
}

export interface TransformedDashboardData {
  venture: {
    id: string
    name: string
    logo: string
    tagline: string
    description: string
    createdAt: string
    status: "active" | "archived" | "draft"
  }
  cards: DashboardCard[]
  keyMetrics: Array<{
    label: string
    value: string
    description: string
    trend?: number
  }>
  sections: {
    businessSummary: string
    gtmStrategy: string[]
    financialHighlights: any
    teamRecommendation: string
  }
  charts: {
    revenue: Array<{ month: number; value: number }>
    users: Array<{ month: number; value: number }>
    cashBurn: Array<{ month: number; value: number }>
  }
}

export function transformVentureToDashboard(ventureData: any): TransformedDashboardData {
  const { projections } = ventureData

  return {
    venture: {
      id: ventureData.id,
      name: ventureData.name,
      logo: ventureData.logo || "∞",
      tagline: ventureData.tagline,
      description: ventureData.description,
      createdAt: ventureData.createdAt,
      status: "active",
    },

    cards: [
      {
        icon: null, // Will be added by component
        title: "Business Model",
        description: "AI-generated business architecture",
        value: ventureData.businessModel || "B2B SaaS",
        color: "accent",
        trend: 15,
        trendLabel: "validated",
      },
      {
        icon: null,
        title: "Target Market",
        description: "Primary customer segment",
        value: ventureData.targetMarket?.substring(0, 20) || "SMBs",
        color: "primary",
      },
      {
        icon: null,
        title: "Year 1 Revenue",
        description: "Projected ARR",
        value: `$${(ventureData.revenue1Y / 1000).toFixed(1)}M`,
        color: "secondary",
        trend: 45,
        trendLabel: "growth",
      },
      {
        icon: null,
        title: "TAM",
        description: "Total addressable market",
        value: ventureData.marketSize || "$15B+",
        color: "accent",
      },
    ],

    keyMetrics: [
      {
        label: "Funding Target",
        value: ventureData.fundingTarget,
        description: "Recommended seed round",
        trend: undefined,
      },
      {
        label: "Team Size",
        value: ventureData.teamSize,
        description: "Recommended founding team",
      },
      {
        label: "Launch Date",
        value: ventureData.launchDate,
        description: "Target market entry",
      },
      {
        label: "Runway",
        value: ventureData.runway,
        description: "Time to profitability",
      },
    ],

    sections: {
      businessSummary: ventureData.description,
      gtmStrategy: ventureData.gtmStrategy || [],
      financialHighlights: {
        year1: ventureData.revenue1Y,
        year3: ventureData.revenue3Y,
        year5: ventureData.revenue5Y,
        breakEven: projections?.breakEvenMonth || "18-24 months",
        ltv: projections?.ltv || 5000,
        cac: projections?.cac || 500,
      },
      teamRecommendation: `Start with ${ventureData.teamSize} co-founders focusing on ${
        ventureData.businessModel.includes("SaaS") ? "product and engineering" : "business development and operations"
      }. Prioritize hiring based on your strongest founding team member's expertise.`,
    },

    charts: {
      revenue: (projections?.monthlyRevenue || []).map((value: number, index: number) => ({
        month: index + 1,
        value: Math.round(value),
      })),
      users: (projections?.monthlyUsers || []).map((value: number, index: number) => ({
        month: index + 1,
        value: Math.round(value),
      })),
      cashBurn: (projections?.burnRate || []).map((value: number, index: number) => ({
        month: index + 1,
        value: Math.round(value),
      })),
    },
  }
}

export function formatCurrency(value: number): string {
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(1)}M`
  }
  if (value >= 1000) {
    return `$${(value / 1000).toFixed(1)}K`
  }
  return `$${value}`
}

export function formatNumber(value: number): string {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M`
  }
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1)}K`
  }
  return String(value)
}

export function getMetricTrend(current: number, previous: number): { trend: number; direction: "up" | "down" } {
  const change = ((current - previous) / previous) * 100
  return {
    trend: Math.abs(change),
    direction: change >= 0 ? "up" : "down",
  }
}

export function generateNextSteps(ventureData: any): string[] {
  const steps = ["Build your landing page", "Setup custom domain", "Download pitch deck"]

  if (ventureData.businessModel.includes("SaaS")) {
    steps.push("Plan product roadmap")
  }

  if (ventureData.targetMarket.includes("Enterprise")) {
    steps.push("Develop enterprise sales strategy")
  }

  steps.push("Invite team members")

  return steps
}
