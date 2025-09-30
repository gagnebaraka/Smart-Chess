import { Card } from "@/components/ui/card"
import { Target, Zap, Crown, BookOpen } from "lucide-react"

const skills = [
  { name: "Tactics", level: 75, icon: Target, color: "neon-cyan" },
  { name: "Openings", level: 60, icon: BookOpen, color: "neon-purple" },
  { name: "Strategy", level: 45, icon: Crown, color: "neon-pink" },
  { name: "Endgames", level: 30, icon: Zap, color: "neon-orange" },
]

export function SkillProgress() {
  return (
    <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-6">
      <h3 className="text-lg font-bold text-foreground mb-4">Skill Progress</h3>
      <div className="space-y-4">
        {skills.map((skill) => {
          const Icon = skill.icon
          return (
            <div key={skill.name} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon className={`w-4 h-4 text-${skill.color}`} />
                  <span className="text-sm font-medium text-foreground">{skill.name}</span>
                </div>
                <span className="text-sm text-muted-foreground">{skill.level}%</span>
              </div>
              <div className="h-2 bg-background/50 rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r from-${skill.color} to-${skill.color}/50`}
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
