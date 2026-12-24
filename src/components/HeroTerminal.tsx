import React, { useEffect, useRef, useState } from 'react';

interface TerminalEntry {
  cmd: string;
  out: string;
  accent?: 'sky' | 'amber' | 'emerald' | 'slate';
}

const DEFAULT_LINES: TerminalEntry[] = [
  { cmd: 'whoami', out: 'Thiyagu S • DevOps & AWS Cloud Engineer', accent: 'emerald' },
  { cmd: 'certs', out: 'AWS Cloud Practitioner • Linux (LFS101)', accent: 'amber' },
  { cmd: 'stack', out: 'AWS · Jenkins · Terraform · IIS · Windows · Linux', accent: 'sky' },
];

const COMMAND_LIST = [
  'help',
  'ls',
  'ls -la',
  'pwd',
  'whoami',
  'uname -a',
  'date',
  'certs',
  'skills',
  'projects',
  'about',
  'education',
  'contact',
  'resume',
  'history',
  'clear',
  'cat about.txt',
  'cat education.md',
  'cd about',
  'cd education',
  'cd skills',
  'cd projects',
  'cd contact',
  'cd ~',
];

const QUICK_COMMANDS = ['ls', 'whoami', 'certs', 'projects', 'contact'];

const HeroTerminal: React.FC = () => {
  const [lines, setLines] = useState<TerminalEntry[]>(DEFAULT_LINES);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [lines]);

  // Find matching suggestion for ghost text & Tab completion
  const trimmedLower = input.toLowerCase();
  const matches = trimmedLower
    ? COMMAND_LIST.filter((c) => c.startsWith(trimmedLower) && c !== trimmedLower)
    : [];
  const suggestion = matches.length > 0 ? matches[0] : '';

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const runCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    const lower = trimmed.toLowerCase();
    setCmdHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    if (lower === 'clear') {
      setLines([]);
      return;
    }

    if (lower === 'reset') {
      setLines(DEFAULT_LINES);
      return;
    }

    let entry: TerminalEntry;

    if (lower === 'ls') {
      entry = {
        cmd: trimmed,
        out: 'about.txt  education.md  skills/  projects/  contact.sh  resume.pdf',
        accent: 'sky',
      };
    } else if (lower === 'ls -la' || lower === 'ls -l') {
      entry = {
        cmd: trimmed,
        out: 'drwxr-xr-x thiyagu  skills/ projects/ | -rw-r--r-- about.txt resume.pdf',
        accent: 'sky',
      };
    } else if (lower === 'pwd') {
      entry = { cmd: trimmed, out: '/home/thiyagu/portfolio', accent: 'slate' };
    } else if (lower === 'whoami') {
      entry = {
        cmd: trimmed,
        out: 'thiyagu — DevOps Engineer @ Unipro Tech Solutions',
        accent: 'emerald',
      };
    } else if (lower === 'uname' || lower === 'uname -a') {
      entry = {
        cmd: trimmed,
        out: 'Linux aws-cloud 6.8.0-aws #1 SMP x86_64 GNU/Linux',
        accent: 'slate',
      };
    } else if (lower === 'date') {
      entry = { cmd: trimmed, out: new Date().toLocaleString(), accent: 'slate' };
    } else if (lower === 'certs') {
      entry = {
        cmd: trimmed,
        out: 'AWS Cloud Practitioner • AWS re/Start • Linux Foundation LFS101',
        accent: 'amber',
      };
    } else if (lower === 'cat about.txt') {
      entry = {
        cmd: trimmed,
        out: 'DevOps Engineer: Windows Server, IIS, Jenkins CI/CD, AWS, Terraform.',
        accent: 'slate',
      };
    } else if (lower === 'cat education.md') {
      entry = {
        cmd: trimmed,
        out: 'BCA (University of Madras, 2025) • AWS re/Start Graduate (2025)',
        accent: 'slate',
      };
    } else if (lower === 'history') {
      entry = {
        cmd: trimmed,
        out: cmdHistory.length > 0 ? cmdHistory.slice(-5).join(' · ') : '(no history yet)',
        accent: 'slate',
      };
    } else if (lower === 'resume') {
      entry = { cmd: trimmed, out: 'Opening /resume.pdf...', accent: 'emerald' };
      window.open('/resume.pdf', '_blank', 'noopener,noreferrer');
    } else if (lower.startsWith('echo ')) {
      entry = { cmd: trimmed, out: trimmed.slice(5), accent: 'slate' };
    } else if (lower === 'help') {
      entry = {
        cmd: trimmed,
        out: 'ls, pwd, whoami, cat, cd <section>, certs, resume, history, clear',
        accent: 'sky',
      };
    } else if (
      ['about', 'education', 'skills', 'projects', 'contact'].includes(lower) ||
      lower.startsWith('cd ')
    ) {
      const target = lower.startsWith('cd ') ? lower.slice(3).trim().replace('/', '') : lower;
      if (target === '~' || target === 'home' || target === '') {
        entry = { cmd: trimmed, out: 'cd /home/thiyagu/portfolio', accent: 'sky' };
        scrollToSection('home');
      } else if (['about', 'education', 'skills', 'projects', 'contact'].includes(target)) {
        entry = { cmd: trimmed, out: `Jumping to #${target}...`, accent: 'emerald' };
        scrollToSection(target);
      } else {
        entry = { cmd: trimmed, out: `cd: no such section: ${target}`, accent: 'amber' };
      }
    } else {
      entry = {
        cmd: trimmed,
        out: `bash: ${trimmed}: command not found (try "help" or Tab)`,
        accent: 'amber',
      };
    }

    setLines((prev) => [...prev.slice(-5), entry]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      if (matches.length === 1) {
        setInput(matches[0]);
      } else if (matches.length > 1) {
        // Complete longest common prefix or show candidates
        setInput(matches[0]);
        setLines((prev) => [
          ...prev.slice(-4),
          { cmd: input, out: matches.slice(0, 6).join('  '), accent: 'sky' },
        ]);
      }
    } else if (e.key === 'ArrowRight' && suggestion && inputRef.current?.selectionStart === input.length) {
      e.preventDefault();
      setInput(suggestion);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = historyIndex === -1 ? cmdHistory.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIdx);
      setInput(cmdHistory[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex === -1) return;
      if (historyIndex >= cmdHistory.length - 1) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        const nextIdx = historyIndex + 1;
        setHistoryIndex(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    }
  };

  const accentTextClass = (accent?: TerminalEntry['accent']) => {
    switch (accent) {
      case 'amber':
        return 'text-amber-700 dark:text-amber-400 font-medium';
      case 'emerald':
        return 'text-emerald-700 dark:text-emerald-400 font-medium';
      case 'sky':
        return 'text-sky-700 dark:text-sky-400 font-medium';
      default:
        return 'text-slate-900 dark:text-slate-100 font-medium';
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="relative rounded-2xl overflow-hidden border border-slate-200/90 dark:border-white/[0.12] bg-white/90 dark:bg-[#0D121D]/90 backdrop-blur-xl shadow-[0_24px_48px_-12px_rgba(15,23,42,0.18)] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_24px_48px_-12px_rgba(0,0,0,0.8)] cursor-text"
      style={{ transform: 'translateZ(24px)' }}
    >
      {/* Terminal Top Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-200/80 dark:border-white/[0.08] bg-slate-100/70 dark:bg-white/[0.03]">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
        </div>
        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
          thiyagu@aws-cloud:~
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-700 dark:text-emerald-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          bash
        </span>
      </div>

      {/* Terminal Body */}
      <div className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed">
        <div ref={bodyRef} className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
          {lines.length === 0 ? (
            <p className="text-slate-500 dark:text-slate-400 text-xs">
              Terminal cleared. Type &quot;help&quot; or press Tab.
            </p>
          ) : (
            lines.map((line, idx) => (
              <div key={idx} className="flex items-start gap-2 min-w-0">
                <span className="text-sky-700 dark:text-sky-400 font-semibold flex-shrink-0">$</span>
                <span className="text-slate-600 dark:text-slate-400 flex-shrink-0">{line.cmd}</span>
                <span className="text-slate-500 dark:text-slate-400 flex-shrink-0">→</span>
                <span className={`break-words ${accentTextClass(line.accent)}`}>{line.out}</span>
              </div>
            ))
          )}
        </div>

        {/* Interactive Prompt with Ghost Auto-Suggestion */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 pt-2.5 mt-2.5 border-t border-slate-200/60 dark:border-white/[0.06]"
        >
          <span className="text-emerald-700 dark:text-emerald-400 font-semibold flex-shrink-0">$</span>
          <div className="relative flex-1 min-w-0">
            {/* Ghost suggestion behind input (tappable on mobile) */}
            {suggestion && (
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  setInput(suggestion);
                  inputRef.current?.focus();
                }}
                className="absolute inset-0 flex items-center text-xs text-slate-400/70 dark:text-slate-500/70 whitespace-pre overflow-hidden cursor-pointer"
              >
                <span className="invisible">{input}</span>
                <span>{suggestion.slice(input.length)}</span>
              </div>
            )}
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="type ls, help, cd projects..."
              aria-label="Interactive Linux terminal command"
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="none"
              className="relative z-10 w-full bg-transparent text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none text-xs"
            />
          </div>
          {suggestion && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setInput(suggestion);
                inputRef.current?.focus();
              }}
              aria-label={`Autocomplete ${suggestion}`}
              className="flex-shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded bg-sky-500/15 hover:bg-sky-500/25 text-sky-700 dark:text-sky-300 border border-sky-500/30 active:scale-95 transition-all"
            >
              Tab ↹
            </button>
          )}
          {input.trim().length > 0 && (
            <button
              type="submit"
              onClick={(e) => e.stopPropagation()}
              aria-label="Run terminal command"
              className="flex-shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 active:scale-95 transition-all"
            >
              Run ↵
            </button>
          )}
        </form>

        {/* Quick Command Pills (dynamically shows matching autocomplete suggestions when typing) */}
        <div className="flex flex-wrap gap-1.5 pt-2.5">
          {(matches.length > 0 ? matches.slice(0, 5) : QUICK_COMMANDS).map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (matches.length > 0) {
                  setInput(cmd);
                  inputRef.current?.focus();
                } else {
                  runCommand(cmd);
                }
              }}
              className={`px-2 py-0.5 rounded-md text-[10px] border transition-colors active:scale-95 ${
                matches.length > 0
                  ? 'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/25 hover:bg-sky-500/20'
                  : 'bg-slate-100 dark:bg-white/[0.05] hover:bg-sky-500/15 text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 border-slate-200/80 dark:border-white/[0.08]'
              }`}
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroTerminal;
