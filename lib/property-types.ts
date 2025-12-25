// Property Types and Database Schema

export type ListingType = "sale" | "rental"
export type PropertyType = "apartment" | "house" | "commercial" | "land" | "villa"

export interface Property {
  id: string
  seller_id: string
  title: string
  description: string
  property_type: PropertyType
  listing_type: ListingType
  location: string
  latitude?: number
  longitude?: number
  price_birr: number
  rental_period?: "monthly" | "yearly" // for rentals
  furnished?: boolean // for rentals
  utilities_included?: boolean // for rentals
  bedrooms: number
  bathrooms: number
  area_sqm: number
  year_built: number
  images: string[]
  vr_tour_url?: string
  vr_model_url?: string
  featured: boolean
  published: boolean
  views: number
  created_at: string
  updated_at: string
  seller?: {
    id: string
    full_name: string
    profile_photo_url?: string
  }
}

export interface PropertyFilters {
  listing_type?: ListingType
  location?: string
  property_type?: PropertyType
  min_price?: number
  max_price?: number
  min_bedrooms?: number
  max_bedrooms?: number
  min_area?: number
  max_area?: number
  furnished?: boolean
  utilities_included?: boolean
  rental_period?: "monthly" | "yearly"
}

export interface PropertySearchResult {
  properties: Property[]
  total: number
  page: number
  limit: number
}
