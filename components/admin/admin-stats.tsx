import { Card } from "@/components/ui/card"
import { Users, Shield, AlertTriangle, Trophy } from "lucide-react"

const stats = [
  { label: "Active Users", value: "12,450", change: "+8%", icon: Users, color: "neon-cyan" },
  { label: "Games Today", value: "3,240", change: "+12%", icon: Trophy, color: "neon-purple" },
  { label: "Cheat Reports", value: "23", change: "-5%", icon: AlertTriangle, color: "neon-pink" },
  { label: "Security Score", value: "98%", change: "+2%", icon: Shield, color: "neon-orange" },
]

export function AdminStats() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card
            key={stat.label}
            className={`bg-gradient-to-br from-${stat.color}/20 to-${stat.color}/5 border-${stat.color}/30 backdrop-blur-sm p-6`}
          >
            <div className="flex items-start justify-between mb-4">
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br from-${stat.color}/20 to-${stat.color}/5 border border-${stat.color}/30 flex items-center justify-center`}
              >
                <Icon className={`w-6 h-6 text-${stat.color}`} />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className={`text-3xl font-bold text-${stat.color}`}>{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.change} from yesterday</p>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
