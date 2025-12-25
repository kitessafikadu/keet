"use client"

import type React from "react"

import { useState } from "react"
import { useAuth } from "@/hooks/use-auth"
import { useLanguage } from "@/hooks/use-language"
import { t } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"
import { Plus, Edit2, Trash2, Eye } from "lucide-react"
import type { Property, ListingType } from "@/lib/property-types"

// Mock user's properties
const MY_PROPERTIES: Property[] = [
  {
    id: "1",
    seller_id: "user-1",
    title: "Modern Villa in Bole",
    description: "Stunning modern villa with all amenities",
    property_type: "villa",
    listing_type: "sale",
    location: "Bole, Addis Ababa",
    price_birr: 5500000,
    bedrooms: 4,
    bathrooms: 3,
    area_sqm: 350,
    year_built: 2022,
    images: ["/modern-villa-bole.jpg"],
    vr_tour_url: "#",
    featured: true,
    published: true,
    views: 1250,
    created_at: "2024-01-15",
    updated_at: "2024-01-20",
  },
  {
    id: "2",
    seller_id: "user-1",
    title: "Luxury Apartment - Monthly Rent",
    description: "Elegant furnished apartment available for monthly rental",
    property_type: "apartment",
    listing_type: "rental",
    location: "Gerji, Addis Ababa",
    price_birr: 45000,
    rental_period: "monthly",
    furnished: true,
    utilities_included: true,
    bedrooms: 2,
    bathrooms: 1,
    area_sqm: 120,
    year_built: 2023,
    images: ["/luxury-apartment-gerji.jpg"],
    featured: false,
    published: true,
    views: 567,
    created_at: "2024-02-01",
    updated_at: "2024-02-10",
  },
]

type TabType = "all" | "sales" | "rentals"

export default function DashboardPage() {
  const { user } = useAuth()
  const { language } = useLanguage()
  const [properties, setProperties] = useState<Property[]>(MY_PROPERTIES)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<TabType>("all")

  const salesListings = properties.filter((p) => p.listing_type === "sale")
  const rentalListings = properties.filter((p) => p.listing_type === "rental")
  const displayedProperties =
    activeTab === "sales" ? salesListings : activeTab === "rentals" ? rentalListings : properties

  const totalViews = properties.reduce((sum, p) => sum + p.views, 0)
  const publishedCount = properties.filter((p) => p.published).length
  const inquiries = properties.reduce((sum, p) => sum + Math.floor(Math.random() * 10), 0)

  return (
    <div className="p-4 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">{t("dashboard.my_listings", language)}</h1>
            <p className="text-muted-foreground mt-2">Manage your property listings and VR tours</p>
          </div>
          <Button onClick={() => setShowForm(!showForm)} className="gap-2 w-fit">
            <Plus className="w-4 h-4" />
            {t("dashboard.add_property", language)}
          </Button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Views</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{totalViews.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Across all properties</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {t("dashboard.total_sales", language)}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{salesListings.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Properties for sale</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {t("dashboard.total_rentals", language)}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{rentalListings.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Properties for rent</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {t("dashboard.total_inquiries", language)}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{inquiries}</div>
            <p className="text-xs text-muted-foreground mt-1">From interested parties</p>
          </CardContent>
        </Card>
      </div>

      {/* Add/Edit Property Form */}
      {showForm && (
        <Card className="mb-8 border-primary/20">
          <CardHeader>
            <CardTitle>
              {editingId ? t("dashboard.edit_property", language) : t("dashboard.add_property", language)}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <PropertyForm
              onClose={() => {
                setShowForm(false)
                setEditingId(null)
              }}
            />
          </CardContent>
        </Card>
      )}

      {/* Tabs for filtering */}
      <div className="flex gap-2 mb-6 border-b border-border">
        <button
          onClick={() => setActiveTab("all")}
          className={`px-4 py-2 font-medium transition-colors ${
            activeTab === "all"
              ? "text-primary border-b-2 border-primary"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {t("dashboard.all_listings", language)}
        </button>
        <button
          onClick={() => setActiveTab("sales")}
          className={`px-4 py-2 font-medium transition-colors ${
            activeTab === "sales"
              ? "text-primary border-b-2 border-primary"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {t("dashboard.sales_listings", language)} ({salesListings.length})
        </button>
        <button
          onClick={() => setActiveTab("rentals")}
          className={`px-4 py-2 font-medium transition-colors ${
            activeTab === "rentals"
              ? "text-primary border-b-2 border-primary"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {t("dashboard.rental_listings", language)} ({rentalListings.length})
        </button>
      </div>

      {/* Properties List */}
      <div className="space-y-4">
        {displayedProperties.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground mb-4">
                {activeTab === "sales"
                  ? "No sales listings yet. Create your first!"
                  : activeTab === "rentals"
                    ? "No rental listings yet. Create your first!"
                    : "No properties yet. Create your first listing!"}
              </p>
              <Button onClick={() => setShowForm(true)} className="gap-2">
                <Plus className="w-4 h-4" />
                {t("dashboard.add_property", language)}
              </Button>
            </CardContent>
          </Card>
        ) : (
          displayedProperties.map((property) => (
            <Card key={property.id} className="overflow-hidden">
              <CardContent className="p-0">
                <div className="flex flex-col md:flex-row gap-6 p-6">
                  {/* Image */}
                  <div className="w-full md:w-48 h-48 bg-muted rounded-lg flex-shrink-0">
                    <img
                      src={property.images[0] || "/placeholder.svg"}
                      alt={property.title}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 space-y-3">
                    <div>
                      <h3 className="text-lg font-bold text-foreground">{property.title}</h3>
                      <p className="text-sm text-muted-foreground">{property.location}</p>
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Type</p>
                        <p className="font-semibold text-foreground capitalize">{property.property_type}</p>
                      </div>

                      <div>
                        <p className="text-muted-foreground">
                          {property.listing_type === "sale" ? "Sale Price" : "Monthly Rent"}
                        </p>
                        <p className="font-semibold text-primary">
                          ETB {(property.price_birr / 1000000).toFixed(1)}
                          {property.listing_type === "sale" ? "M" : ""}
                        </p>
                      </div>

                      <div>
                        <p className="text-muted-foreground">Views</p>
                        <p className="font-semibold text-foreground">{property.views.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Status</p>
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                            property.published
                              ? "bg-green-500/10 text-green-700 dark:text-green-400"
                              : "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400"
                          }`}
                        >
                          {property.published ? "Published" : "Draft"}
                        </span>
                      </div>

                      {property.listing_type === "rental" && (
                        <div>
                          <p className="text-muted-foreground">Lease</p>
                          <p className="font-semibold text-foreground capitalize">
                            {property.rental_period} {property.furnished ? "· Furnished" : "· Unfurnished"}
                          </p>
                        </div>
                      )}
                    </div>

                    {property.vr_tour_url && (
                      <div>
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary">
                          VR Tour Available
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2">
                    <Link href={`/property/${property.id}`}>
                      <Button variant="outline" className="w-full gap-2 bg-transparent">
                        <Eye className="w-4 h-4" />
                        View
                      </Button>
                    </Link>
                    <Button
                      variant="outline"
                      className="gap-2 bg-transparent"
                      onClick={() => {
                        setEditingId(property.id)
                        setShowForm(true)
                      }}
                    >
                      <Edit2 className="w-4 h-4" />
                      Edit
                    </Button>
                    <Button variant="destructive" className="gap-2">
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}

function PropertyForm({ onClose }: { onClose: () => void }) {
  const { language } = useLanguage()
  const [listingType, setListingType] = useState<ListingType>("sale")
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    property_type: "apartment" as const,
    location: "",
    price_birr: "",
    bedrooms: "",
    bathrooms: "",
    area_sqm: "",
    year_built: new Date().getFullYear().toString(),
    rental_period: "monthly" as const,
    furnished: false,
    utilities_included: false,
    vr_tour_url: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    if (type === "checkbox") {
      setFormData((prev) => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }))
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Submitting property:", { ...formData, listing_type: listingType })
    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
      <div className="space-y-2">
        <Label>{t("form.listing_type", language)}</Label>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setListingType("sale")}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
              listingType === "sale"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            {t("form.sale_only", language)}
          </button>
          <button
            type="button"
            onClick={() => setListingType("rental")}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
              listingType === "rental"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            {t("form.rental_only", language)}
          </button>
        </div>
      </div>

      {/* Basic Property Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="title">Property Title</Label>
          <Input
            id="title"
            name="title"
            placeholder="e.g., Modern Villa in Bole"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="property_type">Property Type</Label>
          <Select
            value={formData.property_type}
            onValueChange={(value) => setFormData({ ...formData, property_type: value as any })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="apartment">Apartment</SelectItem>
              <SelectItem value="house">House</SelectItem>
              <SelectItem value="villa">Villa</SelectItem>
              <SelectItem value="commercial">Commercial</SelectItem>
              <SelectItem value="land">Land</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="location">Location</Label>
          <Input
            id="location"
            name="location"
            placeholder="e.g., Bole, Addis Ababa"
            value={formData.location}
            onChange={handleChange}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="price_birr">
            {listingType === "sale" ? t("form.listing_price", language) : t("form.rental_price", language)}
          </Label>
          <Input
            id="price_birr"
            name="price_birr"
            type="number"
            placeholder={listingType === "sale" ? "5500000" : "45000"}
            value={formData.price_birr}
            onChange={handleChange}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="bedrooms">Bedrooms</Label>
          <Input
            id="bedrooms"
            name="bedrooms"
            type="number"
            value={formData.bedrooms}
            onChange={handleChange}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="bathrooms">Bathrooms</Label>
          <Input
            id="bathrooms"
            name="bathrooms"
            type="number"
            value={formData.bathrooms}
            onChange={handleChange}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="area_sqm">Area (m²)</Label>
          <Input
            id="area_sqm"
            name="area_sqm"
            type="number"
            value={formData.area_sqm}
            onChange={handleChange}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="year_built">Year Built</Label>
          <Input id="year_built" name="year_built" type="number" value={formData.year_built} onChange={handleChange} />
        </div>
      </div>

      {listingType === "rental" && (
        <div className="border-t pt-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">{t("form.rental_details", language)}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="rental_period">{t("form.rental_period", language)}</Label>
              <Select
                value={formData.rental_period}
                onValueChange={(value) => setFormData({ ...formData, rental_period: value as any })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="yearly">Yearly</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Condition</Label>
              <Select
                value={formData.furnished ? "furnished" : "unfurnished"}
                onValueChange={(value) => setFormData({ ...formData, furnished: value === "furnished" })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="furnished">{t("form.furnished", language)}</SelectItem>
                  <SelectItem value="unfurnished">{t("form.unfurnished", language)}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="utilities_included"
                name="utilities_included"
                checked={formData.utilities_included}
                onChange={handleChange}
                className="w-4 h-4"
              />
              <Label htmlFor="utilities_included" className="mb-0 cursor-pointer">
                {t("form.utilities_included", language)}
              </Label>
            </div>
          </div>
        </div>
      )}

      {/* Description */}
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <textarea
          id="description"
          name="description"
          placeholder="Describe your property in detail..."
          value={formData.description}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-input rounded-md bg-background min-h-32"
        />
      </div>

      {/* VR Tour URL */}
      <div className="space-y-2">
        <Label htmlFor="vr_tour_url">{t("form.add_vr_tour", language)} (Optional)</Label>
        <Input
          id="vr_tour_url"
          name="vr_tour_url"
          placeholder="https://your-vr-tour-url.com"
          value={formData.vr_tour_url}
          onChange={handleChange}
        />
      </div>

      <div className="flex gap-3">
        <Button type="submit" className="flex-1">
          {t("btn.save", language)}
        </Button>
        <Button type="button" variant="outline" onClick={onClose}>
          {t("btn.cancel", language)}
        </Button>
      </div>
    </form>
  )
}
