import { ProfileSetupWizard } from "@/components/auth/profile-setup-wizard"
import { Sparkles } from "lucide-react"
import Link from "next/link"

export default function ProfileSetupPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/20" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(112,224,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(112,224,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px]" />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-border/50 backdrop-blur-sm">
        <Link href="/" className="flex items-center gap-2">
          <Sparkles className="w-8 h-8 text-neon-cyan neon-glow" />
          <h1 className="text-2xl font-bold bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink bg-clip-text text-transparent">
            SmartChess
          </h1>
        </Link>
      </header>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-12">
        <ProfileSetupWizard />
      </div>
    </div>
  )
}
