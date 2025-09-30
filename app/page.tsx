import { ChessboardScene } from "@/components/chessboard-scene";
import { PortalCards } from "@/components/portal-cards";
import { XPBar } from "@/components/xp-bar";
import { AchievementPopup } from "@/components/achievement-popup";
import { Button } from "@/components/ui/button";
import { Sparkles, Trophy, Zap } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/20" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(112,224,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(112,224,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px]" />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-border/50 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2">
            <Sparkles className="w-8 h-8 text-neon-cyan neon-glow" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink bg-clip-text text-transparent">
              SmartChess
            </h1>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link
            href="/play"
            className="text-muted-foreground hover:text-neon-cyan transition-colors"
          >
            Play
          </Link>
          <Link
            href="/learn"
            className="text-muted-foreground hover:text-neon-cyan transition-colors"
          >
            Learn
          </Link>
          <Link
            href="/compete"
            className="text-muted-foreground hover:text-neon-cyan transition-colors"
          >
            Compete
          </Link>
          <Link
            href="/rewards"
            className="text-muted-foreground hover:text-neon-cyan transition-colors"
          >
            Rewards
          </Link>
          <Link
            href="/dashboard"
            className="text-muted-foreground hover:text-neon-cyan transition-colors"
          >
            Dashboard
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button
              variant="ghost"
              className="text-foreground hover:text-neon-cyan"
            >
              Login
            </Button>
          </Link>
          <Link href="/register">
            <Button className="bg-gradient-to-r from-neon-cyan to-neon-purple hover:opacity-90 text-white border-0">
              Register
            </Button>
          </Link>
        </div>
      </header>

      {/* XP Bar */}
      <XPBar />

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-6 py-12">
        {/* Hero Section with 3D Chessboard */}
        <section className="text-center mb-16">
          <div className="mb-8">
            <h2 className="text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink bg-clip-text text-transparent leading-tight">
              Master Chess
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {
                "AI-powered learning, competitive tournaments, and real rewards await"
              }
            </p>
          </div>

          {/* 3D Chessboard */}
          <div className="relative h-[400px] md:h-[500px] mb-12">
            <ChessboardScene />
          </div>

          {/* Stats Row */}
          <div className="flex flex-wrap justify-center gap-8 mb-12">
            <div className="flex items-center gap-2 px-6 py-3 rounded-lg bg-card/50 border border-neon-cyan/30 backdrop-blur-sm">
              <Trophy className="w-5 h-5 text-neon-cyan" />
              <div className="text-left">
                <div className="text-2xl font-bold text-neon-cyan">50K+</div>
                <div className="text-xs text-muted-foreground">
                  Active Players
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 px-6 py-3 rounded-lg bg-card/50 border border-neon-purple/30 backdrop-blur-sm">
              <Zap className="w-5 h-5 text-neon-purple" />
              <div className="text-left">
                <div className="text-2xl font-bold text-neon-purple">1M+</div>
                <div className="text-xs text-muted-foreground">
                  Games Played
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 px-6 py-3 rounded-lg bg-card/50 border border-neon-pink/30 backdrop-blur-sm">
              <Sparkles className="w-5 h-5 text-neon-pink" />
              <div className="text-left">
                <div className="text-2xl font-bold text-neon-pink">$100K+</div>
                <div className="text-xs text-muted-foreground">
                  Rewards Paid
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Portal Cards */}
        <PortalCards />
      </main>

      {/* Achievement Popup */}
      <AchievementPopup />

      {/* Footer */}
      <footer className="relative z-10 mt-20 border-t border-border/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-neon-cyan" />
              <span className="text-sm text-muted-foreground">
                © 2025 SmartChess. All rights reserved.
              </span>
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a
                href="#about"
                className="hover:text-neon-cyan transition-colors"
              >
                About
              </a>
              <a href="#faq" className="hover:text-neon-cyan transition-colors">
                FAQ
              </a>
              <a
                href="#privacy"
                className="hover:text-neon-cyan transition-colors"
              >
                Privacy
              </a>
              <a
                href="#contact"
                className="hover:text-neon-cyan transition-colors"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
