"use client"

import { ArrowRight, Shield } from "lucide-react"
import { ThreeDHeroScene } from "./3d-hero-scene"

export function Hero() {
  const handleTryPrototype = () => {
    const contactSection = document.getElementById("contact")
    contactSection?.scrollIntoView({ behavior: "smooth" })
  }

  const handleLearnMore = () => {
    const featuresSection = document.getElementById("features")
    featuresSection?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <ThreeDHeroScene />

      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-background to-background pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="inline-block mb-6 px-4 py-2 bg-card border border-cyan-500/30 rounded-full hover:border-cyan-500/60 transition">
          <span className="text-cyan-400 text-sm font-semibold flex items-center gap-2">
            <Shield size={16} />
            AI-Powered Fraud Detection
          </span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-balance leading-tight">
          Decoding Deception,
          <br />
          <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
            One Transaction at a Time
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
          An AI-powered lab to detect and analyze fake digital money transactions, protecting financial systems from
          fraud and deception with advanced machine learning.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button
            onClick={handleTryPrototype}
            className="px-8 py-3 bg-cyan-500 text-black rounded-full font-semibold hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/50 transition flex items-center justify-center gap-2 group"
          >
            Try Prototype
            <ArrowRight size={20} className="group-hover:translate-x-1 transition" />
          </button>
          <button
            onClick={handleLearnMore}
            className="px-8 py-3 bg-card border border-cyan-500/30 text-foreground rounded-full font-semibold hover:bg-card/80 hover:border-cyan-500/60 transition"
          >
            Learn More
          </button>
        </div>

        {/* Animated dashboard preview */}
        <div className="relative mt-16 animate-float">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-cyan-500/20 rounded-2xl blur-3xl" />
          <div className="relative bg-card border border-cyan-500/20 rounded-2xl p-8 backdrop-blur-sm">
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-cyan-400">Live Fraud Detection</h3>
                <div className="flex gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm text-green-400">Active</span>
                </div>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg p-4 border border-cyan-500/30">
                  <div className="text-2xl font-bold text-cyan-400">99.8%</div>
                  <div className="text-xs text-muted-foreground mt-1">Detection Rate</div>
                </div>
                <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-lg p-4 border border-blue-500/30">
                  <div className="text-2xl font-bold text-blue-400">2.3ms</div>
                  <div className="text-xs text-muted-foreground mt-1">Avg Response</div>
                </div>
                <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg p-4 border border-cyan-500/30">
                  <div className="text-2xl font-bold text-cyan-400">$2.4M</div>
                  <div className="text-xs text-muted-foreground mt-1">Fraud Prevented</div>
                </div>
              </div>

              {/* Recent Transactions */}
              <div className="space-y-2">
                <div className="text-sm font-semibold text-foreground">Recent Transactions</div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm p-2 bg-background/50 rounded border border-cyan-500/10">
                    <span className="text-muted-foreground">Transaction #4521</span>
                    <span className="text-green-400">✓ Approved</span>
                  </div>
                  <div className="flex items-center justify-between text-sm p-2 bg-background/50 rounded border border-red-500/10">
                    <span className="text-muted-foreground">Transaction #4520</span>
                    <span className="text-red-400">✗ Blocked</span>
                  </div>
                  <div className="flex items-center justify-between text-sm p-2 bg-background/50 rounded border border-yellow-500/10">
                    <span className="text-muted-foreground">Transaction #4519</span>
                    <span className="text-yellow-400">⚠ Flagged</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
