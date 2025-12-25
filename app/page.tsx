"use client"

import { useState } from "react"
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

const FEATURED_PROPERTIES = [
  {
    id: "1",
    title: "Modern Villa in Bole",
    description: "Stunning modern villa with panoramic city views, private garden, and smart home technology.",
    location: "Bole, Addis Ababa",
    price_birr: 5500000,
    bedrooms: 4,
    bathrooms: 3,
    area_sqm: 350,
    image: "/modern-villa-bole-addis-ababa.jpg",
    featured: true,
    has_vr: true,
    listing_type: "sale",
  },
  {
    id: "2",
    title: "Luxury Apartment Gerji",
    description: "Elegant apartment in prime location with 24/7 security, gym access, and underground parking.",
    location: "Gerji, Addis Ababa",
    price_birr: 4200000,
    bedrooms: 3,
    bathrooms: 2,
    area_sqm: 280,
    image: "/luxury-apartment-gerji.jpg",
    featured: true,
    has_vr: true,
    listing_type: "sale",
  },
  {
    id: "3",
    title: "Contemporary House Sarbet",
    description: "Beautifully designed contemporary home with open floor plan and natural lighting throughout.",
    location: "Sarbet, Addis Ababa",
    price_birr: 3800000,
    bedrooms: 3,
    bathrooms: 2,
    area_sqm: 250,
    image: "/contemporary-house-sarbet.jpg",
    featured: true,
    has_vr: true,
    listing_type: "sale",
  },
  {
    id: "4",
    title: "Spacious Estate Kazanchis",
    description: "Grand estate with expansive grounds, multiple living areas, and premium finishes.",
    location: "Kazanchis, Addis Ababa",
    price_birr: 6800000,
    bedrooms: 5,
    bathrooms: 4,
    area_sqm: 450,
    image: "/spacious-estate-kazanchis.jpg",
    featured: true,
    has_vr: true,
    listing_type: "sale",
  },
]

const FEATURED_RENTALS = [
  {
    id: "r1",
    title: "Furnished Apartment - Bole",
    description: "Move-in ready apartment with modern furniture, high-speed internet, and weekly cleaning service.",
    location: "Bole, Addis Ababa",
    price_birr: 45000,
    rental_period: "monthly",
    bedrooms: 2,
    bathrooms: 1,
    area_sqm: 120,
    image: "/modern-villa-bole.jpg",
    featured: true,
    has_vr: true,
    listing_type: "rental",
    furnished: true,
    utilities_included: true,
  },
  {
    id: "r2",
    title: "Unfurnished House - Yeka",
    description: "Spacious family home with large backyard, perfect for families seeking a quiet neighborhood.",
    location: "Yeka, Addis Ababa",
    price_birr: 35000,
    rental_period: "monthly",
    bedrooms: 3,
    bathrooms: 2,
    area_sqm: 200,
    image: "/contemporary-house-sarbet.jpg",
    featured: true,
    has_vr: false,
    listing_type: "rental",
    furnished: false,
    utilities_included: false,
  },
  {
    id: "r3",
    title: "Office Space - Bole Road",
    description: "Prime commercial location with high visibility, ample parking, and modern amenities.",
    location: "Bole Road, Addis Ababa",
    price_birr: 60000,
    rental_period: "monthly",
    bedrooms: 0,
    bathrooms: 1,
    area_sqm: 300,
    image: "/office-space-bole-road.jpg",
    featured: true,
    has_vr: false,
    listing_type: "rental",
    furnished: false,
    utilities_included: true,
  },
  {
    id: "r4",
    title: "Service Quarters - Kazanchis",
    description: "Cozy studio apartment ideal for singles or couples, walking distance to shops and cafes.",
    location: "Kazanchis, Addis Ababa",
    price_birr: 25000,
    rental_period: "monthly",
    bedrooms: 1,
    bathrooms: 1,
    area_sqm: 80,
    image: "/spacious-estate-kazanchis.jpg",
    featured: true,
    has_vr: false,
    listing_type: "rental",
    furnished: true,
    utilities_included: true,
  },
]

export default function HomePage() {
  const { language } = useLanguage()
  const [searchLocation, setSearchLocation] = useState("")
  const [propertyType, setPropertyType] = useState("")
  const [listingType, setListingType] = useState("sale")

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (searchLocation) params.append("location", searchLocation)
    if (propertyType) params.append("type", propertyType)
    params.append("listing_type", listingType)
    window.location.href = `/browse?${params.toString()}`
  }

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

      {/* Hero Section with Search */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/5 py-20 px-4 border-b border-border/50">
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
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold text-foreground mb-12">{t("home.featured_properties", language)}</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_PROPERTIES.map((property) => (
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
      <section className="py-16 px-4 bg-card/50">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold text-foreground mb-12">{t("home.featured_rentals", language)}</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_RENTALS.map((rental) => (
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
      <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-16 px-4 border-y border-border/50">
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
