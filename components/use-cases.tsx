"use client"

import { Building2, Zap, Users, Lightbulb } from "lucide-react"

export function UseCases() {
  const useCases = [
    {
      icon: Building2,
      title: "Banks",
      description: "Protect customer accounts and detect fraudulent transactions at scale",
    },
    {
      icon: Zap,
      title: "FinTechs",
      description: "Real-time fraud detection for payment platforms and digital wallets",
    },
    {
      icon: Users,
      title: "Cybersecurity Researchers",
      description: "Study fraud patterns and develop new detection methodologies",
    },
    {
      icon: Lightbulb,
      title: "Hackathon Demos",
      description: "Showcase AI capabilities in financial security innovation",
    },
  ]

  return (
    <section id="usecases" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Use Cases</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Trusted by organizations across the financial ecosystem
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {useCases.map((useCase, index) => {
            const Icon = useCase.icon
            return (
              <div
                key={index}
                className="p-8 bg-card border border-accent/10 rounded-xl hover:border-accent/30 transition group cursor-pointer"
              >
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-accent/20 to-primary/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:from-accent/40 group-hover:to-primary/40 transition">
                    <Icon className="text-accent" size={32} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl mb-2">{useCase.title}</h3>
                    <p className="text-muted-foreground">{useCase.description}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
