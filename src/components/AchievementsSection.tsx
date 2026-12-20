import { Trophy } from "lucide-react";

const achievements = [
  {
    title: "NPTEL Java Programming: Elite Gold with 99% (Top 5%)",
    org: "Academic achievement",
  },
  {
    title: "GATEWAYS 2026",
    org: "Participated in a 24-hour international hackathon at CHRIST University, Bangalore, and built DevOps Copilot.",
  },
];

const AchievementsSection = () => (
  <section id="achievements" className="py-20">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 gradient-text">Achievements</h2>
      <p className="text-muted-foreground text-center mb-12">Competitions & events</p>

      <div className="flex flex-col sm:flex-row gap-6 justify-center max-w-4xl mx-auto">
        {achievements.map((a) => (
          <div key={a.title} className="bg-card border border-border rounded-xl p-6 card-glow flex-1 flex items-start gap-4">
            <div className="bg-primary/10 p-3 rounded-lg">
              <Trophy className="text-primary" size={24} />
            </div>
            <div>
              <h3 className="font-semibold mb-1">{a.title}</h3>
              <p className="text-sm text-muted-foreground">{a.org}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default AchievementsSection;
