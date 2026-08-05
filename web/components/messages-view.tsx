"use client"

import { useState, useEffect, useRef } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { useLanguage } from "@/hooks/use-language"
import { t } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, MessageSquare, Trash2 } from "lucide-react"
import type { Conversation as BaseConversation, Message } from "@/lib/messaging-types"

interface Conversation extends BaseConversation {
  messages?: Message[]
}

export function MessagesView() {
  const { user, token } = useAuth()
  const { language } = useLanguage()
  const searchParams = useSearchParams()
  const router = useRouter()
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [selectedConvId, setSelectedConvId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [newMessage, setNewMessage] = useState("")

  const fetchMessages = async () => {
    if (!token) return
    try {
      setLoading(true)
      const res = await fetch(`/api-backend/messages?userId=${user?.id}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      if (!res.ok) throw new Error("Failed to fetch messages")
      const allMessages = await res.json()
      
      // Group messages by property and other user
      const grouped: Record<string, Conversation> = {}
      allMessages.forEach((msg: any) => {
        const otherUser = msg.sender_id === user?.id ? msg.receiver : msg.sender
        const convId = `${msg.property_id}-${otherUser.id}`
        
        if (!grouped[convId]) {
          grouped[convId] = {
            id: convId,
            user_id_1: user?.id || "",
            user_id_2: otherUser.id,
            property_id: msg.property_id,
            updated_at: msg.created_at,
            other_user: {
              id: otherUser.id,
              full_name: otherUser.full_name,
              profile_photo_url: otherUser.profile_photo_url,
              user_type: otherUser.user_type
            },
            messages: []
          }
        }
        grouped[convId].messages?.push({
          id: msg.id,
          sender_id: msg.sender_id,
          receiver_id: msg.receiver_id,
          content: msg.content,
          read: msg.read,
          created_at: msg.created_at
        })
      })

      const convList = Object.values(grouped).sort((a, b) => 
        new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
      )
      
      setConversations(convList)
      
      // Handle URL params for new conversation or selecting existing one
      const contactId = searchParams.get('contactId')
      const propertyId = searchParams.get('propertyId')
      
      if (contactId && propertyId) {
        // Check if conversation already exists
        const existingConv = convList.find(c => 
          (c.user_id_1 === user?.id && c.user_id_2 === contactId && c.property_id === propertyId) ||
          (c.user_id_2 === user?.id && c.user_id_1 === contactId && c.property_id === propertyId) || 
          // Check by composed ID logic if necessary, but searching by properties is safer
          c.id === `${propertyId}-${contactId}` || c.id === `${propertyId}-${user?.id}`
        )

        if (existingConv) {
          setSelectedConvId(existingConv.id)
        } else {
          // Create a draft conversation
          const contactName = searchParams.get('contactName') || 'User'
          const contactType = searchParams.get('contactType') || 'user'
          const contactImage = searchParams.get('contactImage') || "" 
          
          const draftId = `draft-${propertyId}-${contactId}`
          const newConv: Conversation = {
            id: draftId,
            user_id_1: user?.id || "",
            user_id_2: contactId,
            property_id: propertyId,
            updated_at: new Date().toISOString(),
            other_user: {
              id: contactId,
              full_name: contactName,
              profile_photo_url: contactImage,
              user_type: contactType
            },
            messages: []
          }
          
          setConversations(prev => [newConv, ...prev])
          setSelectedConvId(draftId)
        }
      } else if (convList.length > 0 && !selectedConvId) {
        setSelectedConvId(convList[0].id)
      }
    } catch (error) {
      console.error("Messages fetch error:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMessages()
  }, [token, user?.id])

  const selectedConversation = conversations.find((c) => c.id === selectedConvId)
  // Create a reversed copy of messages for display (Oldest -> Newest)
  const messages = selectedConversation?.messages ? [...selectedConversation.messages].reverse() : []
  
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages, selectedConvId])

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !selectedConversation || !user || !token) return

    try {
      const res = await fetch('/api-backend/messages', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          sender_id: user.id,
          receiver_id: selectedConversation.other_user?.id,
          property_id: selectedConversation.property_id,
          content: newMessage
        })
      })

      if (res.ok) {
        setNewMessage("")
        // Removing the draft ID if it was a draft
        if (selectedConversation.id.startsWith('draft-')) {
           // We need to re-fetch to get the real ID from backend eventually, 
           // but for now fetchMessages will refresh everything
           await fetchMessages()
           // We might lose selection if we don't know the new ID, but fetchMessages logic might help 
           // actually better to just fetchMessages and let it resolve.
        } else {
           fetchMessages() 
        }
      }
    } catch (error) {
      console.error("Send message error:", error)
    }
  }

  const handleDeleteConversation = async (e: React.MouseEvent, conv: Conversation) => {
    e.stopPropagation()
    if (!confirm(t("messages.confirm_delete", language) || "Are you sure you want to delete this conversation?")) return
    if (!token || !user) return

    // If it's a draft, just remove from state
    if (conv.id.startsWith('draft-')) {
      setConversations(prev => prev.filter(c => c.id !== conv.id))
      if (selectedConvId === conv.id) setSelectedConvId(null)
      return
    }

    try {
      const res = await fetch(`/api-backend/messages/conversation/${conv.property_id}/${user.id}/${conv.other_user?.id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      })

      if (res.ok) {
        setConversations(prev => prev.filter(c => c.id !== conv.id))
        if (selectedConvId === conv.id) setSelectedConvId(null)
      }
    } catch (error) {
      console.error("Delete conversation error:", error)
    }
  }

  const handleSelectConversation = (convId: string) => {
    setSelectedConvId(convId)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
      {/* Conversations List */}
      <div className="lg:col-span-1">
        <Card className="h-full flex flex-col">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">{t("messages.title", language)}</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 p-0">
            <ScrollArea className="h-full">
              <div className="space-y-2 p-4">
                {conversations.length === 0 ? (
                  <p className="text-center text-muted-foreground text-sm py-8">
                    {t("messages.no_messages", language)}
                  </p>
                ) : (
                  conversations.map((conversation) => (
                    <div
                      key={conversation.id}
                      onClick={() => handleSelectConversation(conversation.id)}
                      className={`w-full text-left p-3 rounded-lg transition-colors group relative cursor-pointer ${
                        selectedConvId === conversation.id
                          ? "bg-primary/10 border border-primary"
                          : "hover:bg-muted border border-transparent"
                      }`}
                      role="button"
                      tabIndex={0}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                          <span className="text-sm font-semibold">
                            {conversation.other_user?.full_name?.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="font-semibold text-sm text-foreground line-clamp-1">
                              {conversation.other_user?.full_name}
                            </p>
                            <span className="text-[10px] bg-muted px-1.5 py-0.5 rounded text-muted-foreground uppercase">
                              {conversation.other_user?.user_type}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <p className="text-xs text-muted-foreground line-clamp-1">
                              {conversation.messages?.[0]?.content}
                            </p>
                            <span className="text-[9px] text-muted-foreground/50 font-mono">
                              ID: {conversation.other_user?.id.split('-')[0]}
                            </span>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                          onClick={(e) => handleDeleteConversation(e, conversation)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      {/* Chat Area */}
      <div className="lg:col-span-2">
        <Card className="h-full flex flex-col">
          {selectedConversation ? (
            <>
              {/* Chat Header */}
              <CardHeader className="pb-4 border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                    <span className="text-sm font-semibold">
                      {selectedConversation.other_user?.full_name?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-foreground">{selectedConversation.other_user?.full_name}</p>
                      <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded uppercase font-bold">
                        {selectedConversation.other_user?.user_type}
                      </span>
                    </div>
                    <p className="text-[10px] text-muted-foreground">
                      ID: <span className="font-mono">{selectedConversation.other_user?.id}</span>
                    </p>
                  </div>
                </div>
              </CardHeader>

              {/* Messages */}
              <div className="flex-1 overflow-hidden p-4">
                <ScrollArea className="h-full pr-4">
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.sender_id === user?.id ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                            message.sender_id === user?.id
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-foreground"
                          }`}
                        >
                          <p className="text-sm">{message.content}</p>
                          <p
                            className={`text-xs mt-1 ${
                              message.sender_id === user?.id ? "text-primary-foreground/70" : "text-muted-foreground"
                            }`}
                          >
                            {new Date(message.created_at).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </p>
                        </div>
                      </div>
                    ))}
                    <div ref={scrollRef} />
                  </div>
                </ScrollArea>
              </div>

              {/* Message Input */}
              <div className="border-t border-border p-4">
                <div className="flex gap-2">
                  <Input
                    placeholder={t("messages.new_message", language)}
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    className="flex-1"
                  />
                  <Button onClick={handleSendMessage} disabled={!newMessage.trim()} className="gap-2">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <CardContent className="flex items-center justify-center h-full">
              <div className="text-center space-y-2">
                <MessageSquare className="w-8 h-8 mx-auto text-muted-foreground" />
                <p className="text-muted-foreground">Select a conversation to start messaging</p>
              </div>
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  )
}
