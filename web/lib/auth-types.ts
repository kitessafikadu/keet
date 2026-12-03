// Authentication and User Types

export interface User {
  id: string
  email: string
  full_name: string
  phone: string
  user_type: "buyer" | "seller" | "agent" | "admin"
  profile_photo_url?: string
  bio?: string
  verified: boolean
  created_at: string
  updated_at: string
}

export interface AuthSession {
  user: User
  token: string
  expiresAt: number
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface SignupData extends LoginCredentials {
  full_name: string
  phone: string
  user_type: "buyer" | "seller" | "agent" | "admin"
}
