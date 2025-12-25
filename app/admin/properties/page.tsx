"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { Trash2, Eye } from "lucide-react"

// Mock property data
const MOCK_PROPERTIES = [
  {
    id: "1",
    title: "Modern Villa in Bole",
    seller: "Abebe Kebede",
    price: 5500000,
    bedrooms: 4,
    type: "villa",
    status: "published",
    views: 1250,
    listed_date: "2024-01-15",
  },
  {
    id: "2",
    title: "Luxury Apartment Gerji",
    seller: "Almaz Tesfa",
    price: 4200000,
    bedrooms: 3,
    type: "apartment",
    status: "published",
    views: 845,
    listed_date: "2024-02-20",
  },
  {
    id: "3",
    title: "Contemporary House Sarbet",
    seller: "Dawit Hailu",
    price: 3800000,
    bedrooms: 3,
    type: "house",
    status: "draft",
    views: 0,
    listed_date: "2024-03-10",
  },
  {
    id: "4",
    title: "Commercial Space Bole Road",
    seller: "Henok Melaku",
    price: 2500000,
    bedrooms: 0,
    type: "commercial",
    status: "published",
    views: 523,
    listed_date: "2024-04-05",
  },
]

export default function PropertiesPage() {
  const [properties, setProperties] = useState(MOCK_PROPERTIES)
  const [searchTerm, setSearchTerm] = useState("")

  const filteredProperties = properties.filter(
    (prop) =>
      prop.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prop.seller.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const deleteProperty = (id: string) => {
    setProperties(properties.filter((p) => p.id !== id))
  }

  return (
    <div className="p-4 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Property Management</h1>
        <p className="text-muted-foreground mt-2">Manage all platform properties</p>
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
                {filteredProperties.map((property) => (
                  <tr key={property.id} className="border-b border-border hover:bg-muted/50">
                    <td className="py-4 px-4 font-semibold text-foreground line-clamp-1">{property.title}</td>
                    <td className="py-4 px-4 text-muted-foreground">{property.seller}</td>
                    <td className="py-4 px-4">
                      <Badge variant="outline" className="capitalize">
                        {property.type}
                      </Badge>
                    </td>
                    <td className="py-4 px-4 font-semibold text-primary">
                      ETB {(property.price / 1000000).toFixed(1)}M
                    </td>
                    <td className="py-4 px-4">
                      <Badge
                        variant="outline"
                        className={`capitalize ${
                          property.status === "published"
                            ? "bg-green-500/10 text-green-700 dark:text-green-400"
                            : "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400"
                        }`}
                      >
                        {property.status}
                      </Badge>
                    </td>
                    <td className="py-4 px-4 text-muted-foreground">{property.views.toLocaleString()}</td>
                    <td className="py-4 px-4">
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm" className="gap-1 text-xs">
                          <Eye className="w-3 h-3" />
                        </Button>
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
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
