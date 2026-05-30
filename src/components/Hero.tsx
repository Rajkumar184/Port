"use client";

import { useEffect, useState } from "react";
import { Mail, MapPin, ArrowDown } from "lucide-react";
import { personalInfo } from "@/lib/data";

const roles = [
  "Frontend Developer",
  "React.js Specialist",
  "TypeScript Enthusiast",
  "UI/UX Implementer",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (typing) {
      if (displayed.length < currentRole.length) {
        timeout = setTimeout(() => {
          setDisplayed(currentRole.slice(0, displayed.length + 1));
        }, 80);
      } else {
        timeout = setTimeout(() => setTyping(false), 1800);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => {
          setDisplayed(displayed.slice(0, -1));
        }, 40);
      } else {
        timeout = setTimeout(() => {
          setRoleIndex((i) => (i + 1) % roles.length);
          setTyping(true);
        }, 100);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIndex]);

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center relative overflow-hidden px-6"
    >
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full pt-24">
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-sm text-slate-400 mb-6">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          Available for opportunities
        </div>

        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-4">
          Hi, I&apos;m{" "}
          <span className="gradient-text">{personalInfo.name}</span>
        </h1>

        <div className="text-2xl md:text-3xl text-slate-400 font-medium mb-6 h-10">
          <span className="text-indigo-400">{displayed}</span>
          <span className="animate-pulse text-indigo-400">|</span>
        </div>

        <p className="text-slate-400 max-w-2xl text-lg leading-relaxed mb-8">
          {personalInfo.summary}
        </p>

        <div className="flex flex-wrap gap-4 text-sm text-slate-500 mb-10">
          <span className="flex items-center gap-1.5">
            <MapPin size={14} className="text-indigo-400" />
            {personalInfo.location}
          </span>
          <span className="flex items-center gap-1.5">
            <Mail size={14} className="text-indigo-400" />
            {personalInfo.email}
          </span>
        </div>

        <div className="flex flex-wrap gap-4 mb-12">
          <a
            href="#contact"
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-200 shadow-lg shadow-indigo-900/30"
          >
            Get In Touch
          </a>
          <a
            href="https://github.com/Rajkumar184"
            target="_blank"
            className="glass hover:bg-white/10 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-200"
          >
            Github Projects
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600 animate-bounce">
        <span className="text-xs">Scroll</span>
        <ArrowDown size={16} />
      </div>
    </section>
  );
}
