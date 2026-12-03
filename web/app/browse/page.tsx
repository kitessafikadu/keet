"use client"

import { useState, useMemo, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { useLanguage } from "@/hooks/use-language"
import { t } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { LanguageSwitcher } from "@/components/language-switcher"
import { VRTourButton } from "@/components/vr-tour-button"
import Link from "next/link"
import { MapPin, Bath, Bed, Square } from "lucide-react"
import Image from "next/image"
import type { PropertyType } from "@/lib/property-types"
import { Footer } from "@/components/footer"
import { Navbar } from "@/components/navbar"

function BrowseContent() {
  const { language } = useLanguage()
  const searchParams = useSearchParams()

  const [properties, setProperties] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    location: searchParams.get("location") || "",
    type: searchParams.get("type") || "",
    listing_type: searchParams.get("listing_type") || "",
    minPrice: "",
    maxPrice: "",
    minBedrooms: "",
  })

  // Fetch properties from backend
  useEffect(() => {
    let active = true
    const fetchProperties = async () => {
      try {
        setLoading(true)
        const query = new URLSearchParams()
        if (filters.location) query.append("location", filters.location)
        if (filters.type) query.append("type", filters.type)
        if (filters.listing_type) query.append("listing_type", filters.listing_type)

        const response = await fetch(`/api-backend/properties?${query.toString()}`)
        if (!response.ok) throw new Error("Failed to fetch properties")
        const data = await response.json()
        if (active && Array.isArray(data)) {
          setProperties(data)
        }
      } catch (error) {
        console.error("Failed to fetch properties:", error)
      } finally {
        if (active) setLoading(false)
      }
    }
    fetchProperties()
    return () => {
      active = false
    }
  }, [filters.location, filters.type, filters.listing_type])

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      if (filters.minPrice && property.price_birr < Number(filters.minPrice)) {
        return false
      }
      if (filters.maxPrice && property.price_birr > Number(filters.maxPrice)) {
        return false
      }
      if (filters.minBedrooms && property.bedrooms < Number(filters.minBedrooms)) {
        return false
      }
      return true
    })
  }, [properties, filters])

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6 space-y-6">
                <h3 className="font-bold text-lg text-foreground">Filters</h3>

                <div className="space-y-2">
                  <Label>{t("search.location", language)}</Label>
                  <select
                    className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground"
                    value={filters.location}
                    onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                  >
                    <option value="">All Locations</option>
                    <option value="Bole">{t("neighborhood.bole", language)}</option>
                    <option value="Gerji">Gerji</option>
                    <option value="Yeka">{t("neighborhood.yeka", language)}</option>
                    <option value="Sarbet">Sarbet</option>
                    <option value="Kazanchis">Kazanchis</option>
                    <option value="Lideta">{t("neighborhood.lideta", language)}</option>
                    <option value="Kolfe">{t("neighborhood.kolfe_keraniyo", language)}</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label>{t("search.property_type", language)}</Label>
                  <select
                    className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground"
                    value={filters.type}
                    onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                  >
                    <option value="">All Types</option>
                    <option value="g_plus_1">{t("property_type.g_plus_1", language)}</option>
                    <option value="g_plus_2">{t("property_type.g_plus_2", language)}</option>
                    <option value="apartment">{t("property_type.apartment", language)}</option>
                    <option value="villa">{t("property_type.villa", language)}</option>
                    <option value="service_quarters">{t("property_type.service_quarters", language)}</option>
                    <option value="commercial">{t("property_type.commercial_shop", language)}</option>
                    <option value="office">{t("property_type.office", language)}</option>
                    <option value="land">{t("property_type.land", language)}</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label>{t("search.price_range", language)}</Label>
                  <Input
                    type="number"
                    placeholder="Min Price (Birr)"
                    value={filters.minPrice}
                    onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                  />
                  <Input
                    type="number"
                    placeholder="Max Price (Birr)"
                    value={filters.maxPrice}
                    onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label>{t("search.bedrooms", language)}</Label>
                  <Input
                    type="number"
                    placeholder="Min Bedrooms"
                    value={filters.minBedrooms}
                    onChange={(e) => setFilters({ ...filters, minBedrooms: e.target.value })}
                  />
                </div>

                <Button
                  variant="outline"
                  className="w-full bg-transparent"
                  onClick={() => setFilters({ location: "", type: "", listing_type: "", minPrice: "", maxPrice: "", minBedrooms: "" })}
                >
                  Clear Filters
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Properties Grid */}
          <div className="lg:col-span-3">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-foreground">
                {t("search.results", language)} ({filteredProperties.length})
              </h2>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[1, 2, 4].map((i) => (
                  <Card key={i} className="h-[400px] animate-pulse bg-muted" />
                ))}
              </div>
            ) : filteredProperties.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <p className="text-muted-foreground">{t("search.no_results", language)}</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredProperties.map((property) => (
                  <Card key={property.id} className="h-full overflow-hidden hover:shadow-xl transition-shadow">
                    <div className="relative h-48 w-full bg-muted overflow-hidden">
                      <Image
                        src={property.image || "/placeholder.svg"}
                        alt={property.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform"
                      />
                      {property.has_vr && (
                        <div className="absolute top-2 right-2 bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                          360° VR
                        </div>
                      )}
                    </div>
                    <CardContent className="p-4 space-y-4">
                      <h4 className="font-bold text-foreground line-clamp-2">{property.title}</h4>

                      <div className="flex items-center gap-2 text-muted-foreground text-sm">
                        <MapPin className="w-4 h-4 mx-auto mb-1 text-muted-foreground" />
                        <span>{property.location}</span>
                      </div>

                      <div className="text-2xl font-bold text-primary">ETB {property.price_birr.toLocaleString()}</div>

                      <div className="grid grid-cols-3 gap-2 pt-3 border-t border-border">
                        {property.bedrooms > 0 && (
                          <div className="text-center">
                            <Bed className="w-4 h-4 mx-auto mb-1 text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">{property.bedrooms}</span>
                          </div>
                        )}
                        <div className="text-center">
                          <Bath className="w-4 h-4 mx-auto mb-1 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">{property.bathrooms}</span>
                        </div>
                        <div className="text-center">
                          <Square className="w-4 h-4 mx-auto mb-1 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">{property.area_sqm}m²</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-2">
                        {property.has_vr && <VRTourButton propertyId={property.id} compact={true} />}
                        <Link href={`/property/${property.id}`} className={property.has_vr ? "" : "col-span-2"}>
                          <Button variant="outline" size="sm" className="w-full bg-transparent">
                            View Details
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default function BrowsePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background p-8 text-center">Loading properties...</div>}>
      <BrowseContent />
    </Suspense>
  )
}
