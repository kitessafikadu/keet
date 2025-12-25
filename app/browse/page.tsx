"use client"

import { useState, useMemo } from "react"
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

// Mock data - replace with API call
const ALL_PROPERTIES = [
  {
    id: "1",
    title: "Modern Villa in Bole",
    location: "Bole, Addis Ababa",
    type: "villa" as PropertyType,
    price_birr: 5500000,
    bedrooms: 4,
    bathrooms: 3,
    area_sqm: 350,
    image: "/modern-villa-bole.jpg",
    has_vr: true,
  },
  {
    id: "2",
    title: "Luxury Apartment Gerji",
    location: "Gerji, Addis Ababa",
    type: "apartment" as PropertyType,
    price_birr: 4200000,
    bedrooms: 3,
    bathrooms: 2,
    area_sqm: 280,
    image: "/luxury-apartment-gerji.jpg",
    has_vr: true,
  },
  {
    id: "3",
    title: "Contemporary House Sarbet",
    location: "Sarbet, Addis Ababa",
    type: "house" as PropertyType,
    price_birr: 3800000,
    bedrooms: 3,
    bathrooms: 2,
    area_sqm: 250,
    image: "/contemporary-house-sarbet.jpg",
    has_vr: true,
  },
  {
    id: "4",
    title: "Spacious Estate Kazanchis",
    location: "Kazanchis, Addis Ababa",
    type: "house" as PropertyType,
    price_birr: 6800000,
    bedrooms: 5,
    bathrooms: 4,
    area_sqm: 450,
    image: "/spacious-estate-kazanchis.jpg",
    has_vr: true,
  },
  {
    id: "5",
    title: "Office Space Bole Road",
    location: "Bole Road, Addis Ababa",
    type: "commercial" as PropertyType,
    price_birr: 2500000,
    bedrooms: 0,
    bathrooms: 2,
    area_sqm: 150,
    image: "/office-space-bole-road.jpg",
    has_vr: false,
  },
]

export default function BrowsePage() {
  const { language } = useLanguage()
  const searchParams = useSearchParams()

  const [filters, setFilters] = useState({
    location: searchParams.get("location") || "",
    type: searchParams.get("type") || "",
    minPrice: "",
    maxPrice: "",
    minBedrooms: "",
  })

  const filteredProperties = useMemo(() => {
    return ALL_PROPERTIES.filter((property) => {
      if (filters.location && !property.location.toLowerCase().includes(filters.location.toLowerCase())) {
        return false
      }
      if (filters.type && property.type !== filters.type) {
        return false
      }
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
  }, [filters])

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border sticky top-0 z-50 bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/70 rounded-lg flex items-center justify-center text-primary-foreground font-bold shadow-lg">
              K
            </div>
            <h1 className="text-2xl font-bold text-foreground">Kanke</h1>
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/auth/login" className="text-foreground hover:text-primary transition-colors">
              {t("nav.login", language)}
            </Link>
            <LanguageSwitcher />
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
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
                  onClick={() => setFilters({ location: "", type: "", minPrice: "", maxPrice: "", minBedrooms: "" })}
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

            {filteredProperties.length === 0 ? (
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
