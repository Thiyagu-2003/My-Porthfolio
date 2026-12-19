import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Cloud, Terminal, Server, Layers } from 'lucide-react';

const Hero: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const fullText = 'AWS Cloud Practitioner';

  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + fullText[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, 75);
      return () => clearTimeout(timeout);
    } else {
      setIsTypingComplete(true);
    }
  }, [currentIndex, fullText]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      const container = canvas.parentElement;
      if (container) {
        canvas.width = container.clientWidth;
        canvas.height = container.clientHeight;
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const particles: {
      x: number;
      y: number;
      size: number;
      vx: number;
      vy: number;
      alpha: number;
    }[] = [];

    const particleCount = Math.min(42, Math.floor(window.innerWidth / 32));

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 1,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        alpha: Math.random() * 0.45 + 0.15,
      });
    }

    let animationId = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x > canvas.width) p.x = 0;
        if (p.x < 0) p.x = canvas.width;
        if (p.y > canvas.height) p.y = 0;
        if (p.y < 0) p.y = canvas.height;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(14, 165, 233, ${p.alpha})`;
        ctx.fill();

        const maxDistance = window.innerWidth < 768 ? 90 : 135;
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[j].x - p.x;
          const dy = particles[j].y - p.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            const opacity = (1 - distance / maxDistance) * 0.16;
            ctx.strokeStyle = `rgba(14, 165, 233, ${opacity})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      });

      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: -normY * 14,
      y: normX * 14,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pt-28 pb-20 bg-grid-pattern"
    >
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

      {/* Subtle Ambient Radial Spotlights + 3D Geometric Accents */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
        style={{ perspective: '1000px' }}
      >
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[46rem] h-[28rem] rounded-full bg-sky-500/10 dark:bg-sky-500/15 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[28rem] h-[20rem] rounded-full bg-amber-500/5 dark:bg-amber-500/10 blur-3xl" />

        {/* 3D Floating Glass Cube - Left */}
        <div
          className="hidden lg:block absolute top-[20%] left-[8%] w-16 h-16 rounded-2xl border border-sky-500/30 dark:border-sky-400/30 bg-gradient-to-br from-white/60 to-sky-100/25 dark:from-white/[0.07] dark:to-sky-500/[0.05] backdrop-blur-sm shadow-xl shadow-sky-500/10 animate-cube-drift transition-transform duration-200 ease-out"
          style={{
            transformStyle: 'preserve-3d',
            marginLeft: `${tilt.y * 1.2}px`,
            marginTop: `${-tilt.x * 1.2}px`,
          }}
        >
          <div className="absolute inset-2 rounded-xl border border-sky-500/25 dark:border-sky-400/20" />
        </div>

        {/* 3D Floating Glass Cube - Right */}
        <div
          className="hidden lg:block absolute bottom-[22%] right-[8%] w-20 h-20 rounded-2xl border border-slate-300/70 dark:border-white/[0.12] bg-gradient-to-tr from-white/60 to-sky-200/25 dark:from-white/[0.06] dark:to-sky-400/[0.06] backdrop-blur-sm shadow-xl shadow-slate-900/5 dark:shadow-black/40 animate-cube-drift transition-transform duration-200 ease-out"
          style={{
            animationDelay: '-3s',
            transformStyle: 'preserve-3d',
            marginRight: `${-tilt.y * 1.4}px`,
            marginBottom: `${tilt.x * 1.4}px`,
          }}
        >
          <div className="absolute inset-2.5 rounded-xl border border-sky-500/20 dark:border-white/[0.08]" />
        </div>

        {/* Floating 3D Cloud Chip - Outer Left (away from photo) */}
        <div
          className="hidden md:block absolute top-[44%] left-[6%] lg:left-[12%] transition-transform duration-200 ease-out"
          style={{
            transform: `translate3d(${tilt.y * 1.6}px, ${-tilt.x * 1.6}px, 0)`,
          }}
        >
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/90 dark:bg-[#131926]/90 border border-slate-200/90 dark:border-white/15 shadow-lg shadow-slate-900/10 dark:shadow-black/50 backdrop-blur-md animate-float-3d">
            <Server size={14} className="text-sky-500" />
            <span className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap">
              AWS • IaC
            </span>
          </div>
        </div>

        {/* Floating 3D DevOps Chip - Outer Right (away from photo) */}
        <div
          className="hidden md:block absolute top-[32%] right-[6%] lg:right-[12%] transition-transform duration-200 ease-out"
          style={{
            transform: `translate3d(${-tilt.y * 1.8}px, ${tilt.x * 1.8}px, 0)`,
          }}
        >
          <div
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/90 dark:bg-[#131926]/90 border border-slate-200/90 dark:border-white/15 shadow-lg shadow-slate-900/10 dark:shadow-black/50 backdrop-blur-md animate-float-3d"
            style={{ animationDelay: '-2.2s' }}
          >
            <Layers size={14} className="text-emerald-500" />
            <span className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap">
              DevOps
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl relative z-10 text-center">
        {/* Status Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800/80 shadow-sm backdrop-blur-md mb-8 animate-fade-in-up">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono text-xs font-medium text-slate-700 dark:text-slate-300">
            Open to Cloud &amp; DevOps Opportunities
          </span>
        </div>

        {/* 3D Interactive Cloud/DevOps Terminal Card */}
        <div
          className="mb-9 flex justify-center animate-fade-in-up"
          style={{ animationDelay: '0.1s', perspective: '1100px' }}
        >
          <div
            className="relative group w-full max-w-md transition-transform duration-200 ease-out text-left"
            style={{
              transformStyle: 'preserve-3d',
              transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            }}
          >
            {/* 3D Orbital Ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-5 rounded-full border border-dashed border-sky-500/30 dark:border-sky-400/25 animate-spin-3d-slow"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2 rounded-3xl bg-gradient-to-tr from-sky-500/25 via-cyan-400/15 to-emerald-400/20 blur-xl opacity-75 group-hover:opacity-100 transition-opacity duration-500"
              style={{ transform: 'translateZ(-20px)' }}
            />

            {/* Main 3D Terminal Window */}
            <div
              className="relative rounded-2xl overflow-hidden border border-slate-200/90 dark:border-white/[0.12] bg-white/90 dark:bg-[#0D121D]/90 backdrop-blur-xl shadow-[0_24px_48px_-12px_rgba(15,23,42,0.18)] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_24px_48px_-12px_rgba(0,0,0,0.8)]"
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
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  online
                </span>
              </div>

              {/* Terminal Body */}
              <div className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] space-y-2 leading-relaxed">
                <div className="flex items-center gap-2">
                  <span className="text-sky-600 dark:text-sky-400 font-semibold">$</span>
                  <span className="text-slate-500 dark:text-slate-400">role</span>
                  <span className="text-slate-400 dark:text-slate-500">→</span>
                  <span className="text-slate-900 dark:text-slate-100 font-medium">
                    DevOps &amp; AWS Cloud Engineer
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sky-600 dark:text-sky-400 font-semibold">$</span>
                  <span className="text-slate-500 dark:text-slate-400">certs</span>
                  <span className="text-slate-400 dark:text-slate-500">→</span>
                  <span className="text-amber-600 dark:text-amber-400 font-medium">
                    AWS CCP • Linux (LFS101)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sky-600 dark:text-sky-400 font-semibold">$</span>
                  <span className="text-slate-500 dark:text-slate-400">stack</span>
                  <span className="text-slate-400 dark:text-slate-500">→</span>
                  <span className="text-slate-700 dark:text-slate-300">
                    EC2 · S3 · VPC · Terraform · Python
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Greeting */}
        <p
          className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 font-medium mb-3 animate-fade-in-up"
          style={{ animationDelay: '0.15s' }}
        >
          Hi, I&apos;m{' '}
          <span className="relative inline-flex items-baseline font-heading font-bold tracking-tight group cursor-default">
            {'Thiyagu S'.split('').map((char, idx) => (
              <span
                key={idx}
                className="inline-block animate-name-wave bg-gradient-to-r from-slate-900 via-sky-500 to-slate-900 dark:from-white dark:via-sky-400 dark:to-white bg-clip-text text-transparent transition-transform duration-200 group-hover:-translate-y-1"
                style={{
                  animationDelay: `${0.15 + idx * 0.04}s, ${idx * 0.08}s, ${idx * 0.12}s`,
                }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
            <span className="absolute -bottom-0.5 left-0 w-full h-[2px] bg-gradient-to-r from-sky-500/0 via-sky-500 to-sky-500/0 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center rounded-full" />
          </span>
        </p>

        {/* Main Headline */}
        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold tracking-tight mb-6 animate-fade-in-up"
          style={{ animationDelay: '0.2s' }}
        >
          <span className="bg-gradient-to-r from-slate-900 via-sky-700 to-sky-500 dark:from-white dark:via-sky-200 dark:to-sky-400 bg-clip-text text-transparent">
            {displayedText}
          </span>
          <span
            className={`inline-block w-[3px] h-8 sm:h-11 md:h-14 bg-sky-500 ml-1.5 align-middle rounded-full ${
              isTypingComplete ? 'animate-blink' : 'animate-pulse'
            }`}
          />
        </h1>

        {/* Subtitle */}
        <p
          className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed mb-10 animate-fade-in-up"
          style={{ animationDelay: '0.25s' }}
        >
          Fresh Computer Applications graduate passionate about AWS cloud architecture, Linux systems, and infrastructure automation—building reliable, scalable cloud solutions.
        </p>

        {/* CTAs */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up"
          style={{ animationDelay: '0.3s' }}
        >
          <a
            href="#projects"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-950 font-semibold text-sm sm:text-base shadow-lg shadow-slate-900/10 dark:shadow-white/5 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
          >
            View Projects
            <ArrowRight size={18} />
          </a>

          <a
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/80 dark:bg-white/[0.05] hover:bg-white dark:hover:bg-white/[0.1] text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-white/[0.12] font-semibold text-sm sm:text-base shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] backdrop-blur-md"
          >
            Get in Touch
          </a>
        </div>

        {/* Highlight Badges */}
        <div
          className="mt-12 flex flex-wrap justify-center gap-3 animate-fade-in-up"
          style={{ animationDelay: '0.35s' }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/75 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800/80 backdrop-blur-md text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 shadow-sm">
            <Cloud size={15} className="text-amber-500" />
            <span>AWS Certified Cloud Practitioner</span>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/75 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800/80 backdrop-blur-md text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 shadow-sm">
            <Terminal size={15} className="text-sky-500" />
            <span>AWS re/Start Graduate</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
