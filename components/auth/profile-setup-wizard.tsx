"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Progress } from "@/components/ui/progress"
import { User, Target, Sparkles } from "lucide-react"
import { useRouter } from "next/navigation"

const avatars = [
  { id: "1", emoji: "♔", name: "King" },
  { id: "2", emoji: "♕", name: "Queen" },
  { id: "3", emoji: "♖", name: "Rook" },
  { id: "4", emoji: "♗", name: "Bishop" },
  { id: "5", emoji: "♘", name: "Knight" },
  { id: "6", emoji: "♙", name: "Pawn" },
]

const skillLevels = [
  { id: "beginner", label: "Beginner", description: "Just learning the rules" },
  { id: "intermediate", label: "Intermediate", description: "Know basic strategies" },
  { id: "advanced", label: "Advanced", description: "Experienced player" },
  { id: "expert", label: "Expert", description: "Tournament level" },
]

const learningGoals = [
  { id: "improve", label: "Improve Rating", description: "Climb the leaderboard" },
  { id: "learn", label: "Learn Strategy", description: "Master chess tactics" },
  { id: "compete", label: "Compete", description: "Win tournaments" },
  { id: "fun", label: "Have Fun", description: "Casual play" },
]

export function ProfileSetupWizard() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [selectedAvatar, setSelectedAvatar] = useState("1")
  const [skillLevel, setSkillLevel] = useState("beginner")
  const [goal, setGoal] = useState("improve")

  const totalSteps = 3
  const progress = (step / totalSteps) * 100

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1)
    } else {
      // Complete setup
      router.push("/dashboard")
    }
  }

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-bold text-foreground">Setup Your Profile</h2>
          <span className="text-sm text-muted-foreground">
            Step {step} of {totalSteps}
          </span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <Card className="bg-card/50 border-border/50 backdrop-blur-md p-8">
        {/* Step 1: Choose Avatar */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 border border-neon-cyan/30 flex items-center justify-center">
                <User className="w-8 h-8 text-neon-cyan" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">Choose Your Avatar</h3>
              <p className="text-sm text-muted-foreground">Select a chess piece to represent you</p>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {avatars.map((avatar) => (
                <button
                  key={avatar.id}
                  onClick={() => setSelectedAvatar(avatar.id)}
                  className={`p-6 rounded-xl border-2 transition-all ${
                    selectedAvatar === avatar.id
                      ? "border-neon-cyan bg-neon-cyan/10"
                      : "border-border/50 hover:border-neon-cyan/50"
                  }`}
                >
                  <div className="text-5xl mb-2">{avatar.emoji}</div>
                  <div className="text-sm font-medium text-foreground">{avatar.name}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Skill Level */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-neon-purple/20 to-neon-pink/20 border border-neon-purple/30 flex items-center justify-center">
                <Target className="w-8 h-8 text-neon-purple" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">Your Chess Level</h3>
              <p className="text-sm text-muted-foreground">Help us personalize your experience</p>
            </div>

            <RadioGroup value={skillLevel} onValueChange={setSkillLevel} className="space-y-3">
              {skillLevels.map((level) => (
                <div
                  key={level.id}
                  className={`flex items-start gap-3 p-4 rounded-xl border-2 transition-all cursor-pointer ${
                    skillLevel === level.id
                      ? "border-neon-purple bg-neon-purple/10"
                      : "border-border/50 hover:border-neon-purple/50"
                  }`}
                  onClick={() => setSkillLevel(level.id)}
                >
                  <RadioGroupItem value={level.id} id={level.id} className="mt-1" />
                  <Label htmlFor={level.id} className="flex-1 cursor-pointer">
                    <div className="font-medium text-foreground">{level.label}</div>
                    <div className="text-sm text-muted-foreground">{level.description}</div>
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        )}

        {/* Step 3: Learning Goals */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-neon-pink/20 to-neon-orange/20 border border-neon-pink/30 flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-neon-pink" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">Your Goals</h3>
              <p className="text-sm text-muted-foreground">What do you want to achieve?</p>
            </div>

            <RadioGroup value={goal} onValueChange={setGoal} className="space-y-3">
              {learningGoals.map((goalOption) => (
                <div
                  key={goalOption.id}
                  className={`flex items-start gap-3 p-4 rounded-xl border-2 transition-all cursor-pointer ${
                    goal === goalOption.id
                      ? "border-neon-pink bg-neon-pink/10"
                      : "border-border/50 hover:border-neon-pink/50"
                  }`}
                  onClick={() => setGoal(goalOption.id)}
                >
                  <RadioGroupItem value={goalOption.id} id={goalOption.id} className="mt-1" />
                  <Label htmlFor={goalOption.id} className="flex-1 cursor-pointer">
                    <div className="font-medium text-foreground">{goalOption.label}</div>
                    <div className="text-sm text-muted-foreground">{goalOption.description}</div>
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-border/50">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={step === 1}
            className="border-border/50 bg-transparent"
          >
            Back
          </Button>
          <Button
            onClick={handleNext}
            className="bg-gradient-to-r from-neon-cyan to-neon-purple hover:opacity-90 text-white border-0"
          >
            {step === totalSteps ? "Complete Setup" : "Next"}
          </Button>
        </div>
      </Card>
    </div>
  )
}
