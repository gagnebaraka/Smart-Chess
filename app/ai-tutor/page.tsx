import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { TutorChat } from "@/components/ai-tutor/tutor-chat"
import { LearningInsights } from "@/components/ai-tutor/learning-insights"
import { WeaknessAnalysis } from "@/components/ai-tutor/weakness-analysis"
import { RecommendedDrills } from "@/components/ai-tutor/recommended-drills"

export default function AITutorPage() {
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
        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">AI Chess Tutor</h1>
            <p className="text-muted-foreground">
              Your personal AI coach analyzing your games and guiding your improvement
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="lg:col-span-2">
              <TutorChat />
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <LearningInsights />
              <WeaknessAnalysis />
              <RecommendedDrills />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
