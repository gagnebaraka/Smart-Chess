import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Trophy, Users, Settings } from "lucide-react"

const tournaments = [
  { id: 1, name: "Daily Blitz Championship", players: 128, status: "live", prize: 5000 },
  { id: 2, name: "Weekend Rapid Tournament", players: 45, status: "open", prize: 10000 },
  { id: 3, name: "Monthly Grand Prix", players: 256, status: "scheduled", prize: 25000 },
]

export function TournamentManagement() {
  return (
    <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-foreground">Tournament Management</h3>
          <Button className="bg-gradient-to-r from-neon-cyan to-neon-purple hover:opacity-90 text-white border-0">
            Create Tournament
          </Button>
        </div>

        <div className="space-y-3">
          {tournaments.map((tournament) => (
            <div
              key={tournament.id}
              className="flex items-center justify-between p-4 rounded-lg bg-background/50 border border-border/50"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 border border-neon-cyan/30 flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-neon-cyan" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm font-medium text-foreground">{tournament.name}</p>
                    <Badge
                      variant={tournament.status === "live" ? "destructive" : "secondary"}
                      className={
                        tournament.status === "live"
                          ? "bg-destructive/20 text-destructive border-destructive/30"
                          : "bg-neon-cyan/20 text-neon-cyan border-neon-cyan/30"
                      }
                    >
                      {tournament.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {tournament.players} players
                    </span>
                    <span>Prize: ${tournament.prize}</span>
                  </div>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="text-muted-foreground">
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}
