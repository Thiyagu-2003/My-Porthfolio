import React from 'react';
import { Github, Linkedin, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-50 dark:bg-[#07090E] border-t border-slate-200/80 dark:border-white/[0.06] py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* LEFT SECTION */}
          <div className="md:col-span-6">
            <a href="#home" className="inline-flex items-center gap-2.5 mb-3">
              <span className="w-2 h-2 rounded-full bg-sky-500" />
              <span className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                Thiyagu S
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider px-2 py-0.5 rounded-md bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/20">
                AWS Cloud Practitioner
              </span>
            </a>

            <p className="text-sm text-slate-600 dark:text-slate-400 mb-5 max-w-md leading-relaxed">
              DevOps Engineer &amp; AWS Certified Cloud Practitioner focused on CI/CD automation, Windows &amp; Linux servers, and cloud infrastructure.
            </p>

            <div className="flex items-center gap-3">
              <a
                href="https://www.linkedin.com/in/thiyagu-s-ai"
                target="_blank"
                rel="me noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
              >
                <Linkedin size={17} />
              </a>

              <a
                href="https://github.com/Thiyagu-2003"
                target="_blank"
                rel="me noopener noreferrer"
                aria-label="GitHub"
                className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
              >
                <Github size={17} />
              </a>

              <a
                href="https://wa.me/918015113607"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.945C.16 5.3 5.36.107 12.02.107c3.181 0 6.167 1.24 8.413 3.488a11.82 11.82 0 0 1 3.497 8.414c-.003 6.658-5.197 11.854-11.861 11.854a11.9 11.9 0 0 1-5.93-1.586L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.593 5.448.003 9.89-4.431 9.894-9.877.003-5.462-4.415-9.89-9.881-9.894-5.452-.003-9.89 4.428-9.894 9.881a9.82 9.82 0 0 0 1.588 5.396l-.999 3.648 3.9-.747zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.149-.173.198-.297.297-.495.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.209-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.626.711.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z" />
                </svg>
              </a>
            </div>
          </div>

          {/* NAVIGATION */}
          <div className="md:col-span-3">
            <h4 className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#home" className="text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 transition-colors">Home</a></li>
              <li><a href="#about" className="text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 transition-colors">About</a></li>
              <li><a href="#education" className="text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 transition-colors">Education</a></li>
              <li><a href="#skills" className="text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 transition-colors">Skills</a></li>
              <li><a href="#projects" className="text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 transition-colors">Projects</a></li>
              <li><a href="#contact" className="text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* CONTACT */}
          <div className="md:col-span-3">
            <h4 className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
              Contact
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>Chennai, India</li>
              <li>
                <a href="mailto:thiyaguscloud@gmail.com" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
                  thiyaguscloud@gmail.com
                </a>
              </li>
              <li className="tabular-nums">+91 8015113607</li>
            </ul>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="border-t border-slate-200/80 dark:border-slate-800/80 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 dark:text-slate-400 text-xs">
            © {currentYear} Thiyagu S. All rights reserved.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
          >
            Back to top
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
