import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="frontendsystems" className="py-24 px-6 bg-[#0d0d14]">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <span className="h-px w-10 bg-indigo-500" />
          <span className="text-indigo-400 text-sm font-medium uppercase tracking-widest">
            Frontend Systems & Platforms
          </span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">
          What I&apos;ve Worked On
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <div
              key={i}
              className="
        glass 
        rounded-2xl 
        p-6 
        group 
        hover:border-indigo-500/30
        hover:-translate-y-1
        transition-all 
        duration-300 
        glow
      "
            >
              <p className="text-slate-300 leading-7 mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="
              text-xs 
              text-indigo-300 
              bg-indigo-500/10 
              border 
              border-indigo-500/20 
              px-3 
              py-1.5 
              rounded-full
              hover:bg-indigo-500/20
              transition-colors
            "
                  >
                    {tag}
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
