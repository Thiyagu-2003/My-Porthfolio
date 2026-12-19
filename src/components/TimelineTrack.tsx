import React from 'react';

interface TimelineTrackProps {
  progress: number;
  variant?: 'experience' | 'education';
}

const TimelineTrack: React.FC<TimelineTrackProps> = ({ progress, variant = 'education' }) => {
  const clamped = Math.min(1, Math.max(0, progress));
  const gradientClass =
    variant === 'experience'
      ? 'from-emerald-500 via-sky-500 to-cyan-400'
      : 'from-sky-500 via-sky-400 to-cyan-400';

  return (
    <>
      {/* Static background track */}
      <span
        aria-hidden="true"
        className="absolute left-[5px] top-4 bottom-4 w-0.5 rounded-full bg-slate-200 dark:bg-slate-800"
      />

      {/* Scroll-driven active gradient track */}
      <span
        aria-hidden="true"
        style={{ transform: `scaleY(${clamped})` }}
        className={`timeline-track absolute left-[5px] top-4 bottom-4 w-0.5 rounded-full bg-gradient-to-b ${gradientClass} transition-transform duration-75 ease-out`}
      />

      {/* Glowing leading tip that travels with scroll progress */}
      {clamped > 0.01 && clamped < 0.99 && (
        <span
          aria-hidden="true"
          style={{ top: `calc(1rem + (100% - 2rem) * ${clamped})` }}
          className="absolute left-[2px] -translate-y-1/2 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_2px_rgba(34,211,238,0.85)] pointer-events-none transition-[top] duration-75 ease-out"
        />
      )}
    </>
  );
};

export default TimelineTrack;
