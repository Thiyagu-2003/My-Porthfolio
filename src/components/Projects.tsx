import React from 'react';
import ProjectCard from './ProjectCard';
import { projects } from '../data/projects';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Projects: React.FC = () => {
  const headingAnimation = useScrollAnimation();

  return (
    <section
      id="projects"
      className="py-24 scroll-mt-20 bg-slate-50 dark:bg-[#07090E] border-t border-slate-200/70 dark:border-white/[0.06]"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        <div
          ref={headingAnimation.ref}
          className={`mb-14 scroll-animate ${headingAnimation.isVisible ? 'visible' : ''}`}
        >
          <span className="font-mono text-xs uppercase tracking-widest text-sky-600 dark:text-sky-400 font-semibold block mb-2">
            04 // Work
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-3 text-slate-900 dark:text-white">
            Featured Projects
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-base sm:text-lg">
            Selected cloud deployments, automation tools, and full-stack applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="animate-fade-in-up h-full"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
