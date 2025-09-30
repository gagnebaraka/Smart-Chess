import { Card } from "@/components/ui/card"
import { Zap, Clock, Timer, Infinity, Bot, Users, Lock } from "lucide-react"
import Link from "next/link"

const quickPlayModes = [
  {
    id: "bullet",
    name: "Bullet",
    time: "1 min",
    icon: Zap,
    color: "neon-cyan",
    description: "Fast-paced action",
  },
  {
    id: "blitz",
    name: "Blitz",
    time: "5 min",
    icon: Timer,
    color: "neon-purple",
    description: "Quick thinking",
  },
  {
    id: "rapid",
    name: "Rapid",
    time: "10 min",
    icon: Clock,
    color: "neon-pink",
    description: "Balanced pace",
  },
  {
    id: "classical",
    name: "Classical",
    time: "30 min",
    icon: Infinity,
    color: "neon-orange",
    description: "Deep strategy",
  },
]

const specialModes = [
  {
    id: "ai",
    name: "Play vs AI",
    icon: Bot,
    color: "neon-cyan",
    description: "Practice against computer",
  },
  {
    id: "custom",
    name: "Custom Match",
    icon: Users,
    color: "neon-purple",
    description: "Play with friends",
  },
  {
    id: "private",
    name: "Private Room",
    icon: Lock,
    color: "neon-pink",
    description: "Invite-only games",
  },
]

export function GameModeSelector() {
  return (
    <div className="space-y-6">
      {/* Quick Play */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Quick Play</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickPlayModes.map((mode) => {
            const Icon = mode.icon
            return (
              <Link key={mode.id} href="/play/game">
                <Card
                  className={`group bg-gradient-to-br from-${mode.color}/20 to-${mode.color}/5 border-${mode.color}/30 backdrop-blur-sm hover:scale-105 transition-all cursor-pointer p-6`}
                >
                  <div className="space-y-4">
                    <div
                      className={`w-14 h-14 rounded-xl bg-gradient-to-br from-${mode.color}/20 to-${mode.color}/5 border border-${mode.color}/30 flex items-center justify-center group-hover:scale-110 transition-transform`}
                    >
                      <Icon className={`w-7 h-7 text-${mode.color}`} />
                    </div>
                    <div>
                      <h3 className={`text-xl font-bold text-${mode.color} mb-1`}>{mode.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{mode.description}</p>
                      <p className="text-xs text-foreground font-medium">{mode.time}</p>
                    </div>
                  </div>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>

      {/* Special Modes */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Special Modes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {specialModes.map((mode) => {
            const Icon = mode.icon
            return (
              <Link key={mode.id} href={mode.id === "ai" ? "/play/game" : "#"}>
                <Card
                  className={`group bg-gradient-to-br from-${mode.color}/20 to-${mode.color}/5 border-${mode.color}/30 backdrop-blur-sm hover:scale-105 transition-all cursor-pointer p-6`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br from-${mode.color}/20 to-${mode.color}/5 border border-${mode.color}/30 flex items-center justify-center flex-shrink-0`}
                    >
                      <Icon className={`w-6 h-6 text-${mode.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className={`text-lg font-bold text-${mode.color} mb-1`}>{mode.name}</h3>
                      <p className="text-sm text-muted-foreground">{mode.description}</p>
                    </div>
                  </div>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
