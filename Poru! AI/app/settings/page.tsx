"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { User, Bell, Lock, CreditCard, Save } from "lucide-react"

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    email: "founder@poru.ai",
    company: "My Awesome Business",
    notifications: true,
    emailUpdates: true,
  })

  const [isSaved, setIsSaved] = useState(false)

  const handleSave = () => {
    setIsSaved(true)
    setTimeout(() => setIsSaved(false), 2000)
  }

  return (
    <main className="min-h-screen bg-background text-foreground overflow-hidden">
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-background to-primary/5 opacity-40" />
      </div>

      <nav className="sticky top-0 z-50 border-b border-border/10 backdrop-blur-md bg-background/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="font-bold text-lg">Settings</h1>
          <p className="text-xs text-muted-foreground">Manage your account preferences</p>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {isSaved && (
          <div className="mb-6 p-4 rounded-lg bg-accent/20 border border-accent/30 text-accent text-sm font-medium animate-in">
            Settings saved successfully
          </div>
        )}

        <div className="space-y-6">
          {/* Profile Settings */}
          <div className="glass rounded-xl p-8 border border-border/30">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <User className="w-5 h-5 text-accent" />
              Profile
            </h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground mb-2 block">Email</label>
                <Input
                  value={settings.email}
                  onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                  className="bg-background/50 border-border/30"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground mb-2 block">Company Name</label>
                <Input
                  value={settings.company}
                  onChange={(e) => setSettings({ ...settings, company: e.target.value })}
                  className="bg-background/50 border-border/30"
                />
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="glass rounded-xl p-8 border border-border/30">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Bell className="w-5 h-5 text-primary" />
              Notifications
            </h2>
            <div className="space-y-4">
              <label className="flex items-center gap-4 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.notifications}
                  onChange={(e) => setSettings({ ...settings, notifications: e.target.checked })}
                  className="w-4 h-4 rounded border-border/30"
                />
                <span className="text-sm">Receive push notifications</span>
              </label>
              <label className="flex items-center gap-4 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.emailUpdates}
                  onChange={(e) => setSettings({ ...settings, emailUpdates: e.target.checked })}
                  className="w-4 h-4 rounded border-border/30"
                />
                <span className="text-sm">Receive email updates</span>
              </label>
            </div>
          </div>

          {/* Security */}
          <div className="glass rounded-xl p-8 border border-border/30">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Lock className="w-5 h-5 text-secondary" />
              Security
            </h2>
            <Button variant="outline" className="border-border/30 bg-transparent">
              Change Password
            </Button>
          </div>

          {/* Billing */}
          <div className="glass rounded-xl p-8 border border-border/30">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-accent" />
              Billing
            </h2>
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">Current Plan: Professional</p>
              <p className="text-sm text-muted-foreground">Next billing date: December 15, 2024</p>
              <Button variant="outline" className="border-border/30 bg-transparent">
                Manage Billing
              </Button>
            </div>
          </div>

          {/* Save Button */}
          <Button
            onClick={handleSave}
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground py-6 font-semibold gap-2"
          >
            <Save className="w-5 h-5" />
            Save All Changes
          </Button>
        </div>
      </div>
    </main>
  )
}
