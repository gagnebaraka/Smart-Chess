"use client"

import { useState } from "react"
import { Progress } from "@/components/ui/progress"
import { Zap } from "lucide-react"

export function XPBar() {
  const [xp, setXp] = useState(650)
  const [level, setLevel] = useState(3)
  const xpForNextLevel = 1000
  const progress = (xp / xpForNextLevel) * 100

  return (
    <div className="relative z-10 px-6 py-3 border-b border-border/50 backdrop-blur-sm">
      <div className="container mx-auto flex items-center gap-4">
        {/* Level Badge */}
        <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-neon-purple/20 to-neon-pink/20 border border-neon-purple/30">
          <Zap className="w-4 h-4 text-neon-purple" />
          <span className="text-sm font-bold text-foreground">Level {level}</span>
        </div>

        {/* XP Progress Bar */}
        <div className="flex-1 max-w-md">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-muted-foreground">
              {xp} / {xpForNextLevel} XP
            </span>
            <span className="text-xs text-neon-cyan font-medium">
              {xpForNextLevel - xp} XP to Level {level + 1}
            </span>
          </div>
          <Progress value={progress} className="h-2 bg-secondary" />
        </div>

        {/* Rank Title */}
        <div className="hidden md:block text-sm text-muted-foreground">
          <span className="text-neon-cyan font-medium">Strategist</span>
        </div>
      </div>
    </div>
  )
}
