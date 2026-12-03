"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/hooks/use-language"
import { t } from "@/lib/i18n"
import { MapPin, Home, TrendingUp, ArrowRight } from "lucide-react"
import Link from "next/link"

interface NeighborhoodInfo {
  id: string
  name: string
  nameKey: string
  properties: number
  avgPrice: number
  popularity: number
  description: string
}

const NEIGHBORHOODS: NeighborhoodInfo[] = [
  {
    id: "bole",
    name: "Bole",
    nameKey: "neighborhood.bole",
    properties: 145,
    avgPrice: 5200000,
    popularity: 95,
    description: "Upscale residential area with modern amenities and excellent connectivity",
  },
  {
    id: "yeka",
    name: "Yeka",
    nameKey: "neighborhood.yeka",
    properties: 128,
    avgPrice: 4100000,
    popularity: 85,
    description: "Vibrant community with mixed residential and commercial spaces",
  },
  {
    id: "nifas_silk",
    name: "Nifas Silk",
    nameKey: "neighborhood.nifas_silk",
    properties: 89,
    avgPrice: 3600000,
    popularity: 78,
    description: "Developing area with growing investment and development opportunities",
  },
  {
    id: "kolfe_keraniyo",
    name: "Kolfe Keraniyo",
    nameKey: "neighborhood.kolfe_keraniyo",
    properties: 156,
    avgPrice: 4800000,
    popularity: 88,
    description: "Central location with excellent public transport and amenities",
  },
  {
    id: "gulele",
    name: "Gulele",
    nameKey: "neighborhood.gulele",
    properties: 112,
    avgPrice: 3900000,
    popularity: 82,
    description: "Peaceful residential haven with modern facilities and green spaces",
  },
  {
    id: "lideta",
    name: "Lideta",
    nameKey: "neighborhood.lideta",
    properties: 98,
    avgPrice: 3200000,
    popularity: 75,
    description: "Historic area with cultural significance and traditional charm",
  },
]

export function NeighborhoodDiscovery() {
  const { language } = useLanguage()

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-primary/5">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-3">
          <h2 className="text-3xl md:text-4xl font-bold text-balance">{t("neighborhood.discover", language)}</h2>
          <p className="text-lg text-muted-foreground">{t("neighborhood.description", language)}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {NEIGHBORHOODS.map((neighborhood) => (
            <Link key={neighborhood.id} href={`/browse?location=${neighborhood.name}`}>
              <Card className="h-full hover:shadow-xl transition-all hover:border-primary/50 cursor-pointer group">
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <CardTitle className="flex items-center gap-2 text-xl">
                        <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                        <span className="group-hover:text-primary transition-colors">
                          {t(neighborhood.nameKey, language)}
                        </span>
                      </CardTitle>
                      <CardDescription className="mt-2">{neighborhood.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1 bg-primary/5 p-3 rounded-lg">
                        <div className="flex items-center gap-1 text-muted-foreground text-xs">
                          <Home className="w-3 h-3" />
                          <span>Listings</span>
                        </div>
                        <p className="text-lg font-bold text-primary">{neighborhood.properties}</p>
                      </div>
                      <div className="space-y-1 bg-secondary/5 p-3 rounded-lg">
                        <div className="flex items-center gap-1 text-muted-foreground text-xs">
                          <TrendingUp className="w-3 h-3" />
                          <span>Popularity</span>
                        </div>
                        <p className="text-lg font-bold text-secondary">{neighborhood.popularity}%</p>
                      </div>
                    </div>

                    {/* Average Price */}
                    <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-3 rounded-lg border border-primary/20">
                      <p className="text-xs text-muted-foreground mb-1">Average Price</p>
                      <p className="text-xl font-bold text-primary">
                        ETB {(neighborhood.avgPrice / 1000000).toFixed(1)}M
                      </p>
                    </div>

                    {/* Explore Button */}
                    <Button className="w-full gap-2 group/btn">
                      Explore
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
