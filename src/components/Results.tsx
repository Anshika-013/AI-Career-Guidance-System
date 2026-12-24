import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Loader2, TrendingUp, Wallet, Sparkles, Pencil, X, Lightbulb, Rocket } from 'lucide-react';
import type { Career, Roadmap } from '@/lib/supabase';
import { supabase } from '@/lib/supabase';
import { iconFor } from '@/lib/icons';
import { DIMENSIONS, DIMENSION_LABELS, type RankedCareer } from '@/lib/engine';
import { RadarChart } from './RadarChart';
import SkillModal from './SkillModal';

interface Props {
  name: string;
  level: string;
  ranked: RankedCareer[];
  scores: Record<string, number>;
  assessmentId?: string;
  onPick: (career: Career) => void;
  onRestart: () => void;
  onEdit: () => void;
  onHome: () => void;
}

export default function Results({
  name, level, ranked, scores, onPick, onRestart, onEdit, onHome,
}: Props) {
  const top = ranked.slice(0, 3);
  const others = ranked.slice(3);
  const firstName = name?.trim() || 'You';
  const [skillOpen, setSkillOpen] = useState<string | null>(null);

  return (
    <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-10 animate-fade-up">
      <button onClick={onHome} className="flex items-center gap-2 text-sm text-[var(--muted)] hover:text-white transition-colors mb-8">
        <ArrowLeft className="w-4 h-4" /> Home
      </button>

      {/* Headline */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-soft text-xs text-teal-300 mb-4">
          <Sparkles className="w-3.5 h-3.5" /> Analysis complete
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
          {firstName}, here are your <span className="text-gradient">top career matches</span>
        </h1>
        <p className="text-[var(--muted)] mt-4 max-w-2xl mx-auto text-sm sm:text-base">
          Based on your {level.toLowerCase()}-level profile and 5-dimension aptitude analysis, these
          paths align most closely with how you think and what you enjoy.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-10">
        {/* Radar / profile panel */}
        <div className="glass rounded-3xl p-6 lg:col-span-1">
          <h3 className="font-display font-semibold text-lg mb-1">Your aptitude profile</h3>
          <p className="text-xs text-[var(--muted)] mb-4">A snapshot of your strengths</p>
          <RadarChart scores={scores} />
          <div className="grid grid-cols-5 gap-2 mt-4">
            {DIMENSIONS.map((d) => (
              <div key={d} className="text-center">
                <p className="text-[10px] text-[var(--muted)] truncate">{DIMENSION_LABELS[d]}</p>
                <p className="text-sm font-semibold text-white">{Math.round(scores[d] * 100)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Top match big card */}
        {top[0] && (
          <div className="glass rounded-3xl p-7 lg:col-span-2 lift relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-sky-500/10 blur-2xl" />
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-400/20 to-teal-400/20 border border-white/10 flex items-center justify-center text-sky-300">
                  {(() => { const Ic = iconFor(top[0].career.icon); return <Ic className="w-7 h-7" />; })()}
                </div>
                <div>
                  <p className="text-xs text-teal-300 mb-0.5">Best match</p>
                  <h2 className="font-display text-2xl font-bold leading-tight">{top[0].career.title}</h2>
                  <p className="text-xs text-[var(--muted)] mt-0.5">{top[0].career.category}</p>
                </div>
              </div>
              <ScoreBadge score={top[0].score} />
            </div>

            <p className="text-sm text-[var(--muted)] mt-5 leading-relaxed">{top[0].career.description}</p>

            <p className="text-[11px] uppercase tracking-wider text-[var(--muted)] mt-5 mb-2">
              Skills for this role — tap any to learn what it is and how to start
            </p>
            <div className="flex flex-wrap gap-2">
              {top[0].career.key_skills.slice(0, 5).map((t) => (
                <button
                  key={t}
                  onClick={() => setSkillOpen(t)}
                  className="px-3 py-1 rounded-full text-xs bg-white/5 border border-white/10 text-[var(--muted)] hover:border-sky-400/60 hover:text-white hover:bg-sky-400/10 transition-all"
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 mt-5">
              <Stat icon={<TrendingUp className="w-4 h-4" />} label="Demand" value={top[0].career.demand} />
              <Stat icon={<Wallet className="w-4 h-4" />} label="Avg. salary" value={top[0].career.avg_salary} />
            </div>

            <button
              onClick={() => onPick(top[0].career)}
              className="mt-6 w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-teal-500 text-slate-900 font-semibold hover:from-sky-400 hover:to-teal-400 transition-all"
            >
              View roadmap & details
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Runner-ups */}
      <h3 className="font-display font-semibold text-lg mb-4">Other strong matches</h3>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10 stagger">
        {others.map(({ career, score }) => {
          const Ic = iconFor(career.icon);
          return (
            <button
              key={career.id}
              onClick={() => onPick(career)}
              className="text-left glass rounded-2xl p-5 lift"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-sky-300">
                  <Ic className="w-5 h-5" />
                </div>
                <ScoreBadge score={score} small />
              </div>
              <h4 className="font-display font-semibold text-base leading-tight">{career.title}</h4>
              <p className="text-xs text-[var(--muted)] mt-1">{career.category}</p>
              <p className="text-sm text-[var(--muted)] mt-3 line-clamp-2">{career.description}</p>
              <span className="inline-flex items-center gap-1.5 mt-3 text-xs font-medium text-sky-300 group-hover:gap-2.5 transition-all">
                View roadmap & details <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button
          onClick={onEdit}
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-teal-500 text-slate-900 font-semibold hover:from-sky-400 hover:to-teal-400 transition-all"
        >
          <Pencil className="w-4 h-4" />
          Edit my responses
        </button>
        <button
          onClick={onRestart}
          className="px-6 py-3 rounded-xl glass-soft text-white font-medium hover:border-white/30 transition-all"
        >
          Retake assessment
        </button>
      </div>

      {/* Skill detail modal */}
      {skillOpen && <SkillModal name={skillOpen} onClose={() => setSkillOpen(null)} />}
    </div>
  );
}

function ScoreBadge({ score, small }: { score: number; small?: boolean }) {
  return (
    <div className={`flex flex-col items-center justify-center rounded-2xl border border-sky-400/30 bg-sky-400/10 ${small ? 'px-2.5 py-1.5' : 'px-3.5 py-2'}`}>
      <span className={`font-display font-bold text-sky-300 leading-none ${small ? 'text-base' : 'text-2xl'}`}>{score}%</span>
      <span className="text-[9px] uppercase tracking-wider text-[var(--muted)] mt-1">match</span>
    </div>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10">
      <div className="flex items-center gap-2 text-[var(--muted)] text-xs mb-1">
        {icon}
        {label}
      </div>
      <p className="text-sm font-semibold text-white">{value}</p>
    </div>
  );
}

// Re-export for App to load roadmaps lazily if needed
export function useRoadmap(careerId: string | null) {
  const [data, setData] = useState<Roadmap[] | null>(null);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (!careerId) { setData(null); return; }
    setLoading(true);
    supabase
      .from('roadmaps')
      .select('*')
      .eq('career_id', careerId)
      .order('phase', { ascending: true })
      .then(({ data }) => {
        setData((data as Roadmap[]) ?? []);
        setLoading(false);
      });
  }, [careerId]);
  return { data, loading };
}

export function RoadmapSkeleton() {
  return (
    <div className="flex items-center gap-2 text-[var(--muted)]">
      <Loader2 className="w-4 h-4 animate-spin" /> Loading roadmap…
    </div>
  );
}
