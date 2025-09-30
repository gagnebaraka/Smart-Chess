import { Card } from "@/components/ui/card"
import { Target, Trophy } from "lucide-react"

export function PuzzleInfo() {
  return (
    <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-6">
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-purple/20 to-neon-pink/20 border border-neon-purple/30 flex items-center justify-center">
            <Target className="w-6 h-6 text-neon-purple" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-foreground">Puzzle #1247</h3>
            <p className="text-sm text-muted-foreground">Intermediate</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Theme</span>
            <span className="text-foreground font-medium">Back Rank Mate</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Moves to Win</span>
            <span className="text-foreground font-medium">3 moves</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Success Rate</span>
            <span className="text-foreground font-medium">68%</span>
          </div>
        </div>

        <div className="pt-4 border-t border-border/50">
          <div className="flex items-center gap-2 text-sm">
            <Trophy className="w-4 h-4 text-neon-cyan" />
            <span className="text-muted-foreground">Reward:</span>
            <span className="text-neon-cyan font-medium">+50 XP</span>
          </div>
        </div>
      </div>
    </Card>
  )
}
