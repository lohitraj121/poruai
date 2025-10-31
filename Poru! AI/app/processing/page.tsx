"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Sparkles, CheckCircle2, Loader2 } from "lucide-react"
import { VentureCache } from "@/app/lib/venture-cache"
import { generateVenture } from "@/app/lib/venture-service"

interface ProcessingStep {
  id: string
  label: string
  status: "pending" | "loading" | "complete"
  error?: string
}

export default function ProcessingPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const idea = searchParams.get("idea") || "Your Amazing Business Idea"

  const [steps, setSteps] = useState<ProcessingStep[]>([
    { id: "1", label: "Analyzing your vision", status: "loading" },
    { id: "2", label: "Generating business model", status: "pending" },
    { id: "3", label: "Creating go-to-market strategy", status: "pending" },
    { id: "4", label: "Building financial projections", status: "pending" },
    { id: "5", label: "Setting up your website", status: "pending" },
  ])

  const [isError, setIsError] = useState(false)

  useEffect(() => {
    const processVenture = async () => {
      try {
        console.log("[v0] Starting venture generation for idea:", idea)

        // Update step 1 to complete
        setSteps((prev) =>
          prev.map((step) =>
            step.id === "1" ? { ...step, status: "complete" } : step.id === "2" ? { ...step, status: "loading" } : step,
          ),
        )

        await new Promise((resolve) => setTimeout(resolve, 2000))

        // Generate venture data with all APIs
        console.log("[v0] Calling generateVenture API")
        const ventureData = await generateVenture(idea)

        // Update step 2
        setSteps((prev) =>
          prev.map((step) =>
            step.id === "2" ? { ...step, status: "complete" } : step.id === "3" ? { ...step, status: "loading" } : step,
          ),
        )

        await new Promise((resolve) => setTimeout(resolve, 1500))

        // Update step 3
        setSteps((prev) =>
          prev.map((step) =>
            step.id === "3" ? { ...step, status: "complete" } : step.id === "4" ? { ...step, status: "loading" } : step,
          ),
        )

        await new Promise((resolve) => setTimeout(resolve, 1500))

        // Update step 4
        setSteps((prev) =>
          prev.map((step) =>
            step.id === "4" ? { ...step, status: "complete" } : step.id === "5" ? { ...step, status: "loading" } : step,
          ),
        )

        await new Promise((resolve) => setTimeout(resolve, 1500))

        // Update step 5 - complete
        setSteps((prev) => prev.map((step) => (step.id === "5" ? { ...step, status: "complete" } : step)))

        // Store venture in cache
        VentureCache.save(ventureData.id, ventureData)
        VentureCache.setCurrent(ventureData.id)

        console.log("[v0] Venture data saved:", ventureData)

        // Redirect to dashboard after completion
        await new Promise((resolve) => setTimeout(resolve, 1000))
        router.push("/dashboard")
      } catch (error) {
        console.error("[v0] Error generating venture:", error)
        setIsError(true)
        setSteps((prev) =>
          prev.map((step) =>
            step.status === "loading"
              ? {
                  ...step,
                  status: "pending",
                  error: "Failed to generate. Please try again.",
                }
              : step,
          ),
        )
      }
    }

    processVenture()
  }, [idea, router])

  return (
    <main className="min-h-screen bg-background text-foreground overflow-hidden flex items-center justify-center px-4">
      {/* Animated background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-background to-primary/5 opacity-40" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/15 rounded-full blur-3xl opacity-20 animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/15 rounded-full blur-3xl opacity-15 animate-pulse-glow" />
      </div>

      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-card/50 border border-accent/30 mb-6 mx-auto">
            <Sparkles className={`w-8 h-8 text-accent ${!isError ? "animate-spin" : ""}`} />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-balance">
            {isError ? "Something went wrong" : "Creating your venture..."}
          </h1>
          <p className="text-lg text-muted-foreground mb-2">{idea}</p>
          <p className="text-sm text-muted-foreground/60">
            {isError ? "Please try again" : "Our AI is working its magic to turn your idea into reality"}
          </p>
        </div>

        {/* Progress Steps */}
        <div className="space-y-4">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-start gap-4">
              {/* Step Number/Icon */}
              <div className="mt-1 flex-shrink-0">
                {step.status === "complete" ? (
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-accent" />
                  </div>
                ) : step.status === "loading" ? (
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                    <Loader2 className="w-5 h-5 text-primary animate-spin" />
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-full bg-muted/30 flex items-center justify-center border border-border/50">
                    <span className="text-xs font-semibold text-muted-foreground">{index + 1}</span>
                  </div>
                )}
              </div>

              {/* Step Content */}
              <div className="flex-1 min-w-0">
                <div className="glass rounded-lg p-4 border border-border/30">
                  <p
                    className={`font-medium transition-colors ${
                      step.status === "complete"
                        ? "text-accent"
                        : step.status === "loading"
                          ? "text-primary"
                          : "text-muted-foreground"
                    }`}
                  >
                    {step.label}
                  </p>
                  {step.status === "loading" && <p className="text-xs text-muted-foreground/70 mt-1">In progress...</p>}
                  {step.status === "complete" && <p className="text-xs text-accent/70 mt-1">Complete</p>}
                  {step.error && <p className="text-xs text-red-400 mt-1">{step.error}</p>}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Message */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground/60">
            {isError
              ? "An error occurred during venture generation. Please go back and try again."
              : "This typically takes 15-30 seconds. You'll be redirected automatically."}
          </p>
        </div>
      </div>
    </main>
  )
}

