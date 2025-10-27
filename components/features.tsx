"use client"

import { Zap, TrendingUp, Eye, Lock, BarChart3, Shield } from "lucide-react"

export function Features() {
  const features = [
    {
      icon: Eye,
      title: "Anomaly Detection",
      description: "Identify unusual transaction patterns in real-time using advanced ML algorithms",
    },
    {
      icon: TrendingUp,
      title: "Transaction Pattern Analysis",
      description: "Deep learning analysis of behavioral patterns and transaction flows",
    },
    {
      icon: Zap,
      title: "Real vs. Synthetic Data",
      description: "Generate and analyze synthetic fraud scenarios for testing",
    },
    {
      icon: BarChart3,
      title: "Dashboard Visualization",
      description: "Comprehensive analytics and real-time reporting interface",
    },
    {
      icon: Lock,
      title: "Data Security",
      description: "Enterprise-grade encryption and compliance standards",
    },
    {
      icon: Shield,
      title: "Fraud Prevention",
      description: "Proactive threat detection and automated mitigation",
    },
  ]

  return (
    <section
      id="features"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-card/5 to-background"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Powerful Features</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to detect and prevent fraud
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group p-8 bg-card border border-cyan-500/20 rounded-xl hover:border-cyan-500/40 transition hover:bg-card/80 hover:shadow-lg hover:shadow-cyan-500/20"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg flex items-center justify-center mb-6 group-hover:from-cyan-500/40 group-hover:to-blue-500/40 transition">
                  <Icon className="text-cyan-400" size={28} />
                </div>
                <h3 className="font-semibold text-lg mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
