"use client"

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

// Mock analytics data
const monthlyData = [
  { month: "Jan", properties: 45, users: 120, revenue: 2400000 },
  { month: "Feb", properties: 52, users: 145, revenue: 2800000 },
  { month: "Mar", properties: 48, users: 165, revenue: 2500000 },
  { month: "Apr", properties: 61, users: 198, revenue: 3200000 },
  { month: "May", properties: 55, users: 210, revenue: 3100000 },
  { month: "Jun", properties: 67, users: 245, revenue: 3800000 },
]

const propertyTypeData = [
  { name: "Apartments", value: 35 },
  { name: "Houses", value: 45 },
  { name: "Villas", value: 28 },
  { name: "Commercial", value: 15 },
  { name: "Land", value: 20 },
]

export default function AdminPage() {
  const stats = [
    {
      label: "Total Users",
      value: "1,245",
      icon: Users,
      change: "+12.5%",
      color: "text-blue-500",
    },
    {
      label: "Active Properties",
      value: "342",
      icon: Home,
      change: "+8.2%",
      color: "text-green-500",
    },
    {
      label: "Total Views",
      value: "48,234",
      icon: Eye,
      change: "+23.1%",
      color: "text-purple-500",
    },
    {
      label: "Revenue (ETB)",
      value: "15.2M",
      icon: DollarSign,
      change: "+5.4%",
      color: "text-amber-500",
    },
    {
      label: "Total Messages",
      value: "12,543",
      icon: MessageSquare,
      change: "+18.3%",
      color: "text-pink-500",
    },
  ]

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
                  <span className="text-xs text-green-600 font-semibold">{stat.change}</span>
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
                <XAxis stroke="var(--color-muted-foreground)" />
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
            <CardTitle>Monthly Revenue (ETB)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis stroke="var(--color-muted-foreground)" />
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
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {propertyTypeData.map((item) => (
              <div key={item.name} className="text-center p-4 bg-card rounded-lg border border-border">
                <p className="text-2xl font-bold text-primary">{item.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{item.name}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
