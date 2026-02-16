import { getRepos } from "@/lib/github";
import ProjectCard from "@/components/ProjectCard";
import { Github, Linkedin, Mail, Code, Layout, Database, Terminal } from "lucide-react";

export default async function Home() {
  const repos = await getRepos();

  const skills = [
    { name: "Backend", icon: <Database size={18}/>, items: ["Node.js", "SQLite", "MariaDB"] },
    { name: "Langages", icon: <Code size={18}/>, items: ["PHP", "JavaScript", "Python", "Golang", "C#"] },
    { name: "Outils", icon: <Terminal size={18}/>, items: ["Git", "Docker"] },
  ];

  return (
    <main className="max-w-6xl mx-auto px-6 py-16 md:py-24">
      
      {/* SECTION HERO / PRÉSENTATION */}
      <section className="mb-24 flex flex-col md:flex-row gap-12 items-center">
        <div className="flex-1">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            Gabriel <span className="text-blue-500 text-outline">PETER</span>
          </h1>
            <h2 className="text-xl md:text-2xl font-semibold text-slate-700 dark:text-slate-300 mb-4">
            Étudiant en Informatique (Web Dev et Game Dev)<br />
            Développeur Junior
            </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-2xl leading-relaxed">
            Dévellopeur Back-End et Game Developper, passionné par la gestion de donnée et d'algorithme
            Actuellement concentré sur la création d'un jeu de combat.
          </p>
          <div className="flex gap-4">
            <a href="https://github.com/GabrielPETER123" className="p-3 rounded-full bg-slate-200 dark:bg-slate-800 hover:text-blue-500 transition-colors"><Github size={20}/></a>
            <a href="https://www.linkedin.com/in/gabriel-peter-114a12326/" className="p-3 rounded-full bg-slate-200 dark:bg-slate-800 hover:text-blue-500 transition-colors"><Linkedin size={20}/></a>
            <a href="mailto:contact@gabriel-peter.fr" className="p-3 rounded-full bg-slate-200 dark:bg-slate-800 hover:text-blue-500 transition-colors"><Mail size={20}/></a>
          </div>
        </div>
        <div className="w-64 h-64 bg-gradient-to-tr from-blue-600 to-indigo-400 rounded-3xl rotate-3 flex items-center justify-center shadow-2xl">
           <span className="text-6xl">🚀</span>
        </div>
      </section>

      {/* SECTION COMPÉTENCES */}
      <section className="mb-32">
        <h2 className="text-2xl font-bold mb-10 flex items-center gap-3">
          <span className="w-8 h-[2px] bg-blue-500"></span> Compétences
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill) => (
            <div key={skill.name} className="p-6 rounded-2xl bg-slate-500/5 border border-slate-200 dark:border-slate-800">
              <div className="text-blue-500 mb-4">{skill.icon}</div>
              <h3 className="font-bold mb-3">{skill.name}</h3>
              <ul className="space-y-2">
                {skill.items.map(item => (
                  <li key={item} className="text-sm text-slate-500">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION PROJETS GITHUB */}
      <section>
        <div className="flex justify-between items-end mb-10">
          <h2 className="text-2xl font-bold flex items-center gap-3">
            <span className="w-8 h-[2px] bg-blue-500"></span> Projets Open Source
          </h2>
          <p className="text-sm text-slate-500 italic">Sync direct avec GitHub</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {repos.map((repo) => (
            <ProjectCard key={repo.id} repo={repo} />
          ))}
        </div>
      </section>

      <footer className="mt-32 pt-8 border-t border-slate-200 dark:border-slate-800 text-center text-slate-500 text-sm">
        © {new Date().getFullYear()} — Conçu avec Next.js & Tailwind
      </footer>
    </main>
  );
}