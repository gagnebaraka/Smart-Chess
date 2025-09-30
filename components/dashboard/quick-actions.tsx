import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Gamepad2, BookOpen, Trophy, Sparkles } from "lucide-react"
import Link from "next/link"

const actions = [
  {
    label: "Quick Play",
    icon: Gamepad2,
    href: "/play",
    color: "neon-cyan",
  },
  {
    label: "Daily Puzzle",
    icon: Sparkles,
    href: "/learn",
    color: "neon-purple",
  },
  {
    label: "Tournaments",
    icon: Trophy,
    href: "/compete",
    color: "neon-pink",
  },
  {
    label: "Lessons",
    icon: BookOpen,
    href: "/learn",
    color: "neon-orange",
  },
]

export function QuickActions() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-foreground">Quick Actions</h2>
      <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-6">
        <div className="space-y-3">
          {actions.map((action) => {
            const Icon = action.icon
            return (
              <Link key={action.label} href={action.href}>
                <Button
                  variant="outline"
                  className={`w-full justify-start gap-3 border-${action.color}/30 hover:bg-${action.color}/10 hover:border-${action.color}/50`}
                >
                  <Icon className={`w-5 h-5 text-${action.color}`} />
                  <span className="text-foreground">{action.label}</span>
                </Button>
              </Link>
            )
          })}
        </div>
      </Card>
    </div>
  )
}
