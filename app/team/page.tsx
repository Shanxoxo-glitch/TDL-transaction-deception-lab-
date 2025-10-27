"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Github, Linkedin, Mail } from "lucide-react"

export default function TeamPage() {
  const team = [
    {
      name: "Debnil Pal",
      role: "Lead Developer",
      subtitle: "Cyber Security Practitioner",
      bio: "Expert in cybersecurity architecture and fraud detection systems with deep expertise in security protocols and threat analysis.",
      image: "/professional-developer.png",
    },
    {
      name: "Soumyabrata Chakraborty",
      role: "Lead Full Stack Developer",
      subtitle: "Full Stack Engineer",
      bio: "Full-stack engineer specializing in building scalable fraud detection platforms with expertise in both frontend and backend systems.",
      image: "/ml-engineer.jpg",
    },
    {
      name: "Shan Mukherjee",
      role: "Lead AI/ML Engineer",
      subtitle: "Machine Learning Specialist",
      bio: "Machine learning expert focused on anomaly detection algorithms and pattern recognition for financial fraud prevention.",
      image: "/security-expert.png",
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
              Meet Our <span className="text-cyan-400">Team</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              World-class experts in cybersecurity, machine learning, and full-stack development working together to
              combat fraud.
            </p>
          </div>

          {/* Team Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="rounded-lg border border-cyan-500/20 bg-card/50 overflow-hidden hover:border-cyan-500/50 transition group"
              >
                <div className="aspect-square overflow-hidden bg-gradient-to-br from-cyan-500/20 to-blue-500/20">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-foreground">{member.name}</h3>
                  <p className="text-cyan-400 text-sm font-medium mb-1">{member.role}</p>
                  <p className="text-cyan-300/70 text-xs font-medium mb-3">{member.subtitle}</p>
                  <p className="text-muted-foreground text-sm mb-6">{member.bio}</p>
                  <div className="flex gap-3">
                    <button className="p-2 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 transition" title="LinkedIn">
                      <Linkedin size={16} className="text-cyan-400" />
                    </button>
                    <button className="p-2 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 transition" title="GitHub">
                      <Github size={16} className="text-cyan-400" />
                    </button>
                    <button className="p-2 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 transition" title="Email">
                      <Mail size={16} className="text-cyan-400" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Team Stats */}
          <div className="mt-20 grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-lg border border-cyan-500/20 bg-card/30">
              <div className="text-3xl font-bold text-cyan-400 mb-2">3+</div>
              <p className="text-muted-foreground">Expert Team Members</p>
            </div>
            <div className="text-center p-6 rounded-lg border border-cyan-500/20 bg-card/30">
              <div className="text-3xl font-bold text-cyan-400 mb-2">20+</div>
              <p className="text-muted-foreground">Years Combined Experience</p>
            </div>
            <div className="text-center p-6 rounded-lg border border-cyan-500/20 bg-card/30">
              <div className="text-3xl font-bold text-cyan-400 mb-2">100%</div>
              <p className="text-muted-foreground">Dedicated to Security</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
