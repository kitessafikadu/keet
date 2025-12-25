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
  Star,
  Users,
  MessageSquare,
  TrendingUp,
  Bell,
  Settings,
  User,
  MapPin,
  Plus,
  Edit,
  CheckCircle2,
  Clock,
  Calendar,
  Shield,
  Award,
  Phone,
  Mail,
  Building,
  Briefcase,
  Eye,
} from "lucide-react";

// Mock agent data
const mockAgent = {
  id: "3",
  full_name: "Dawit Mekonnen",
  email: "dawit.mekonnen@kankerealty.com",
  phone: "+251 93 456 7890",
  profile_photo_url: "/ethiopian-businessman-professional-suit.jpg",
  bio: "Licensed real estate agent with 8+ years of experience in Addis Ababa's premium property market. Specialized in luxury villas and commercial properties.",
  verified: true,
  created_at: "2020-03-15",
  agency: "Kanke Premium Realty",
  license_number: "ETH-REA-2020-4521",
  years_experience: 8,
  specializations: ["Luxury Villas", "Commercial", "G+2 Properties"],
  service_areas: ["Bole", "CMC", "Kazanchis", "Sarbet"],
  rating: 4.8,
  total_reviews: 47,
  response_rate: 98,
  avg_response_time: "< 1 hour",
};

const managedProperties = [
  {
    id: "1",
    title: "Executive Villa Bole",
    location: "Bole, Addis Ababa",
    price: 28000000,
    type: "sale",
    status: "active",
    views: 523,
    inquiries: 24,
    image: "/executive-villa-ethiopia.jpg",
  },
  {
    id: "2",
    title: "Premium Office Space",
    location: "Kazanchis, Addis Ababa",
    price: 150000,
    type: "rental",
    status: "active",
    views: 312,
    inquiries: 15,
    image: "/premium-office-space.jpg",
  },
  {
    id: "3",
    title: "Luxury Penthouse",
    location: "CMC, Addis Ababa",
    price: 35000000,
    type: "sale",
    status: "pending",
    views: 189,
    inquiries: 8,
    image: "/luxury-penthouse-ethiopia.jpg",
  },
];

const recentSales = [
  {
    id: "1",
    title: "G+2 Villa CMC",
    price: 22000000,
    date: "2025-01-05",
    commission: 440000,
  },
  {
    id: "2",
    title: "Commercial Building",
    price: 45000000,
    date: "2024-12-20",
    commission: 900000,
  },
  {
    id: "3",
    title: "Apartment Complex",
    price: 18000000,
    date: "2024-11-15",
    commission: 360000,
  },
];

const clientReviews = [
  {
    id: "1",
    client: "Abebe K.",
    rating: 5,
    comment:
      "Excellent service! Dawit helped us find our dream home in Bole. Very professional.",
    date: "2025-01-10",
    property: "Modern Villa Bole",
  },
  {
    id: "2",
    client: "Sara H.",
    rating: 5,
    comment: "Quick response and great negotiation skills. Highly recommended!",
    date: "2024-12-28",
    property: "Office Space Kazanchis",
  },
  {
    id: "3",
    client: "Meron T.",
    rating: 4,
    comment: "Very knowledgeable about the market. Made the process smooth.",
    date: "2024-12-15",
    property: "G+1 Villa Sarbet",
  },
];

const upcomingAppointments = [
  {
    id: "1",
    client: "Haile G.",
    property: "Executive Villa Bole",
    type: "Viewing",
    date: "2025-01-15",
    time: "10:00 AM",
  },
  {
    id: "2",
    client: "Tigist A.",
    property: "Premium Office Space",
    type: "Negotiation",
    date: "2025-01-16",
    time: "2:00 PM",
  },
];

export default function AgentProfilePage() {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState("properties");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);

  const totalCommission = recentSales.reduce((sum, s) => sum + s.commission, 0);
  const totalViews = managedProperties.reduce((sum, p) => sum + p.views, 0);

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
            <div className="h-32 bg-gradient-to-r from-primary/30 to-amber-500/20" />
            <CardContent className="relative pt-0">
              <div className="flex flex-col md:flex-row gap-6 -mt-16">
                <Avatar className="w-32 h-32 border-4 border-background shadow-lg">
                  <AvatarImage
                    src={mockAgent.profile_photo_url || "/placeholder.svg"}
                    alt={mockAgent.full_name}
                  />
                  <AvatarFallback className="text-3xl">
                    {mockAgent.full_name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 pt-4 md:pt-12">
                  <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
                    <h1 className="text-2xl font-bold text-foreground">
                      {mockAgent.full_name}
                    </h1>
                    <div className="flex items-center gap-2">
                      {mockAgent.verified && (
                        <Badge className="gap-1 bg-green-500/10 text-green-600 border-green-500/20">
                          <CheckCircle2 className="w-3 h-3" />
                          {t("profile.verified", language)}
                        </Badge>
                      )}
                      <Badge variant="secondary" className="gap-1">
                        <Award className="w-3 h-3" />
                        Top Agent
                      </Badge>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-2">{mockAgent.bio}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <Building className="w-4 h-4" />
                      {mockAgent.agency}
                    </span>
                    <span className="flex items-center gap-1">
                      <Briefcase className="w-4 h-4" />
                      {mockAgent.years_experience}{" "}
                      {t("profile.years_experience", language)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-amber-500" />
                      {mockAgent.rating} ({mockAgent.total_reviews} reviews)
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {mockAgent.specializations.map((spec) => (
                      <Badge key={spec} variant="outline">
                        {spec}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-2 pt-4 md:pt-8">
                  <Button size="sm">
                    <Phone className="w-4 h-4 mr-2" />
                    Contact
                  </Button>
                  <Button variant="outline" size="sm">
                    <Mail className="w-4 h-4 mr-2" />
                    Email
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <Home className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {managedProperties.length}
                </p>
                <p className="text-xs text-muted-foreground">
                  {t("profile.managed_properties", language)}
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
                  {recentSales.length}
                </p>
                <p className="text-xs text-muted-foreground">
                  {t("profile.total_sales", language)}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2 bg-purple-500/10 rounded-lg">
                <Users className="w-5 h-5 text-purple-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {mockAgent.total_reviews}
                </p>
                <p className="text-xs text-muted-foreground">
                  {t("profile.client_reviews", language)}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2 bg-amber-500/10 rounded-lg">
                <Clock className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {mockAgent.response_rate}%
                </p>
                <p className="text-xs text-muted-foreground">
                  {t("profile.response_rate", language)}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2 bg-teal-500/10 rounded-lg">
                <TrendingUp className="w-5 h-5 text-teal-500" />
              </div>
              <div>
                <p className="text-lg font-bold text-foreground">
                  ETB {(totalCommission / 1000000).toFixed(1)}M
                </p>
                <p className="text-xs text-muted-foreground">Commission</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6 flex-wrap">
            <TabsTrigger value="properties" className="gap-2">
              <Home className="w-4 h-4" />
              {t("profile.managed_properties", language)}
            </TabsTrigger>
            <TabsTrigger value="sales" className="gap-2">
              <TrendingUp className="w-4 h-4" />
              {t("profile.total_sales", language)}
            </TabsTrigger>
            <TabsTrigger value="reviews" className="gap-2">
              <Star className="w-4 h-4" />
              {t("profile.client_reviews", language)}
            </TabsTrigger>
            <TabsTrigger value="appointments" className="gap-2">
              <Calendar className="w-4 h-4" />
              Appointments
            </TabsTrigger>
            <TabsTrigger value="settings" className="gap-2">
              <Settings className="w-4 h-4" />
              {t("profile.settings", language)}
            </TabsTrigger>
          </TabsList>

          {/* Managed Properties Tab */}
          <TabsContent value="properties">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">
                {t("profile.managed_properties", language)}
              </h2>
              <Button size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Property
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {managedProperties.map((property) => (
                <Card key={property.id} className="overflow-hidden">
                  <div className="relative h-40">
                    <img
                      src={property.image || "/placeholder.svg"}
                      alt={property.title}
                      className="w-full h-full object-cover"
                    />
                    <Badge
                      className={`absolute top-2 right-2 ${
                        property.status === "active"
                          ? "bg-green-500"
                          : "bg-amber-500"
                      }`}
                    >
                      {property.status}
                    </Badge>
                  </div>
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
                      {property.type === "rental" && (
                        <span className="text-sm font-normal">/mo</span>
                      )}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Eye className="w-3 h-3" /> {property.views}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageSquare className="w-3 h-3" />{" "}
                        {property.inquiries}
                      </span>
                      <Button variant="ghost" size="sm">
                        <Edit className="w-3 h-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Sales Tab */}
          <TabsContent value="sales">
            <div className="space-y-4">
              {recentSales.map((sale) => (
                <Card key={sale.id}>
                  <CardContent className="p-4 flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-foreground">
                        {sale.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Sold on {sale.date}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-foreground">
                        ETB {sale.price.toLocaleString()}
                      </p>
                      <p className="text-sm text-green-600">
                        +ETB {sale.commission.toLocaleString()} commission
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews">
            <div className="space-y-4">
              {clientReviews.map((review) => (
                <Card key={review.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-foreground">
                          {review.client}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {review.property}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating
                                ? "text-amber-500 fill-amber-500"
                                : "text-muted"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-foreground">{review.comment}</p>
                    <p className="text-xs text-muted-foreground mt-2">
                      {review.date}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Appointments Tab */}
          <TabsContent value="appointments">
            <div className="space-y-4">
              {upcomingAppointments.map((apt) => (
                <Card key={apt.id}>
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <Calendar className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">
                          {apt.property}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {apt.type} with {apt.client}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-foreground">{apt.date}</p>
                      <p className="text-sm text-muted-foreground">
                        {apt.time}
                      </p>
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
                    <Input defaultValue={mockAgent.email} />
                  </div>
                  <div className="space-y-2">
                    <Label>{t("profile.phone", language)}</Label>
                    <Input defaultValue={mockAgent.phone} />
                  </div>
                  <div className="space-y-2">
                    <Label>{t("profile.license_number", language)}</Label>
                    <Input defaultValue={mockAgent.license_number} disabled />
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
                  <div className="flex items-center justify-between">
                    <Label>{t("profile.push_notifications", language)}</Label>
                    <Switch
                      checked={pushNotifications}
                      onCheckedChange={setPushNotifications}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    {t("profile.service_areas", language)}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {mockAgent.service_areas.map((area) => (
                      <Badge
                        key={area}
                        variant="secondary"
                        className="px-3 py-1"
                      >
                        {area}
                      </Badge>
                    ))}
                    <Button variant="outline" size="sm">
                      + Add Area
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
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
