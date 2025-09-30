import { Card } from "@/components/ui/card"
import { Clock } from "lucide-react"

export function GameInfo() {
  return (
    <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-6">
      <div className="space-y-6">
        {/* Opponent */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 border border-neon-cyan/30 flex items-center justify-center text-2xl">
              ♚
            </div>
            <div className="flex-1">
              <p className="font-medium text-foreground">ChessMaster99</p>
              <p className="text-sm text-muted-foreground">Rating: 1425</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-background/50">
            <Clock className="w-4 h-4 text-neon-cyan" />
            <span className="text-sm font-medium text-foreground">5:23</span>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />

        {/* You */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-neon-purple/20 to-neon-pink/20 border border-neon-purple/30 flex items-center justify-center text-2xl">
              ♔
            </div>
            <div className="flex-1">
              <p className="font-medium text-foreground">You</p>
              <p className="text-sm text-muted-foreground">Rating: 1450</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-neon-cyan/10 border border-neon-cyan/30">
            <Clock className="w-4 h-4 text-neon-cyan" />
            <span className="text-sm font-medium text-neon-cyan">4:58</span>
          </div>
        </div>

        {/* Game Mode */}
        <div className="pt-4 border-t border-border/50">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Mode</span>
            <span className="text-foreground font-medium">Blitz (5 min)</span>
          </div>
        </div>
      </div>
    </Card>
  )
}
