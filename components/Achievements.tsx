"use client";

export default function Achievements() {
  const achievements = [
    "🏆 eSports Champion - CBIT College (2025)",
    "🥈 eSports Runner-Up - Vemana Institute of Technology (2024)",
    "🥈 eSports Runner-Up - Saptagiri College (2025)",
  ];

  return (
    <section id="achievements" className="section">
      <h2 className="text-5xl font-bold mb-12">
        Achievements
      </h2>

      <div className="space-y-4">
        {achievements.map((achievement, index) => (
          <div
            key={index}
            className="glass p-6 text-lg"
          >
            {achievement}
          </div>
        ))}
      </div>
    </section>
  );
}
