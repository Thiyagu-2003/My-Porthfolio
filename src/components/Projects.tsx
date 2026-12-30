import React, { useEffect, useState } from 'react';
import { X, ExternalLink } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import ProjectCard from './ProjectCard';
import { projects, ProjectType } from '../data/projects';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import ScrambleText from './ScrambleText';

type FilterId = 'all' | 'aws' | 'python';

const FILTERS: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'aws', label: 'AWS & Cloud' },
  { id: 'python', label: 'Python & Full-Stack' },
];

const Projects: React.FC = () => {
  const headingAnimation = useScrollAnimation();
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectType | null>(null);

  useEffect(() => {
    if (!selectedProject) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const filteredProjects = projects.filter((project) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'aws') {
      return project.technologies.some((t) =>
        ['Amazon S3', 'CloudFront', 'Route 53', 'AWS'].includes(t)
      );
    }
    return project.technologies.some((t) => ['Python', 'Django'].includes(t));
  });

  return (
    <section
      id="projects"
      className="py-24 scroll-mt-20 bg-slate-50 dark:bg-[#07090E] border-t border-slate-200/70 dark:border-white/[0.06]"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        <div
          ref={headingAnimation.ref}
          className={`mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 scroll-animate ${
            headingAnimation.isVisible ? 'visible' : ''
          }`}
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-sky-700 dark:text-sky-400 font-semibold block mb-2">
              <ScrambleText text="04 // Work" trigger={headingAnimation.isVisible} durationMs={500} />
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-3 text-slate-900 dark:text-white">
              Featured Projects
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-base sm:text-lg">
              Selected cloud deployments, automation tools, and full-stack applications.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const isActive = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActiveFilter(f.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950 shadow-sm'
                      : 'bg-white dark:bg-white/[0.04] text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-white/[0.08] hover:border-sky-500/40'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="animate-fade-in-up h-full"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <ProjectCard project={project} onSelect={setSelectedProject} />
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="surface-card max-w-xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 bg-slate-100 dark:bg-slate-800">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-3 right-3 p-2 rounded-xl bg-slate-900/75 text-white hover:bg-slate-900 border border-white/15 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <h3 id="project-modal-title" className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                {selectedProject.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                {selectedProject.description}
              </p>

              <div className="mb-6">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                  Technologies Used
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="font-mono text-xs px-2.5 py-1 rounded-md bg-slate-100 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-white/[0.08]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-200/80 dark:border-white/[0.08]">
                {selectedProject.demo && (
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-950 font-semibold text-sm transition-colors"
                  >
                    <ExternalLink size={16} />
                    Open Project
                  </a>
                )}
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 dark:border-white/[0.12] bg-white dark:bg-white/[0.04] hover:bg-slate-50 dark:hover:bg-white/[0.08] text-slate-800 dark:text-slate-200 font-semibold text-sm transition-colors"
                  >
                    <GitHubIcon size={16} />
                    Source Code
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
