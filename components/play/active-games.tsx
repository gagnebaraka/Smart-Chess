import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Play, Clock } from "lucide-react"

const activeGames = [
  {
    id: 1,
    opponent: "ChessMaster99",
    timeLeft: "3:45",
    yourTurn: true,
    mode: "Blitz",
  },
  {
    id: 2,
    opponent: "AI Level 5",
    timeLeft: "8:20",
    yourTurn: false,
    mode: "Rapid",
  },
]

export function ActiveGames() {
  if (activeGames.length === 0) return null

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground">Active Games</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {activeGames.map((game) => (
          <Card key={game.id} className="bg-card/50 border-border/50 backdrop-blur-sm p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 border border-neon-cyan/30 flex items-center justify-center text-lg">
                    ♔
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{game.opponent}</p>
                    <p className="text-sm text-muted-foreground">{game.mode}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-foreground">{game.timeLeft}</span>
                  {game.yourTurn && (
                    <span className="px-2 py-0.5 rounded-full bg-neon-cyan/20 border border-neon-cyan/30 text-xs text-neon-cyan">
                      Your Turn
                    </span>
                  )}
                </div>
              </div>
              <Button className="bg-gradient-to-r from-neon-cyan to-neon-purple hover:opacity-90 text-white border-0">
                <Play className="w-4 h-4 mr-2" />
                Resume
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
