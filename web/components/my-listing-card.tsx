"use client"

import Link from "next/link"
import { Eye, Edit, Trash2, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface MyListingCardProps {
  property: any
  onDelete: (id: string) => void
  language?: string
}

export function MyListingCard({ property, onDelete, language = "en" }: MyListingCardProps) {
  // Helper for currency formatting
  const formatPrice = (price: number) => {
    if (price >= 1000000) {
      return `ETB ${(price / 1000000).toFixed(1)}M`
    }
    return `ETB ${price.toLocaleString()}`
  }

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-col md:flex-row">
        {/* Image */}
        <div className="relative w-full md:w-48 h-48 bg-muted">
          <img
            src={property.images?.[0] || "/placeholder.svg"}
            alt={property.title}
            className="w-full h-full object-cover"
          />
          <Badge
            className={`absolute top-2 left-2 ${
              property.status === "active" ? "bg-green-500" : "bg-amber-500"
            }`}
          >
            {property.status}
          </Badge>
        </div>

        {/* Content */}
        <CardContent className="flex-1 p-4 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-bold text-lg text-foreground line-clamp-1">{property.title}</h3>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {property.location}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mt-2 text-sm">
              <div className="flex flex-col">
                <span className="text-muted-foreground text-xs">Type</span>
                <span className="font-medium capitalize">{property.property_type}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-muted-foreground text-xs">
                  {property.listing_type === 'sale' ? 'Sale Price' : 'Rent Price'}
                </span>
                <span className="font-bold text-primary">
                  {formatPrice(property.price_birr)}
                  {property.listing_type === 'rental' && <span className="text-xs font-normal text-muted-foreground">/mo</span>}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-muted-foreground text-xs">Views</span>
                <span className="font-medium">{property.views}</span>
              </div>
            </div>
          </div>
        </CardContent>

        {/* Actions */}
        <div className="p-4 flex md:flex-col gap-2 border-t md:border-t-0 md:border-l border-border justify-center">
          <Link href={`/property/${property.id}`} className="w-full">
            <Button variant="outline" size="sm" className="w-full justify-start gap-2">
              <Eye className="w-4 h-4" />
              View
            </Button>
          </Link>
          
          <Link href={`/property/add?edit=${property.id}`} className="w-full">
             {/* Using Add page logic if it supported edit, otherwise just a link to placeholder */}
            <Button variant="outline" size="sm" className="w-full justify-start gap-2">
              <Edit className="w-4 h-4" />
              Edit
            </Button>
          </Link>

          <Button 
            variant="destructive" 
            size="sm" 
            className="w-full justify-start gap-2"
            onClick={() => onDelete(property.id)}
          >
            <Trash2 className="w-4 h-4" />
            Delete
          </Button>
        </div>
      </div>
    </Card>
  )
}
