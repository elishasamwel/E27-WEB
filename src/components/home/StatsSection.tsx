import { useEffect, useRef, useState } from 'react';
import { FileCheck2, Building2, Award, MapPin } from 'lucide-react';

interface StatItem {
  id: string;
  target?: number;
  suffix?: string;
  staticValue?: string;
  label: string;
  sublabel: string;
  icon: typeof FileCheck2;
  accent: 'red' | 'neutral';
}

const STATS: StatItem[] = [
  {
    id: 'applications',
    target: 100,
    suffix: '+',
    label: 'Applications Processed',
    sublabel: 'RITA, TRA & portal filings',
    icon: FileCheck2,
    accent: 'red',
  },
  {
    id: 'registrations',
    target: 50,
    suffix: '+',
    label: 'Business Registrations Completed',
    sublabel: 'BRELA names, Ltd & licences',
    icon: Building2,
    accent: 'neutral',
  },
  {
    id: 'satisfaction',
    target: 99,
    suffix: '%',
    label: 'Client Satisfaction',
    sublabel: 'Verified service accuracy',
    icon: Award,
    accent: 'red',
  },
  {
    id: 'coverage',
    target: 31,
    suffix: ' Regions',
    label: 'Available Across Tanzania',
    sublabel: 'Online & Chamazi office',
    icon: MapPin,
    accent: 'neutral',
  },
];

function AnimatedCounter({
  target,
  suffix = '',
  staticValue,
  shouldStart,
}: {
  target?: number;
  suffix?: string;
  staticValue?: string;
  shouldStart: boolean;
}) {
  const [displayValue, setDisplayValue] = useState<number>(target ?? 0);

  useEffect(() => {
    if (target === undefined) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !shouldStart) {
      setDisplayValue(shouldStart ? target : 0);
      return;
    }

    let frameId = 0;
    const duration = 1200;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(target * eased));

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [target, shouldStart]);

  if (staticValue !== undefined) {
    return <span className="tabular-nums">{staticValue}</span>;
  }

  return (
    <span className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
}

export function StatsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasEnteredView, setHasEnteredView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setHasEnteredView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEnteredView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="e27-stats-section"
      aria-label="E27 Service Impact Statistics"
      className="bg-gray-50 dark:bg-gray-900/60 border-y border-gray-200 dark:border-gray-800 py-14 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-500">
            Proven Track Record
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight text-balance">
            Trusted Results Across Tanzania
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
            Delivering dependable portal facilitation and digital solutions for individuals and businesses.
          </p>
        </div>

        {/* 2x2 grid on mobile, 4-card grid on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {STATS.map((stat) => {
            const Icon = stat.icon;
            const isRed = stat.accent === 'red';
            return (
              <div
                key={stat.id}
                className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-sm hover:border-red-500/60 dark:hover:border-red-500/60 transition-colors flex flex-col justify-between gap-3 sm:gap-4"
              >
                <div
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0 ${
                    isRed
                      ? 'bg-red-600 text-white shadow-sm shadow-red-600/20'
                      : 'bg-gray-900 dark:bg-gray-800 text-white border border-gray-700'
                  }`}
                >
                  <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${isRed ? 'text-white' : 'text-red-500'}`} />
                </div>

                <div className="space-y-1">
                  <div className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-gray-900 dark:text-white">
                    <AnimatedCounter
                      target={stat.target}
                      suffix={stat.suffix}
                      staticValue={stat.staticValue}
                      shouldStart={hasEnteredView}
                    />
                  </div>
                  <h3 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-gray-100 leading-snug">
                    {stat.label}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-gray-500 dark:text-gray-400 leading-snug">
                    {stat.sublabel}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
