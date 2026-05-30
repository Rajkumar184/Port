import { skills } from "@/lib/data";

const categoryColors: Record<string, string> = {
  Languages:
    "from-indigo-500/20 to-indigo-500/5 border-indigo-500/30 text-indigo-300",
  "Frameworks & Libraries":
    "from-purple-500/20 to-purple-500/5 border-purple-500/30 text-purple-300",
  "Tools & Platforms":
    "from-cyan-500/20 to-cyan-500/5 border-cyan-500/30 text-cyan-300",
  Practices: "from-pink-500/20 to-pink-500/5 border-pink-500/30 text-pink-300",
};

const badgeColors: Record<string, string> = {
  Languages:
    "bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 hover:bg-indigo-500/20",
  "Frameworks & Libraries":
    "bg-purple-500/10 text-purple-300 border border-purple-500/20 hover:bg-purple-500/20",
  "Tools & Platforms":
    "bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 hover:bg-cyan-500/20",
  Practices:
    "bg-pink-500/10 text-pink-300 border border-pink-500/20 hover:bg-pink-500/20",
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-[#0d0d14]">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <span className="h-px w-10 bg-indigo-500" />
          <span className="text-indigo-400 text-sm font-medium uppercase tracking-widest">
            Skills
          </span>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">
          Technologies I <span className="gradient-text">Work With</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {Object.entries(skills).map(([category, items]) => (
            <div
              key={category}
              className={`glass rounded-2xl p-7 border border-white/10 
hover:border-indigo-500/30 
hover:-translate-y-1 
transition-all duration-300 
bg-gradient-to-br ${categoryColors[category]}`}
            >
              <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wide">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className={`text-xs font-medium px-3 py-1.5 rounded-full transition-colors duration-200 cursor-default ${badgeColors[category]}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
