"use client"

import { useState } from "react"
import { useAuth } from "@/hooks/use-auth"
import { useLanguage } from "@/hooks/use-language"
import { t } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, MessageSquare } from "lucide-react"
import type { Conversation, Message } from "@/lib/messaging-types"

// Mock conversations
const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: "conv-1",
    user_id_1: "user-1",
    user_id_2: "user-2",
    property_id: "1",
    updated_at: new Date().toISOString(),
    other_user: {
      id: "user-2",
      full_name: "Abebe Kebede",
      profile_photo_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Abebe",
    },
    last_message: {
      id: "msg-1",
      sender_id: "user-2",
      receiver_id: "user-1",
      content: "Is this property still available?",
      read: true,
      created_at: new Date(Date.now() - 3600000).toISOString(),
    },
  },
  {
    id: "conv-2",
    user_id_1: "user-1",
    user_id_2: "user-3",
    property_id: "2",
    updated_at: new Date(Date.now() - 7200000).toISOString(),
    other_user: {
      id: "user-3",
      full_name: "Almaz Tesfa",
      profile_photo_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Almaz",
    },
    last_message: {
      id: "msg-2",
      sender_id: "user-1",
      receiver_id: "user-3",
      content: "The property is perfect for my needs!",
      read: true,
      created_at: new Date(Date.now() - 7200000).toISOString(),
    },
  },
]

// Mock messages for a conversation
const MOCK_MESSAGES: Record<string, Message[]> = {
  "conv-1": [
    {
      id: "msg-1",
      sender_id: "user-2",
      receiver_id: "user-1",
      content: "Hi, I'm interested in your villa on Bole Road",
      read: true,
      created_at: new Date(Date.now() - 10800000).toISOString(),
    },
    {
      id: "msg-2",
      sender_id: "user-1",
      receiver_id: "user-2",
      content: "Great! It's a beautiful property. When would you like to schedule a viewing?",
      read: true,
      created_at: new Date(Date.now() - 9000000).toISOString(),
    },
    {
      id: "msg-3",
      sender_id: "user-2",
      receiver_id: "user-1",
      content: "Is this property still available?",
      read: true,
      created_at: new Date(Date.now() - 3600000).toISOString(),
    },
  ],
}

export default function MessagesPage() {
  const { user } = useAuth()
  const { language } = useLanguage()
  const [conversations, setConversations] = useState<Conversation[]>(MOCK_CONVERSATIONS)
  const [selectedConvId, setSelectedConvId] = useState<string | null>(MOCK_CONVERSATIONS[0]?.id || null)
  const [messages, setMessages] = useState<Message[]>(MOCK_MESSAGES["conv-1"] || [])
  const [newMessage, setNewMessage] = useState("")

  const selectedConversation = conversations.find((c) => c.id === selectedConvId)

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConvId || !user) return

    const message: Message = {
      id: `msg-${Date.now()}`,
      sender_id: user.id,
      receiver_id: selectedConversation?.other_user?.id || "",
      content: newMessage,
      read: false,
      created_at: new Date().toISOString(),
    }

    setMessages([...messages, message])
    setNewMessage("")

    // Update conversation
    setConversations(
      conversations.map((c) =>
        c.id === selectedConvId
          ? {
              ...c,
              last_message: message,
              updated_at: new Date().toISOString(),
            }
          : c,
      ),
    )
  }

  const handleSelectConversation = (convId: string) => {
    setSelectedConvId(convId)
    setMessages(MOCK_MESSAGES[convId] || [])
  }

  return (
    <div className="p-4 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">{t("messages.title", language)}</h1>
        <p className="text-muted-foreground mt-2">Chat with buyers, sellers, and agents</p>
      </div>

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
                      <button
                        key={conversation.id}
                        onClick={() => handleSelectConversation(conversation.id)}
                        className={`w-full text-left p-3 rounded-lg transition-colors ${
                          selectedConvId === conversation.id
                            ? "bg-primary/10 border border-primary"
                            : "hover:bg-muted border border-transparent"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                            <span className="text-sm font-semibold">
                              {conversation.other_user?.full_name?.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-sm text-foreground line-clamp-1">
                              {conversation.other_user?.full_name}
                            </p>
                            <p className="text-xs text-muted-foreground line-clamp-1">
                              {conversation.last_message?.content}
                            </p>
                          </div>
                        </div>
                      </button>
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
                      <p className="font-semibold text-foreground">{selectedConversation.other_user?.full_name}</p>
                      <p className="text-xs text-muted-foreground">Active now</p>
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
    </div>
  )
}
