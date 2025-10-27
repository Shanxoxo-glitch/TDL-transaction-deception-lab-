"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CheckCircle } from "lucide-react"

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-24 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              About <span className="text-cyan-400">Transaction Deception Lab</span>
            </h1>
            <p className="text-lg text-muted-foreground">Decoding Deception, One Transaction at a Time</p>
          </div>

          {/* Mission Section */}
          <div className="mb-12 p-8 rounded-lg border border-cyan-500/20 bg-card/50">
            <h2 className="text-2xl font-bold text-foreground mb-4">Our Mission</h2>
            <p className="text-muted-foreground mb-4">
              Transaction Deception Lab is dedicated to revolutionizing fraud detection through advanced artificial
              intelligence and machine learning. We believe that every financial institution deserves access to
              cutting-edge fraud prevention technology that is both powerful and accessible.
            </p>
            <p className="text-muted-foreground">
              Our mission is to protect businesses and consumers from fraudulent transactions by providing intelligent,
              real-time detection systems that adapt and evolve with emerging threats.
            </p>
          </div>

          {/* Vision Section */}
          <div className="mb-12 p-8 rounded-lg border border-cyan-500/20 bg-card/50">
            <h2 className="text-2xl font-bold text-foreground mb-4">Our Vision</h2>
            <p className="text-muted-foreground mb-4">
              We envision a world where fraud is detected and prevented before it happens. By combining advanced AI,
              behavioral analysis, and pattern recognition, we're building the next generation of fraud prevention
              systems.
            </p>
            <p className="text-muted-foreground">
              Our vision extends beyond technology—we're committed to creating a safer digital economy for everyone.
            </p>
          </div>

          {/* Values Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">Our Values</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { title: "Security First", desc: "We prioritize the security and privacy of every transaction." },
                { title: "Innovation", desc: "Constantly pushing boundaries with cutting-edge AI technology." },
                { title: "Transparency", desc: "Clear communication about how our systems work and why." },
                { title: "Reliability", desc: "Enterprise-grade systems you can depend on 24/7." },
              ].map((value, index) => (
                <div key={index} className="flex gap-4">
                  <CheckCircle className="text-cyan-400 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{value.title}</h3>
                    <p className="text-muted-foreground text-sm">{value.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <h2 className="text-2xl font-bold text-foreground mb-4">Join Us in Fighting Fraud</h2>
            <a
              href="/contact"
              className="inline-block px-8 py-3 bg-cyan-500 text-black rounded-full font-semibold hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/50 transition"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
