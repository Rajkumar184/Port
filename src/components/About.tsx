import { User, Code2, Layers, Zap } from "lucide-react";

const highlights = [
  {
    icon: <Code2 size={20} className="text-indigo-400" />,
    label: "4+ Years",
    desc: "Professional Experience",
  },
  {
    icon: <Layers size={20} className="text-purple-400" />,
    label: "10+",
    desc: "Projects Delivered",
  },
  {
    icon: <Zap size={20} className="text-pink-400" />,
    label: "95%",
    desc: "UI Consistency Achieved",
  },
  {
    icon: <User size={20} className="text-cyan-400" />,
    label: "2",
    desc: "Companies",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <span className="h-px w-10 bg-indigo-500" />
          <span className="text-indigo-400 text-sm font-medium uppercase tracking-widest">
            About Me
          </span>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">
          Crafting Scalable{" "}
          <span className="gradient-text">Frontend Experiences</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-5 text-slate-400 leading-relaxed">
            <p>
              {" "}
              I&apos;m a{" "}
              <span className="text-white font-medium">
                {" "}
                Frontend Developer{" "}
              </span>{" "}
              based in Mumbai with 4+ years of experience building scalable,
              high-performance, and accessible web applications using modern
              frontend technologies.{" "}
            </p>
            <p>
              {" "}
              At{" "}
              <span className="text-indigo-400 font-medium">
                {" "}
                Enablistar{" "}
              </span>{" "}
              , I&apos;m developing reusable component systems and schema-driven
              frontend solutions focused on consistency, scalability, and
              developer experience for enterprise applications.{" "}
            </p>
            <p>
              Previously at{" "}
              <span className="text-indigo-400 font-medium">Nextyn</span>, I
              built SaaS platforms with rich data visualization, OAuth
              integration, and admin tooling that scaled to real enterprise
              needs.
            </p>
            <p>
              {" "}
              I care deeply about clean architecture, thoughtful user
              experiences, and writing maintainable code that scales efficiently
              across large applications.{" "}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="glass rounded-xl p-6 glow hover:bg-white/[0.07] transition-colors duration-200"
              >
                <div className="mb-3">{item.icon}</div>
                <div className="text-2xl font-bold text-white mb-1">
                  {item.label}
                </div>
                <div className="text-slate-500 text-sm">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
