import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { PuzzleBoard } from "@/components/learn/puzzle-board"
import { PuzzleInfo } from "@/components/learn/puzzle-info"
import { AIHints } from "@/components/learn/ai-hints"

export default function PuzzlePage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/20" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(112,224,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(112,224,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px]" />

      {/* Header */}
      <DashboardHeader />

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar */}
          <div className="space-y-6">
            <PuzzleInfo />
            <AIHints />
          </div>

          {/* Center - Puzzle Board */}
          <div className="lg:col-span-3">
            <PuzzleBoard />
          </div>
        </div>
      </main>
    </div>
  )
}
