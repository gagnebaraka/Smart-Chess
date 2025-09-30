import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Sparkles, Trophy } from "lucide-react"
import Link from "next/link"

export function DailyPuzzle() {
  return (
    <Card className="bg-gradient-to-br from-neon-purple/20 to-neon-pink/20 border-neon-purple/30 backdrop-blur-sm p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-purple/20 to-neon-pink/20 border border-neon-purple/30 flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-neon-purple" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-foreground">Daily Puzzle</h3>
            <p className="text-sm text-muted-foreground">Solve today's challenge</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-neon-cyan/20 border border-neon-cyan/30">
          <Trophy className="w-4 h-4 text-neon-cyan" />
          <span className="text-sm font-medium text-neon-cyan">+50 XP</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Puzzle Preview */}
        <div className="aspect-square bg-background/50 rounded-lg border border-border/50 flex items-center justify-center">
          <div className="text-center space-y-2">
            <div className="text-6xl">♔</div>
            <p className="text-sm text-muted-foreground">Checkmate in 3 moves</p>
          </div>
        </div>

        {/* Info */}
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Difficulty</span>
              <span className="text-neon-purple font-medium">Intermediate</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Theme</span>
              <span className="text-foreground">Back Rank Mate</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Success Rate</span>
              <span className="text-foreground">68%</span>
            </div>
          </div>

          <Link href="/learn/puzzle">
            <Button className="w-full bg-gradient-to-r from-neon-purple to-neon-pink hover:opacity-90 text-white border-0">
              Solve Puzzle
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  )
}
