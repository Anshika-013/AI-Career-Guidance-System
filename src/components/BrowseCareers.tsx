import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import type { Career } from '@/lib/supabase';
import { iconFor } from '@/lib/icons';

interface Props {
  careers: Career[];
  onPick: (c: Career) => void;
  onHome: () => void;
}

export default function BrowseCareers({ careers, onPick, onHome }: Props) {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<string>('All');

  const categories = useMemo(() => {
    const set = new Set(careers.map((c) => c.category));
    return ['All', ...Array.from(set)];
  }, [careers]);

  const filtered = careers.filter((c) => {
    const matchesCat = cat === 'All' || c.category === cat;
    const q = query.trim().toLowerCase();
    const matchesQ =
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q) ||
      c.tags.some((t) => t.toLowerCase().includes(q)) ||
      c.technologies.some((t) => t.toLowerCase().includes(q));
    return matchesCat && matchesQ;
  });

  return (
    <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-10 animate-fade-up">
      <button onClick={onHome} className="flex items-center gap-2 text-sm text-[var(--muted)] hover:text-white transition-colors mb-8">
        <ArrowLeft className="w-4 h-4" /> Home
      </button>

      <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-2">
        Explore <span className="text-gradient">career paths</span>
      </h1>
      <p className="text-[var(--muted)] mb-7 text-sm">
        Browse all {careers.length} career paths in our knowledge base, or take the assessment for personalized matches.
      </p>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3 mb-7">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[var(--muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, skill, or technology…"
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400/50 transition-colors placeholder:text-white/25 text-sm"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap border transition-all ${
                cat === c ? 'border-sky-400 bg-sky-400/10 text-white' : 'border-white/10 text-[var(--muted)] hover:border-white/25'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <p className="text-[var(--muted)] text-sm py-12 text-center">No careers match your search.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 stagger">
          {filtered.map((career) => {
            const Ic = iconFor(career.icon);
            return (
              <button
                key={career.id}
                onClick={() => onPick(career)}
                className="text-left glass rounded-2xl p-5 lift group"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-sky-300">
                    <Ic className="w-5 h-5" />
                  </div>
                  <ArrowRight className="w-4 h-4 text-[var(--muted)] group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                </div>
                <h4 className="font-display font-semibold text-base leading-tight">{career.title}</h4>
                <p className="text-xs text-[var(--muted)] mt-1">{career.category}</p>
                <p className="text-sm text-[var(--muted)] mt-3 line-clamp-2">{career.description}</p>
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {career.tags.slice(0, 3).map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded-md text-[10px] bg-white/5 border border-white/10 text-[var(--muted)]">
                      {t}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
