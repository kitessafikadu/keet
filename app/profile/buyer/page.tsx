"use client";

import { useState } from "react";
import { useLanguage } from "@/hooks/use-language";
import { t } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Footer } from "@/components/footer";
import { LanguageSwitcher } from "@/components/language-switcher";
import Link from "next/link";
import {
  Heart,
  Eye,
  MessageSquare,
  Calendar,
  Bell,
  Settings,
  User,
  MapPin,
  Bed,
  Bath,
  Square,
  Trash2,
  ChevronRight,
  Shield,
  CheckCircle2,
} from "lucide-react";

// Mock buyer data
const mockBuyer = {
  id: "1",
  full_name: "Abebe Kebede",
  email: "abebe.kebede@email.com",
  phone: "+251 91 234 5678",
  profile_photo_url: "/ethiopian-man-profile.jpg",
  bio: "Looking for my dream home in Addis Ababa. Interested in modern villas with garden space.",
  verified: true,
  created_at: "2024-06-15",
  favorite_neighborhoods: ["Bole", "Yeka", "CMC"],
};

const savedProperties = [
  {
    id: "1",
    title: "Modern Villa in Bole",
    location: "Bole, Addis Ababa",
    price: 12500000,
    bedrooms: 4,
    bathrooms: 3,
    area: 350,
    image: "/modern-ethiopian-villa.jpg",
    saved_at: "2025-01-10",
  },
  {
    id: "2",
    title: "Luxury Apartment Gerji",
    location: "Gerji, Addis Ababa",
    price: 8500000,
    bedrooms: 3,
    bathrooms: 2,
    area: 180,
    image: "/luxury-apartment-interior.png",
    saved_at: "2025-01-08",
  },
];

const recentlyViewed = [
  {
    id: "3",
    title: "G+2 Villa CMC",
    location: "CMC, Addis Ababa",
    price: 18000000,
    viewed_at: "2025-01-12",
    image: "/g-2-villa-ethiopia.jpg",
  },
  {
    id: "4",
    title: "Penthouse Kazanchis",
    location: "Kazanchis, Addis Ababa",
    price: 25000000,
    viewed_at: "2025-01-11",
    image: "/luxurious-penthouse-view.png",
  },
];

const scheduledViewings = [
  {
    id: "1",
    property: "Modern Villa in Bole",
    agent: "Sara Hailu",
    date: "2025-01-20",
    time: "10:00 AM",
    status: "confirmed",
  },
  {
    id: "2",
    property: "Luxury Apartment Gerji",
    agent: "Dawit Mekonnen",
    date: "2025-01-22",
    time: "2:00 PM",
    status: "pending",
  },
];

export default function BuyerProfilePage() {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState("saved");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [pushNotifications, setPushNotifications] = useState(true);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">
                K
              </span>
            </div>
            <span className="font-bold text-xl text-foreground">Kanke</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/auth/login">
              <Button variant="ghost" size="sm">
                {t("nav.login", language)}
              </Button>
            </Link>
            <LanguageSwitcher />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="mb-8">
          <Card className="overflow-hidden">
            <div className="h-32 bg-gradient-to-r from-primary/20 to-accent/20" />
            <CardContent className="relative pt-0">
              <div className="flex flex-col md:flex-row gap-6 -mt-16">
                <Avatar className="w-32 h-32 border-4 border-background shadow-lg">
                  <AvatarImage
                    src={mockBuyer.profile_photo_url || "/placeholder.svg"}
                    alt={mockBuyer.full_name}
                  />
                  <AvatarFallback className="text-3xl">
                    {mockBuyer.full_name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 pt-4 md:pt-12">
                  <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
                    <h1 className="text-2xl font-bold text-foreground ">
                      {mockBuyer.full_name}
                    </h1>
                    {mockBuyer.verified && (
                      <Badge className="w-fit gap-1 bg-green-500/10 text-green-600 border-green-500/20 mt-4">
                        <CheckCircle2 className="w-3 h-3" />
                        {t("profile.verified", language)}
                      </Badge>
                    )}
                  </div>
                  <p className="text-muted-foreground mb-2">{mockBuyer.bio}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {t("profile.buyer", language)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {t("profile.member_since", language)}:{" "}
                      {new Date(mockBuyer.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2 pt-4 md:pt-8">
                  <Button variant="outline" size="sm">
                    <Settings className="w-4 h-4 mr-2" />
                    {t("profile.settings", language)}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2 bg-red-500/10 rounded-lg">
                <Heart className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {savedProperties.length}
                </p>
                <p className="text-xs text-muted-foreground">
                  {t("profile.saved_properties", language)}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <Eye className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {recentlyViewed.length}
                </p>
                <p className="text-xs text-muted-foreground">
                  {t("profile.viewed_properties", language)}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2 bg-green-500/10 rounded-lg">
                <MessageSquare className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">5</p>
                <p className="text-xs text-muted-foreground">
                  {t("profile.inquiries_sent", language)}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2 bg-purple-500/10 rounded-lg">
                <Calendar className="w-5 h-5 text-purple-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {scheduledViewings.length}
                </p>
                <p className="text-xs text-muted-foreground">
                  {t("profile.scheduled_viewings", language)}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="saved" className="gap-2">
              <Heart className="w-4 h-4" />
              {t("profile.saved_properties", language)}
            </TabsTrigger>
            <TabsTrigger value="viewings" className="gap-2">
              <Calendar className="w-4 h-4" />
              {t("profile.scheduled_viewings", language)}
            </TabsTrigger>
            <TabsTrigger value="settings" className="gap-2">
              <Settings className="w-4 h-4" />
              {t("profile.settings", language)}
            </TabsTrigger>
          </TabsList>

          {/* Saved Properties Tab */}
          <TabsContent value="saved">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedProperties.map((property) => (
                <Card key={property.id} className="overflow-hidden group">
                  <Link href={`/property/${property.id}`}>
                    <div className="relative h-48">
                      <img
                        src={property.image || "/placeholder.svg"}
                        alt={property.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute top-2 right-2 bg-background/80 hover:bg-background"
                      >
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </Link>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-foreground mb-1">
                      {property.title}
                    </h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-1 mb-2">
                      <MapPin className="w-3 h-3" />
                      {property.location}
                    </p>
                    <p className="text-lg font-bold text-primary mb-3">
                      ETB {property.price.toLocaleString()}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Bed className="w-4 h-4" /> {property.bedrooms}
                      </span>
                      <span className="flex items-center gap-1">
                        <Bath className="w-4 h-4" /> {property.bathrooms}
                      </span>
                      <span className="flex items-center gap-1">
                        <Square className="w-4 h-4" /> {property.area}m²
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Scheduled Viewings Tab */}
          <TabsContent value="viewings">
            <div className="space-y-4">
              {scheduledViewings.map((viewing) => (
                <Card key={viewing.id}>
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <Calendar className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">
                          {viewing.property}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {viewing.date} at {viewing.time} with {viewing.agent}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge
                        variant={
                          viewing.status === "confirmed"
                            ? "default"
                            : "secondary"
                        }
                        className={
                          viewing.status === "confirmed" ? "bg-green-500" : ""
                        }
                      >
                        {viewing.status}
                      </Badge>
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Account Settings */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5" />
                    {t("profile.account", language)}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>{t("profile.email", language)}</Label>
                    <Input defaultValue={mockBuyer.email} />
                  </div>
                  <div className="space-y-2">
                    <Label>{t("profile.phone", language)}</Label>
                    <Input defaultValue={mockBuyer.phone} />
                  </div>
                  <div className="space-y-2">
                    <Label>{t("profile.bio", language)}</Label>
                    <Input defaultValue={mockBuyer.bio} />
                  </div>
                  <Button className="w-full">
                    {t("profile.save_changes", language)}
                  </Button>
                </CardContent>
              </Card>

              {/* Notifications */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="w-5 h-5" />
                    {t("profile.notifications", language)}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>{t("profile.email_notifications", language)}</Label>
                    <Switch
                      checked={emailNotifications}
                      onCheckedChange={setEmailNotifications}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>{t("profile.sms_notifications", language)}</Label>
                    <Switch
                      checked={smsNotifications}
                      onCheckedChange={setSmsNotifications}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>{t("profile.push_notifications", language)}</Label>
                    <Switch
                      checked={pushNotifications}
                      onCheckedChange={setPushNotifications}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Favorite Neighborhoods */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    {t("profile.favorite_neighborhoods", language)}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {mockBuyer.favorite_neighborhoods.map((neighborhood) => (
                      <Badge
                        key={neighborhood}
                        variant="secondary"
                        className="px-3 py-1"
                      >
                        {neighborhood}
                      </Badge>
                    ))}
                    <Button variant="outline" size="sm">
                      + Add
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Privacy */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-destructive">
                    <Shield className="w-5 h-5" />
                    {t("profile.privacy", language)}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Button variant="destructive" className="w-full">
                    {t("profile.delete_account", language)}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      <Footer />
    </div>
  );
}
