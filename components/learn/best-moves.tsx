import { Card } from "@/components/ui/card"
import { Sparkles } from "lucide-react"

const bestMoves = [
  { move: 8, description: "Excellent knight fork", evaluation: "+2.5" },
  { move: 15, description: "Perfect pawn break", evaluation: "+1.8" },
  { move: 22, description: "Strong positional move", evaluation: "+0.9" },
]

export function BestMoves() {
  return (
    <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-6">
      <h3 className="text-lg font-bold text-foreground mb-4">Best Moves</h3>
      <div className="space-y-3">
        {bestMoves.map((move, index) => (
          <div key={index} className="p-3 rounded-lg bg-neon-cyan/10 border border-neon-cyan/30">
            <div className="flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-neon-cyan mt-0.5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-medium text-foreground">Move {move.move}</p>
                  <span className="text-xs text-neon-cyan font-medium">{move.evaluation}</span>
                </div>
                <p className="text-xs text-muted-foreground">{move.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
