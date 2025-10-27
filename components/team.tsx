"use client"

export function Team() {
  const team = [
    { name: "Alex Chen", role: "Lead AI Engineer", initials: "AC" },
    { name: "Sarah Johnson", role: "Security Researcher", initials: "SJ" },
    { name: "Marcus Williams", role: "Full Stack Developer", initials: "MW" },
    { name: "Emma Davis", role: "Data Scientist", initials: "ED" },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-card/5 to-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Meet the Innovators Behind TDL</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A team of experts dedicated to fraud detection and financial security
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div key={index} className="text-center group">
              <div className="w-24 h-24 bg-gradient-to-br from-accent/30 to-primary/30 rounded-full mx-auto mb-4 flex items-center justify-center group-hover:from-accent/50 group-hover:to-primary/50 transition">
                <span className="text-2xl font-bold text-accent">{member.initials}</span>
              </div>
              <h3 className="font-semibold text-lg">{member.name}</h3>
              <p className="text-muted-foreground text-sm mt-1">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
