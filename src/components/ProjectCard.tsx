import React, { useState } from 'react';
import { ExternalLink, Eye, Code2 } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { ProjectType } from '../data/projects';

interface ProjectCardProps {
  project: ProjectType;
  onSelect?: (project: ProjectType) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  const [mouse, setMouse] = useState({ x: 0, y: 0, rx: 0, ry: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = -((y / rect.height) - 0.5) * 7;
    const ry = ((x / rect.width) - 0.5) * 7;
    setMouse({ x, y, rx, ry, active: true });
  };

  const handleMouseLeave = () => {
    setMouse((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
  };

  return (
    <div style={{ perspective: '1000px' }} className="h-full">
      <article
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${mouse.rx}deg) rotateY(${mouse.ry}deg)`,
          transformStyle: 'preserve-3d',
        }}
        className="relative surface-card overflow-hidden flex flex-col h-full group hover:border-sky-500/40 dark:hover:border-sky-400/40 transition-[transform,border-color,box-shadow] duration-200 ease-out hover:shadow-xl hover:shadow-slate-900/5 dark:hover:shadow-black/40"
      >
        {/* Cursor Spotlight Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
          style={{
            opacity: mouse.active ? 1 : 0,
            background: `radial-gradient(380px circle at ${mouse.x}px ${mouse.y}px, rgba(14, 165, 233, 0.12), transparent 65%)`,
          }}
        />

        {/* Image */}
        <div className="relative overflow-hidden h-52 bg-slate-100 dark:bg-slate-800">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent flex items-end justify-between p-4">
            <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md bg-slate-900/75 text-sky-300 border border-white/15 backdrop-blur-md">
              {project.category === 'advanced' ? 'AWS / Cloud' : project.technologies[0]}
            </span>
            <div className="flex gap-2 relative z-20">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} source code on GitHub`}
                  className="p-2 rounded-lg bg-slate-900/70 backdrop-blur-md border border-white/15 text-white hover:bg-sky-500 hover:border-sky-400 transition-colors duration-200"
                  title="View Code"
                >
                  <GitHubIcon size={16} className="!text-white" />
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} live demo`}
                  className="p-2 rounded-lg bg-slate-900/70 backdrop-blur-md border border-white/15 text-white hover:bg-sky-500 hover:border-sky-400 transition-colors duration-200"
                  title="Live Demo"
                >
                  <ExternalLink size={16} />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 flex flex-col flex-1 relative z-20">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5 line-clamp-3">
            {project.description}
          </p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.technologies.map((tech, index) => (
              <span
                key={index}
                className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-slate-100 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-white/[0.08]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Bottom-aligned CTA Row */}
          <div className="mt-auto pt-4 border-t border-slate-200/70 dark:border-white/[0.08] flex gap-2.5">
            {onSelect ? (
              <button
                type="button"
                onClick={() => onSelect(project)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-950 font-semibold text-xs sm:text-sm transition-all duration-200 active:scale-[0.98]"
              >
                <Eye size={15} />
                Details
              </button>
            ) : (
              project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-950 font-semibold text-xs sm:text-sm transition-all duration-200 active:scale-[0.98]"
                >
                  <Eye size={15} />
                  View Project
                </a>
              )
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/[0.12] bg-white dark:bg-white/[0.04] hover:bg-slate-50 dark:hover:bg-white/[0.08] text-slate-800 dark:text-slate-200 font-semibold text-xs sm:text-sm transition-all duration-200 active:scale-[0.98] ${
                  onSelect || project.demo ? 'flex-1' : 'w-full'
                }`}
              >
                <Code2 size={15} />
                Code
              </a>
            )}
          </div>
        </div>
      </article>
    </div>
  );
};

export default ProjectCard;
