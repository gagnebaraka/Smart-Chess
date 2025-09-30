import { Card } from "@/components/ui/card"
import { TrendingUp, Target, Brain } from "lucide-react"

export function LearningInsights() {
  return (
    <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-6">
      <h3 className="text-lg font-bold text-foreground mb-4">Learning Insights</h3>
      <div className="space-y-4">
        <div className="p-3 rounded-lg bg-neon-cyan/10 border border-neon-cyan/30">
          <div className="flex items-start gap-2">
            <TrendingUp className="w-4 h-4 text-neon-cyan mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground mb-1">Improving Fast</p>
              <p className="text-xs text-muted-foreground">Your tactical awareness has improved 15% this week</p>
            </div>
          </div>
        </div>

        <div className="p-3 rounded-lg bg-neon-purple/10 border border-neon-purple/30">
          <div className="flex items-start gap-2">
            <Target className="w-4 h-4 text-neon-purple mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground mb-1">Focus Area</p>
              <p className="text-xs text-muted-foreground">Work on endgame technique to reach next level</p>
            </div>
          </div>
        </div>

        <div className="p-3 rounded-lg bg-neon-pink/10 border border-neon-pink/30">
          <div className="flex items-start gap-2">
            <Brain className="w-4 h-4 text-neon-pink mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground mb-1">Learning Style</p>
              <p className="text-xs text-muted-foreground">You learn best through tactical puzzles</p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
