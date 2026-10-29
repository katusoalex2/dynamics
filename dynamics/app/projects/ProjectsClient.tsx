'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X, ArrowRight, CheckCircle, Folder, ExternalLink, Globe } from 'lucide-react';

interface Project {
  _id: string;
  title: string;
  category: string;
  client: string;
  image: string;
  summary: string;
  desc: string;
  outcomes: string[];
  website?: string;
  featured?: boolean;
  initiative?: string; // e.g. "Part of Luna Dynamics"
}

// ─── Static featured projects always shown regardless of DB state ────────────
const STATIC_FEATURED: Project[] = [
  {
    _id: 'luna-drones-featured',
    title: 'Luna Drones',
    category: 'Healthcare Delivery',
    client: 'Luna Dynamics',
    initiative: 'A Luna Dynamics Initiative',
    image: '/heros_image/drone.png',
    summary:
      'Autonomous medical drone network delivering life-saving medicines, vaccines, and blood products to underserved communities across Africa — with zero road dependency.',
    desc:
      'Luna Drones is Luna Dynamics\' flagship aerospace initiative — an end-to-end autonomous drone logistics network purpose-built for healthcare delivery. Operating in remote and hard-to-reach regions, our fleet carries medicines, vaccines, blood products, and diagnostic samples directly to clinics, hospitals, and community health workers.\n\nThe platform integrates real-time flight management, cold-chain monitoring, and precision drop technology to ensure every payload arrives intact and on time. With zero road dependency, Luna Drones eliminates last-mile delivery bottlenecks that cost lives.',
    outcomes: [
      'Sub-30-minute delivery radius in operational zones',
      'Cold-chain integrity maintained throughout flight',
      'Full autonomous flight with human override capability',
      'Integration with national health supply chain systems',
    ],
    website: 'https://lunadrone.com',
    featured: true,
  },
];

export default function ProjectsClient({ projects }: { projects: Project[] }) {
  const dbProjects = projects;
  const allProjects = [...STATIC_FEATURED, ...dbProjects];

  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState<Project | null>(null);

  const uniqueCategories = Array.from(new Set(allProjects.map(p => p.category)));
  const categories = ['All', ...uniqueCategories.sort()];
  const visible = filter === 'All' ? allProjects : allProjects.filter(p => p.category === filter);

  const featuredProject = STATIC_FEATURED[0];
  const gridItems = visible.filter(p => !p.featured);

  return (
    <>
      {/* ── Filter tabs ── */}
      <div className="flex gap-2 flex-wrap mb-12">
        {categories.map(cat => (
          <button key={cat} onClick={() => setFilter(cat)}
            className={`px-5 py-2 rounded-full text-sm font-semibold border transition-all duration-200 ${filter === cat
              ? 'bg-[var(--color-brand-blue)] text-white border-transparent shadow-md'
              : 'bg-white text-[var(--color-brand-text-muted)] border-[var(--color-brand-border)] hover:border-[var(--color-brand-blue)] hover:text-[var(--color-brand-blue)]'
              }`}>
            {cat}
          </button>
        ))}
      </div>

      {/* ── Featured Hero Card (only shown when "All" or "Healthcare Delivery") ── */}
      {(filter === 'All' || filter === 'Healthcare Delivery') && (
        <div className="mb-12">
          <div
            onClick={() => setSelected(featuredProject)}
            onKeyDown={e => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelected(featuredProject);
              }
            }}
            role="button"
            tabIndex={0}
            className="w-full text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-blue)] rounded-3xl cursor-pointer block"
          >
            <div className="relative w-full overflow-hidden rounded-3xl flex flex-col md:block md:min-h-[500px] bg-[#050D24] shadow-2xl shadow-blue-900/20 hover:shadow-blue-900/30 transition-shadow duration-500">
              {/* Image container: stacked on mobile, full-bleed on desktop */}
              <div className="relative w-full h-[240px] xs:h-[280px] sm:h-[360px] md:absolute md:inset-0 md:h-full md:w-full overflow-hidden">
                <Image
                  src={featuredProject.image}
                  alt={featuredProject.title}
                  fill
                  sizes="100vw"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  priority
                />
                {/* Dark gradient overlay on desktop (covers whole card) and bottom gradient on mobile image */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050D24] via-transparent to-transparent md:via-[#050D24]/60 md:to-transparent" />
              </div>

              {/* Dark gradient overlay (left to right) - desktop only */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#050D24]/85 via-transparent to-transparent hidden md:block" />

              {/* Badges: placed absolute at top right of the card (overlaying the image on mobile, top right on desktop) */}
              <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex flex-col items-end gap-1.5 z-20">
                <span className="px-2.5 py-1 rounded-full bg-[var(--color-brand-blue)] text-white text-[10px] sm:text-xs font-bold tracking-wider uppercase shadow-md">
                  Featured Project
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-white text-[10px] sm:text-xs font-medium border border-white/20 shadow-md">
                  {featuredProject.category}
                </span>
              </div>

              {/* Content: stacks below image on mobile, overlays absolute image on desktop */}
              <div className="relative z-10 p-6 sm:p-8 md:p-12 w-full md:max-w-[65%] flex flex-col justify-end md:min-h-[500px]">
                <p className="text-blue-300 text-xs font-mono uppercase tracking-widest mb-2.5 sm:mb-3">
                  {featuredProject.initiative}
                </p>
                <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-3 sm:mb-4 leading-tight">
                  {featuredProject.title}
                </h2>
                <p className="text-white/80 text-sm sm:text-base md:text-lg leading-relaxed mb-6 sm:mb-8 max-w-xl">
                  {featuredProject.summary}
                </p>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                  <span className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-[var(--color-brand-blue)] font-semibold rounded-xl text-sm group-hover:bg-blue-50 transition-colors shadow-sm">
                    Explore Project <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                  {featuredProject.website && (
                    <Link
                      href={featuredProject.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={e => e.stopPropagation()}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-white/30 text-white font-semibold rounded-xl text-sm hover:bg-white/10 transition-colors"
                    >
                      <Globe size={14} />
                      lunadrone.com
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Rest of projects grid ── */}
      {gridItems.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {gridItems.map(project => (
            <button key={project._id} onClick={() => setSelected(project)}
              className="card-base text-left group cursor-pointer flex flex-col h-full overflow-hidden hover:-translate-y-1 transition-transform duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-blue)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image src={project.image} alt={project.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-xs font-mono text-[var(--color-brand-blue-pale)] uppercase tracking-widest mb-1 block">{project.category}</span>
                  <h3 className="font-bold text-white text-lg leading-tight">{project.title}</h3>
                </div>
              </div>
              <div className="p-5 flex-grow flex flex-col">
                <p className="text-xs text-[var(--color-brand-text-light)] mb-3">
                  {project.initiative
                    ? <span className="font-medium text-[var(--color-brand-blue)]">{project.initiative}</span>
                    : <span>Client: <span className="font-semibold text-[var(--color-brand-text)]">{project.client}</span></span>
                  }
                </p>
                <p className="text-sm text-[var(--color-brand-text-muted)] mb-4 flex-grow">{project.summary}</p>
                <div className="flex items-center gap-1 mt-auto text-sm font-semibold text-[var(--color-brand-blue)]">
                  View Case Study <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </button>
          ))}
        </div>
      ) : filter !== 'All' && filter !== 'Healthcare Delivery' ? (
        <div className="py-20 text-center rounded-3xl border border-[var(--color-brand-border)] bg-white">
          <Folder size={36} className="text-[var(--color-brand-blue)] mx-auto mb-4 opacity-50" />
          <h3 className="text-xl font-bold text-[var(--color-brand-text)] mb-2">Nothing here yet</h3>
          <p className="text-[var(--color-brand-text-muted)]">Projects in this category are being added soon.</p>
        </div>
      ) : null}

      {/* ── Detail Modal ── */}
      {selected && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
          <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="relative aspect-[16/10] sm:aspect-[21/9] overflow-hidden rounded-t-3xl border-b border-[var(--color-brand-border)]">
              <Image src={selected.image} alt={selected.title} fill sizes="(max-width: 1024px) 100vw, 768px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute bottom-4 left-6 right-6 sm:bottom-6 sm:left-8 sm:right-8">
                <p className="text-[10px] sm:text-xs font-mono text-white/80 uppercase tracking-widest mb-1.5 sm:mb-2">{selected.category}</p>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white leading-tight">{selected.title}</h2>
              </div>
              <button onClick={() => setSelected(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-colors z-10">
                <X size={20} />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
                <div>
                  {selected.initiative ? (
                    <>
                      <p className="text-[10px] sm:text-xs font-semibold text-[var(--color-brand-text-light)] uppercase tracking-widest mb-1">Initiative</p>
                      <p className="text-base sm:text-lg font-bold text-[var(--color-brand-text)]">{selected.initiative}</p>
                    </>
                  ) : (
                    <>
                      <p className="text-[10px] sm:text-xs font-semibold text-[var(--color-brand-text-light)] uppercase tracking-widest mb-1">Client</p>
                      <p className="text-base sm:text-lg font-bold text-[var(--color-brand-text)]">{selected.client}</p>
                    </>
                  )}
                </div>
                {selected.website && (
                  <Link
                    href={selected.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={e => e.stopPropagation()}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border-2 border-[var(--color-brand-blue)] text-[var(--color-brand-blue)] text-sm font-semibold hover:bg-[var(--color-brand-blue)] hover:text-white transition-colors shrink-0 w-full sm:w-auto"
                  >
                    <ExternalLink size={15} />
                    Visit Website
                  </Link>
                )}
              </div>

              <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
                <div className="md:col-span-2">
                  <h3 className="text-lg sm:text-xl font-bold text-[var(--color-brand-text)] mb-3 sm:mb-4">Project Overview</h3>
                  <p className="text-sm sm:text-base text-[var(--color-brand-text-muted)] leading-relaxed whitespace-pre-wrap">{selected.desc}</p>
                </div>

                <div>
                  <h3 className="text-md sm:text-lg font-bold text-[var(--color-brand-text)] mb-3 sm:mb-4">Key Outcomes</h3>
                  <ul className="space-y-2.5 sm:space-y-3">
                    {selected.outcomes.map((outcome, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-[var(--color-brand-text-muted)] bg-[var(--color-brand-surface-inset)] p-3 rounded-lg border border-[var(--color-brand-border-light)]">
                        <CheckCircle size={16} className="text-[var(--color-brand-blue)] flex-shrink-0 mt-0.5" />
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-[var(--color-brand-border)] flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between text-center sm:text-left">
                <div>
                  <p className="font-semibold text-[var(--color-brand-text)] text-sm sm:text-base">Have a similar challenge?</p>
                  <p className="text-xs sm:text-sm text-[var(--color-brand-text-muted)]">Our engineering team is ready to help.</p>
                </div>
                <a href="/contact" className="btn-primary py-3 px-6 whitespace-nowrap justify-center">
                  Request Consultation <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
