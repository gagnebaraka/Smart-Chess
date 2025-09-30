"use client"

import { Button } from "@/components/ui/button"
import { Sparkles, Bell, Settings, User } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function DashboardHeader() {
  const pathname = usePathname()

  return (
    <header className="relative z-10 border-b border-border/50 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Sparkles className="w-8 h-8 text-neon-cyan neon-glow" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink bg-clip-text text-transparent">
              SmartChess
            </h1>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link
              href="/dashboard"
              className={`transition-colors ${
                pathname === "/dashboard" ? "text-neon-cyan" : "text-muted-foreground hover:text-neon-cyan"
              }`}
            >
              Dashboard
            </Link>
            <Link
              href="/play"
              className={`transition-colors ${
                pathname === "/play" ? "text-neon-cyan" : "text-muted-foreground hover:text-neon-cyan"
              }`}
            >
              Play
            </Link>
            <Link
              href="/learn"
              className={`transition-colors ${
                pathname === "/learn" ? "text-neon-cyan" : "text-muted-foreground hover:text-neon-cyan"
              }`}
            >
              Learn
            </Link>
            <Link
              href="/compete"
              className={`transition-colors ${
                pathname === "/compete" ? "text-neon-cyan" : "text-muted-foreground hover:text-neon-cyan"
              }`}
            >
              Compete
            </Link>
            <Link
              href="/rewards"
              className={`transition-colors ${
                pathname === "/rewards" ? "text-neon-cyan" : "text-muted-foreground hover:text-neon-cyan"
              }`}
            >
              Rewards
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-neon-cyan">
              <Bell className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-neon-cyan">
              <Settings className="w-5 h-5" />
            </Button>
            <Link href="/profile">
              <Button
                variant="ghost"
                size="icon"
                className={`${
                  pathname === "/profile"
                    ? "text-neon-cyan bg-neon-cyan/10"
                    : "text-muted-foreground hover:text-neon-cyan"
                }`}
              >
                <User className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* XP Bar */}
      <div className="container mx-auto px-6 pb-3">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-neon-purple/20 to-neon-pink/20 border border-neon-purple/30">
            <Sparkles className="w-4 h-4 text-neon-purple" />
            <span className="text-sm font-bold text-foreground">Level 3</span>
          </div>
          <div className="flex-1 max-w-md">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-muted-foreground">650 / 1000 XP</span>
              <span className="text-xs text-neon-cyan font-medium">350 XP to Level 4</span>
            </div>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-neon-cyan to-neon-purple w-[65%]" />
            </div>
          </div>
          <div className="hidden md:block text-sm text-muted-foreground">
            <span className="text-neon-cyan font-medium">Strategist</span>
          </div>
        </div>
      </div>
    </header>
  )
}
