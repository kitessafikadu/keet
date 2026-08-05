"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export default function SettingsPage() {
  return (
    <div className="p-4 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Admin Settings</h1>
        <p className="text-muted-foreground mt-2">Configure platform settings and preferences</p>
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
              <Input id="commission" type="number" defaultValue="5" placeholder="5" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="min_price">Minimum Listing Price (ETB)</Label>
              <Input id="min_price" type="number" defaultValue="500000" placeholder="500000" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="max_price">Maximum Listing Price (ETB)</Label>
              <Input id="max_price" type="number" defaultValue="100000000" placeholder="100000000" />
            </div>

            <Button className="w-full">Save Settings</Button>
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
              <Switch id="vr-tours" defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="messaging">Messaging System</Label>
              <Switch id="messaging" defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="user-registration">User Registration</Label>
              <Switch id="user-registration" defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="property-listing">Property Listing</Label>
              <Switch id="property-listing" defaultChecked />
            </div>

            <Button className="w-full">Save Features</Button>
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
              <Input id="smtp-host" placeholder="smtp.example.com" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="smtp-port">SMTP Port</Label>
              <Input id="smtp-port" type="number" placeholder="587" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="sender-email">Sender Email</Label>
              <Input id="sender-email" type="email" placeholder="noreply@ethiopianre.et" />
            </div>

            <Button className="w-full">Save Email Settings</Button>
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
              <Input id="session-timeout" type="number" defaultValue="30" placeholder="30" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="max-login-attempts">Max Login Attempts</Label>
              <Input id="max-login-attempts" type="number" defaultValue="5" placeholder="5" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="lockout-duration">Lockout Duration (minutes)</Label>
              <Input id="lockout-duration" type="number" defaultValue="15" placeholder="15" />
            </div>

            <Button className="w-full">Save Security Settings</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
