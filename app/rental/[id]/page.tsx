"use client"

import { useState } from "react"
import { useLanguage } from "@/hooks/use-language"
import { t } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Bed, Bath, Square, Check } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { LanguageSwitcher } from "@/components/language-switcher"
import { Footer } from "@/components/footer"

// Mock rental property data
const RENTAL_PROPERTIES: Record<string, any> = {
  r1: {
    id: "r1",
    title: "Furnished Apartment - Bole",
    location: "Bole, Addis Ababa",
    price_birr: 45000,
    rental_period: "monthly",
    bedrooms: 2,
    bathrooms: 1,
    area_sqm: 120,
    description:
      "Beautiful furnished apartment in the heart of Bole with modern amenities, reliable WiFi, and 24/7 security.",
    images: ["/modern-villa-bole.jpg", "/luxury-apartment-gerji.jpg", "/contemporary-house-sarbet.jpg"],
    furnished: true,
    utilities_included: true,
    amenities: ["WiFi", "Water Supply", "Electricity", "Security", "Parking", "Garden"],
    available_from: "2025-01-15",
    lease_terms: "Flexible lease terms available",
    agent: {
      name: "Abebe Kebede",
      phone: "+251 911 234 567",
      email: "abebe@ethiopianre.com",
    },
  },
  r2: {
    id: "r2",
    title: "Unfurnished House - Yeka",
    location: "Yeka, Addis Ababa",
    price_birr: 35000,
    rental_period: "monthly",
    bedrooms: 3,
    bathrooms: 2,
    area_sqm: 200,
    description: "Spacious unfurnished house perfect for families. Well-maintained with good natural lighting.",
    images: ["/contemporary-house-sarbet.jpg", "/modern-villa-bole-addis-ababa.jpg"],
    furnished: false,
    utilities_included: false,
    amenities: ["Water Supply", "Electricity", "Parking", "Outdoor Space"],
    available_from: "2025-02-01",
    lease_terms: "Minimum 12-month lease recommended",
    agent: {
      name: "Almaz Tekle",
      phone: "+251 922 345 678",
      email: "almaz@ethiopianre.com",
    },
  },
  r3: {
    id: "r3",
    title: "Office Space - Bole Road",
    location: "Bole Road, Addis Ababa",
    price_birr: 60000,
    rental_period: "monthly",
    bedrooms: 0,
    bathrooms: 1,
    area_sqm: 300,
    description: "Prime office space with high visibility on Bole Road. Includes utilities and building amenities.",
    images: ["/office-space-bole-road.jpg", "/spacious-estate-kazanchis.jpg"],
    furnished: false,
    utilities_included: true,
    amenities: ["WiFi", "Utilities", "Reception", "Conference Room", "Parking"],
    available_from: "2025-01-20",
    lease_terms: "Standard commercial lease terms",
    agent: {
      name: "Yohannes Asrat",
      phone: "+251 933 456 789",
      email: "yohannes@ethiopianre.com",
    },
  },
}

export default function RentalDetailPage({ params }: { params: { id: string } }) {
  const { language } = useLanguage()
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [showContactForm, setShowContactForm] = useState(false)

  const rental = RENTAL_PROPERTIES[params.id]

  if (!rental) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Rental not found</h1>
          <Link href="/browse?listing_type=rental">
            <Button>{t("nav.browse", language)}</Button>
          </Link>
        </div>
      </div>
    )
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

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Image Gallery */}
          <div className="lg:col-span-2 space-y-4">
            <div className="relative h-96 w-full bg-muted rounded-lg overflow-hidden">
              <Image
                src={rental.images[currentImageIndex] || "/placeholder.svg"}
                alt={rental.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="flex gap-2 overflow-x-auto">
              {rental.images.map((image: string, idx: number) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`relative h-20 w-20 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-colors ${
                    currentImageIndex === idx ? "border-primary" : "border-border"
                  }`}
                >
                  <Image src={image || "/placeholder.svg"} alt={`View ${idx + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>

            {/* Property Details */}
            <Card>
              <CardHeader>
                <CardTitle>{t("property.details", language)}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-bold text-foreground mb-2">{rental.title}</h3>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    {rental.location}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {rental.bedrooms > 0 && (
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Bed className="w-4 h-4 text-primary" />
                        <span className="text-sm text-muted-foreground">{t("property.bedrooms", language)}</span>
                      </div>
                      <p className="text-lg font-bold text-foreground">{rental.bedrooms}</p>
                    </div>
                  )}
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Bath className="w-4 h-4 text-primary" />
                      <span className="text-sm text-muted-foreground">{t("property.bathrooms", language)}</span>
                    </div>
                    <p className="text-lg font-bold text-foreground">{rental.bathrooms}</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Square className="w-4 h-4 text-primary" />
                      <span className="text-sm text-muted-foreground">{t("property.area", language)}</span>
                    </div>
                    <p className="text-lg font-bold text-foreground">{rental.area_sqm}m²</p>
                  </div>
                </div>

                {/* Rental-specific info */}
                <div className="space-y-3 pt-4 border-t border-border">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">{t("property.lease_term", language)}</span>
                    <Badge variant="secondary">{rental.lease_terms}</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">{t("property.availability", language)}</span>
                    <Badge variant="outline">{t("property.available_now", language)}</Badge>
                  </div>
                </div>

                <p className="text-foreground leading-relaxed pt-4">{rental.description}</p>
              </CardContent>
            </Card>

            {/* Amenities */}
            <Card>
              <CardHeader>
                <CardTitle>Amenities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {rental.amenities.map((amenity: string, idx: number) => (
                    <div key={idx} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-primary" />
                      <span className="text-foreground">{amenity}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Contact & Price */}
          <div className="space-y-4">
            {/* Price Card */}
            <Card className="border-primary/50 bg-card">
              <CardContent className="pt-6 space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{t("property.monthly_rent", language)}</p>
                  <p className="text-4xl font-bold text-primary">ETB {rental.price_birr.toLocaleString()}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {rental.furnished && (
                    <Badge className="bg-primary/20 text-primary">{t("property.furnished", language)}</Badge>
                  )}
                  {rental.utilities_included && (
                    <Badge className="bg-secondary/20 text-secondary">
                      {t("property.utilities_included", language)}
                    </Badge>
                  )}
                </div>

                <Button onClick={() => setShowContactForm(!showContactForm)} className="w-full" size="lg">
                  {t("property.inquire_rental", language)}
                </Button>
              </CardContent>
            </Card>

            {/* Contact Form */}
            {showContactForm && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">{t("property.contact", language)}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="font-semibold text-foreground">{rental.agent.name}</p>
                    <a href={`tel:${rental.agent.phone}`} className="text-primary hover:underline text-sm">
                      {rental.agent.phone}
                    </a>
                    <a href={`mailto:${rental.agent.email}`} className="text-primary hover:underline text-sm block">
                      {rental.agent.email}
                    </a>
                  </div>
                  <Button variant="outline" className="w-full bg-transparent">
                    Send Message
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  )
}
