import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight } from 'lucide-react';
import { TechIcon } from '../components/TechIcon';
import { HOME_DESCRIPTION, HOME_TITLE, PROJECT_INDEX, PROJECTS_DESCRIPTION, PROJECTS_TITLE, SITE_URL } from '../data/content';

gsap.registerPlugin(ScrollTrigger);


type YearFilter = 'ALL' | string;

export const Projects: React.FC = () => {
  // Per-route SEO: own title, description and canonical for /projects.
  // Restores the home values on unmount (the page may have loaded on /projects,
  // whose prerendered HTML already carries the projects values).
  useEffect(() => {
    const desc = document.querySelector('meta[name="description"]');
    const canonical = document.querySelector('link[rel="canonical"]');
    document.title = PROJECTS_TITLE;
    desc?.setAttribute('content', PROJECTS_DESCRIPTION);
    canonical?.setAttribute('href', `${SITE_URL}/projects`);
    return () => {
      document.title = HOME_TITLE;
      desc?.setAttribute('content', HOME_DESCRIPTION);
      canonical?.setAttribute('href', `${SITE_URL}/`);
    };
  }, []);

  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [filter, setFilter] = useState<YearFilter>('ALL');

  const years = useMemo(() => {
    const all = Array.from(new Set(PROJECT_INDEX.map(p => new Date(p.date).getFullYear().toString())));
    return all.sort((a, b) => Number(b) - Number(a));
  }, []);

  const filtered = useMemo(() => {
    if (filter === 'ALL') return PROJECT_INDEX;
    return PROJECT_INDEX.filter(p => new Date(p.date).getFullYear().toString() === filter);
  }, [filter]);

  useGSAP(() => {
    const items = gsap.utils.toArray('.project-item') as HTMLElement[];
    items.forEach((item, i) => {
      gsap.fromTo(item,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 95%',
            toggleActions: 'play none none none'
          },
          delay: (i % 8) * 0.05
        }
      );
    });

    // Heading clip-path mask reveal
    if (headingRef.current) {
      gsap.fromTo(
        headingRef.current,
        { clipPath: 'inset(0 100% 0 0)' },
        { clipPath: 'inset(0 0% 0 0)', duration: 1.6, ease: 'power4.out', delay: 0.2 }
      );
    }
  }, { scope: containerRef, dependencies: [filtered] });

  return (
    <div
      ref={containerRef}
      className="min-h-screen w-full bg-bg pt-14 relative overflow-hidden"
    >
      {/* Header — Swiss section header */}
      <div className="grid grid-cols-12 border-t-2 border-border">
        <div className="col-span-12 md:col-span-12 px-6 md:px-10 py-10 md:py-16 border-b-2 md:border-b-0 border-border relative overflow-hidden">
          <div className="absolute inset-0 swiss-pattern-grid text-fg opacity-[0.05]" />
          <div className="relative">
            <span className="text-[11px] uppercase tracking-[0.3em] font-bold text-accent">
              Index — All Works
            </span>
            <h1 ref={headingRef} className="font-heavy text-6xl md:text-[8vw] uppercase text-fg leading-[0.85] tracking-tighter mt-4">
              Selected Works
            </h1>
          </div>
        </div>
      </div>

      {/* Year Filter — strict ledger row */}
      <div className="grid grid-cols-12 border-t-2 border-border">
        <div className="col-span-12 md:col-span-3 px-6 md:px-10 py-5 border-b-2 md:border-b-0 md:border-r-2 border-border flex items-center text-[11px] uppercase tracking-[0.3em] font-bold text-fg">
          Filter / Year
        </div>
        <div className="col-span-12 md:col-span-9 px-6 md:px-10 py-5 flex flex-wrap items-center gap-2">
          <FilterPill active={filter === 'ALL'} onClick={() => setFilter('ALL')}>
            All ({PROJECT_INDEX.length})
          </FilterPill>
          {years.map((y) => (
            <FilterPill key={y} active={filter === y} onClick={() => setFilter(y)}>
              {y}
            </FilterPill>
          ))}
        </div>
      </div>

      {/* Projects List — typographic ledger */}
      <div className="flex flex-col border-t-2 border-border">
        {/* Header row */}
        <div className="hidden md:grid grid-cols-12 px-6 md:px-10 py-3 bg-bg-elevated border-b-2 border-border text-[10px] uppercase tracking-[0.3em] font-bold text-fg-subtle">
          <span className="col-span-1">Ref.</span>
          <span className="col-span-5">Title</span>
          <span className="col-span-4">Stack</span>
          <span className="col-span-2 text-right">Year</span>
        </div>

        {filtered.map((project, idx) => (
          <div
            key={`${project.repo}-${idx}`}
            className="project-item group relative border-b-2 border-border bg-bg hover:bg-accent transition-colors duration-200"
          >
            {/* Main row */}
            <div className="grid grid-cols-12 px-6 md:px-10 py-6 md:py-8 items-center">
              <span className="col-span-2 md:col-span-1 font-mono-tight text-xs md:text-sm font-bold text-fg group-hover:text-white tabular-nums uppercase tracking-tight transition-colors duration-200">
                P/{(idx + 1).toString().padStart(2, '0')}
              </span>

              <h3 className="col-span-10 md:col-span-5 font-heavy text-xl md:text-2xl lg:text-4xl uppercase tracking-tighter text-fg group-hover:text-white flex items-center gap-3 transition-colors duration-200">
                <span className="truncate">{project.title}</span>
                <ArrowUpRight
                  className="w-5 h-5 md:w-6 md:h-6 text-fg group-hover:text-white opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200 shrink-0"
                  strokeWidth={2.5}
                />
              </h3>

              <div className="hidden md:flex col-span-4 flex-wrap gap-1.5">
                {project.tech.slice(0, 3).map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.2em] px-2 py-0.5 border-2 border-border text-fg group-hover:border-white group-hover:text-white transition-colors duration-200"
                  >
                    <TechIcon name={t} className="w-2.5 h-2.5" />
                    {t}
                  </span>
                ))}
              </div>

              <span className="hidden md:block col-span-2 text-right font-heavy text-xl md:text-2xl text-fg group-hover:text-white tabular-nums tracking-tighter transition-colors duration-200">
                {new Date(project.date).getFullYear()}
              </span>
            </div>

            {/* Hover dropdown — description */}
            <div className="max-h-0 group-hover:max-h-40 overflow-hidden transition-all duration-300 ease-out">
              <div className="px-6 md:px-10 pb-6 md:pb-8 pt-0">
                <div className="grid grid-cols-12 items-start">
                  <span className="hidden md:block col-span-1" />
                  <p className="col-span-12 md:col-span-8 text-sm md:text-base font-medium text-white/80 leading-snug">
                    {project.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="py-24 text-center text-fg-subtle uppercase tracking-[0.3em] text-xs font-bold border-b-2 border-border">
          No projects in {filter}
        </div>
      )}

      {/* Footer note */}
      <div className="grid grid-cols-12 px-6 md:px-10 py-5 text-[10px] uppercase tracking-[0.3em] font-bold text-fg-subtle">
        <span className="col-span-12 md:col-span-6">
          End of index · {filtered.length} item{filtered.length === 1 ? '' : 's'}
        </span>
        <a
          href="https://github.com/SHUUAA"
          target="_blank"
          rel="noopener noreferrer"
          className="hover-trigger col-span-12 md:col-span-6 md:text-right inline-flex md:justify-end items-center gap-2 text-fg hover:text-accent transition-colors duration-200"
        >
          View on GitHub
          <ArrowUpRight className="w-3 h-3" strokeWidth={2.5} />
        </a>
      </div>
    </div>
  );
};

const FilterPill: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({
  active,
  onClick,
  children,
}) => (
  <button
    onClick={onClick}
    className={`hover-trigger px-3 py-1.5 text-[10px] uppercase tracking-[0.25em] font-bold border-2 transition-colors duration-200 ${
      active
        ? 'bg-accent border-accent text-white'
        : 'bg-bg border-border text-fg hover:bg-fg hover:text-bg'
    }`}
  >
    {children}
  </button>
);

export default Projects;
