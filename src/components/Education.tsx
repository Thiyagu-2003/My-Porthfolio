import React from 'react';
import { ExternalLink, Award } from 'lucide-react';
import { useScrollAnimation, useTimelineProgress } from '../hooks/useScrollAnimation';
import ScrambleText from './ScrambleText';
import TimelineTrack from './TimelineTrack';

const Education: React.FC = () => {
  const headingAnimation = useScrollAnimation();
  const leftColumnAnimation = useScrollAnimation();
  const rightColumnAnimation = useScrollAnimation();
  const educationTimeline = useTimelineProgress();

  const education = [
    {
      degree: 'AWS re/Start Cloud Computing Program',
      institution: 'Cultus Education & Technology Service',
      year: 'Jul 2025 – Nov 2025',
      college: 'Sponsored by TNSDC & Naan Mudhalvan',
      focus: 'AWS Cloud, Linux, Python, MySQL, Networking, and Security',
      achievements: [
        'Completed 12-week intensive AWS re/Start program',
        'Hands-on experience in cloud fundamentals and troubleshooting',
        'Developed practical skills in Linux, Python scripting, and AWS services',
      ],
    },
    {
      degree: 'BCA (Bachelor of Computer Applications)',
      institution: 'University of Madras',
      year: '2022 – 2025',
      college: 'Dharmamurthi Rao Bahadur Calavala Cunnan Chetty Hindu College',
      focus: 'Computer Applications & IT',
      achievements: [
        'First Class with Distinction',
        'Project Leader',
        'Final Year Project: Python GUI Based Voice Assistant',
      ],
    },
  ];

  const certifications = [
    {
      name: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      year: '2025',
      credentialId: '6af4ce09-0416-4ce9-a818-cf09739b5990',
      link: 'https://www.credly.com/badges/6af4ce09-0416-4ce9-a818-cf09739b5990/public_url',
      badge: '/aws-certified-cloud-practitioner.png',
    },
    {
      name: 'AWS re/Start Graduate',
      issuer: 'Amazon Web Services',
      year: '2025',
      credentialId: '8ca6f86f-663d-4308-9940-0e4c4661f07a',
      link: 'https://www.credly.com/badges/8ca6f86f-663d-4308-9940-0e4c4661f07a/',
      badge: '/aws-re-start-graduate.png',
    },
    {
      name: 'LFS101: Introduction to Linux',
      issuer: 'The Linux Foundation',
      year: '2026',
      credentialId: '75ea92cc-1a07-4a10-a291-3758a0589de7',
      link: 'https://www.credly.com/earner/earned/badge/75ea92cc-1a07-4a10-a291-3758a0589de7',
      badge: '/linux-bage.png',
    },
  ];

  return (
    <section id="education" className="py-24 scroll-mt-20 bg-slate-50 dark:bg-[#07090E] border-t border-slate-200/70 dark:border-white/[0.06]">
      <div className="container mx-auto px-4 max-w-6xl">
        <div
          ref={headingAnimation.ref}
          className={`mb-14 scroll-animate ${headingAnimation.isVisible ? 'visible' : ''}`}
        >
          <span className="font-mono text-xs uppercase tracking-widest text-sky-700 dark:text-sky-400 font-semibold block mb-2">
            <ScrambleText text="02 // Credentials" trigger={headingAnimation.isVisible} durationMs={550} />
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-3 text-slate-900 dark:text-white">
            Education &amp; Certifications
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-base sm:text-lg">
            Academic foundation and industry-recognized certifications in AWS Cloud and Linux.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT SIDE — ACADEMIC */}
          <div
            ref={leftColumnAnimation.ref}
            className={`lg:col-span-7 scroll-animate-left ${
              leftColumnAnimation.isVisible ? 'visible' : ''
            }`}
          >
            <div className="surface-card p-6 sm:p-8">
              <h3 className="text-xl font-bold mb-8 text-slate-900 dark:text-white">
                Academic &amp; Training
              </h3>

              <div ref={educationTimeline.ref} className="relative pl-7 space-y-6">
                <TimelineTrack progress={educationTimeline.progress} variant="education" />
                {education.map((edu, index) => {
                  const isActiveNode = educationTimeline.progress >= (index === 0 ? 0.05 : 0.45);
                  return (
                    <div
                      key={index}
                      style={{ transitionDelay: `${150 + index * 140}ms` }}
                      className={`timeline-tile group relative rounded-xl p-3.5 border transition-all duration-300 ${
                        isActiveNode
                          ? 'opacity-100 border-sky-500/20 bg-sky-500/[0.025] dark:border-sky-400/20 dark:bg-sky-500/[0.03]'
                          : 'opacity-65 border-transparent hover:border-slate-200/80 dark:hover:border-white/[0.08] hover:bg-slate-50/70 dark:hover:bg-white/[0.025]'
                      }`}
                    >
                      <span
                        style={{ transitionDelay: `${180 + index * 140}ms` }}
                        className={`timeline-dot absolute -left-7 top-5 w-3 h-3 rounded-full ring-4 ring-white dark:ring-[#111622] transition-all duration-300 group-hover:scale-125 ${
                          isActiveNode
                            ? 'bg-sky-500 shadow-[0_0_10px_rgba(14,165,233,0.6)]'
                            : 'bg-slate-300 dark:bg-slate-700'
                        }`}
                      />

                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                        {edu.degree}
                      </h4>
                      <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 tabular-nums">
                        {edu.year}
                      </span>
                    </div>

                    <p className="text-sm font-semibold text-sky-700 dark:text-sky-400">
                      {edu.institution}
                    </p>

                    {edu.college && (
                      <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">
                        {edu.college}
                      </p>
                    )}

                    {edu.focus && (
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 mb-3">
                        <span className="font-semibold text-slate-800 dark:text-slate-200">Focus:</span>{' '}
                        {edu.focus}
                      </p>
                    )}

                    <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-400">
                      {edu.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-sky-500/70 flex-shrink-0" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE — CERTIFICATIONS */}
          <div
            ref={rightColumnAnimation.ref}
            className={`lg:col-span-5 scroll-animate-right ${
              rightColumnAnimation.isVisible ? 'visible' : ''
            }`}
          >
            <div className="surface-card p-6 sm:p-8">
              <div className="flex items-center gap-2.5 mb-6">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500">
                  <Award size={18} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Certifications
                </h3>
              </div>

              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-xl bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.06] hover:border-sky-500/40 dark:hover:border-sky-400/40 transition-colors duration-200"
                  >
                    <div className="flex items-start gap-4">
                      <img
                        src={cert.badge}
                        alt={cert.name}
                        width={64}
                        height={64}
                        loading="lazy"
                        decoding="async"
                        className="w-16 h-16 object-contain rounded-lg bg-white dark:bg-slate-900 p-1.5 border border-slate-200/70 dark:border-slate-700/70 flex-shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white leading-snug">
                          {cert.name}
                        </h4>
                        <p className="text-xs font-medium text-sky-700 dark:text-sky-400 mt-0.5">
                          {cert.issuer} • <span className="tabular-nums">{cert.year}</span>
                        </p>
                        <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400 mt-1.5 truncate">
                          ID: {cert.credentialId}
                        </p>
                        <a
                          href={cert.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-sky-600 dark:hover:text-sky-400 mt-2.5 transition-colors"
                        >
                          <ExternalLink size={13} />
                          Verify on Credly
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
