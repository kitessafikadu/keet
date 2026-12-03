"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { useAuth } from "@/hooks/use-auth"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Building2,
  Eye,
  Heart,
  Home,
  MessageSquare,
  PlusCircle,
  Search,
  Settings,
  Shield,
  Trash2,
  TrendingUp,
  Users,
  DollarSign,
} from "lucide-react"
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

export default function DashboardPage() {
  const { user, token, isAuthenticated, setUser } = useAuth()
  const [mounted, setMounted] = useState(false)
  const [loading, setLoading] = useState(true)

  // Role data
  const [properties, setProperties] = useState<any[]>([])
  const [savedProperties, setSavedProperties] = useState<any[]>([])
  const [messages, setMessages] = useState<any[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [analytics, setAnalytics] = useState<any>(null)

  // Seller/Agent filter
  const [listingFilter, setListingFilter] = useState<"all" | "active" | "closed">("all")

  // Profile editor state
  const [profileForm, setProfileForm] = useState({
    full_name: "",
    phone: "",
    bio: "",
  })
  const [savingProfile, setSavingProfile] = useState(false)
  const [profileStatus, setProfileStatus] = useState<string | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (user) {
      setProfileForm({
        full_name: user.full_name || "",
        phone: user.phone || "",
        bio: user.bio || "",
      })
    }
  }, [user])

  useEffect(() => {
    if (!mounted || !user || !token) {
      setLoading(false)
      return
    }

    const loadDashboardData = async () => {
      try {
        setLoading(true)
        const headers = { Authorization: `Bearer ${token}` }

        if (user.user_type === "admin") {
          const res = await fetch("/api-backend/admin/analytics", { headers })
          if (res.ok) {
            setAnalytics(await res.json())
          }
          return
        }

        const requests: Promise<void>[] = [
          fetch(`/api-backend/messages?userId=${user.id}`, { headers })
            .then((r) => (r.ok ? r.json() : []))
            .then((data) => setMessages(Array.isArray(data) ? data : [])),
          fetch(`/api-backend/messages/unread-count?userId=${user.id}`, { headers })
            .then((r) => (r.ok ? r.json() : { unreadCount: 0 }))
            .then((data) => setUnreadCount(data.unreadCount || 0)),
        ]

        if (user.user_type === "buyer") {
          requests.push(
            fetch("/api-backend/saved-properties", { headers })
              .then((r) => (r.ok ? r.json() : []))
              .then((data) => setSavedProperties(Array.isArray(data) ? data : [])),
          )
        } else {
          requests.push(
            fetch(`/api-backend/properties?seller_id=${user.id}`, { headers })
              .then((r) => (r.ok ? r.json() : []))
              .then((data) => setProperties(Array.isArray(data) ? data : [])),
          )
        }

        await Promise.all(requests)
      } catch (error) {
        console.error("Dashboard load error:", error)
      } finally {
        setLoading(false)
      }
    }

    loadDashboardData()
  }, [mounted, user, token])

  const filteredListings = useMemo(() => {
    if (listingFilter === "active") return properties.filter((p) => p.status === "active")
    if (listingFilter === "closed") return properties.filter((p) => p.status === "sold" || p.status === "rented")
    return properties
  }, [properties, listingFilter])

  const handleStatusChange = async (propertyId: string, status: string) => {
    if (!token) return
    try {
      const res = await fetch(`/api-backend/properties/${propertyId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      })
      if (res.ok) {
        const updated = await res.json()
        setProperties((prev) => prev.map((p) => (p.id === propertyId ? { ...p, status: updated.status } : p)))
      }
    } catch (error) {
      console.error("Status update error:", error)
    }
  }

  const handleTogglePublish = async (propertyId: string, currentPublished: boolean) => {
    if (!token) return
    try {
      const res = await fetch(`/api-backend/properties/${propertyId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ published: !currentPublished }),
      })
      if (res.ok) {
        const updated = await res.json()
        setProperties((prev) => prev.map((p) => (p.id === propertyId ? { ...p, published: updated.published } : p)))
      }
    } catch (error) {
      console.error("Publish toggle error:", error)
    }
  }

  const handleDeleteProperty = async (propertyId: string) => {
    if (!token || !confirm("Delete this property listing?")) return
    try {
      const res = await fetch(`/api-backend/properties/${propertyId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      })
      if (res.ok) {
        setProperties((prev) => prev.filter((p) => p.id !== propertyId))
      }
    } catch (error) {
      console.error("Delete property error:", error)
    }
  }

  const handleUnsave = async (propertyId: string) => {
    if (!token) return
    try {
      const res = await fetch("/api-backend/saved-properties", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ propertyId }),
      })
      if (res.ok) {
        setSavedProperties((prev) => prev.filter((p) => p.id !== propertyId))
      }
    } catch (error) {
      console.error("Unsave error:", error)
    }
  }

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!token) return
    try {
      setSavingProfile(true)
      setProfileStatus(null)
      const res = await fetch("/api-backend/auth/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(profileForm),
      })
      if (!res.ok) throw new Error("Failed to update profile")
      const updated = await res.json()
      if (user) {
        setUser({ ...user, ...updated })
      }
      setProfileStatus("Profile updated successfully.")
    } catch (error) {
      console.error("Profile update error:", error)
      setProfileStatus("Failed to update profile.")
    } finally {
      setSavingProfile(false)
    }
  }

  if (!mounted) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="animate-pulse h-40 bg-muted rounded-xl" />
        </main>
        <Footer />
      </div>
    )
  }

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16">
          <Card className="max-w-md w-full text-center">
            <CardContent className="p-8 space-y-4">
              <h1 className="text-2xl font-bold text-foreground">Sign in to access your Dashboard</h1>
              <p className="text-sm text-muted-foreground">
                Manage your properties, saved homes, messages, and profile in one place.
              </p>
              <div className="flex gap-3 justify-center pt-2">
                <Link href="/auth/login">
                  <Button>Login</Button>
                </Link>
                <Link href="/auth/signup">
                  <Button variant="outline">Sign Up</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    )
  }

  const isAdmin = user.user_type === "admin"
  const isBuyer = user.user_type === "buyer"
  const isSellerOrAgent = user.user_type === "seller" || user.user_type === "agent"
  const totalViews = properties.reduce((sum, p) => sum + (p.views || 0), 0)
  const activeCount = properties.filter((p) => p.status === "active").length
  const closedCount = properties.filter((p) => p.status === "sold" || p.status === "rented").length
  const estimatedCommission = properties
    .filter((p) => p.status === "sold" || p.status === "rented")
    .reduce((sum, p) => sum + (p.price_birr || 0) * 0.02, 0)

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header Banner */}
        <Card>
          <CardContent className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Avatar className="w-16 h-16 border-2 border-primary/20">
                <AvatarImage src={user.profile_photo_url || "/placeholder.svg"} alt={user.full_name} />
                <AvatarFallback className="text-xl font-bold">{user.full_name?.[0] || "K"}</AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-2xl font-bold text-foreground">{user.full_name}</h1>
                  <Badge variant="secondary" className="capitalize">
                    {user.user_type}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{user.email}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {isSellerOrAgent && (
                <Link href="/property/add">
                  <Button className="gap-2">
                    <PlusCircle className="w-4 h-4" />
                    Add Property
                  </Button>
                </Link>
              )}
              {isBuyer && (
                <Link href="/browse">
                  <Button className="gap-2">
                    <Search className="w-4 h-4" />
                    Browse Properties
                  </Button>
                </Link>
              )}
              {isAdmin && (
                <Link href="/admin">
                  <Button className="gap-2">
                    <Shield className="w-4 h-4" />
                    Full Admin Panel
                  </Button>
                </Link>
              )}
              {!isAdmin && (
                <Link href={`/profile/${user.user_type}/${user.id}`}>
                  <Button variant="outline">Public Profile</Button>
                </Link>
              )}
            </div>
          </CardContent>
        </Card>

        {/* KPI Cards */}
        {isBuyer && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Saved Properties</p>
                  <p className="text-3xl font-bold text-foreground mt-1">{savedProperties.length}</p>
                </div>
                <Heart className="w-8 h-8 text-rose-500" />
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Unread Messages</p>
                  <p className="text-3xl font-bold text-foreground mt-1">{unreadCount}</p>
                </div>
                <MessageSquare className="w-8 h-8 text-primary" />
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Conversations</p>
                  <p className="text-3xl font-bold text-foreground mt-1">{messages.length}</p>
                </div>
                <Search className="w-8 h-8 text-emerald-500" />
              </CardContent>
            </Card>
          </div>
        )}

        {isSellerOrAgent && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Listings</p>
                  <p className="text-3xl font-bold text-foreground mt-1">{properties.length}</p>
                </div>
                <Building2 className="w-8 h-8 text-primary" />
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Listings</p>
                  <p className="text-3xl font-bold text-foreground mt-1">{activeCount}</p>
                </div>
                <Home className="w-8 h-8 text-emerald-500" />
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Views</p>
                  <p className="text-3xl font-bold text-foreground mt-1">{totalViews.toLocaleString()}</p>
                </div>
                <Eye className="w-8 h-8 text-purple-500" />
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">
                    {user.user_type === "agent" ? "Est. Commission (ETB)" : "Unread Messages"}
                  </p>
                  <p className="text-3xl font-bold text-foreground mt-1">
                    {user.user_type === "agent"
                      ? `${(estimatedCommission / 1000).toFixed(0)}K`
                      : unreadCount}
                  </p>
                </div>
                {user.user_type === "agent" ? (
                  <TrendingUp className="w-8 h-8 text-amber-500" />
                ) : (
                  <MessageSquare className="w-8 h-8 text-blue-500" />
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {isAdmin && analytics && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <Card>
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Users</p>
                  <p className="text-2xl font-bold">{analytics.stats.totalUsers}</p>
                </div>
                <Users className="w-7 h-7 text-blue-500" />
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Properties</p>
                  <p className="text-2xl font-bold">{analytics.stats.activeProperties}</p>
                </div>
                <Home className="w-7 h-7 text-green-500" />
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Views</p>
                  <p className="text-2xl font-bold">{analytics.stats.totalViews}</p>
                </div>
                <Eye className="w-7 h-7 text-purple-500" />
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Portfolio (ETB)</p>
                  <p className="text-2xl font-bold">{(analytics.stats.totalValue / 1000000).toFixed(1)}M</p>
                </div>
                <DollarSign className="w-7 h-7 text-amber-500" />
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Messages</p>
                  <p className="text-2xl font-bold">{analytics.stats.totalMessages}</p>
                </div>
                <MessageSquare className="w-7 h-7 text-pink-500" />
              </CardContent>
            </Card>
          </div>
        )}

        {/* Interactive Tabs */}
        <Tabs defaultValue="workspace" className="space-y-6">
          <TabsList className="grid w-full max-w-lg grid-cols-3">
            <TabsTrigger value="workspace">
              {isBuyer ? "Saved Homes" : isAdmin ? "Analytics" : `Listings (${properties.length})`}
            </TabsTrigger>
            <TabsTrigger value="activity">
              {isAdmin ? "Management" : `Messages (${unreadCount} new)`}
            </TabsTrigger>
            <TabsTrigger value="settings" className="gap-1.5">
              <Settings className="w-3.5 h-3.5" />
              Profile
            </TabsTrigger>
          </TabsList>

          {/* Tab 1: Role Workspace */}
          <TabsContent value="workspace" className="space-y-4">
            {loading ? (
              <Card>
                <CardContent className="p-8 text-center text-muted-foreground">Loading dashboard...</CardContent>
              </Card>
            ) : isBuyer ? (
              savedProperties.length === 0 ? (
                <Card>
                  <CardContent className="p-10 text-center space-y-3">
                    <Heart className="w-10 h-10 text-muted-foreground mx-auto" />
                    <h3 className="font-semibold text-lg">No saved properties yet</h3>
                    <p className="text-sm text-muted-foreground">
                      Explore listings and click the heart icon to save homes here.
                    </p>
                    <Link href="/browse">
                      <Button>Browse Properties</Button>
                    </Link>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {savedProperties.map((prop) => (
                    <Card key={prop.id} className="overflow-hidden">
                      <CardContent className="p-5 space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-bold text-foreground line-clamp-1">{prop.title}</h3>
                            <p className="text-xs text-muted-foreground">{prop.location}</p>
                          </div>
                          <Badge variant="outline" className="capitalize">
                            {prop.listing_type}
                          </Badge>
                        </div>
                        <p className="text-lg font-bold text-primary">
                          ETB {(prop.price_birr / 1000000).toFixed(2)}M
                        </p>
                        <div className="flex gap-2 pt-2">
                          <Link href={prop.listing_type === "rental" ? `/rental/${prop.id}` : `/property/${prop.id}`} className="flex-1">
                            <Button variant="outline" size="sm" className="w-full">
                              View
                            </Button>
                          </Link>
                          <Button variant="ghost" size="sm" onClick={() => handleUnsave(prop.id)}>
                            Remove
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )
            ) : isSellerOrAgent ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant={listingFilter === "all" ? "default" : "outline"}
                      onClick={() => setListingFilter("all")}
                    >
                      All ({properties.length})
                    </Button>
                    <Button
                      size="sm"
                      variant={listingFilter === "active" ? "default" : "outline"}
                      onClick={() => setListingFilter("active")}
                    >
                      Active ({activeCount})
                    </Button>
                    <Button
                      size="sm"
                      variant={listingFilter === "closed" ? "default" : "outline"}
                      onClick={() => setListingFilter("closed")}
                    >
                      Closed ({closedCount})
                    </Button>
                  </div>
                  <Link href="/property/add">
                    <Button size="sm" className="gap-1.5">
                      <PlusCircle className="w-4 h-4" />
                      New Listing
                    </Button>
                  </Link>
                </div>

                {filteredListings.length === 0 ? (
                  <Card>
                    <CardContent className="p-10 text-center space-y-3">
                      <Building2 className="w-10 h-10 text-muted-foreground mx-auto" />
                      <h3 className="font-semibold text-lg">No listings in this view</h3>
                      <Link href="/property/add">
                        <Button>Create a Listing</Button>
                      </Link>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-3">
                    {filteredListings.map((prop) => (
                      <Card key={prop.id}>
                        <CardContent className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="font-bold text-foreground">{prop.title}</h3>
                              <Badge variant="outline" className="capitalize">
                                {prop.listing_type}
                              </Badge>
                              <Badge variant={prop.published ? "default" : "secondary"}>
                                {prop.published ? "Published" : "Draft"}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {prop.location} · ETB {(prop.price_birr / 1000000).toFixed(2)}M · {prop.views || 0} views
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <select
                              value={prop.status}
                              onChange={(e) => handleStatusChange(prop.id, e.target.value)}
                              className="px-2.5 py-1.5 text-sm border border-input rounded-md bg-background"
                            >
                              <option value="active">Active</option>
                              <option value="sold">Sold</option>
                              <option value="rented">Rented</option>
                            </select>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleTogglePublish(prop.id, prop.published)}
                            >
                              {prop.published ? "Unpublish" : "Publish"}
                            </Button>
                            <Link href={`/property/${prop.id}/edit`}>
                              <Button size="sm" variant="outline">
                                Edit
                              </Button>
                            </Link>
                            <Link href={prop.listing_type === "rental" ? `/rental/${prop.id}` : `/property/${prop.id}`}>
                              <Button size="sm" variant="outline">
                                View
                              </Button>
                            </Link>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="text-destructive hover:text-destructive"
                              onClick={() => handleDeleteProperty(prop.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Monthly Growth</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={260}>
                      <LineChart data={analytics?.monthlyData || []}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="properties" stroke="var(--color-primary)" />
                        <Line type="monotone" dataKey="users" stroke="var(--color-secondary)" />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Monthly Listing Value (ETB)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={260}>
                      <BarChart data={analytics?.monthlyData || []}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="revenue" fill="var(--color-primary)" radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          {/* Tab 2: Activity / Admin Management */}
          <TabsContent value="activity" className="space-y-4">
            {isAdmin ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Link href="/admin/users">
                  <Card className="hover:border-primary transition-colors cursor-pointer">
                    <CardContent className="p-6 space-y-2">
                      <Users className="w-6 h-6 text-primary" />
                      <h3 className="font-bold">Manage Users</h3>
                      <p className="text-sm text-muted-foreground">Verify accounts and moderate platform users.</p>
                    </CardContent>
                  </Card>
                </Link>
                <Link href="/admin/properties">
                  <Card className="hover:border-primary transition-colors cursor-pointer">
                    <CardContent className="p-6 space-y-2">
                      <Home className="w-6 h-6 text-primary" />
                      <h3 className="font-bold">Manage Properties</h3>
                      <p className="text-sm text-muted-foreground">Review and moderate all property listings.</p>
                    </CardContent>
                  </Card>
                </Link>
                <Link href="/admin/settings">
                  <Card className="hover:border-primary transition-colors cursor-pointer">
                    <CardContent className="p-6 space-y-2">
                      <Settings className="w-6 h-6 text-primary" />
                      <h3 className="font-bold">Platform Settings</h3>
                      <p className="text-sm text-muted-foreground">Configure commission rates and feature toggles.</p>
                    </CardContent>
                  </Card>
                </Link>
              </div>
            ) : (
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Recent Messages</CardTitle>
                  <Link href={`/profile/${user.user_type}/${user.id}/chat`}>
                    <Button size="sm">Open Chat</Button>
                  </Link>
                </CardHeader>
                <CardContent>
                  {messages.length === 0 ? (
                    <p className="text-sm text-muted-foreground py-6 text-center">No messages yet.</p>
                  ) : (
                    <div className="space-y-3">
                      {messages.slice(0, 6).map((m) => (
                        <div key={m.id} className="p-3 rounded-lg border border-border flex items-start justify-between gap-4">
                          <div>
                            <p className="text-sm font-semibold">
                              {m.sender_id === user.id ? `To: ${m.receiver?.full_name || "User"}` : `From: ${m.sender?.full_name || "User"}`}
                            </p>
                            <p className="text-sm text-muted-foreground line-clamp-1">{m.content}</p>
                          </div>
                          <span className="text-xs text-muted-foreground shrink-0">
                            {new Date(m.created_at).toLocaleDateString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Tab 3: Profile Settings */}
          <TabsContent value="settings">
            <Card className="max-w-xl">
              <CardHeader>
                <CardTitle>Update Profile</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="full_name">Full Name</Label>
                    <Input
                      id="full_name"
                      value={profileForm.full_name}
                      onChange={(e) => setProfileForm({ ...profileForm, full_name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={profileForm.phone}
                      onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Input
                      id="bio"
                      value={profileForm.bio}
                      onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                      placeholder="Tell buyers or sellers about yourself"
                    />
                  </div>
                  {profileStatus && <p className="text-sm text-primary font-medium">{profileStatus}</p>}
                  <Button type="submit" disabled={savingProfile}>
                    {savingProfile ? "Saving..." : "Save Profile"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      <Footer />
    </div>
  )
}
