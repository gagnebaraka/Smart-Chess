import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Trophy, TrendingUp, TrendingDown, Minus } from "lucide-react"

const leaderboard = [
  { rank: 1, username: "GrandMaster2000", rating: 2150, change: 25, trend: "up" },
  { rank: 2, username: "ChessLegend", rating: 2100, change: 15, trend: "up" },
  { rank: 3, username: "QueenGambit", rating: 2050, change: 0, trend: "same" },
  { rank: 4, username: "You", rating: 1450, change: 25, trend: "up", isYou: true },
  { rank: 5, username: "KnightRider", rating: 1420, change: -10, trend: "down" },
]

export function Leaderboards() {
  return (
    <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-foreground">Leaderboard</h2>
          <select className="text-sm bg-background/50 border border-border/50 rounded-lg px-3 py-1 text-foreground">
            <option>Global</option>
            <option>Friends</option>
            <option>Local</option>
          </select>
        </div>

        <div className="space-y-2">
          {leaderboard.map((player) => (
            <div
              key={player.rank}
              className={`flex items-center gap-3 p-3 rounded-lg ${
                player.isYou ? "bg-neon-cyan/10 border border-neon-cyan/30" : "bg-background/50 border border-border/50"
              }`}
            >
              {/* Rank */}
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  player.rank === 1
                    ? "bg-gradient-to-br from-neon-cyan/20 to-neon-cyan/5 border border-neon-cyan/30"
                    : player.rank === 2
                      ? "bg-gradient-to-br from-neon-purple/20 to-neon-purple/5 border border-neon-purple/30"
                      : player.rank === 3
                        ? "bg-gradient-to-br from-neon-pink/20 to-neon-pink/5 border border-neon-pink/30"
                        : "bg-background/50 border border-border/50"
                }`}
              >
                {player.rank <= 3 ? (
                  <Trophy
                    className={`w-4 h-4 ${
                      player.rank === 1 ? "text-neon-cyan" : player.rank === 2 ? "text-neon-purple" : "text-neon-pink"
                    }`}
                  />
                ) : (
                  <span className="text-sm font-medium text-muted-foreground">{player.rank}</span>
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium truncate ${player.isYou ? "text-neon-cyan" : "text-foreground"}`}>
                  {player.username}
                </p>
                <p className="text-xs text-muted-foreground">{player.rating}</p>
              </div>

              {/* Change */}
              <div className="flex items-center gap-1">
                {player.trend === "up" ? (
                  <TrendingUp className="w-4 h-4 text-neon-cyan" />
                ) : player.trend === "down" ? (
                  <TrendingDown className="w-4 h-4 text-destructive" />
                ) : (
                  <Minus className="w-4 h-4 text-muted-foreground" />
                )}
                <span
                  className={`text-xs font-medium ${
                    player.trend === "up"
                      ? "text-neon-cyan"
                      : player.trend === "down"
                        ? "text-destructive"
                        : "text-muted-foreground"
                  }`}
                >
                  {player.change > 0 ? "+" : ""}
                  {player.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        <Button variant="outline" className="w-full border-border/50 bg-transparent">
          View Full Leaderboard
        </Button>
      </div>
    </Card>
  )
}
