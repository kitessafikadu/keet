"use client"

import { useState } from "react"
import { useAuth } from "@/hooks/use-auth"
import { toast } from "sonner"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/hooks/use-language"
import { useCurrency } from "@/hooks/use-currency"
import { t } from "@/lib/i18n"
import { formatPrice, convertBirrToUSD } from "@/lib/currency"
import { Lock, Smartphone, CreditCard, Shield } from "lucide-react"

interface CheckoutPaymentUIProps {
  propertyId?: string
  propertyTitle: string
  priceInBirr: number
}

export function CheckoutPaymentUI({ propertyId, propertyTitle, priceInBirr }: CheckoutPaymentUIProps) {
  const { language } = useLanguage()
  const { currency } = useCurrency()
  const { token, isAuthenticated } = useAuth()
  const [paymentMethod, setPaymentMethod] = useState<"telebirr" | "cbe" | "card" | "paypal">("telebirr")
  const [submitting, setSubmitting] = useState(false)
  const [bookingRef, setBookingRef] = useState<string | null>(null)

  const bookingFee = priceInBirr * 0.05
  const totalPrice = priceInBirr + bookingFee
  const usdAmount = convertBirrToUSD(totalPrice)

  return (
    <Card className="w-full border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lock className="w-5 h-5 text-green-600" />
          {t("checkout.secure_payment", language)}
        </CardTitle>
        <CardDescription>{propertyTitle}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Price Summary */}
        <div className="bg-card border border-border p-4 rounded-lg space-y-3">
          <div className="flex justify-between">
            <span className="text-sm font-medium">{t("property.price", language)}</span>
            <span className="font-semibold">
              {currency === "etb" ? formatPrice(priceInBirr, "etb") : formatPrice(convertBirrToUSD(priceInBirr), "usd")}
            </span>
          </div>
          <div className="flex justify-between text-sm text-muted-foreground border-t border-border pt-3">
            <span>{t("checkout.booking_fee", language)}</span>
            <span>
              {currency === "etb" ? formatPrice(bookingFee, "etb") : formatPrice(convertBirrToUSD(bookingFee), "usd")}
            </span>
          </div>
          <div className="flex justify-between font-bold text-lg border-t border-border pt-3 text-primary">
            <span>{t("checkout.total_price", language)}</span>
            <span>{currency === "etb" ? formatPrice(totalPrice, "etb") : formatPrice(usdAmount, "usd")}</span>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="space-y-4">
          <h3 className="font-semibold text-sm">{t("checkout.payment_method", language)}</h3>

          <Tabs defaultValue="local" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="local">{t("checkout.local_payment", language)}</TabsTrigger>
              <TabsTrigger value="international">{t("checkout.international_payment", language)}</TabsTrigger>
            </TabsList>

            {/* Local Payment */}
            <TabsContent value="local" className="space-y-3 mt-4">
              <div className="space-y-2">
                {["telebirr", "cbe"].map((method) => (
                  <div
                    key={method}
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      paymentMethod === method
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-border hover:border-primary/50 bg-card/50"
                    }`}
                    onClick={() => setPaymentMethod(method as "telebirr" | "cbe")}
                  >
                    <div className="flex items-center gap-3">
                      <Smartphone className="w-5 h-5 text-primary flex-shrink-0" />
                      <div className="flex-1">
                        <p className="font-medium text-sm">
                          {method === "telebirr" ? t("checkout.telebirr", language) : t("checkout.cbe_birr", language)}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {method === "telebirr" ? "Mobile payment via Telebirr app" : "Bank transfer via CBE Birr app"}
                        </p>
                      </div>
                      {paymentMethod === method && <Badge>Selected</Badge>}
                    </div>
                  </div>
                ))}
              </div>
              <Badge variant="outline" className="w-full justify-center py-2">
                {t("checkout.local_payment", language)}: {formatPrice(totalPrice, "etb")}
              </Badge>
            </TabsContent>

            {/* International Payment */}
            <TabsContent value="international" className="space-y-3 mt-4">
              <div className="space-y-2">
                {["card", "paypal"].map((method) => (
                  <div
                    key={method}
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      paymentMethod === method
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-border hover:border-primary/50 bg-card/50"
                    }`}
                    onClick={() => setPaymentMethod(method as "card" | "paypal")}
                  >
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-5 h-5 text-primary flex-shrink-0" />
                      <div className="flex-1">
                        <p className="font-medium text-sm">
                          {method === "card" ? t("checkout.credit_card", language) : t("checkout.paypal", language)}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {method === "card" ? "Visa, Mastercard, American Express" : "PayPal secure payment"}
                        </p>
                      </div>
                      {paymentMethod === method && <Badge>Selected</Badge>}
                    </div>
                  </div>
                ))}
              </div>
              <Badge variant="outline" className="w-full justify-center py-2">
                {t("checkout.international_payment", language)}: {formatPrice(usdAmount, "usd")}
              </Badge>
            </TabsContent>
          </Tabs>
        </div>

        {/* CTA Button */}
        {bookingRef ? (
          <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-center space-y-1">
            <p className="font-semibold text-emerald-700 dark:text-emerald-400">Reservation Created</p>
            <p className="text-xs text-muted-foreground">
              Reference: <span className="font-mono font-bold text-foreground">{bookingRef}</span>
            </p>
          </div>
        ) : (
          <Button
            size="lg"
            className="w-full gap-2 text-base font-semibold"
            disabled={submitting}
            onClick={async () => {
              if (!isAuthenticated || !token) {
                toast.error("Please log in to complete a reservation")
                return
              }
              if (!propertyId) {
                toast.error("Missing property ID")
                return
              }
              try {
                setSubmitting(true)
                const res = await fetch("/api-backend/bookings", {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                  },
                  body: JSON.stringify({ propertyId, paymentMethod }),
                })
                if (!res.ok) {
                  const err = await res.json().catch(() => ({}))
                  throw new Error(err.error || "Reservation failed")
                }
                const data = await res.json()
                setBookingRef(data.reference)
                toast.success(`Reservation created (${data.reference})`)
              } catch (err) {
                toast.error(err instanceof Error ? err.message : "Reservation failed")
              } finally {
                setSubmitting(false)
              }
            }}
          >
            <Shield className="w-4 h-4" />
            {submitting ? "Processing..." : t("checkout.complete_reservation", language)}
          </Button>
        )}

        <p className="text-xs text-center text-muted-foreground bg-primary/5 p-2 rounded">
          Your payment information is secure, encrypted, and processed by trusted payment partners.
        </p>
      </CardContent>
    </Card>
  )
}
