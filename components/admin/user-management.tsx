import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, MoreVertical } from "lucide-react"

const users = [
  { id: 1, username: "ChessMaster99", rating: 1850, status: "active", games: 234 },
  { id: 2, username: "QueenGambit", rating: 1720, status: "active", games: 189 },
  { id: 3, username: "BannedUser", rating: 1450, status: "banned", games: 56 },
]

export function UserManagement() {
  return (
    <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-foreground">User Management</h3>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search users..." className="pl-10 bg-background/50 border-border/50" />
        </div>

        <div className="space-y-2">
          {users.map((user) => (
            <div
              key={user.id}
              className="flex items-center justify-between p-3 rounded-lg bg-background/50 border border-border/50"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-sm font-medium text-foreground">{user.username}</p>
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs ${
                      user.status === "active"
                        ? "bg-neon-cyan/20 border border-neon-cyan/30 text-neon-cyan"
                        : "bg-destructive/20 border border-destructive/30 text-destructive"
                    }`}
                  >
                    {user.status}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Rating: {user.rating} • {user.games} games
                </p>
              </div>
              <Button variant="ghost" size="icon" className="text-muted-foreground">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}
