import { Card } from "@/components/ui/card"
import { Coins, DollarSign, Sparkles } from "lucide-react"

export function RewardsBalance() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card className="bg-gradient-to-br from-neon-cyan/20 to-neon-cyan/5 border-neon-cyan/30 backdrop-blur-sm p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-cyan/20 to-neon-cyan/5 border border-neon-cyan/30 flex items-center justify-center">
            <Coins className="w-6 h-6 text-neon-cyan" />
          </div>
        </div>
        <div>
          <p className="text-sm text-muted-foreground mb-1">Total Coins</p>
          <p className="text-3xl font-bold text-neon-cyan">12,450</p>
        </div>
      </Card>

      <Card className="bg-gradient-to-br from-neon-purple/20 to-neon-purple/5 border-neon-purple/30 backdrop-blur-sm p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-purple/20 to-neon-purple/5 border border-neon-purple/30 flex items-center justify-center">
            <DollarSign className="w-6 h-6 text-neon-purple" />
          </div>
        </div>
        <div>
          <p className="text-sm text-muted-foreground mb-1">Cash Balance</p>
          <p className="text-3xl font-bold text-neon-purple">$45.00</p>
        </div>
      </Card>

      <Card className="bg-gradient-to-br from-neon-pink/20 to-neon-pink/5 border-neon-pink/30 backdrop-blur-sm p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-pink/20 to-neon-pink/5 border border-neon-pink/30 flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-neon-pink" />
          </div>
        </div>
        <div>
          <p className="text-sm text-muted-foreground mb-1">Premium Items</p>
          <p className="text-3xl font-bold text-neon-pink">8</p>
        </div>
      </Card>
    </div>
  )
}
