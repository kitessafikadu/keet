"use client"

import { useState, useEffect } from "react"
import { useLanguage } from "@/hooks/use-language"
import { t } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LanguageSwitcher } from "@/components/language-switcher"
import { VRTourButton } from "@/components/vr-tour-button"
import { CheckoutPaymentUI } from "@/components/checkout-payment-ui"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Link from "next/link"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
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
  Phone,
} from "lucide-react"
import Image from "next/image"
import { VRScene } from "@/components/vr-scene"
import { Footer } from "@/components/footer"
import { Navbar } from "@/components/navbar"

import { useParams } from "next/navigation"

import { useAuth } from "@/hooks/use-auth"
import { toast } from "sonner"

export default function PropertyDetailPage() {
  const { language } = useLanguage()
  const { user, token } = useAuth()
  const params = useParams()
  const id = params?.id as string
  
  const [property, setProperty] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [showVR, setShowVR] = useState(false)
  const [isFavorited, setIsFavorited] = useState(false)
  const [showCheckout, setShowCheckout] = useState(false)

  useEffect(() => {
    const fetchProperty = async () => {
      if (!id) return;
      try {
        setLoading(true)
        const response = await fetch(`/api-backend/properties/${id}`)
        if (!response.ok) throw new Error("Property not found")
        const data = await response.json()
        setProperty(data)
      } catch (error) {
        console.error("Failed to fetch property:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchProperty()
  }, [id])

  useEffect(() => {
    const checkSavedStatus = async () => {
      if (!id || !user || !token) return;
      try {
        const response = await fetch(`/api-backend/saved-properties/${id}`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (response.ok) {
          const data = await response.json();
          setIsFavorited(data.saved);
        }
      } catch (error) {
        console.error("Failed to check saved status:", error);
      }
    };
    checkSavedStatus();
  }, [id, user, token]);

  const toggleFavorite = async () => {
    if (!user) {
      toast.error("Please log in to save properties");
      return;
    }
    try {
      const response = await fetch(`/api-backend/saved-properties`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ propertyId: id })
      });
      
      if (response.ok) {
        const data = await response.json();
        setIsFavorited(data.saved);
      }
    } catch (error) {
      console.error("Failed to toggle favorite:", error);
    }
  };

  const handleShare = (platform: string) => {
    if (!property) return
    const url = typeof window !== "undefined" ? window.location.href : ""
    const title = property.title

    switch (platform) {
// ... switch cases
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-8">
            <div className="aspect-video bg-muted rounded-lg" />
            <div className="h-64 bg-muted rounded-lg" />
          </div>
        </div>
      </div>
    )
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <h1 className="text-2xl font-bold mb-4">Property not found</h1>
          <Link href="/browse">
            <Button>{t("nav.browse", language)}</Button>
          </Link>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* VR Viewer Modal */}
      {showVR && (
        <div className="fixed inset-0 z-50 w-full h-full">
          <VRScene propertyName={property.title} onClose={() => setShowVR(false)} isFullscreen={true} />
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Images Section */}
          <div className="lg:col-span-2 space-y-4">
            {/* Main Image */}
            <div className="relative aspect-video bg-muted rounded-lg overflow-hidden group">
              <Image
                src={property.images[selectedImage] || "/placeholder.svg"}
                alt={property.title}
                fill
                className="object-cover"
              />

              {property.vr_tour_available && (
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
              {property.images.map((image: string, index: number) => (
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
                  <p className="text-muted-foreground leading-relaxed">{property.description}</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="flex flex-col">
                    <span className="text-sm text-muted-foreground">{t("property.bedrooms", language)}</span>
                    <span className="font-semibold text-lg text-foreground flex items-center gap-2">
                      <Bed className="w-5 h-5" />
                      {property.bedrooms}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm text-muted-foreground">{t("property.bathrooms", language)}</span>
                    <span className="font-semibold text-lg text-foreground flex items-center gap-2">
                      <Bath className="w-5 h-5" />
                      {property.bathrooms}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm text-muted-foreground">{t("property.area", language)}</span>
                    <span className="font-semibold text-lg text-foreground flex items-center gap-2">
                      <Square className="w-5 h-5" />
                      {property.area_sqm}m²
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm text-muted-foreground">{t("property.type", language)}</span>
                    <span className="font-semibold text-lg text-foreground flex items-center gap-2 capitalize">
                      <Building2 className="w-5 h-5" />
                      {property.property_type}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm text-muted-foreground">{t("property.year_built", language)}</span>
                    <span className="font-semibold text-lg text-foreground flex items-center gap-2">
                      <Calendar className="w-5 h-5" />
                      {property.year_built}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm text-muted-foreground">{t("property.location", language)}</span>
                    <span className="font-semibold text-lg text-foreground flex items-center gap-2">
                      <MapPin className="w-5 h-5" />
                      <span className="line-clamp-1">{property.location.split(',')[0]}</span>
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Owner Card */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Property Owner</CardTitle>
              </CardHeader>
              <CardContent>
                <Link 
                  href={`/profile/${property.seller.user_type}/${property.seller.id}`}
                  className="flex items-center gap-4 group"
                >
                  <Avatar className="w-12 h-12 border border-border group-hover:border-primary transition-colors">
                    <AvatarImage src={property.seller.profile_photo_url || "/placeholder.svg"} />
                    <AvatarFallback>{property.seller.full_name?.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {property.seller.full_name}
                    </p>
                    <p className="text-xs text-muted-foreground uppercase">{property.seller.user_type}</p>
                  </div>
                </Link>
                <div className="mt-4 flex gap-2 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Phone className="w-3 h-3" /> {property.seller.phone}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Price Card */}
            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{t("property.price", language)}</p>
                    <p className="text-3xl font-bold text-primary">
                      ETB {(property.price_birr / 1000000).toFixed(1)}M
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
                  <Link 
                    href={user ? `/profile/${user.user_type}/${user.id}/chat?contactId=${property.seller.id}&propertyId=${property.id}&contactName=${encodeURIComponent(property.seller.full_name)}&contactType=${property.seller.user_type}&contactImage=${encodeURIComponent(property.seller.profile_photo_url || "")}` : "/auth/login"} 
                    className="flex-1"
                  >
                    <Button size="sm" className="w-full gap-1">
                      <MessageSquare className="w-3 h-3" />
                      Contact
                    </Button>
                  </Link>
                  <Button size="sm" onClick={() => setShowCheckout(!showCheckout)} className="flex-1">
                    Reserve
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 gap-1 bg-transparent"
                    onClick={toggleFavorite}
                  >
                    <Heart className={`w-3 h-3 ${isFavorited ? "fill-current text-red-500" : ""}`} />
                    Save
                  </Button>
                </div>
              </CardContent>
            </Card>

            {showCheckout && (
              <CheckoutPaymentUI
                propertyId={property.id}
                propertyTitle={property.title}
                priceInBirr={property.price_birr}
              />
            )}

            {property.has_vr_headset_support && (
              <Card className="border-secondary/40 bg-gradient-to-br from-secondary/10 to-secondary/5">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2 text-secondary">
                    <Home className="w-5 h-5" />
                    {t("vr.headset_support", language)}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">{t("vr.instructions", language)}</p>
                  <VRTourButton propertyId={property.id} />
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
