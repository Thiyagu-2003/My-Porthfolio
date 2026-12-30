import React, { useState } from 'react';
import { Github, Linkedin, Mail, Download, ExternalLink, MapPin, Award, Briefcase, GraduationCap, ChevronDown } from 'lucide-react';
import { useScrollAnimation, useTimelineProgress } from '../hooks/useScrollAnimation';
import ScrambleText from './ScrambleText';
import TimelineTrack from './TimelineTrack';

const About: React.FC = () => {
  const headingAnimation = useScrollAnimation();
  const leftColumnAnimation = useScrollAnimation();
  const rightColumnAnimation = useScrollAnimation({ threshold: 0.1 });
  const experienceTimeline = useTimelineProgress();
  const [expandedJobs, setExpandedJobs] = useState<Record<number, boolean>>({ 0: true });

  const toggleJobSummary = (index: number) => {
    setExpandedJobs((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const experience = [
    {
      title: 'DevOps Engineer',
      company: 'Unipro Tech Solutions · Full-time',
      period: 'Mar 2026 – Present',
      location: 'Chennai, Tamil Nadu, India · On-site',
      isCurrent: true,
      logo: '/unipro-logo.png',
      logoBg: 'bg-white p-1.5',
      description:
        'Managing Windows Server environments, configuring and maintaining IIS (Internet Information Services) web hosting, building and automating CI/CD pipelines with Jenkins, managing build artifacts and repositories with Sonatype Nexus, and supporting cloud infrastructure provisioning and system monitoring for reliable application deployments.',
    },
    {
      title: 'Cloud Engineer',
      company: 'Cultus Education & Technology Services · Internship',
      period: 'Aug 2025 – Nov 2025',
      location: 'Chennai, Tamil Nadu, India · Hybrid',
      isCurrent: false,
      logo: '/cultus-logo.png',
      logoBg: 'bg-[#043d74]',
      description:
        'Completed the AWS re/Start cloud training program focused on AWS core services, Linux, networking fundamentals, and Python. Collaborated with a team to design and deploy scalable cloud-based solutions. Deployed and hosted a website using Amazon S3 and EC2 instances configured with Apache (httpd) and Nginx web servers. Gained hands-on experience with EC2, S3, IAM, and RDS, along with infrastructure setup, monitoring, and automation best practices.',
    },
  ];

  return (
    <section id="about" className="py-24 scroll-mt-20 relative overflow-x-clip bg-white dark:bg-[#0B0E14] border-t border-slate-200/70 dark:border-white/[0.06]">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Heading */}
        <div
          ref={headingAnimation.ref}
          className={`mb-14 scroll-animate ${headingAnimation.isVisible ? 'visible' : ''}`}
        >
          <span className="font-mono text-xs uppercase tracking-widest text-sky-700 dark:text-sky-400 font-semibold block mb-2">
            <ScrambleText text="01 // About" trigger={headingAnimation.isVisible} durationMs={500} />
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-3 text-slate-900 dark:text-white">
            About Me
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-base sm:text-lg">
            DevOps Engineer &amp; AWS Certified Cloud Practitioner building reliable, automated cloud infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT COLUMN */}
          <div
            ref={leftColumnAnimation.ref}
            className={`lg:col-span-5 flex flex-col gap-6 scroll-animate-left ${
              leftColumnAnimation.isVisible ? 'visible' : ''
            }`}
          >
            {/* Profile & Resume Bento Card */}
            <div className="surface-card overflow-hidden group flex flex-col">
              <div className="relative w-full aspect-[11/10] sm:aspect-[4/3] lg:aspect-auto lg:h-[340px] overflow-hidden bg-slate-200 dark:bg-slate-800 border-b border-slate-200/80 dark:border-white/[0.08]">
                <img
                  src="/thiyagu-s-devops-engineer.webp"
                  alt="Thiyagu S — DevOps Engineer and AWS Certified Cloud Practitioner"
                  width={928}
                  height={1120}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-[50%_14%] dark:brightness-95 dark:contrast-[1.03] transition-transform duration-500 group-hover:scale-105"
                />
                <div className="hidden dark:block absolute inset-0 shadow-[inset_0_0_28px_rgba(17,22,34,0.55)] pointer-events-none" />
              </div>

              <div className="p-6 sm:p-8 pt-3 sm:pt-4 flex flex-col items-center text-center">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                  Thiyagu S
                </h3>
                <p className="font-mono text-xs uppercase tracking-wider text-sky-700 dark:text-sky-400 font-medium mb-3">
                  DevOps Engineer • AWS Certified
                </p>

                {/* Quick Context Pills */}
                <div className="flex flex-wrap justify-center gap-2 mb-5">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/80">
                    <MapPin size={12} className="text-sky-600 dark:text-sky-400" />
                    Chennai, India
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/80">
                    <Award size={12} className="text-sky-600 dark:text-sky-400" />
                    AWS CCP
                  </span>
                </div>

                {/* Social Icons */}
                <div className="flex justify-center gap-3 mb-6">
                  <a
                    href="https://github.com/Thiyagu-2003"
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label="GitHub Profile"
                    className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-500/10 border border-slate-200/80 dark:border-slate-700/80 transition-all duration-200"
                  >
                    <Github size={19} />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/thiyagu-s-ai"
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label="LinkedIn Profile"
                    className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-500/10 border border-slate-200/80 dark:border-slate-700/80 transition-all duration-200"
                  >
                    <Linkedin size={19} />
                  </a>

                  <a
                    href="https://wa.me/918015113607"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-500/10 border border-slate-200/80 dark:border-slate-700/80 transition-all duration-200"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="19"
                      height="19"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.945C.16 5.3 5.36.107 12.02.107c3.181 0 6.167 1.24 8.413 3.488a11.82 11.82 0 0 1 3.497 8.414c-.003 6.658-5.197 11.854-11.861 11.854a11.9 11.9 0 0 1-5.93-1.586L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.593 5.448.003 9.89-4.431 9.894-9.877.003-5.462-4.415-9.89-9.881-9.894-5.452-.003-9.89 4.428-9.894 9.881a9.82 9.82 0 0 0 1.588 5.396l-.999 3.648 3.9-.747zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.149-.173.198-.297.297-.495.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.209-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.626.711.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z" />
                    </svg>
                  </a>

                  <a
                    href="mailto:thiyaguscloud@gmail.com"
                    aria-label="Send Email"
                    className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-500/10 border border-slate-200/80 dark:border-slate-700/80 transition-all duration-200"
                  >
                    <Mail size={19} />
                  </a>
                </div>

                <div className="w-full pt-5 border-t border-slate-200/80 dark:border-slate-800/80">
                  <div className="flex items-center gap-2.5">
                    <a
                      href="/resume.pdf"
                      download="Thiyagu_S_Resume.pdf"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-950 font-semibold text-sm shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                    >
                      <Download size={16} />
                      Download Resume
                    </a>
                    <a
                      href="/resume.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Preview Resume PDF"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800/80 dark:hover:bg-slate-700/80 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/80 font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                    >
                      <ExternalLink size={15} />
                      View
                    </a>
                  </div>
                  <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400 mt-2.5">
                    PDF • Updated Feb 2026
                  </p>
                </div>
              </div>
            </div>

            {/* Education Quick Card */}
            <div className="surface-card p-6">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="p-2 rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400">
                  <GraduationCap size={18} />
                </div>
                <h4 className="font-bold text-slate-900 dark:text-white">Education</h4>
              </div>
              <div>
                <p className="font-semibold text-slate-900 dark:text-slate-100">
                  BCA (Bachelor of Computer Applications)
                </p>
                <p className="text-sm text-sky-700 dark:text-sky-400 font-medium mt-0.5">
                  University of Madras • 2025
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                  Dharmamurthi Rao Bahadur Calavala Cunnan Chetty Hindu College
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div
            ref={rightColumnAnimation.ref}
            className={`lg:col-span-7 flex flex-col gap-6 scroll-animate-right ${
              rightColumnAnimation.isVisible ? 'visible' : ''
            }`}
          >
            {/* Professional Summary */}
            <div className="surface-card p-6 sm:p-8">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                Professional Summary
              </h3>
              <div className="space-y-4 text-slate-600 dark:text-slate-300 leading-relaxed max-w-[65ch]">
                <p>
                  I&apos;m a DevOps Engineer at Unipro Tech Solutions and an AWS Certified Cloud Practitioner with hands-on experience in cloud infrastructure, Linux administration, and automation. Across my full-time role and AWS re/Start internship, I&apos;ve provisioned and managed environments using EC2, S3, VPC, IAM, RDS, and Lambda.
                </p>
                <p>
                  I focus on automating deployments with Jenkins CI/CD pipelines, managing artifacts with Sonatype Nexus, administering Windows Server and IIS environments, and maintaining secure, observable cloud systems using Terraform, Python, PowerShell, and Linux.
                </p>
              </div>
            </div>

            {/* Work Experience */}
            <div className="surface-card p-6 sm:p-8">
              <div className="flex items-center gap-2.5 mb-6">
                <div className="p-2 rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400">
                  <Briefcase size={18} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Work Experience
                </h3>
              </div>

              <div ref={experienceTimeline.ref} className="relative pl-7 space-y-6">
                <TimelineTrack progress={experienceTimeline.progress} variant="experience" />
                {experience.map((job, index) => {
                  const isActiveNode = experienceTimeline.progress >= (index === 0 ? 0.05 : 0.45);
                  return (
                    <div
                      key={index}
                      style={{ transitionDelay: `${150 + index * 140}ms` }}
                      className={`timeline-tile group relative rounded-xl p-3.5 border transition-all duration-300 ${
                        isActiveNode
                          ? job.isCurrent
                            ? 'opacity-100 border-emerald-500/20 bg-emerald-500/[0.03] dark:border-emerald-400/20 dark:bg-emerald-500/[0.04]'
                            : 'opacity-100 border-sky-500/20 bg-sky-500/[0.025] dark:border-sky-400/20 dark:bg-sky-500/[0.03]'
                          : 'opacity-65 border-transparent hover:border-slate-200/80 dark:hover:border-white/[0.08] hover:bg-slate-50/70 dark:hover:bg-white/[0.025]'
                      }`}
                    >
                      <span
                        style={{ transitionDelay: `${180 + index * 140}ms` }}
                        className={`timeline-dot absolute -left-7 top-5 w-3 h-3 rounded-full ring-4 ring-white dark:ring-[#111622] transition-all duration-300 group-hover:scale-125 ${
                          isActiveNode
                            ? job.isCurrent
                              ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.65)]'
                              : 'bg-sky-500 shadow-[0_0_10px_rgba(14,165,233,0.6)]'
                            : 'bg-slate-300 dark:bg-slate-700'
                        }`}
                      >
                        {job.isCurrent && isActiveNode && (
                          <span className="absolute -inset-1 rounded-full bg-emerald-500/40 animate-ping" />
                        )}
                      </span>
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`w-11 h-11 rounded-xl overflow-hidden border border-slate-200/80 dark:border-white/[0.1] shadow-sm flex-shrink-0 flex items-center justify-center ${job.logoBg}`}
                      >
                        <img
                          src={job.logo}
                          alt={job.company}
                          className="w-full h-full object-contain"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-slate-900 dark:text-white text-base">
                              {job.title}
                            </h4>
                            {job.isCurrent && (
                              <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                                Present
                              </span>
                            )}
                          </div>
                          <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-slate-100 dark:bg-white/[0.05] text-slate-600 dark:text-slate-300">
                            {job.period}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-sky-700 dark:text-sky-400">
                          {job.company}
                        </p>
                        {job.location && (
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            {job.location}
                          </p>
                        )}
                      </div>
                    </div>
                    {job.description && (
                      <div className="mt-3">
                        <button
                          type="button"
                          onClick={() => toggleJobSummary(index)}
                          aria-expanded={!!expandedJobs[index]}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-400 hover:text-sky-800 dark:hover:text-sky-300 transition-colors"
                        >
                          <span>{expandedJobs[index] ? 'Hide summary' : 'Show summary'}</span>
                          <ChevronDown
                            size={14}
                            className={`transition-transform duration-200 ${
                              expandedJobs[index] ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {expandedJobs[index] && (
                          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-[65ch] mt-2.5 animate-fade-in">
                            {job.description}
                          </p>
                        )}
                      </div>
                    )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
