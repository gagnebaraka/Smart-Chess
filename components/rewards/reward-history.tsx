import { Card } from "@/components/ui/card"
import { Coins, Trophy, Sparkles } from "lucide-react"

const history = [
  { id: 1, type: "coins", amount: 500, reason: "Tournament win", time: "2 hours ago", icon: Trophy },
  { id: 2, type: "coins", amount: 150, reason: "Daily mission", time: "5 hours ago", icon: Sparkles },
  { id: 3, type: "coins", amount: 100, reason: "Game victory", time: "1 day ago", icon: Coins },
]

export function RewardHistory() {
  return (
    <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-6">
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-foreground">Recent Rewards</h3>

        <div className="space-y-3">
          {history.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.id}
                className="flex items-start gap-3 p-3 rounded-lg bg-background/50 border border-border/50"
              >
                <div className="w-8 h-8 rounded-lg bg-neon-cyan/20 border border-neon-cyan/30 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-neon-cyan" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{item.reason}</p>
                  <p className="text-xs text-muted-foreground">{item.time}</p>
                </div>
                <span className="text-sm font-bold text-neon-cyan">+{item.amount}</span>
              </div>
            )
          })}
        </div>
      </div>
    </Card>
  )
}
