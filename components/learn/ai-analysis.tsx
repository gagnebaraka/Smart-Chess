import { Card } from "@/components/ui/card"
import { Bot, TrendingUp } from "lucide-react"

export function AIAnalysis() {
  return (
    <Card className="bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 border-neon-cyan/30 backdrop-blur-sm p-6">
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 border border-neon-cyan/30 flex items-center justify-center">
            <Bot className="w-6 h-6 text-neon-cyan" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-foreground">AI Analysis</h3>
            <p className="text-sm text-muted-foreground">Overall Performance</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Accuracy</span>
            <span className="text-lg font-bold text-neon-cyan">87%</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Mistakes</span>
            <span className="text-lg font-bold text-destructive">3</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Best Moves</span>
            <span className="text-lg font-bold text-neon-purple">18</span>
          </div>
        </div>

        <div className="pt-4 border-t border-border/50">
          <div className="flex items-start gap-2">
            <TrendingUp className="w-4 h-4 text-neon-cyan mt-0.5" />
            <p className="text-sm text-muted-foreground">
              {"Your tactical awareness improved by 12% compared to your last game"}
            </p>
          </div>
        </div>
      </div>
    </Card>
  )
}
