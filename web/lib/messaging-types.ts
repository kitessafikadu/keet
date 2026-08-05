// Messaging System Types

export interface Message {
  id: string
  sender_id: string
  receiver_id: string
  property_id?: string
  content: string
  read: boolean
  created_at: string
}

export interface Conversation {
  id: string
  user_id_1: string
  user_id_2: string
  property_id?: string
  last_message?: Message
  updated_at: string
  other_user?: {
    id: string
    full_name: string
    profile_photo_url?: string
    user_type?: string
  }
}
