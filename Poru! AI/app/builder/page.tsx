"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Layout, Type, Palette, Download, Save, RotateCcw, Smartphone, Monitor } from "lucide-react"

interface Template {
  id: string
  name: string
  preview: string
  description: string
}

interface SiteSettings {
  siteName: string
  tagline: string
  primaryColor: string
  accentColor: string
  template: string
}

export default function BuilderPage() {
  const [viewMode, setViewMode] = useState<"edit" | "preview">("edit")
  const [deviceView, setDeviceView] = useState<"desktop" | "mobile">("desktop")
  const [settings, setSettings] = useState<SiteSettings>({
    siteName: "My Awesome Business",
    tagline: "Transform ideas into impact",
    primaryColor: "#00d9ff",
    accentColor: "#0066ff",
    template: "modern",
  })

  const templates: Template[] = [
    {
      id: "modern",
      name: "Modern",
      preview: "🎨",
      description: "Clean and contemporary design",
    },
    {
      id: "minimal",
      name: "Minimal",
      preview: "⚪",
      description: "Simple and elegant approach",
    },
    {
      id: "bold",
      name: "Bold",
      preview: "⚡",
      description: "Eye-catching and vibrant",
    },
    {
      id: "classic",
      name: "Classic",
      preview: "📄",
      description: "Professional and timeless",
    },
  ]

  const handleReset = () => {
    setSettings({
      siteName: "My Awesome Business",
      tagline: "Transform ideas into impact",
      primaryColor: "#00d9ff",
      accentColor: "#0066ff",
      template: "modern",
    })
  }

  return (
    <main className="min-h-screen bg-background text-foreground overflow-hidden">
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-background to-primary/5 opacity-40" />
      </div>

      {/* Header */}
      <nav className="sticky top-0 z-50 border-b border-border/10 backdrop-blur-md bg-background/50">
        <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="font-bold text-lg">Website Builder</h1>
            <p className="text-xs text-muted-foreground">Design your business website</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1 border border-border/30 rounded-lg p-1 bg-card/30">
              <button
                onClick={() => setViewMode("edit")}
                className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                  viewMode === "edit"
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Edit
              </button>
              <button
                onClick={() => setViewMode("preview")}
                className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                  viewMode === "preview"
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Preview
              </button>
            </div>
            <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2">
              <Download className="w-4 h-4" />
              Publish
            </Button>
          </div>
        </div>
      </nav>

      <div className="flex h-[calc(100vh-65px)]">
        {/* Editor Panel */}
        {viewMode === "edit" && (
          <div className="w-full lg:w-80 border-r border-border/10 overflow-y-auto bg-card/20 backdrop-blur-sm">
            <div className="p-6 space-y-6">
              {/* Site Settings */}
              <div>
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Type className="w-4 h-4 text-accent" />
                  Site Settings
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">Site Name</label>
                    <Input
                      value={settings.siteName}
                      onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                      placeholder="Your business name"
                      className="bg-background/50 border-border/30"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">Tagline</label>
                    <Input
                      value={settings.tagline}
                      onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                      placeholder="Your business tagline"
                      className="bg-background/50 border-border/30"
                    />
                  </div>
                </div>
              </div>

              {/* Template Selection */}
              <div>
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Layout className="w-4 h-4 text-primary" />
                  Template
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {templates.map((template) => (
                    <button
                      key={template.id}
                      onClick={() => setSettings({ ...settings, template: template.id })}
                      className={`p-3 rounded-lg border-2 transition-all text-center ${
                        settings.template === template.id
                          ? "border-accent bg-accent/10"
                          : "border-border/30 bg-card/30 hover:border-accent/50"
                      }`}
                    >
                      <div className="text-2xl mb-2">{template.preview}</div>
                      <p className="text-xs font-medium">{template.name}</p>
                      <p className="text-xs text-muted-foreground/60 mt-1">{template.description}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Settings */}
              <div>
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Palette className="w-4 h-4 text-secondary" />
                  Colors
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">Primary Color</label>
                    <div className="flex gap-2">
                      <input
                        type="color"
                        value={settings.primaryColor}
                        onChange={(e) => setSettings({ ...settings, primaryColor: e.target.value })}
                        className="w-12 h-10 rounded border border-border/30 cursor-pointer"
                      />
                      <Input
                        value={settings.primaryColor}
                        onChange={(e) => setSettings({ ...settings, primaryColor: e.target.value })}
                        className="flex-1 bg-background/50 border-border/30 text-xs"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">Accent Color</label>
                    <div className="flex gap-2">
                      <input
                        type="color"
                        value={settings.accentColor}
                        onChange={(e) => setSettings({ ...settings, accentColor: e.target.value })}
                        className="w-12 h-10 rounded border border-border/30 cursor-pointer"
                      />
                      <Input
                        value={settings.accentColor}
                        onChange={(e) => setSettings({ ...settings, accentColor: e.target.value })}
                        className="flex-1 bg-background/50 border-border/30 text-xs"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-4 border-t border-border/20">
                <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground gap-2">
                  <Save className="w-4 h-4" />
                  Save Changes
                </Button>
                <Button
                  variant="outline"
                  className="w-full gap-2 border-border/30 bg-transparent"
                  onClick={handleReset}
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Preview Area */}
        <div className="flex-1 overflow-auto bg-gradient-to-br from-background/50 via-background to-background/50 flex items-center justify-center p-4">
          <div
            className={`bg-card/40 backdrop-blur-sm border border-border/30 rounded-2xl shadow-2xl shadow-accent/10 transition-all ${
              deviceView === "mobile" ? "w-full max-w-sm" : "w-full"
            }`}
          >
            {/* Device Frame */}
            <div
              className={`bg-background rounded-lg overflow-hidden ${
                deviceView === "mobile" ? "aspect-[9/16]" : "aspect-video"
              }`}
            >
              {/* Website Preview */}
              <div
                className="w-full h-full p-8 flex flex-col justify-center items-center text-center"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${settings.primaryColor}15 0%, ${settings.accentColor}15 100%)`,
                }}
              >
                <h1 className="text-4xl font-bold mb-4 text-foreground">{settings.siteName}</h1>
                <p className="text-lg text-muted-foreground mb-8">{settings.tagline}</p>
                <button
                  className="px-6 py-3 rounded-lg font-semibold transition-all hover:scale-105"
                  style={{
                    backgroundColor: settings.primaryColor,
                    color: "#08000",
                  }}
                >
                  Get Started
                </button>
              </div>
            </div>

            {/* Device Toggle */}
            <div className="flex items-center justify-center gap-2 p-4 border-t border-border/30">
              <button
                onClick={() => setDeviceView("desktop")}
                className={`p-2 rounded transition-colors ${
                  deviceView === "desktop"
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Monitor className="w-5 h-5" />
              </button>
              <button
                onClick={() => setDeviceView("mobile")}
                className={`p-2 rounded transition-colors ${
                  deviceView === "mobile"
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Smartphone className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

