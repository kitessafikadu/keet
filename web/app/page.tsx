"use client"

import { useState, useEffect, useMemo } from "react"
import { useLanguage } from "@/hooks/use-language"
import { t } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { LanguageSwitcher } from "@/components/language-switcher"
import { NeighborhoodDiscovery } from "@/components/neighborhood-discovery"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { MapPin, Bath, Bed, Square, Search } from "lucide-react"
import Image from "next/image"
import { Navbar } from "@/components/navbar"

export default function HomePage() {
  const { language } = useLanguage()
  const [searchLocation, setSearchLocation] = useState("")
  const [propertyType, setPropertyType] = useState("")
  const [listingType, setListingType] = useState("sale")
  
  const [featuredProperties, setFeaturedProperties] = useState<any[]>([])
  const [featuredRentals, setFeaturedRentals] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const [propsRes, rentalsRes] = await Promise.all([
          fetch('/api-backend/properties?listing_type=sale'),
          fetch('/api-backend/properties?listing_type=rental')
        ])
        
        const [propsData, rentalsData] = await Promise.all([
          propsRes.ok ? propsRes.json() : [],
          rentalsRes.ok ? rentalsRes.json() : []
        ])
        
        setFeaturedProperties(Array.isArray(propsData) ? propsData.slice(0, 4) : [])
        setFeaturedRentals(Array.isArray(rentalsData) ? rentalsData.slice(0, 4) : [])
      } catch (error) {
        console.error("Failed to fetch featured listings:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (searchLocation) params.append("location", searchLocation)
    if (propertyType) params.append("type", propertyType)
    params.append("listing_type", listingType)
    window.location.href = `/browse?${params.toString()}`
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section with Search */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/5 py-20 px-4 sm:px-6 lg:px-8 border-b border-border/50">
        <div className="max-w-7xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground text-balance">
            {t("home.title", language)}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{t("home.subtitle", language)}</p>

          {/* Search Box */}
          <div className="bg-card border border-border rounded-xl p-6 shadow-xl max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Input
                placeholder={t("search.location", language)}
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
                className="col-span-1 md:col-span-1"
              />

              <Select value={propertyType} onValueChange={setPropertyType}>
                <SelectTrigger>
                  <SelectValue placeholder={t("search.property_type", language)} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="g_plus_1">{t("property_type.g_plus_1", language)}</SelectItem>
                  <SelectItem value="g_plus_2">{t("property_type.g_plus_2", language)}</SelectItem>
                  <SelectItem value="apartment">{t("property_type.apartment", language)}</SelectItem>
                  <SelectItem value="villa">{t("property_type.villa", language)}</SelectItem>
                  <SelectItem value="service_quarters">{t("property_type.service_quarters", language)}</SelectItem>
                  <SelectItem value="commercial_shop">{t("property_type.commercial_shop", language)}</SelectItem>
                  <SelectItem value="office">{t("property_type.office", language)}</SelectItem>
                  <SelectItem value="land">{t("property_type.land", language)}</SelectItem>
                </SelectContent>
              </Select>

              <Select value={listingType} onValueChange={setListingType}>
                <SelectTrigger>
                  <SelectValue placeholder="Buy or Rent" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sale">{t("nav.buy", language)}</SelectItem>
                  <SelectItem value="rental">{t("nav.rent", language)}</SelectItem>
                </SelectContent>
              </Select>

              <Button onClick={handleSearch} size="sm" className="gap-2">
                <Search className="w-3 h-3" />
                {t("search.search_btn", language)}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties for Sale */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold text-foreground mb-12">{t("home.featured_properties", language)}</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {loading ? (
              [1, 2, 3, 4].map((i) => (
                <Card key={i} className="h-[400px] animate-pulse bg-muted p-0" />
              ))
            ) : featuredProperties.map((property) => (
              <Card key={property.id} className="h-full overflow-hidden hover:shadow-xl transition-shadow p-0">
                <Link href={`/property/${property.id}`} className="block">
                  <div className="relative h-48 w-full bg-muted overflow-hidden cursor-pointer">
                    <Image
                      src={property.image || "/placeholder.svg"}
                      alt={property.title}
                      fill
                      className="object-cover hover:scale-105 transition-transform"
                    />
                    {property.has_vr && (
                      <div className="absolute top-2 right-2 bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                        {t("vr.view_360_tour", language)}
                      </div>
                    )}
                  </div>
                </Link>
                <CardContent className="p-4 space-y-3">
                  <Link href={`/property/${property.id}`}>
                    <h4 className="font-bold text-foreground line-clamp-1 hover:text-primary transition-colors cursor-pointer">
                      {property.title}
                    </h4>
                  </Link>

                  <p className="text-sm text-muted-foreground line-clamp-2">{property.description}</p>

                  <div className="flex items-center gap-2 text-muted-foreground text-sm">
                    <MapPin className="w-4 h-4" />
                    <span>{property.location}</span>
                  </div>

                  <div className="text-2xl font-bold text-primary">
                    ETB {(property.price_birr / 1000000).toFixed(1)}M
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-border">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Bed className="w-4 h-4" />
                      <span className="text-sm">{property.bedrooms}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Bath className="w-4 h-4" />
                      <span className="text-sm">{property.bathrooms}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Square className="w-4 h-4" />
                      <span className="text-sm">{property.area_sqm}m²</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Rentals */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold text-foreground mb-12">{t("home.featured_rentals", language)}</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {loading ? (
              [1, 2, 3, 4].map((i) => (
                <Card key={i} className="h-[400px] animate-pulse bg-muted p-0" />
              ))
            ) : featuredRentals.map((rental) => (
              <Card key={rental.id} className="h-full overflow-hidden hover:shadow-xl transition-shadow p-0">
                <Link href={`/rental/${rental.id}`} className="block">
                  <div className="relative h-48 w-full bg-muted overflow-hidden cursor-pointer">
                    <Image
                      src={rental.image || "/placeholder.svg"}
                      alt={rental.title}
                      fill
                      className="object-cover hover:scale-105 transition-transform"
                    />
                    <div className="absolute top-2 left-2 bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                      {t("property.rental", language)}
                    </div>
                  </div>
                </Link>
                <CardContent className="p-4 space-y-3">
                  <Link href={`/rental/${rental.id}`}>
                    <h4 className="font-bold text-foreground line-clamp-1 hover:text-primary transition-colors cursor-pointer">
                      {rental.title}
                    </h4>
                  </Link>

                  <p className="text-sm text-muted-foreground line-clamp-2">{rental.description}</p>

                  <div className="flex items-center gap-2 text-muted-foreground text-sm">
                    <MapPin className="w-4 h-4" />
                    <span>{rental.location}</span>
                  </div>

                  <div className="space-y-1">
                    <div className="text-2xl font-bold text-primary">ETB {rental.price_birr.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground">{t("property.monthly", language)}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {rental.furnished && (
                      <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">
                        {t("property.furnished", language)}
                      </span>
                    )}
                    {rental.utilities_included && (
                      <span className="text-xs bg-secondary/20 text-secondary px-2 py-1 rounded">
                        {t("property.utilities_included", language)}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-border">
                    {rental.bedrooms > 0 && (
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Bed className="w-4 h-4" />
                        <span className="text-sm">{rental.bedrooms}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Bath className="w-4 h-4" />
                      <span className="text-sm">{rental.bathrooms}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Square className="w-4 h-4" />
                      <span className="text-sm">{rental.area_sqm}m²</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Neighborhood Discovery */}
      <NeighborhoodDiscovery />

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-16 px-4 sm:px-6 lg:px-8 border-y border-border/50">
        <div className="max-w-7xl mx-auto text-center space-y-6">
          <h3 className="text-3xl font-bold text-foreground">{t("dashboard.add_property", language)}</h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of sellers and agents offering VR property tours to buyers across Ethiopia
          </p>
          <Link href="/auth/signup">
            <Button size="lg" className="gap-2">
              {t("nav.signup", language)}
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}
