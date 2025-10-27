"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Shield, Zap, Brain, Lock, BarChart3, AlertTriangle } from "lucide-react"

export default function FeaturesPage() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Detection",
      description: "Advanced machine learning algorithms that learn and adapt to new fraud patterns in real-time.",
    },
    {
      icon: Zap,
      title: "Real-Time Analysis",
      description: "Instant transaction analysis with sub-millisecond response times for immediate fraud prevention.",
    },
    {
      icon: Lock,
      title: "Enterprise Security",
      description: "Military-grade encryption and compliance with GDPR, PCI-DSS, and SOC 2 standards.",
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Comprehensive dashboards with detailed insights into fraud patterns and transaction trends.",
    },
    {
      icon: AlertTriangle,
      title: "Smart Alerts",
      description: "Intelligent alerting system that minimizes false positives while catching real threats.",
    },
    {
      icon: Shield,
      title: "Multi-Layer Protection",
      description: "Defense-in-depth approach with behavioral analysis, pattern recognition, and anomaly detection.",
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Powerful Features for <span className="text-cyan-400">Fraud Prevention</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools and capabilities designed to detect, prevent, and analyze fraudulent transactions with
              precision.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={index}
                  className="p-6 rounded-lg border border-cyan-500/20 bg-card/50 hover:border-cyan-500/50 hover:bg-card/80 transition group"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center mb-4 group-hover:shadow-lg group-hover:shadow-cyan-500/50 transition">
                    <Icon size={24} className="text-black" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              )
            })}
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center">
            <h2 className="text-2xl font-bold text-foreground mb-4">Ready to protect your transactions?</h2>
            <a
              href="/contact"
              className="inline-block px-8 py-3 bg-cyan-500 text-black rounded-full font-semibold hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/50 transition"
            >
              Get Started Today
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
