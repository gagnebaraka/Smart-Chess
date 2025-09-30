import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, X } from "lucide-react"

const matches = [
  {
    id: 1,
    opponent: "ChessMaster99",
    result: "win",
    rating: 1425,
    time: "5 min",
    moves: 42,
    date: "2 hours ago",
  },
  {
    id: 2,
    opponent: "KnightRider",
    result: "win",
    rating: 1398,
    time: "10 min",
    moves: 38,
    date: "5 hours ago",
  },
  {
    id: 3,
    opponent: "QueenGambit",
    result: "loss",
    rating: 1502,
    time: "15 min",
    moves: 56,
    date: "1 day ago",
  },
  {
    id: 4,
    opponent: "RookMaster",
    result: "win",
    rating: 1410,
    time: "5 min",
    moves: 35,
    date: "1 day ago",
  },
]

export function RecentMatches() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Recent Matches</h2>
        <a href="#" className="text-sm text-neon-cyan hover:underline">
          View All
        </a>
      </div>
      <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-6">
        <div className="space-y-4">
          {matches.map((match) => (
            <div
              key={match.id}
              className="flex items-center justify-between p-4 rounded-lg bg-background/50 border border-border/50"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    match.result === "win"
                      ? "bg-neon-cyan/20 border border-neon-cyan/30"
                      : "bg-destructive/20 border border-destructive/30"
                  }`}
                >
                  {match.result === "win" ? (
                    <Trophy className="w-5 h-5 text-neon-cyan" />
                  ) : (
                    <X className="w-5 h-5 text-destructive" />
                  )}
                </div>
                <div>
                  <p className="font-medium text-foreground">{match.opponent}</p>
                  <p className="text-sm text-muted-foreground">
                    Rating: {match.rating} • {match.moves} moves • {match.time}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <Badge variant={match.result === "win" ? "default" : "destructive"} className="mb-1">
                  {match.result === "win" ? "Victory" : "Defeat"}
                </Badge>
                <p className="text-xs text-muted-foreground">{match.date}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
