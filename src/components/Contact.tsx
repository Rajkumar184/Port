import { personalInfo } from "@/lib/data";
import { Mail, MapPin, LinkIcon } from "lucide-react";

const contactItems = [
  {
    icon: <Mail size={20} className="text-indigo-400" />,
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
  },
  {
    icon: <LinkIcon size={20} className="text-cyan-400" />,
    label: "LinkedIn",
    value: "rajkumar-mali-224a181b1",
    href: personalInfo.linkedin,
  },
  {
    icon: <MapPin size={20} className="text-pink-400" />,
    label: "Location",
    value: personalInfo.location,
    href: null,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="h-px w-10 bg-indigo-500" />
          <span className="text-indigo-400 text-sm font-medium uppercase tracking-widest">
            Contact
          </span>
          <span className="h-px w-10 bg-indigo-500" />
        </div>

        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
          {" "}
          Let&apos;s Work <span className="gradient-text"> Together </span>{" "}
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto mb-12 leading-8 text-lg">
          {" "}
          I&apos;m currently open to frontend engineering opportunities,
          freelance collaborations, and exciting product-focused projects.
          Whether you have an idea, a role, or simply want to connect — my inbox
          is always open.{" "}
        </p>

        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          {contactItems.map((item) => (
            <div key={item.label}>
              {item.href ? (
                <a
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="glass rounded-xl p-5 flex items-center gap-4 hover:bg-white/[0.07] hover:border-indigo-500/30 transition-all duration-200 text-left group"
                >
                  <div className="shrink-0">{item.icon}</div>
                  <div>
                    <div className="text-xs text-slate-500 mb-0.5">
                      {item.label}
                    </div>
                    <div className="text-white text-sm font-medium group-hover:text-indigo-300 transition-colors">
                      {item.value}
                    </div>
                  </div>
                </a>
              ) : (
                <div className="glass rounded-xl p-5 flex items-center gap-4 text-left">
                  <div className="shrink-0">{item.icon}</div>
                  <div>
                    <div className="text-xs text-slate-500 mb-0.5">
                      {item.label}
                    </div>
                    <div className="text-white text-sm font-medium">
                      {item.value}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <a
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${personalInfo.email}`}
          target="_blank"
          rel="noopener noreferrer"
          className="
    inline-flex items-center gap-2
    bg-indigo-600 hover:bg-indigo-500
    text-white font-semibold
    px-8 py-3.5 rounded-lg
    transition-all duration-300
    shadow-lg shadow-indigo-900/40
    hover:shadow-indigo-600/30
    hover:-translate-y-0.5
  "
        >
          <Mail size={18} />
          Say Hello
        </a>
      </div>
    </section>
  );
}
