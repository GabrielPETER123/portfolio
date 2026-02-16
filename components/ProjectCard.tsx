import { Repo } from "@/types/github";
import { Star, Code2, ExternalLink } from "lucide-react";
import { customProjectDetails, DEFAULT_DESCRIPTION } from "@/lib/project-data";

export default function ProjectCard({ repo }: { repo: Repo }) {
  const customData = customProjectDetails[repo.name];
  
  const displayDescription = customData?.description || repo.description || DEFAULT_DESCRIPTION;

  return (
    <a 
      href={repo.html_url} 
      target="_blank" 
      className="group p-6 rounded-2xl bg-white/5 border border-slate-200 dark:border-slate-800 hover:border-blue-500 transition-all duration-300 flex flex-col justify-between h-full hover:shadow-xl hover:-translate-y-1"
    >
      <div>
        <div className="flex justify-between items-center mb-4">
          <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
            <Code2 size={20} />
          </div>
          <div className="flex items-center gap-1 text-slate-500 text-xs">
            <Star size={14} className="group-hover:text-yellow-500 transition-colors" /> {repo.stargazers_count}
          </div>
        </div>
        
        <h3 className="font-bold text-xl mb-3 group-hover:text-blue-500 transition-colors capitalize">
          {repo.name.replace(/-/g, ' ')}
        </h3>
        
        <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
          {displayDescription}
        </p>
      </div>
      
      <div className="mt-6 flex items-center justify-between">
        <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-500 text-[10px] font-bold uppercase tracking-wider">
          {repo.language || "Stack Mixte"}
        </span>
        <ExternalLink size={16} className="text-slate-400 group-hover:text-blue-500 transition-colors" />
      </div>
    </a>
  );
}