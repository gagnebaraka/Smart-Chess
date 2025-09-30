import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Eye, Users } from "lucide-react"

const liveGames = [
  {
    id: 1,
    player1: "GrandMaster2000",
    player2: "ChessLegend",
    rating1: 2100,
    rating2: 2050,
    viewers: 234,
    mode: "Blitz",
  },
  {
    id: 2,
    player1: "QueenGambit",
    player2: "KnightRider",
    rating1: 1850,
    rating2: 1820,
    viewers: 89,
    mode: "Rapid",
  },
  {
    id: 3,
    player1: "RookMaster",
    player2: "BishopBlitz",
    rating1: 1650,
    rating2: 1680,
    viewers: 45,
    mode: "Classical",
  },
]

export function SpectateGames() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Live Games</h2>
        <a href="#" className="text-sm text-neon-cyan hover:underline">
          View All
        </a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {liveGames.map((game) => (
          <Card key={game.id} className="bg-card/50 border-border/50 backdrop-blur-sm p-6">
            <div className="space-y-4">
              {/* Players */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">{game.player1}</span>
                  <span className="text-xs text-muted-foreground">{game.rating1}</span>
                </div>
                <div className="h-px bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink" />
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">{game.player2}</span>
                  <span className="text-xs text-muted-foreground">{game.rating2}</span>
                </div>
              </div>

              {/* Info */}
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{game.mode}</span>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Users className="w-4 h-4" />
                  <span>{game.viewers}</span>
                </div>
              </div>

              {/* Action */}
              <Button variant="outline" className="w-full border-neon-cyan/30 hover:bg-neon-cyan/10 bg-transparent">
                <Eye className="w-4 h-4 mr-2" />
                Spectate
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
