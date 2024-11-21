"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { useState, useEffect } from "react"
import { Trash2, Eye } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/hooks/use-auth"

export default function PropertiesPage() {
  const { token } = useAuth()
  const [properties, setProperties] = useState<any[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [loading, setLoading] = useState(true)

  const fetchProperties = async () => {
    try {
      setLoading(true)
      const res = await fetch('/api-backend/admin/properties', {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      })
      if (!res.ok) throw new Error("Failed to fetch properties")
      const data = await res.json()
      setProperties(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error("Admin properties fetch error:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProperties()
  }, [token])

  const deleteProperty = async (id: string) => {
    if (!confirm("Are you sure you want to delete this property?")) return
    try {
      const res = await fetch(`/api-backend/properties/${id}`, {
        method: 'DELETE',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      })
      if (res.ok) {
        setProperties(properties.filter((p) => p.id !== id))
      }
    } catch (error) {
      console.error("Delete property error:", error)
    }
  }

  const filteredProperties = properties.filter(
    (prop) =>
      prop.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prop.seller?.full_name?.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  if (loading) {
    return <div className="p-8">Loading properties...</div>
  }

  return (
    <div className="p-4 md:p-8">
      {/* Header */}
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Property Management</h1>
          <p className="text-muted-foreground mt-2">Manage all platform properties</p>
        </div>
      </div>

      {/* Search */}
      <div className="mb-6">
        <Input
          placeholder="Search by title or seller..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-md"
        />
      </div>

      {/* Properties Table */}
      <Card>
        <CardHeader>
          <CardTitle>Properties ({filteredProperties.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4">Title</th>
                  <th className="text-left py-3 px-4">Seller</th>
                  <th className="text-left py-3 px-4">Type</th>
                  <th className="text-left py-3 px-4">Price (ETB)</th>
                  <th className="text-left py-3 px-4">Status</th>
                  <th className="text-left py-3 px-4">Views</th>
                  <th className="text-left py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProperties.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-8 text-muted-foreground">
                      No properties found
                    </td>
                  </tr>
                ) : (
                  filteredProperties.map((property) => (
                    <tr key={property.id} className="border-b border-border hover:bg-muted/50">
                      <td className="py-4 px-4 font-semibold text-foreground">
                         <div className="line-clamp-1 max-w-[200px]">{property.title}</div>
                      </td>
                      <td className="py-4 px-4 text-muted-foreground">{property.seller?.full_name || 'N/A'}</td>
                      <td className="py-4 px-4">
                        <Badge variant="outline" className="capitalize">
                          {property.property_type || property.listing_type}
                        </Badge>
                      </td>
                      <td className="py-4 px-4 font-semibold text-primary">
                        ETB {(property.price_birr / 1000000).toFixed(1)}M
                      </td>
                      <td className="py-4 px-4">
                        <Badge
                          variant="outline"
                          className={`capitalize ${
                            property.published
                              ? "bg-green-500/10 text-green-700 dark:text-green-400"
                              : "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400"
                          }`}
                        >
                          {property.status || (property.published ? "published" : "draft")}
                        </Badge>
                      </td>
                      <td className="py-4 px-4 text-muted-foreground">{property.views?.toLocaleString() || 0}</td>
                      <td className="py-4 px-4">
                        <div className="flex gap-2">
                          <Link href={`/property/${property.id}`}>
                            <Button variant="ghost" size="sm" className="gap-1 text-xs">
                              <Eye className="w-3 h-3" />
                            </Button>
                          </Link>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="gap-1 text-xs text-destructive hover:text-destructive"
                            onClick={() => deleteProperty(property.id)}
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
