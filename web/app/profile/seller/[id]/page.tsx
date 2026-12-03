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
import { LanguageSwitcher } from "@/components/language-switcher";
import { Navbar } from "@/components/navbar";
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

import { MyListingCard } from "@/components/my-listing-card";
import { Trash2 } from "lucide-react";

export default function SellerProfilePage({ params }: { params: { id: string } }) { // Add params mainly to match pattern, though we use useAuth for edit logic usually? Wait, profile is public? 
  // The original code used useAuth to fetch OWN properties implicitly via /api-backend/properties?seller_id=${user.id}
  // But checking the file, it takes params? No, original didn't take params in props, it used useAuth(). 
  // Wait, the original code had `export default function SellerProfilePage() {`
  // I should stick to that signature if I can.
  // Actually, the route is `app/profile/seller/[id]/page.tsx`. It receives params. 
  // But the logic used `useAuth`. If I view my own profile, I see edit options. If I view others, I shouldn't?
  // The User Request implies "My listings in seller/agent profile". This usually means the "private" view.
  // The existing code does `if (!user) return Please log in`. So it is a private dashboard basically.
  
  const { language } = useLanguage();
  const { user, token } = useAuth();
  const [activeTab, setActiveTab] = useState("listings");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(true);
  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Derived state for filtered listings
  const salesListings = properties.filter(p => p.listing_type === 'sale');
  const rentalListings = properties.filter(p => p.listing_type === 'rental');

  useEffect(() => {
    const fetchSellerData = async () => {
      if (!token || !user) return;
      try {
        setLoading(true);
        // Fetch properties owned by this seller
        const res = await fetch(`/api-backend/properties?seller_id=${user.id}`, {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        if (!res.ok) throw new Error("Failed to fetch properties");
        const data = await res.json();
        setProperties(data);
      } catch (error) {
        console.error("Seller data fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSellerData();
  }, [token, user?.id]);

  const deleteProperty = async (propertyId: string) => {
    if (!token || !confirm("Are you sure you want to delete this property? This action cannot be undone.")) return;
    try {
      const res = await fetch(`/api-backend/properties/${propertyId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (!res.ok) throw new Error("Delete failed");
      setProperties(prev => prev.filter(p => p.id !== propertyId));
    } catch (error) {
      console.error("Delete error:", error);
      alert("Failed to delete property");
    }
  };

  const activeListings = properties.filter(p => p.status === 'active');
  const soldProperties = properties.filter(p => p.status === 'sold');
  const rentedProperties = properties.filter(p => p.status === 'rented');
  
  const totalRevenue = soldProperties.reduce((sum, p) => sum + p.price_birr, 0);
  const totalViews = properties.reduce((sum, p) => sum + p.views, 0);

  if (!user) {
    return <div>Please log in to view your profile.</div>;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className="mb-8">
          <Card className="overflow-hidden">
            <div className="h-32 bg-gradient-to-r from-green-500/20 to-emerald-500/20" />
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
                    {user.verified && (
                      <Badge className="w-fit gap-1 bg-green-500/10 text-green-600 border-green-500/20">
                        <CheckCircle2 className="w-3 h-3" />
                        {t("profile.verified", language)}
                      </Badge>
                    )}
                  </div>
                  <p className="text-muted-foreground mb-2">{user.bio}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Home className="w-4 h-4" />
                      {t("profile.seller", language)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {t("profile.member_since", language)}:{" "}
                      {new Date(user.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2 pt-4 md:pt-8">
                  <Link href="/property/add">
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
             <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold">My Listings</h2>
                </div>
                
                <Tabs defaultValue="all" className="w-full">
                  <TabsList className="mb-4">
                    <TabsTrigger value="all">All Listings ({properties.length})</TabsTrigger>
                    <TabsTrigger value="sale">Sales Listings ({salesListings.length})</TabsTrigger>
                    <TabsTrigger value="rental">Rental Listings ({rentalListings.length})</TabsTrigger>
                  </TabsList>

                  <TabsContent value="all" className="space-y-4">
                    {properties.length === 0 ? (
                       <p className="text-muted-foreground text-center py-8">No properties listed yet.</p>
                    ) : (
                      properties.map(property => (
                        <MyListingCard 
                          key={property.id} 
                          property={property} 
                          onDelete={deleteProperty}
                          language={language}
                        />
                      ))
                    )}
                  </TabsContent>

                  <TabsContent value="sale" className="space-y-4">
                     {salesListings.length === 0 ? (
                       <p className="text-muted-foreground text-center py-8">No properties for sale.</p>
                    ) : (
                      salesListings.map(property => (
                        <MyListingCard 
                          key={property.id} 
                          property={property} 
                          onDelete={deleteProperty}
                          language={language}
                        />
                      ))
                    )}
                  </TabsContent>

                  <TabsContent value="rental" className="space-y-4">
                     {rentalListings.length === 0 ? (
                       <p className="text-muted-foreground text-center py-8">No properties for rent.</p>
                    ) : (
                      rentalListings.map(property => (
                        <MyListingCard 
                          key={property.id} 
                          property={property} 
                          onDelete={deleteProperty}
                          language={language}
                        />
                      ))
                    )}
                  </TabsContent>
                </Tabs>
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
                        ETB {property.price_birr.toLocaleString()}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Sold on {new Date(property.updated_at).toLocaleDateString()}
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
                        ETB {property.monthlyRent?.toLocaleString() || property.price_birr?.toLocaleString()}/mo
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
            <div className="space-y-4 text-center py-12">
              <MessageSquare className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold">{t("messages.no_messages", language)}</h3>
              <p className="text-muted-foreground">Check the Chat section for all your messages.</p>
              <Link href={`/profile/seller/${user.id}/chat`}>
                <Button variant="outline" className="mt-4">Go to Chat</Button>
              </Link>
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
