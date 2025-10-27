"use client"

import { Brain, BarChart3, Database, Shield } from "lucide-react"

export function Solution() {
  const steps = [
    {
      icon: Database,
      title: "Data Collection",
      description: "Aggregate real and synthetic transaction data",
    },
    {
      icon: Brain,
      title: "AI Analysis",
      description: "Machine learning models identify fraud patterns",
    },
    {
      icon: BarChart3,
      title: "Pattern Recognition",
      description: "Detect anomalies and suspicious behaviors",
    },
    {
      icon: Shield,
      title: "Protection",
      description: "Real-time alerts and fraud prevention",
    },
  ]

  return (
    <section id="solution" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Our Approach</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            How TDL analyzes, simulates, and detects fake transactions using AI and analytics
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div key={index} className="relative">
                <div className="p-6 bg-card border border-accent/10 rounded-xl hover:border-accent/30 transition h-full">
                  <div className="absolute -top-4 -left-4 w-8 h-8 bg-accent text-accent-foreground rounded-full flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                  <Icon className="text-accent mb-4" size={32} />
                  <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-sm">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-accent/50 to-transparent" />
                )}
              </div>
            )
          })}
        </div>

        {/* Data Flow Visualization */}
        <div className="mt-16 p-8 bg-card border border-accent/20 rounded-2xl">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-accent/30 to-primary/30 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <Database className="text-accent" size={32} />
              </div>
              <p className="font-semibold">Transaction Data</p>
              <p className="text-sm text-muted-foreground mt-2">Real & Synthetic</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-primary/30 to-accent/30 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <Brain className="text-primary" size={32} />
              </div>
              <p className="font-semibold">AI Processing</p>
              <p className="text-sm text-muted-foreground mt-2">ML Models</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-accent/30 to-primary/30 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <Shield className="text-accent" size={32} />
              </div>
              <p className="font-semibold">Fraud Detection</p>
              <p className="text-sm text-muted-foreground mt-2">Real-time Alerts</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
