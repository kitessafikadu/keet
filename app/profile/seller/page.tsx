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
  Home,
  Eye,
  MessageSquare,
  TrendingUp,
  Bell,
  Settings,
  User,
  MapPin,
  Plus,
  Edit,
  CheckCircle2,
  Calendar,
  Shield,
} from "lucide-react";

// Mock seller data
const mockSeller = {
  id: "2",
  full_name: "Tigist Alemayehu",
  email: "tigist.alemayehu@email.com",
  phone: "+251 92 345 6789",
  profile_photo_url: "/ethiopian-woman-professional.jpg",
  bio: "Property owner with multiple listings across Addis Ababa. Specializing in residential properties.",
  verified: true,
  created_at: "2023-08-20",
};

const activeListings = [
  {
    id: "1",
    title: "Modern Villa in Bole",
    location: "Bole, Addis Ababa",
    price: 12500000,
    type: "sale",
    bedrooms: 4,
    bathrooms: 3,
    area: 350,
    views: 245,
    inquiries: 12,
    status: "active",
    image: "/modern-villa-bole.jpg",
  },
  {
    id: "2",
    title: "Apartment for Rent",
    location: "Sarbet, Addis Ababa",
    price: 45000,
    type: "rental",
    bedrooms: 2,
    bathrooms: 1,
    area: 120,
    views: 189,
    inquiries: 8,
    status: "active",
    image: "/apartment-rental-ethiopia.jpg",
  },
];

const soldProperties = [
  {
    id: "3",
    title: "G+1 Villa CMC",
    location: "CMC, Addis Ababa",
    price: 15000000,
    soldDate: "2024-12-15",
    image: "/sold-villa-ethiopia.jpg",
  },
  {
    id: "4",
    title: "Commercial Space",
    location: "Mexico, Addis Ababa",
    price: 8500000,
    soldDate: "2024-11-28",
    image: "/commercial-property-sold.jpg",
  },
];

const rentedProperties = [
  {
    id: "5",
    title: "Studio Apartment",
    location: "Bole, Addis Ababa",
    monthlyRent: 35000,
    tenant: "Haile G.",
    rentedSince: "2024-10-01",
    image: "/studio-apartment-ethiopia.jpg",
  },
];

const pendingInquiries = [
  {
    id: "1",
    property: "Modern Villa in Bole",
    buyer: "Abebe K.",
    message: "Is the property still available? I'd like to schedule a viewing.",
    date: "2025-01-12",
  },
  {
    id: "2",
    property: "Apartment for Rent",
    buyer: "Meron T.",
    message: "What utilities are included in the rent?",
    date: "2025-01-11",
  },
];

export default function SellerProfilePage() {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState("listings");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(true);

  const totalRevenue = soldProperties.reduce((sum, p) => sum + p.price, 0);
  const totalViews = activeListings.reduce((sum, p) => sum + p.views, 0);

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
            <div className="h-32 bg-gradient-to-r from-green-500/20 to-emerald-500/20" />
            <CardContent className="relative pt-0">
              <div className="flex flex-col md:flex-row gap-6 -mt-16">
                <Avatar className="w-32 h-32 border-4 border-background shadow-lg">
                  <AvatarImage
                    src={mockSeller.profile_photo_url || "/placeholder.svg"}
                    alt={mockSeller.full_name}
                  />
                  <AvatarFallback className="text-3xl">
                    {mockSeller.full_name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 pt-4 md:pt-12">
                  <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
                    <h1 className="text-2xl font-bold text-foreground">
                      {mockSeller.full_name}
                    </h1>
                    {mockSeller.verified && (
                      <Badge className="w-fit gap-1 bg-green-500/10 text-green-600 border-green-500/20">
                        <CheckCircle2 className="w-3 h-3" />
                        {t("profile.verified", language)}
                      </Badge>
                    )}
                  </div>
                  <p className="text-muted-foreground mb-2">{mockSeller.bio}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Home className="w-4 h-4" />
                      {t("profile.seller", language)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {t("profile.member_since", language)}:{" "}
                      {new Date(mockSeller.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2 pt-4 md:pt-8">
                  <Link href="/dashboard">
                    <Button size="sm">
                      <Plus className="w-4 h-4 mr-2" />
                      {t("dashboard.add_property", language)}
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <Home className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {activeListings.length}
                </p>
                <p className="text-xs text-muted-foreground">
                  {t("profile.active_listings", language)}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2 bg-green-500/10 rounded-lg">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {soldProperties.length}
                </p>
                <p className="text-xs text-muted-foreground">
                  {t("profile.sold_properties", language)}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2 bg-purple-500/10 rounded-lg">
                <Eye className="w-5 h-5 text-purple-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {totalViews}
                </p>
                <p className="text-xs text-muted-foreground">
                  {t("profile.total_views", language)}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2 bg-amber-500/10 rounded-lg">
                <TrendingUp className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <p className="text-lg font-bold text-foreground">
                  ETB {(totalRevenue / 1000000).toFixed(1)}M
                </p>
                <p className="text-xs text-muted-foreground">
                  {t("profile.total_revenue", language)}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="listings" className="gap-2">
              <Home className="w-4 h-4" />
              {t("profile.my_listings", language)}
            </TabsTrigger>
            <TabsTrigger value="sold" className="gap-2">
              <CheckCircle2 className="w-4 h-4" />
              {t("profile.sold_properties", language)}
            </TabsTrigger>
            <TabsTrigger value="inquiries" className="gap-2">
              <MessageSquare className="w-4 h-4" />
              {t("profile.pending_inquiries", language)}
            </TabsTrigger>
            <TabsTrigger value="settings" className="gap-2">
              <Settings className="w-4 h-4" />
              {t("profile.settings", language)}
            </TabsTrigger>
          </TabsList>

          {/* Active Listings Tab */}
          <TabsContent value="listings">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activeListings.map((property) => (
                <Card key={property.id} className="overflow-hidden">
                  <div className="flex">
                    <img
                      src={property.image || "/placeholder.svg"}
                      alt={property.title}
                      className="w-32 h-32 object-cover"
                    />
                    <CardContent className="p-4 flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-foreground">
                            {property.title}
                          </h3>
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {property.location}
                          </p>
                        </div>
                        <Badge
                          variant={
                            property.type === "sale" ? "default" : "secondary"
                          }
                        >
                          {property.type === "sale"
                            ? t("property.sale", language)
                            : t("property.rental", language)}
                        </Badge>
                      </div>
                      <p className="text-lg font-bold text-primary mb-2">
                        ETB {property.price.toLocaleString()}
                        {property.type === "rental" && (
                          <span className="text-sm font-normal">/mo</span>
                        )}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Eye className="w-3 h-3" /> {property.views} views
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageSquare className="w-3 h-3" />{" "}
                          {property.inquiries} inquiries
                        </span>
                      </div>
                      <div className="flex gap-2 mt-3">
                        <Button variant="outline" size="sm">
                          <Edit className="w-3 h-3 mr-1" />
                          Edit
                        </Button>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Sold Properties Tab */}
          <TabsContent value="sold">
            <div className="space-y-4">
              {soldProperties.map((property) => (
                <Card key={property.id}>
                  <CardContent className="p-4 flex items-center gap-4">
                    <img
                      src={property.image || "/placeholder.svg"}
                      alt={property.title}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">
                        {property.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {property.location}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-green-600">
                        ETB {property.price.toLocaleString()}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Sold on {property.soldDate}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}

              <h3 className="font-semibold text-foreground mt-8 mb-4">
                {t("profile.rented_properties", language)}
              </h3>
              {rentedProperties.map((property) => (
                <Card key={property.id}>
                  <CardContent className="p-4 flex items-center gap-4">
                    <img
                      src={property.image || "/placeholder.svg"}
                      alt={property.title}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">
                        {property.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {property.location}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Tenant: {property.tenant}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary">
                        ETB {property.monthlyRent.toLocaleString()}/mo
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Since {property.rentedSince}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Pending Inquiries Tab */}
          <TabsContent value="inquiries">
            <div className="space-y-4">
              {pendingInquiries.map((inquiry) => (
                <Card key={inquiry.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-foreground">
                          {inquiry.property}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          From: {inquiry.buyer}
                        </p>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {inquiry.date}
                      </span>
                    </div>
                    <p className="text-sm text-foreground bg-muted/50 p-3 rounded-lg mb-3">
                      {inquiry.message}
                    </p>
                    <div className="flex gap-2">
                      <Button size="sm">Reply</Button>
                      <Button variant="outline" size="sm">
                        Dismiss
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
                    <Input defaultValue={mockSeller.email} />
                  </div>
                  <div className="space-y-2">
                    <Label>{t("profile.phone", language)}</Label>
                    <Input defaultValue={mockSeller.phone} />
                  </div>
                  <Button className="w-full">
                    {t("profile.save_changes", language)}
                  </Button>
                </CardContent>
              </Card>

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
                </CardContent>
              </Card>

              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-destructive">
                    <Shield className="w-5 h-5" />
                    {t("profile.privacy", language)}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Button variant="destructive">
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
