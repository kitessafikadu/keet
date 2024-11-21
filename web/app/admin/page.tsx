"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { TrendingUp, Users, Home, Eye, MessageSquare, DollarSign } from "lucide-react"
import { useAuth } from "@/hooks/use-auth"

interface AnalyticsData {
  stats: {
    totalUsers: number
    activeProperties: number
    totalViews: number
    totalValue: number
    totalMessages: number
  }
  monthlyData: Array<{ month: string; properties: number; users: number; revenue: number }>
  propertyTypeData: Array<{ name: string; value: number }>
}

export default function AdminPage() {
  const { token } = useAuth()
  const [data, setData] = useState<AnalyticsData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true)
        const res = await fetch("/api-backend/admin/analytics", {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        })
        if (!res.ok) throw new Error("Failed to fetch analytics")
        const json = await res.json()
        setData(json)
      } catch (error) {
        console.error("Failed to fetch analytics:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchAnalytics()
  }, [token])

  const stats = [
    {
      label: "Total Users",
      value: data ? data.stats.totalUsers.toLocaleString() : "0",
      icon: Users,
      color: "text-blue-500",
    },
    {
      label: "Active Properties",
      value: data ? data.stats.activeProperties.toLocaleString() : "0",
      icon: Home,
      color: "text-green-500",
    },
    {
      label: "Total Views",
      value: data ? data.stats.totalViews.toLocaleString() : "0",
      icon: Eye,
      color: "text-purple-500",
    },
    {
      label: "Portfolio Value (ETB)",
      value: data ? `${(data.stats.totalValue / 1000000).toFixed(1)}M` : "0M",
      icon: DollarSign,
      color: "text-amber-500",
    },
    {
      label: "Total Messages",
      value: data ? data.stats.totalMessages.toLocaleString() : "0",
      icon: MessageSquare,
      color: "text-pink-500",
    },
  ]

  const monthlyData = data?.monthlyData || []
  const propertyTypeData = data?.propertyTypeData || []

  if (loading) {
    return <div className="p-8 text-muted-foreground">Loading analytics...</div>
  }

  return (
    <div className="p-4 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Analytics Dashboard</h1>
        <p className="text-muted-foreground mt-2">Platform performance and user metrics</p>
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label}>
              <CardContent className="p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Revenue & Growth Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Monthly Growth
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip contentStyle={{ backgroundColor: "var(--color-card)" }} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="properties"
                  stroke="var(--color-primary)"
                  dot={{ fill: "var(--color-primary)" }}
                />
                <Line
                  type="monotone"
                  dataKey="users"
                  stroke="var(--color-secondary)"
                  dot={{ fill: "var(--color-secondary)" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Revenue Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Listing Value (ETB)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip contentStyle={{ backgroundColor: "var(--color-card)" }} />
                <Bar dataKey="revenue" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Property Type Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>Property Type Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          {propertyTypeData.length === 0 ? (
            <p className="text-sm text-muted-foreground">No properties recorded yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {propertyTypeData.map((item) => (
                <div key={item.name} className="text-center p-4 bg-card rounded-lg border border-border">
                  <p className="text-2xl font-bold text-primary">{item.value}</p>
                  <p className="text-sm text-muted-foreground mt-1">{item.name}</p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
