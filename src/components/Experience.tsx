import { experiences, education } from "@/lib/data";
import { Briefcase, GraduationCap, CalendarDays, MapPin } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <span className="h-px w-10 bg-indigo-500" />
          <span className="text-indigo-400 text-sm font-medium uppercase tracking-widest">
            Experience
          </span>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">
          My Professional{" "}
          <span className="gradient-text">Journey</span>
        </h2>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center gap-2 text-slate-400 mb-6">
              <Briefcase size={18} className="text-indigo-400" />
              <span className="font-semibold text-white">Work Experience</span>
            </div>

            {experiences.map((exp, i) => (
              <div key={i} className="relative pl-6 border-l border-white/10">
                <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-indigo-500 ring-4 ring-[#0a0a0f]" />

                <div className="glass rounded-xl p-6 hover:bg-white/[0.07] transition-colors duration-200">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                    <div>
                      <h3 className="text-white font-semibold text-lg">
                        {exp.role}
                      </h3>
                      <span className="text-indigo-400 font-medium">
                        {exp.company}
                      </span>
                    </div>
                    <div className="text-right text-sm text-slate-500 space-y-1">
                      <div className="flex items-center gap-1.5 justify-end">
                        <CalendarDays size={12} />
                        {exp.period}
                      </div>
                      <div className="flex items-center gap-1.5 justify-end">
                        <MapPin size={12} />
                        {exp.location}
                      </div>
                    </div>
                  </div>

                  {/* Projects */}
                  {/* <div className="flex flex-wrap gap-2 mb-4">
                    {exp.projects.map((p) => (
                      <span
                        key={p}
                        className="text-xs bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-2.5 py-1 rounded-full"
                      >
                        {p}
                      </span>
                    ))}
                  </div> */}

                  <ul className="space-y-2">
                    {exp.highlights.map((h, j) => (
                      <li
                        key={j}
                        className="flex gap-2 text-slate-400 text-sm leading-relaxed"
                      >
                        <span className="text-indigo-400 mt-1 shrink-0">▸</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div>
            <div className="flex items-center gap-2 text-slate-400 mb-6">
              <GraduationCap size={18} className="text-purple-400" />
              <span className="font-semibold text-white">Education</span>
            </div>

            <div className="space-y-6">
              {education.map((edu, i) => (
                <div
                  key={i}
                  className="glass rounded-xl p-5 hover:bg-white/[0.07] transition-colors duration-200"
                >
                  <h4 className="text-white font-semibold text-sm leading-snug mb-1">
                    {edu.degree}
                  </h4>
                  <p className="text-indigo-400 text-sm font-medium mb-1">
                    {edu.institution}
                  </p>
                  {edu.university && (
                    <p className="text-slate-500 text-xs mb-2">
                      {edu.university}
                    </p>
                  )}
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <CalendarDays size={11} />
                    {edu.period}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
                    <MapPin size={11} />
                    {edu.location}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
