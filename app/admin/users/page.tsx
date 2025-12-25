"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import { Trash2, Shield } from "lucide-react"

// Mock user data
const MOCK_USERS = [
  {
    id: "1",
    name: "Abebe Kebede",
    email: "abebe@example.com",
    type: "seller",
    joined: "2024-01-15",
    status: "verified",
  },
  { id: "2", name: "Almaz Tesfa", email: "almaz@example.com", type: "buyer", joined: "2024-02-20", status: "verified" },
  { id: "3", name: "Dawit Hailu", email: "dawit@example.com", type: "agent", joined: "2024-03-10", status: "verified" },
  {
    id: "4",
    name: "Henok Melaku",
    email: "henok@example.com",
    type: "buyer",
    joined: "2024-04-05",
    status: "unverified",
  },
  {
    id: "5",
    name: "Tsige Girma",
    email: "tsige@example.com",
    type: "seller",
    joined: "2024-05-12",
    status: "verified",
  },
]

export default function UsersPage() {
  const [users, setUsers] = useState(MOCK_USERS)
  const [searchTerm, setSearchTerm] = useState("")

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const deleteUser = (id: string) => {
    setUsers(users.filter((u) => u.id !== id))
  }

  return (
    <div className="p-4 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">User Management</h1>
        <p className="text-muted-foreground mt-2">Manage platform users and permissions</p>
      </div>

      {/* Search */}
      <div className="mb-6">
        <Input
          placeholder="Search by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-md"
        />
      </div>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle>Users ({filteredUsers.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4">Name</th>
                  <th className="text-left py-3 px-4">Email</th>
                  <th className="text-left py-3 px-4">Type</th>
                  <th className="text-left py-3 px-4">Joined</th>
                  <th className="text-left py-3 px-4">Status</th>
                  <th className="text-left py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="border-b border-border hover:bg-muted/50">
                    <td className="py-4 px-4 font-semibold text-foreground">{user.name}</td>
                    <td className="py-4 px-4 text-muted-foreground">{user.email}</td>
                    <td className="py-4 px-4">
                      <Badge
                        variant="outline"
                        className={`capitalize ${
                          user.type === "seller"
                            ? "bg-blue-500/10 text-blue-700 dark:text-blue-400"
                            : user.type === "agent"
                              ? "bg-green-500/10 text-green-700 dark:text-green-400"
                              : "bg-purple-500/10 text-purple-700 dark:text-purple-400"
                        }`}
                      >
                        {user.type}
                      </Badge>
                    </td>
                    <td className="py-4 px-4 text-muted-foreground">{user.joined}</td>
                    <td className="py-4 px-4">
                      <Badge
                        variant="outline"
                        className={`${
                          user.status === "verified"
                            ? "bg-green-500/10 text-green-700 dark:text-green-400"
                            : "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400"
                        }`}
                      >
                        {user.status === "verified" ? "Verified" : "Unverified"}
                      </Badge>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm" className="gap-1 text-xs">
                          <Shield className="w-3 h-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="gap-1 text-xs text-destructive hover:text-destructive"
                          onClick={() => deleteUser(user.id)}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
