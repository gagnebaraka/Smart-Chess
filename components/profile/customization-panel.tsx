"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Palette } from "lucide-react"

const themes = [
  { id: "neon", name: "Neon", colors: ["#70e0ff", "#b967ff", "#ff1493"] },
  { id: "ocean", name: "Ocean", colors: ["#00d4ff", "#0099ff", "#0066cc"] },
  { id: "sunset", name: "Sunset", colors: ["#ff6b6b", "#ff8c42", "#ffd93d"] },
  { id: "forest", name: "Forest", colors: ["#6bcf7f", "#4caf50", "#2e7d32"] },
]

export function CustomizationPanel() {
  const [selectedTheme, setSelectedTheme] = useState("neon")

  return (
    <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-6">
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Palette className="w-5 h-5 text-neon-cyan" />
          <h3 className="text-lg font-bold text-foreground">Theme</h3>
        </div>

        <div className="space-y-2">
          {themes.map((theme) => (
            <button
              key={theme.id}
              onClick={() => setSelectedTheme(theme.id)}
              className={`w-full p-3 rounded-lg border-2 transition-all ${
                selectedTheme === theme.id
                  ? "border-neon-cyan bg-neon-cyan/10"
                  : "border-border/50 hover:border-neon-cyan/50"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">{theme.name}</span>
                <div className="flex gap-1">
                  {theme.colors.map((color, index) => (
                    <div
                      key={index}
                      className="w-6 h-6 rounded-full border border-border"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>

        <Button className="w-full bg-gradient-to-r from-neon-cyan to-neon-purple hover:opacity-90 text-white border-0">
          Apply Theme
        </Button>
      </div>
    </Card>
  )
}
