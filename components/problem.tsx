"use client"

import { AlertTriangle, TrendingDown, Lock, Zap } from "lucide-react"

export function Problem() {
  const problems = [
    {
      icon: AlertTriangle,
      title: "Rising Fraud Threats",
      description: "Fake transactions threaten trust in digital financial systems",
    },
    {
      icon: TrendingDown,
      title: "Financial Losses",
      description: "Billions lost annually to sophisticated fraud schemes",
    },
    {
      icon: Lock,
      title: "Detection Gaps",
      description: "Traditional systems miss complex, evolving fraud patterns",
    },
    {
      icon: Zap,
      title: "Speed Matters",
      description: "Real-time detection is critical for preventing losses",
    },
  ]

  return (
    <section
      id="problem"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-card/5 to-background"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">The Problem It Solves</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            How fake transactions threaten trust in digital systems
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => {
            const Icon = problem.icon
            return (
              <div
                key={index}
                className="group p-6 bg-card border border-accent/10 rounded-xl hover:border-accent/30 transition hover:bg-card/80 cursor-pointer"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-accent/20 to-primary/20 rounded-lg flex items-center justify-center mb-4 group-hover:from-accent/40 group-hover:to-primary/40 transition">
                  <Icon className="text-accent" size={24} />
                </div>
                <h3 className="font-semibold text-lg mb-2">{problem.title}</h3>
                <p className="text-muted-foreground text-sm">{problem.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
