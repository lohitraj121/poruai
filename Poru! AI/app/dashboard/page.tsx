"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { BarChart3, Zap, TrendingUp, Users, Target, Lightbulb, ArrowRight, Download, Share2, Edit2 } from "lucide-react"
import {
  transformVentureToDashboard,
  generateNextSteps,
  formatCurrency,
  type TransformedDashboardData,
} from "@/app/lib/dashboard-transformer"
import { VentureCache } from "@/app/lib/venture-cache"
import { ProjectionChart } from "@/app/components/projections-chart"
import { LogoRenderer } from "@/app/lib/image-renderer"
import { MockupPreview } from "@/app/lib/image-renderer"
import { ChatButton } from "@/app/components/chat-button"

interface DashboardCard {
  icon: React.ReactNode
  title: string
  description: string
  value: string
  color: "accent" | "primary" | "secondary"
  trend?: number
  trendLabel?: string
}

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [loading, setLoading] = useState(true)
  const [dashboardData, setDashboardData] = useState<TransformedDashboardData | null>(null)
  const [nextSteps, setNextSteps] = useState<string[]>([])

  useEffect(() => {
    const loadDashboard = async () => {
      setLoading(true)
      try {
        const venture = VentureCache.getCurrentData()
        if (venture) {
          const transformed = transformVentureToDashboard(venture)
          const steps = generateNextSteps(venture)
          setDashboardData(transformed)
          setNextSteps(steps)
        }
      } catch (error) {
        console.error("Error loading dashboard:", error)
      } finally {
        setLoading(false)
      }
    }

    loadDashboard()
  }, [])

  if (loading || !dashboardData) {
    return (
      <main className="min-h-screen bg-background text-foreground overflow-hidden flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block">
            <div className="w-12 h-12 rounded-full border-2 border-accent border-t-transparent animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground">Loading your venture dashboard...</p>
          </div>
        </div>
      </main>
    )
  }

  const { venture, cards, keyMetrics, sections, charts } = dashboardData

  const dashboardCards: DashboardCard[] = [
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Business Model",
      description: "AI-generated B2B SaaS platform",
      value: cards[0].value,
      color: "accent",
      trend: cards[0].trend,
      trendLabel: cards[0].trendLabel,
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Target Market",
      description: "Primary customer segment",
      value: cards[1].value,
      color: "primary",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Revenue Projection",
      description: "Year 1 revenue estimate",
      value: cards[2].value,
      color: "secondary",
      trend: cards[2].trend,
      trendLabel: cards[2].trendLabel,
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "TAM",
      description: "Total addressable market",
      value: cards[3].value,
      color: "accent",
    },
  ]

  return (
    <main className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-background to-primary/5 opacity-40" />
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-25" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl opacity-20" />
      </div>

      {/* Navigation Header */}
      <nav className="sticky top-0 z-50 border-b border-border/10 backdrop-blur-md bg-background/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent to-primary flex items-center justify-center">
              <Zap className="w-6 h-6 text-accent-foreground" />
            </div>
            <div>
              <h1 className="font-bold text-lg">Poru! Dashboard</h1>
              <p className="text-xs text-muted-foreground">Your business venture</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              <Share2 className="w-4 h-4" />
              Share
            </Button>
            <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2">
              <Download className="w-4 h-4" />
              Export
            </Button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <div className="glass rounded-2xl p-8 border border-border/30 mb-8">
            <div className="flex items-start justify-between gap-8">
              <div className="flex items-start gap-6 flex-1">
                {/* Venture Logo */}
                <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-accent/30 to-primary/30 flex items-center justify-center text-2xl font-bold text-accent flex-shrink-0 border border-accent/50 overflow-hidden">
                  {venture.logo.includes("<svg") ? (
                    <LogoRenderer svgContent={venture.logo} />
                  ) : (
                    <span className="text-4xl">{venture.logo}</span>
                  )}
                </div>
                {/* Venture Info */}
                <div className="flex-1 pt-2">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-4xl font-bold">{venture.name}</h2>
                    <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                      <Edit2 className="w-4 h-4 text-muted-foreground" />
                    </Button>
                  </div>
                  <p className="text-lg text-accent mb-2">{venture.tagline}</p>
                  <p className="text-muted-foreground max-w-2xl">{venture.description}</p>
                </div>
              </div>
              {/* Quick Stats */}
              <div className="flex gap-6">
                <div className="text-right">
                  <p className="text-sm text-muted-foreground mb-1">Created</p>
                  <p className="font-semibold">{new Date(venture.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="w-px bg-border/20" />
                <div className="text-right">
                  <p className="text-sm text-muted-foreground mb-1">Status</p>
                  <div className="flex items-center gap-2 justify-end">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                    <p className="font-semibold capitalize">{venture.status}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Header Section */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold mb-2">Your Venture Overview</h3>
              <p className="text-muted-foreground">AI-generated business plan with custom projections and insights</p>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex gap-2 border-b border-border/20">
            {["overview", "projections", "strategy", "team"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-3 text-sm font-medium transition-all border-b-2 ${
                  activeTab === tab
                    ? "border-accent text-accent"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {dashboardCards.map((card, i) => (
            <div
              key={i}
              className="glass rounded-xl p-6 border border-border/30 hover:border-accent/50 transition-all group"
            >
              <div
                className={`w-12 h-12 rounded-lg bg-${card.color}/20 flex items-center justify-center text-${card.color} mb-4 group-hover:scale-110 transition-transform`}
              >
                {card.icon}
              </div>
              <p className="text-sm text-muted-foreground mb-2">{card.title}</p>
              <div className="flex items-center justify-between">
                <p className="text-2xl font-bold">{card.value}</p>
                {card.trend !== undefined && (
                  <div className="flex items-center gap-1 text-xs text-accent">
                    <TrendingUp className="w-3 h-3" />
                    <span>{card.trend}%</span>
                  </div>
                )}
              </div>
              <p className="text-xs text-muted-foreground/70 mt-2">{card.description}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Website Mockup Sidebar */}
          <div className="lg:col-span-1 order-2 lg:order-1">
            <div className="glass rounded-xl p-4 border border-border/30 sticky top-24 max-h-96 overflow-hidden">
              <h3 className="text-sm font-bold mb-4 text-muted-foreground uppercase tracking-wide">Website Preview</h3>
              {venture.mockup ? (
                <MockupPreview htmlContent={venture.mockup} />
              ) : (
                <div className="bg-gradient-to-b from-muted to-background rounded-2xl p-2 border-8 border-muted/40 h-80 flex items-center justify-center">
                  <p className="text-muted-foreground text-sm">Mockup loading...</p>
                </div>
              )}
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-6 order-1 lg:order-2">
            {/* Overview Tab */}
            {activeTab === "overview" && (
              <>
                <div className="glass rounded-xl p-8 border border-border/30">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-accent" />
                    Business Summary
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">{sections.businessSummary}</p>
                  <button className="text-accent hover:text-accent/80 text-sm font-medium flex items-center gap-2 transition-colors">
                    Read full business plan <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="glass rounded-xl p-8 border border-border/30">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Target className="w-5 h-5 text-primary" />
                    Go-to-Market Strategy
                  </h3>
                  <div className="space-y-3">
                    {sections.gtmStrategy.map((item, i) => (
                      <div key={i} className="flex gap-3 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Projections Tab */}
            {activeTab === "projections" && (
              <>
                <ProjectionChart
                  data={charts.revenue}
                  title="Revenue Projections"
                  description="24-month revenue forecast"
                  dataKeys={[{ key: "value", name: "Monthly Revenue", color: "#00FFC8" }]}
                  type="area"
                />
                <ProjectionChart
                  data={charts.users}
                  title="User Growth"
                  description="Projected active users over time"
                  dataKeys={[{ key: "value", name: "Active Users", color: "#0077FF" }]}
                />
                <ProjectionChart
                  data={charts.cashBurn}
                  title="Cash Burn Rate"
                  description="Monthly operating expenses"
                  dataKeys={[{ key: "value", name: "Monthly Burn", color: "#FF6B6B" }]}
                />
              </>
            )}

            {/* Strategy Tab */}
            {activeTab === "strategy" && (
              <>
                <div className="glass rounded-xl p-8 border border-border/30">
                  <h3 className="text-xl font-bold mb-4">Competitive Advantage</h3>
                  <p className="text-muted-foreground leading-relaxed">{dashboardCards[0].description}</p>
                </div>
                <div className="glass rounded-xl p-8 border border-border/30">
                  <h3 className="text-xl font-bold mb-4">Team Recommendation</h3>
                  <p className="text-muted-foreground leading-relaxed">{sections.teamRecommendation}</p>
                </div>
              </>
            )}

            {/* Team Tab */}
            {activeTab === "team" && (
              <div className="glass rounded-xl p-8 border border-border/30">
                <h3 className="text-xl font-bold mb-6">Financial Highlights</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Year 1 Revenue</p>
                    <p className="text-2xl font-bold">{formatCurrency(sections.financialHighlights.year1)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Year 3 Revenue</p>
                    <p className="text-2xl font-bold">{formatCurrency(sections.financialHighlights.year3)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Year 5 Revenue</p>
                    <p className="text-2xl font-bold">{formatCurrency(sections.financialHighlights.year5)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Break-even</p>
                    <p className="text-2xl font-bold">{sections.financialHighlights.breakEven}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6 order-3">
            {/* Key Metrics */}
            <div className="glass rounded-xl p-6 border border-border/30">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-secondary" />
                Key Metrics
              </h3>
              <div className="space-y-3">
                {keyMetrics.map((metric, i) => (
                  <div key={i} className="border-b border-border/20 pb-3 last:border-0">
                    <p className="text-xs text-muted-foreground mb-1">{metric.label}</p>
                    <p className="font-semibold text-sm">{metric.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Next Steps */}
            <div className="glass rounded-xl p-6 border border-border/30">
              <h3 className="font-bold mb-4">Next Steps</h3>
              <div className="space-y-2">
                {nextSteps.map((step, i) => (
                  <button
                    key={i}
                    className="w-full text-left px-4 py-2 rounded-lg bg-card/50 hover:bg-card text-sm text-foreground transition-colors"
                  >
                    {step}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <ChatButton
        venture={{
          ventureId: venture.id,
          brand: venture.name,
          summary: venture.description,
          targetAudience: sections.targetMarket || "Enterprise users",
          businessModel: cards[0]?.value || "SaaS",
          financials: {
            currentRevenue: 0,
            goal: sections.financialHighlights?.year1 || 100000,
          },
        }}
      />
    </main>
  )
}
