"use client"

import { useState } from "react"
import { useLanguage } from "@/hooks/use-language"
import { t } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LanguageSwitcher } from "@/components/language-switcher"
import { VRTourButton } from "@/components/vr-tour-button"
import { CheckoutPaymentUI } from "@/components/checkout-payment-ui"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Link from "next/link"
import {
  MapPin,
  Bed,
  Bath,
  Square,
  Calendar,
  Building2,
  Home,
  MessageSquare,
  Heart,
  Share2,
  Facebook,
  Twitter,
  Link2,
  Linkedin,
  Send,
  Mail,
} from "lucide-react"
import Image from "next/image"
import { VRScene } from "@/components/vr-scene"
import { Footer } from "@/components/footer"

// Mock property data
const MOCK_PROPERTY = {
  id: "1",
  title: "Modern Villa in Bole",
  description:
    "Stunning modern villa with all luxury amenities, perfect for families looking for comfort and style. Features spacious rooms, modern kitchen, and beautiful garden.",
  property_type: "villa",
  location: "Bole, Addis Ababa",
  latitude: 9.0196,
  longitude: 38.7469,
  price_birr: 5500000,
  bedrooms: 4,
  bathrooms: 3,
  area_sqm: 350,
  year_built: 2022,
  images: [
    "/modern-villa-bole.jpg",
    "/modern-villa-bole-addis-ababa.jpg",
    "/contemporary-house-sarbet.jpg",
    "/spacious-estate-kazanchis.jpg",
  ],
  vr_tour_available: true,
  has_vr_headset_support: true,
  seller: {
    id: "seller-1",
    full_name: "Abebe Kebede",
    profile_photo_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Abebe",
  },
}

export default function PropertyDetailPage({ params }: { params: { id: string } }) {
  const { language } = useLanguage()
  const [selectedImage, setSelectedImage] = useState(0)
  const [showVR, setShowVR] = useState(false)
  const [isFavorited, setIsFavorited] = useState(false)
  const [showCheckout, setShowCheckout] = useState(false)

  const handleShare = (platform: string) => {
    const url = typeof window !== "undefined" ? window.location.href : ""
    const title = MOCK_PROPERTY.title

    switch (platform) {
      case "facebook":
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, "_blank")
        break
      case "twitter":
        window.open(
          `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
          "_blank",
        )
        break
      case "linkedin":
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, "_blank")
        break
      case "telegram":
        window.open(`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`, "_blank")
        break
      case "email":
        window.open(`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`, "_blank")
        break
      case "copy":
        navigator.clipboard.writeText(url)
        break
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border sticky top-0 z-40 bg-background/95 backdrop-blur">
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

      {/* VR Viewer Modal */}
      {showVR && (
        <div className="fixed inset-0 z-50 w-full h-full">
          <VRScene propertyName={MOCK_PROPERTY.title} onClose={() => setShowVR(false)} isFullscreen={true} />
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Images Section */}
          <div className="lg:col-span-2 space-y-4">
            {/* Main Image */}
            <div className="relative aspect-video bg-muted rounded-lg overflow-hidden group">
              <Image
                src={MOCK_PROPERTY.images[selectedImage] || "/placeholder.svg"}
                alt={MOCK_PROPERTY.title}
                fill
                className="object-cover"
              />

              {MOCK_PROPERTY.has_vr_headset_support && (
                <Button
                  onClick={() => setShowVR(true)}
                  className="absolute inset-0 m-auto w-fit gap-2 hover:scale-105 transition-transform shadow-lg"
                >
                  <span>{t("vr.view_360_tour", language)}</span>
                  <span className="text-xs bg-primary-foreground/20 px-2 py-1 rounded">WebXR</span>
                </Button>
              )}
            </div>

            {/* Image Gallery */}
            <div className="grid grid-cols-4 gap-2">
              {MOCK_PROPERTY.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? "border-primary" : "border-border hover:border-primary/50"
                  }`}
                >
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`View ${index + 1}`}
                    width={100}
                    height={100}
                    className="w-full h-full object-cover"
                  />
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
                  <h3 className="font-bold text-foreground mb-2">{t("property.description", language)}</h3>
                  <p className="text-muted-foreground leading-relaxed">{MOCK_PROPERTY.description}</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="flex flex-col">
                    <span className="text-sm text-muted-foreground">{t("property.bedrooms", language)}</span>
                    <span className="font-semibold text-lg text-foreground flex items-center gap-2">
                      <Bed className="w-5 h-5" />
                      {MOCK_PROPERTY.bedrooms}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm text-muted-foreground">{t("property.bathrooms", language)}</span>
                    <span className="font-semibold text-lg text-foreground flex items-center gap-2">
                      <Bath className="w-5 h-5" />
                      {MOCK_PROPERTY.bathrooms}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm text-muted-foreground">{t("property.area", language)}</span>
                    <span className="font-semibold text-lg text-foreground flex items-center gap-2">
                      <Square className="w-5 h-5" />
                      {MOCK_PROPERTY.area_sqm}m²
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm text-muted-foreground">{t("property.type", language)}</span>
                    <span className="font-semibold text-lg text-foreground flex items-center gap-2 capitalize">
                      <Building2 className="w-5 h-5" />
                      {MOCK_PROPERTY.property_type}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm text-muted-foreground">{t("property.year_built", language)}</span>
                    <span className="font-semibold text-lg text-foreground flex items-center gap-2">
                      <Calendar className="w-5 h-5" />
                      {MOCK_PROPERTY.year_built}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm text-muted-foreground">{t("property.location", language)}</span>
                    <span className="font-semibold text-lg text-foreground flex items-center gap-2">
                      <MapPin className="w-5 h-5" />
                      <span className="line-clamp-1">Bole</span>
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Price Card */}
            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{t("property.price", language)}</p>
                    <p className="text-3xl font-bold text-primary">
                      ETB {(MOCK_PROPERTY.price_birr / 1000000).toFixed(1)}M
                    </p>
                  </div>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="icon" className="bg-transparent">
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuItem onClick={() => handleShare("facebook")} className="cursor-pointer gap-3">
                        <Facebook className="w-4 h-4 text-[#1877F2]" />
                        Facebook
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleShare("twitter")} className="cursor-pointer gap-3">
                        <Twitter className="w-4 h-4 text-[#1DA1F2]" />
                        Twitter
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleShare("linkedin")} className="cursor-pointer gap-3">
                        <Linkedin className="w-4 h-4 text-[#0A66C2]" />
                        LinkedIn
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleShare("telegram")} className="cursor-pointer gap-3">
                        <Send className="w-4 h-4 text-[#0088cc]" />
                        Telegram
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleShare("email")} className="cursor-pointer gap-3">
                        <Mail className="w-4 h-4 text-muted-foreground" />
                        Email
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleShare("copy")} className="cursor-pointer gap-3">
                        <Link2 className="w-4 h-4 text-muted-foreground" />
                        Copy Link
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                <div className="flex gap-2">
                  <Button size="sm" className="flex-1 gap-1">
                    <MessageSquare className="w-3 h-3" />
                    Contact
                  </Button>
                  <Button size="sm" onClick={() => setShowCheckout(!showCheckout)} className="flex-1">
                    Reserve
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 gap-1 bg-transparent"
                    onClick={() => setIsFavorited(!isFavorited)}
                  >
                    <Heart className={`w-3 h-3 ${isFavorited ? "fill-current text-red-500" : ""}`} />
                    Save
                  </Button>
                </div>
              </CardContent>
            </Card>

            {showCheckout && (
              <CheckoutPaymentUI propertyTitle={MOCK_PROPERTY.title} priceInBirr={MOCK_PROPERTY.price_birr} />
            )}

            {MOCK_PROPERTY.has_vr_headset_support && (
              <Card className="border-secondary/40 bg-gradient-to-br from-secondary/10 to-secondary/5">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2 text-secondary">
                    <Home className="w-5 h-5" />
                    {t("vr.headset_support", language)}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">{t("vr.instructions", language)}</p>
                  <VRTourButton propertyId={MOCK_PROPERTY.id} />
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
