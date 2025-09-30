import { RegisterForm } from "@/components/auth/register-form"
import { Sparkles } from "lucide-react"
import Link from "next/link"

export default function RegisterPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background flex items-center justify-center">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/20" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(112,224,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(112,224,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px]" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-md px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center gap-2 mb-8">
          <Sparkles className="w-8 h-8 text-neon-cyan neon-glow" />
          <h1 className="text-2xl font-bold bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink bg-clip-text text-transparent">
            SmartChess
          </h1>
        </Link>

        {/* Register Form */}
        <RegisterForm />

        {/* Login Link */}
        <p className="text-center text-sm text-muted-foreground mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-neon-cyan hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  )
}
