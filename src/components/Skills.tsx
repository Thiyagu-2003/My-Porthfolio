import React, { useEffect, useRef, useState } from 'react';
import { skills } from '../data/skills';
import { Cloud, Server, Database, Code, Shield, Settings } from 'lucide-react';
import ScrambleText from './ScrambleText';

interface SkillCategoryCardProps {
  title: string;
  icon: React.ReactNode;
  items: { name: string; image: string }[];
  delayMs: number;
}

const SkillCategoryCard: React.FC<SkillCategoryCardProps> = ({ title, icon, items, delayMs }) => {
  const [spot, setSpot] = useState({ x: 0, y: 0, rx: 0, ry: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = -((y / rect.height) - 0.5) * 6;
    const ry = ((x / rect.width) - 0.5) * 6;
    setSpot({ x, y, rx, ry, active: true });
  };

  const handleMouseLeave = () => {
    setSpot((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
  };

  return (
    <div style={{ perspective: '1000px' }}>
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          animationDelay: `${delayMs}ms`,
          transform: `rotateX(${spot.rx}deg) rotateY(${spot.ry}deg)`,
          transformStyle: 'preserve-3d',
        }}
        className="relative overflow-hidden surface-card p-6 hover:border-sky-500/40 dark:hover:border-sky-400/40 transition-[transform,border-color,box-shadow] duration-200 ease-out animate-fade-in-up"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(320px circle at ${spot.x}px ${spot.y}px, rgba(14, 165, 233, 0.11), transparent 65%)`,
          }}
        />
        <div className="relative z-10 flex items-center gap-3 pb-4 mb-5 border-b border-slate-200/80 dark:border-slate-800/80">
          <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
            {icon}
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">{title}</h3>
        </div>

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {items.map((skill) => (
            <div
              key={skill.name}
              className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/[0.06] hover:border-sky-500/40 hover:bg-white dark:hover:bg-white/[0.06] transition-all duration-200 group"
            >
              <div className="w-9 h-9 rounded-lg overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/80 p-1 flex-shrink-0 flex items-center justify-center">
                <img
                  src={skill.image}
                  alt={skill.name}
                  width={36}
                  height={36}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200"
                />
              </div>
              <span className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 leading-tight">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Skills: React.FC = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const coreTechRef = useRef<HTMLDivElement>(null);
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            if (entry.target === headerRef.current) {
              setHeaderVisible(true);
            }
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    if (headerRef.current) observer.observe(headerRef.current);
    if (coreTechRef.current) observer.observe(coreTechRef.current);

    return () => observer.disconnect();
  }, []);

  const getCategoryIcon = (title: string) => {
    switch (title) {
      case 'AWS Core Services':
        return <Cloud className="w-5 h-5" />;
      case 'AWS Compute & Storage':
        return <Server className="w-5 h-5" />;
      case 'AWS Networking & Security':
        return <Shield className="w-5 h-5" />;
      case 'Infrastructure Tools':
        return <Settings className="w-5 h-5" />;
      case 'Programming & Scripting':
        return <Code className="w-5 h-5" />;
      case 'Operating Systems & Databases':
        return <Database className="w-5 h-5" />;
      default:
        return <Settings className="w-5 h-5" />;
    }
  };

  const coreGroups = [
    {
      title: 'AWS Core Services',
      icon: <Cloud className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
      items: ['AWS', 'EC2', 'S3', 'RDS', 'Lambda', 'VPC'],
    },
    {
      title: 'Development & CI/CD',
      icon: <Code className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
      items: ['Jenkins', 'Sonatype Nexus', 'Terraform', 'Python', 'PowerShell', 'AWS CLI'],
    },
    {
      title: 'Systems & Servers',
      icon: <Database className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
      items: ['Windows Server', 'IIS', 'Linux', 'MySQL', 'CloudWatch'],
    },
  ];

  return (
    <section
      id="skills"
      className="py-24 scroll-mt-20 bg-white dark:bg-[#0B0E14] border-t border-slate-200/70 dark:border-white/[0.06]"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Section Header */}
        <div ref={headerRef} className="mb-14 scroll-animate">
          <span className="font-mono text-xs uppercase tracking-widest text-sky-700 dark:text-sky-400 font-semibold block mb-2">
            <ScrambleText text="03 // Capabilities" trigger={headerVisible} durationMs={550} />
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-3 text-slate-900 dark:text-white">
            Technical Expertise
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-base sm:text-lg">
            Hands-on proficiency across AWS cloud services, infrastructure tooling, scripting, and operating systems.
          </p>
        </div>

        {/* Main Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {skills.map((category, categoryIndex) => (
            <SkillCategoryCard
              key={category.title}
              title={category.title}
              icon={getCategoryIcon(category.title)}
              items={category.items}
              delayMs={categoryIndex * 80}
            />
          ))}
        </div>

        {/* Core Technologies Summary */}
        <div ref={coreTechRef} className="surface-card p-6 sm:p-8 scroll-animate">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Core Technology Stack
            </h3>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              Daily-driver cloud &amp; systems toolkit
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {coreGroups.map((group) => (
              <div
                key={group.title}
                className="p-5 rounded-xl bg-slate-50/90 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.06]"
              >
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="p-2 rounded-lg bg-sky-500/10 border border-sky-500/20">
                    {group.icon}
                  </div>
                  <h4 className="font-semibold text-sm text-slate-900 dark:text-white">
                    {group.title}
                  </h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/80 hover:border-sky-500/50 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
