"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Gamepad2, BookOpen, Trophy, Gift, ArrowRight } from "lucide-react";
import Link from "next/link";

const portals = [
  {
    id: "play",
    title: "Play",
    description: "Quick matches, AI opponents, and custom games",
    icon: Gamepad2,
    color: "neon-cyan",
    gradient: "from-neon-cyan/20 to-neon-cyan/5",
    borderColor: "border-neon-cyan/30",
    href: "/play",
  },
  {
    id: "learn",
    title: "Learn",
    description: "AI tutor, puzzles, and interactive tutorials",
    icon: BookOpen,
    color: "neon-purple",
    gradient: "from-neon-purple/20 to-neon-purple/5",
    borderColor: "border-neon-purple/30",
    href: "/learn",
  },
  {
    id: "compete",
    title: "Compete",
    description: "Tournaments, leaderboards, and challenges",
    icon: Trophy,
    color: "neon-pink",
    gradient: "from-neon-pink/20 to-neon-pink/5",
    borderColor: "border-neon-pink/30",
    href: "/compete",
  },
  {
    id: "rewards",
    title: "Rewards",
    description: "Earn badges, unlock cosmetics, win real money",
    icon: Gift,
    color: "neon-orange",
    gradient: "from-neon-orange/20 to-neon-orange/5",
    borderColor: "border-neon-orange/30",
    href: "/rewards",
  },
];

export function PortalCards() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {portals.map((portal) => {
        const Icon = portal.icon;
        return (
          <Link key={portal.id} href={portal.href}>
            <Card
              className={`group relative overflow-hidden bg-gradient-to-br ${portal.gradient} border ${portal.borderColor} backdrop-blur-sm hover:scale-105 transition-all duration-300 cursor-pointer h-full`}
            >
              <div className="p-6 space-y-4">
                {/* Icon */}
                <div
                  className={`w-16 h-16 rounded-xl bg-gradient-to-br ${portal.gradient} border ${portal.borderColor} flex items-center justify-center group-hover:scale-110 transition-transform`}
                >
                  <Icon className={`w-8 h-8 text-${portal.color}`} />
                </div>

                {/* Content */}
                <div className="space-y-2">
                  <h3 className={`text-2xl font-bold text-${portal.color}`}>
                    {portal.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {portal.description}
                  </p>
                </div>

                {/* Button */}
                <Button
                  variant="ghost"
                  className={`w-full justify-between text-${portal.color} hover:bg-${portal.color}/10 group-hover:translate-x-1 transition-transform`}
                >
                  <span>Enter Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>

              {/* Glow effect on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${portal.gradient} opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`}
              />
            </Card>
          </Link>
        );
      })}
    </section>
  );
}
