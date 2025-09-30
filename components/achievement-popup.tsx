"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Trophy, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function AchievementPopup() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    // Simulate achievement unlock after 3 seconds
    const timer = setTimeout(() => {
      setShow(true)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  if (!show) return null

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5">
      <Card className="w-80 bg-gradient-to-br from-neon-purple/20 to-neon-pink/20 border-neon-purple/50 backdrop-blur-md shadow-2xl">
        <div className="p-4 flex items-start gap-3">
          {/* Icon */}
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-neon-purple to-neon-pink flex items-center justify-center flex-shrink-0 neon-glow">
            <Trophy className="w-6 h-6 text-white" />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h4 className="font-bold text-foreground">Achievement Unlocked!</h4>
                <p className="text-sm text-muted-foreground mt-1">{"First Victory - Won your first game"}</p>
                <p className="text-xs text-neon-cyan mt-2">+50 XP</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 text-muted-foreground hover:text-foreground"
                onClick={() => setShow(false)}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
