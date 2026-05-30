import { personalInfo } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 px-6 text-center text-slate-600 text-sm">
      <p>
        Built with{" "}
        <span className="text-indigo-400">Next.js</span> &{" "}
        <span className="text-indigo-400">Tailwind CSS</span> by{" "}
        <span className="text-slate-400 font-medium">{personalInfo.name}</span>
      </p>
      <p className="mt-1">© {new Date().getFullYear()} All rights reserved.</p>
    </footer>
  );
}
