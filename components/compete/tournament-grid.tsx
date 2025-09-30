import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trophy, Users, Clock, Coins } from "lucide-react"

const tournaments = [
  {
    id: 1,
    name: "Daily Blitz Championship",
    type: "Blitz",
    players: 128,
    maxPlayers: 128,
    prize: 5000,
    startTime: "2 hours",
    status: "open",
    color: "neon-cyan",
  },
  {
    id: 2,
    name: "Weekend Rapid Tournament",
    type: "Rapid",
    players: 45,
    maxPlayers: 64,
    prize: 10000,
    startTime: "1 day",
    status: "open",
    color: "neon-purple",
  },
  {
    id: 3,
    name: "Grand Masters Challenge",
    type: "Classical",
    players: 32,
    maxPlayers: 32,
    prize: 25000,
    startTime: "In Progress",
    status: "live",
    color: "neon-pink",
  },
]

export function TournamentGrid() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Tournaments</h2>
        <a href="#" className="text-sm text-neon-cyan hover:underline">
          View All
        </a>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {tournaments.map((tournament) => (
          <Card
            key={tournament.id}
            className={`bg-gradient-to-br from-${tournament.color}/20 to-${tournament.color}/5 border-${tournament.color}/30 backdrop-blur-sm p-6`}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              {/* Info */}
              <div className="space-y-3 flex-1">
                <div className="flex items-start gap-3">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br from-${tournament.color}/20 to-${tournament.color}/5 border border-${tournament.color}/30 flex items-center justify-center flex-shrink-0`}
                  >
                    <Trophy className={`w-6 h-6 text-${tournament.color}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className={`text-lg font-bold text-${tournament.color}`}>{tournament.name}</h3>
                      {tournament.status === "live" && (
                        <span className="px-2 py-0.5 rounded-full bg-destructive/20 border border-destructive/30 text-xs text-destructive animate-pulse">
                          LIVE
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{tournament.type} Tournament</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <span className="text-foreground">
                      {tournament.players}/{tournament.maxPlayers}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Coins className={`w-4 h-4 text-${tournament.color}`} />
                    <span className={`text-${tournament.color} font-medium`}>{tournament.prize}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="text-foreground">{tournament.startTime}</span>
                  </div>
                </div>
              </div>

              {/* Action */}
              <Button
                className={`bg-gradient-to-r from-${tournament.color} to-${tournament.color}/70 hover:opacity-90 text-white border-0 md:w-auto w-full`}
                disabled={tournament.status === "live"}
              >
                {tournament.status === "live" ? "In Progress" : "Join Tournament"}
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
