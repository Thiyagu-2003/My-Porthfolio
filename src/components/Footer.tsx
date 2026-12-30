import React from 'react';
import { ArrowUp } from 'lucide-react';
import { GitHubIcon, LinkedInIcon, DevToIcon, WhatsAppIcon, brandTileClasses } from './BrandIcons';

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
                className={`p-2 rounded-lg transition-all duration-200 hover:-translate-y-0.5 ${brandTileClasses.linkedin}`}
              >
                <LinkedInIcon size={17} />
              </a>

              <a
                href="https://github.com/Thiyagu-2003"
                target="_blank"
                rel="me noopener noreferrer"
                aria-label="GitHub"
                className={`p-2 rounded-lg transition-all duration-200 hover:-translate-y-0.5 ${brandTileClasses.github}`}
              >
                <GitHubIcon size={17} />
              </a>

              <a
                href="https://dev.to/thiyagu-2003"
                target="_blank"
                rel="me noopener noreferrer"
                aria-label="DEV.to"
                className={`p-2 rounded-lg transition-all duration-200 hover:-translate-y-0.5 ${brandTileClasses.devto}`}
              >
                <DevToIcon size={17} />
              </a>

              <a
                href="https://wa.me/918015113607"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className={`p-2 rounded-lg transition-all duration-200 hover:-translate-y-0.5 ${brandTileClasses.whatsapp}`}
              >
                <WhatsAppIcon size={17} />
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
