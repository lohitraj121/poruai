"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Globe, Server, CheckCircle2, Lock, Zap, ArrowRight, Search } from "lucide-react"

interface DomainOption {
  name: string
  price: number
  isAvailable: boolean
  isPremium: boolean
}

interface HostingPlan {
  id: string
  name: string
  price: number
  features: string[]
  recommended: boolean
}

export default function DomainHostingPage() {
  const [domainSearch, setDomainSearch] = useState("")
  const [selectedDomain, setSelectedDomain] = useState<string | null>(null)
  const [selectedHosting, setSelectedHosting] = useState("starter")
  const [searchResults, setSearchResults] = useState<DomainOption[]>([])
  const [hasSearched, setHasSearched] = useState(false)

  const hostingPlans: HostingPlan[] = [
    {
      id: "starter",
      name: "Starter",
      price: 9,
      features: ["1 website", "10 GB storage", "50 GB bandwidth", "Basic analytics", "Email support"],
      recommended: false,
    },
    {
      id: "professional",
      name: "Professional",
      price: 29,
      features: [
        "Unlimited websites",
        "100 GB storage",
        "500 GB bandwidth",
        "Advanced analytics",
        "Priority support",
        "SSL certificate",
        "Daily backups",
      ],
      recommended: true,
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: 99,
      features: [
        "Everything in Professional",
        "Unlimited storage",
        "Unlimited bandwidth",
        "24/7 phone support",
        "Custom integrations",
        "Dedicated account manager",
        "99.99% uptime SLA",
      ],
      recommended: false,
    },
  ]

  const handleDomainSearch = () => {
    if (!domainSearch.trim()) return

    // Mock search results
    const mockResults: DomainOption[] = [
      {
        name: `${domainSearch}.com`,
        price: 12.99,
        isAvailable: true,
        isPremium: false,
      },
      {
        name: `${domainSearch}.io`,
        price: 45.99,
        isAvailable: true,
        isPremium: true,
      },
      {
        name: `${domainSearch}.co`,
        price: 29.99,
        isAvailable: true,
        isPremium: false,
      },
      {
        name: `${domainSearch}.app`,
        price: 15.99,
        isAvailable: false,
        isPremium: false,
      },
    ]

    setSearchResults(mockResults)
    setHasSearched(true)
  }

  return (
    <main className="min-h-screen bg-background text-foreground overflow-hidden">
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-background to-primary/5 opacity-40" />
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-25" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl opacity-20" />
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border/10 backdrop-blur-md bg-background/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="font-bold text-lg">Domain & Hosting</h1>
            <p className="text-xs text-muted-foreground">Get your business online</p>
          </div>
          <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2">
            Complete Setup
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Domain Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-2">Choose Your Domain</h2>
          <p className="text-muted-foreground mb-8">Your domain is your business identity online</p>

          {/* Search Box */}
          <div className="glass rounded-xl p-6 border border-border/30 mb-8">
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Globe className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  value={domainSearch}
                  onChange={(e) => setDomainSearch(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleDomainSearch()}
                  placeholder="Enter your business name (e.g., poru)"
                  className="pl-12 bg-background/50 border-border/30 text-base"
                />
              </div>
              <Button
                onClick={handleDomainSearch}
                className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 gap-2"
              >
                <Search className="w-4 h-4" />
                Search
              </Button>
            </div>
          </div>

          {/* Search Results */}
          {hasSearched && (
            <div className="space-y-3">
              {searchResults.map((domain) => (
                <div
                  key={domain.name}
                  onClick={() => domain.isAvailable && setSelectedDomain(domain.name)}
                  className={`glass rounded-lg p-4 border transition-all cursor-pointer ${
                    selectedDomain === domain.name
                      ? "border-accent bg-accent/10"
                      : domain.isAvailable
                        ? "border-border/30 hover:border-accent/50"
                        : "border-destructive/30 opacity-50 cursor-not-allowed"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div>
                        {domain.isAvailable ? (
                          <CheckCircle2 className="w-5 h-5 text-accent" />
                        ) : (
                          <Lock className="w-5 h-5 text-destructive" />
                        )}
                      </div>
                      <div>
                        <p className="font-semibold">{domain.name}</p>
                        <p className="text-xs text-muted-foreground">{domain.isAvailable ? "Available" : "Taken"}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">${domain.price}/year</p>
                      {domain.isPremium && <span className="text-xs text-accent">Premium</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!hasSearched && (
            <div className="glass rounded-lg p-12 border border-border/30 text-center">
              <Globe className="w-12 h-12 text-muted-foreground/40 mx-auto mb-4" />
              <p className="text-muted-foreground">Search for available domains above</p>
            </div>
          )}
        </div>

        {/* Hosting Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-2">Choose Hosting Plan</h2>
          <p className="text-muted-foreground mb-8">Scale your business with reliable hosting</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {hostingPlans.map((plan) => (
              <div
                key={plan.id}
                onClick={() => setSelectedHosting(plan.id)}
                className={`glass rounded-xl border transition-all cursor-pointer relative ${
                  selectedHosting === plan.id
                    ? "border-accent bg-accent/10 ring-2 ring-accent/30"
                    : "border-border/30 hover:border-accent/50"
                } ${plan.recommended ? "md:scale-105" : ""}`}
              >
                {plan.recommended && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                      <Zap className="w-3 h-3" />
                      Recommended
                    </span>
                  </div>
                )}

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <div className="mb-6">
                    <span className="text-4xl font-bold">${plan.price}</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    className={`w-full ${
                      selectedHosting === plan.id
                        ? "bg-accent hover:bg-accent/90 text-accent-foreground"
                        : "bg-card hover:bg-card/80 text-foreground border border-border/50"
                    }`}
                  >
                    {selectedHosting === plan.id ? "Selected" : "Select Plan"}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Section */}
        <div className="glass rounded-xl p-8 border border-border/30">
          <h3 className="text-xl font-bold mb-6">Order Summary</h3>
          <div className="space-y-4 mb-6">
            <div className="flex items-center justify-between pb-4 border-b border-border/20">
              <div>
                <p className="font-medium">Selected Domain</p>
                <p className="text-sm text-muted-foreground">{selectedDomain || "No domain selected"}</p>
              </div>
              {selectedDomain && (
                <p className="font-bold">
                  ${searchResults.find((d) => d.name === selectedDomain)?.price.toFixed(2) || "0.00"}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between pb-4 border-b border-border/20">
              <div>
                <p className="font-medium">Hosting Plan</p>
                <p className="text-sm text-muted-foreground">
                  {hostingPlans.find((p) => p.id === selectedHosting)?.name}
                </p>
              </div>
              <p className="font-bold">
                ${hostingPlans.find((p) => p.id === selectedHosting)?.price.toFixed(2) || "0.00"}
              </p>
            </div>

            <div className="flex items-center justify-between">
              <p className="text-lg font-bold">Total (Monthly)</p>
              <p className="text-2xl font-bold text-accent">
                $
                {(
                  (searchResults.find((d) => d.name === selectedDomain)?.price || 0) / 12 +
                  (hostingPlans.find((p) => p.id === selectedHosting)?.price || 0)
                ).toFixed(2)}
              </p>
            </div>
          </div>

          <Button
            disabled={!selectedDomain}
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground py-6 font-semibold gap-2"
          >
            <Server className="w-5 h-5" />
            Complete Setup & Launch
          </Button>
        </div>
      </div>
    </main>
  )
}

