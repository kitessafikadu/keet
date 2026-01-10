"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";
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
import { Navbar } from "@/components/navbar";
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

export default function AgentProfilePage() {
  const { language } = useLanguage();
  const { user, token } = useAuth();
  const [activeTab, setActiveTab] = useState("properties");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAgentData = async () => {
      if (!token || !user) return;
      try {
        setLoading(true);
        // We removed published: true constraint in backend for seller_id query to see all properties
        const res = await fetch(`/api-backend/properties?seller_id=${user.id}`, {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        if (!res.ok) throw new Error("Failed to fetch properties");
        const data = await res.json();
        setProperties(data);
      } catch (error) {
        console.error("Agent data fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAgentData();
  }, [token, user?.id]);

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Navbar />
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Please log in to view your profile</h1>
          <Link href="/auth/login">
            <Button>Login</Button>
          </Link>
        </div>
      </div>
    );
  }

  const managedProperties = properties;
  const recentSales = properties.filter(p => p.status === 'sold' || p.status === 'rented');
  
  const totalCommission = recentSales.reduce((sum, p) => sum + (p.price_birr * 0.02), 0); // Mock 2% commission
  const totalViews = properties.reduce((sum, p) => sum + p.views, 0);

  const togglePropertyStatus = async (propertyId: string, currentStatus: string) => {
    if (!token) return;
    const newStatus = currentStatus === 'active' ? 'sold' : 'active';
    try {
      const res = await fetch(`/api-backend/properties/${propertyId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });
      if (!res.ok) throw new Error("Update failed");
      
      setProperties(prev => prev.map(p => p.id === propertyId ? { ...p, status: newStatus } : p));
    } catch (error) {
      console.error("Toggle status error:", error);
      alert("Failed to update status");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="mb-8">
          <Card className="overflow-hidden">
            <div className="h-32 bg-gradient-to-r from-primary/30 to-amber-500/20" />
            <CardContent className="relative pt-0">
              <div className="flex flex-col md:flex-row gap-6 -mt-16">
                <Avatar className="w-32 h-32 border-4 border-background shadow-lg">
                  <AvatarImage
                    src={user.profile_photo_url || "/placeholder.svg"}
                    alt={user.full_name}
                  />
                  <AvatarFallback className="text-3xl">
                    {user.full_name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 pt-4 md:pt-12">
                  <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
                    <h1 className="text-2xl font-bold text-foreground">
                      {user.full_name}
                    </h1>
                    <div className="flex items-center gap-2">
                      {user.verified && (
                        <Badge className="gap-1 bg-green-500/10 text-green-600 border-green-500/20">
                          <CheckCircle2 className="w-3 h-3" />
                          {t("profile.verified", language)}
                        </Badge>
                      )}
                      <Badge variant="secondary" className="gap-1">
                        <Award className="w-3 h-3" />
                        Professional Agent
                      </Badge>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-2">{user.bio}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <Building className="w-4 h-4" />
                      Kanke Realty
                    </span>
                    <span className="flex items-center gap-1">
                      <Briefcase className="w-4 h-4" />
                      Experience Level: Senior
                    </span>
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-amber-500" />
                      5.0 (New Professional)
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-2 pt-4 md:pt-8">
                  <Link href="/property/add">
                    <Button size="sm" className="w-full">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Property
                    </Button>
                  </Link>
                  <Button variant="outline" size="sm" onClick={() => setActiveTab("settings")}>
                    <Settings className="w-4 h-4 mr-2" />
                    {t("profile.settings", language)}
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
                <p className="text-2xl font-bold text-foreground">0</p>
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
                <p className="text-2xl font-bold text-foreground">100%</p>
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
                <p className="text-lg font-bold text-foreground">ETB {totalCommission.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">Est. Commission</p>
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
            {managedProperties.length === 0 ? (
              <div className="text-center py-12">
                <Home className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No properties managed yet</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {managedProperties.map((property) => (
                  <Card key={property.id} className="overflow-hidden">
                    <div className="relative h-40">
                      <img
                        src={property.images?.[0] || "/placeholder.svg"}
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
                        ETB {property.price_birr.toLocaleString()}
                        {property.listing_type === "rental" && (
                          <span className="text-sm font-normal">/mo</span>
                        )}
                      </p>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Eye className="w-3 h-3" /> {property.views}
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageSquare className="w-3 h-3" />{" "}
                          0 inquiries
                        </span>
                        <div className="flex gap-2">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="h-7 text-xs"
                            onClick={() => togglePropertyStatus(property.id, property.status)}
                          >
                            Mark as {property.status === 'active' ? 'Sold' : 'Active'}
                          </Button>
                          <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                            <Edit className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Sales Tab */}
          <TabsContent value="sales">
            <div className="text-center py-12">
              <TrendingUp className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No sales recorded yet</p>
            </div>
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews">
            <div className="text-center py-12">
              <Star className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No client reviews yet</p>
            </div>
          </TabsContent>

          {/* Appointments Tab */}
          <TabsContent value="appointments">
            <div className="text-center py-12">
              <Calendar className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No upcoming appointments</p>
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
                    <Input defaultValue={user.email} />
                  </div>
                  <div className="space-y-2">
                    <Label>{t("profile.phone", language)}</Label>
                    <Input defaultValue={user.phone} />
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

              {/* Privacy */}
              <Card className="lg:col-span-2 text-center py-8">
                <CardHeader>
                  <CardTitle className="flex items-center justify-center gap-2 text-destructive">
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
