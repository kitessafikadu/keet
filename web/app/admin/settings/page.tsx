"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { useAuth } from "@/hooks/use-auth"

interface PlatformSettings {
  commission_rate: number
  min_listing_price: number
  max_listing_price: number
  vr_tours_enabled: boolean
  messaging_enabled: boolean
  user_registration: boolean
  property_listing: boolean
  smtp_host: string
  smtp_port: number
  sender_email: string
  session_timeout_mins: number
  max_login_attempts: number
  lockout_duration_mins: number
}

const DEFAULT_SETTINGS: PlatformSettings = {
  commission_rate: 5,
  min_listing_price: 500000,
  max_listing_price: 100000000,
  vr_tours_enabled: true,
  messaging_enabled: true,
  user_registration: true,
  property_listing: true,
  smtp_host: "",
  smtp_port: 587,
  sender_email: "noreply@keet.et",
  session_timeout_mins: 30,
  max_login_attempts: 5,
  lockout_duration_mins: 15,
}

export default function SettingsPage() {
  const { token } = useAuth()
  const [settings, setSettings] = useState<PlatformSettings>(DEFAULT_SETTINGS)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        setLoading(true)
        const res = await fetch("/api-backend/admin/settings", {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        })
        if (res.ok) {
          const data = await res.json()
          setSettings({
            ...DEFAULT_SETTINGS,
            ...data,
            smtp_host: data.smtp_host || "",
            sender_email: data.sender_email || "noreply@keet.et",
          })
        }
      } catch (error) {
        console.error("Failed to fetch settings:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchSettings()
  }, [token])

  const saveSettings = async (partial: Partial<PlatformSettings>) => {
    try {
      setSaving(true)
      setStatusMessage(null)
      const res = await fetch("/api-backend/admin/settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(partial),
      })
      if (!res.ok) throw new Error("Failed to save settings")
      const updated = await res.json()
      setSettings((prev) => ({ ...prev, ...updated }))
      setStatusMessage("Settings saved successfully.")
    } catch (error) {
      console.error("Save settings error:", error)
      setStatusMessage("Failed to save settings.")
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <div className="p-8 text-muted-foreground">Loading settings...</div>
  }

  return (
    <div className="p-4 md:p-8">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Admin Settings</h1>
          <p className="text-muted-foreground mt-2">Configure platform settings and preferences</p>
        </div>
        {statusMessage && <p className="text-sm font-medium text-primary">{statusMessage}</p>}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl">
        {/* Platform Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Platform Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="commission">Commission Rate (%)</Label>
              <Input
                id="commission"
                type="number"
                value={settings.commission_rate}
                onChange={(e) => setSettings({ ...settings, commission_rate: Number(e.target.value) })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="min_price">Minimum Listing Price (ETB)</Label>
              <Input
                id="min_price"
                type="number"
                value={settings.min_listing_price}
                onChange={(e) => setSettings({ ...settings, min_listing_price: Number(e.target.value) })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="max_price">Maximum Listing Price (ETB)</Label>
              <Input
                id="max_price"
                type="number"
                value={settings.max_listing_price}
                onChange={(e) => setSettings({ ...settings, max_listing_price: Number(e.target.value) })}
              />
            </div>

            <Button
              className="w-full"
              disabled={saving}
              onClick={() =>
                saveSettings({
                  commission_rate: settings.commission_rate,
                  min_listing_price: settings.min_listing_price,
                  max_listing_price: settings.max_listing_price,
                })
              }
            >
              {saving ? "Saving..." : "Save Settings"}
            </Button>
          </CardContent>
        </Card>

        {/* Feature Toggles */}
        <Card>
          <CardHeader>
            <CardTitle>Feature Toggles</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <Label htmlFor="vr-tours">VR Tours</Label>
              <Switch
                id="vr-tours"
                checked={settings.vr_tours_enabled}
                onCheckedChange={(checked) => setSettings({ ...settings, vr_tours_enabled: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="messaging">Messaging System</Label>
              <Switch
                id="messaging"
                checked={settings.messaging_enabled}
                onCheckedChange={(checked) => setSettings({ ...settings, messaging_enabled: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="user-registration">User Registration</Label>
              <Switch
                id="user-registration"
                checked={settings.user_registration}
                onCheckedChange={(checked) => setSettings({ ...settings, user_registration: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="property-listing">Property Listing</Label>
              <Switch
                id="property-listing"
                checked={settings.property_listing}
                onCheckedChange={(checked) => setSettings({ ...settings, property_listing: checked })}
              />
            </div>

            <Button
              className="w-full"
              disabled={saving}
              onClick={() =>
                saveSettings({
                  vr_tours_enabled: settings.vr_tours_enabled,
                  messaging_enabled: settings.messaging_enabled,
                  user_registration: settings.user_registration,
                  property_listing: settings.property_listing,
                })
              }
            >
              {saving ? "Saving..." : "Save Features"}
            </Button>
          </CardContent>
        </Card>

        {/* Email Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Email Configuration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="smtp-host">SMTP Host</Label>
              <Input
                id="smtp-host"
                placeholder="smtp.example.com"
                value={settings.smtp_host}
                onChange={(e) => setSettings({ ...settings, smtp_host: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="smtp-port">SMTP Port</Label>
              <Input
                id="smtp-port"
                type="number"
                placeholder="587"
                value={settings.smtp_port}
                onChange={(e) => setSettings({ ...settings, smtp_port: Number(e.target.value) })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="sender-email">Sender Email</Label>
              <Input
                id="sender-email"
                type="email"
                placeholder="noreply@keet.et"
                value={settings.sender_email}
                onChange={(e) => setSettings({ ...settings, sender_email: e.target.value })}
              />
            </div>

            <Button
              className="w-full"
              disabled={saving}
              onClick={() =>
                saveSettings({
                  smtp_host: settings.smtp_host,
                  smtp_port: settings.smtp_port,
                  sender_email: settings.sender_email,
                })
              }
            >
              {saving ? "Saving..." : "Save Email Settings"}
            </Button>
          </CardContent>
        </Card>

        {/* Security */}
        <Card>
          <CardHeader>
            <CardTitle>Security Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="session-timeout">Session Timeout (minutes)</Label>
              <Input
                id="session-timeout"
                type="number"
                value={settings.session_timeout_mins}
                onChange={(e) => setSettings({ ...settings, session_timeout_mins: Number(e.target.value) })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="max-login-attempts">Max Login Attempts</Label>
              <Input
                id="max-login-attempts"
                type="number"
                value={settings.max_login_attempts}
                onChange={(e) => setSettings({ ...settings, max_login_attempts: Number(e.target.value) })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="lockout-duration">Lockout Duration (minutes)</Label>
              <Input
                id="lockout-duration"
                type="number"
                value={settings.lockout_duration_mins}
                onChange={(e) => setSettings({ ...settings, lockout_duration_mins: Number(e.target.value) })}
              />
            </div>

            <Button
              className="w-full"
              disabled={saving}
              onClick={() =>
                saveSettings({
                  session_timeout_mins: settings.session_timeout_mins,
                  max_login_attempts: settings.max_login_attempts,
                  lockout_duration_mins: settings.lockout_duration_mins,
                })
              }
            >
              {saving ? "Saving..." : "Save Security Settings"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
