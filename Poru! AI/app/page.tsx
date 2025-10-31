"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowRight, Sparkles, Zap, Rocket } from "lucide-react"
import { useRouter } from "next/navigation"

export default function LandingPage() {
  const [idea, setIdea] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (idea.trim()) {
      setIsSubmitted(true)
      setTimeout(() => {
        router.push(`/processing?idea=${encodeURIComponent(idea)}`)
      }, 500)
    }
  }

  return (
    <main className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Animated background gradient */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-background to-secondary/10 opacity-40" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-30 animate-float" />
        <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-accent/20 rounded-full blur-3xl opacity-20 animate-float animation-delay-2000" />
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border/10 backdrop-blur-md bg-background/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-accent" />
            <h1 className="text-xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              Poru!
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm">
              Docs
            </Button>
            <Button size="sm">Sign In</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/50 border border-border/50 mb-6">
            <Zap className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-muted-foreground">AI-powered venture creation</span>
          </div>

          {/* Main Headline */}
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6 text-balance">
            From Vision to{" "}
            <span className="bg-gradient-to-r from-accent via-primary to-secondary bg-clip-text text-transparent">
              Venture
            </span>
          </h2>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto text-balance leading-relaxed">
            Your AI co-founder that transforms your wildest ideas into fully-fledged businesses. Turn imagination into
            innovation.
          </p>

          {/* Hero Input Form */}
          <form onSubmit={handleSubmit} className="mb-16">
            <div className="glass rounded-2xl p-1 max-w-2xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-2 p-2">
                <Input
                  type="text"
                  placeholder="Tell us your brilliant idea..."
                  value={idea}
                  onChange={(e) => setIdea(e.target.value)}
                  className="flex-1 bg-card/30 border-0 text-foreground placeholder:text-muted-foreground/60 text-base px-4 py-3"
                />
                <Button
                  type="submit"
                  disabled={!idea.trim() || isSubmitted}
                  className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3 rounded-lg font-semibold flex items-center gap-2 whitespace-nowrap"
                >
                  <span>{isSubmitted ? "Processing..." : "Create"}</span>
                  {!isSubmitted && <ArrowRight className="w-4 h-4" />}
                </Button>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              Transform your idea into a complete business plan in minutes
            </p>
          </form>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              {
                icon: Rocket,
                title: "Instant Company",
                description: "Generate complete business structures",
              },
              {
                icon: Sparkles,
                title: "AI Strategy",
                description: "Get actionable go-to-market plans",
              },
              {
                icon: Zap,
                title: "Live Domain",
                description: "Website & hosting ready to launch",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="glass rounded-xl p-6 border border-border/30 hover:border-accent/50 transition-colors group"
              >
                <feature.icon className="w-8 h-8 text-accent mb-3 group-hover:text-primary transition-colors" />
                <h3 className="font-semibold mb-2 text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 border-t border-border/10">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-4">Ready to build something amazing?</h3>
          <p className="text-muted-foreground mb-8">
            Join founders and innovators who are building their ventures with Poru! AI
          </p>
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8">
            Get Started
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/10 py-8 px-4 sm:px-6 lg:px-8 bg-card/20">
        <div className="max-w-6xl mx-auto text-center text-sm text-muted-foreground">
          <p>© 2025 Poru! AI. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
