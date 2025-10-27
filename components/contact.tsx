"use client"

import type React from "react"

import { Mail, Github, Linkedin, Send, Shield } from "lucide-react"
import { useState } from "react"

export function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Form submitted:", formData)
    setSubmitted(true)
    setFormData({ name: "", email: "", message: "" })
    setTimeout(() => setSubmitted(false), 3000)
  }

  const handleGithubClick = () => {
    window.open("https://github.com", "_blank")
  }

  const handleLinkedinClick = () => {
    window.open("https://linkedin.com", "_blank")
  }

  const handleLaunchPrototype = () => {
    alert("Prototype launching... This would connect to your fraud detection dashboard!")
  }

  return (
    <section
      id="contact"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-card/5 to-background"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Get In Touch</h2>
          <p className="text-lg text-muted-foreground">Have questions? We'd love to hear from you</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="p-8 bg-card border border-cyan-500/20 rounded-xl hover:border-cyan-500/40 transition">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 bg-background border border-cyan-500/20 rounded-lg focus:border-cyan-500 focus:outline-none transition text-foreground"
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 bg-background border border-cyan-500/20 rounded-lg focus:border-cyan-500 focus:outline-none transition text-foreground"
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2 bg-background border border-cyan-500/20 rounded-lg focus:border-cyan-500 focus:outline-none transition text-foreground h-32 resize-none"
                  placeholder="Your message..."
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full px-6 py-3 bg-cyan-500 text-black rounded-lg font-semibold hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/50 transition flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Send Message
              </button>
              {submitted && <p className="text-center text-cyan-400 text-sm">Message sent successfully! 🎉</p>}
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="p-6 bg-card border border-cyan-500/20 rounded-xl hover:border-cyan-500/40 transition">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg flex items-center justify-center">
                  <Mail className="text-cyan-400" size={24} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-semibold">hello@tdlab.ai</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-card border border-cyan-500/20 rounded-xl hover:border-cyan-500/40 transition">
              <p className="text-sm text-muted-foreground mb-4">Follow us on social media</p>
              <div className="flex gap-4">
                <button
                  onClick={handleGithubClick}
                  className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg flex items-center justify-center hover:from-cyan-500/40 hover:to-blue-500/40 transition"
                >
                  <Github className="text-cyan-400" size={24} />
                </button>
                <button
                  onClick={handleLinkedinClick}
                  className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg flex items-center justify-center hover:from-cyan-500/40 hover:to-blue-500/40 transition"
                >
                  <Linkedin className="text-cyan-400" size={24} />
                </button>
              </div>
            </div>

            <div className="p-6 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-xl hover:border-cyan-500/50 transition">
              <p className="text-sm font-semibold text-cyan-400 mb-2 flex items-center gap-2">
                <Shield size={16} />
                Ready to try?
              </p>
              <p className="text-muted-foreground mb-4">Access our prototype and see fraud detection in action</p>
              <button
                onClick={handleLaunchPrototype}
                className="w-full px-4 py-2 bg-cyan-500 text-black rounded-lg font-semibold hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/50 transition"
              >
                Launch Prototype
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
