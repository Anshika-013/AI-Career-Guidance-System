import { useEffect, useState } from 'react';
import {
  ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock, Flag, Layers,
  TrendingUp, Wallet, Sparkles, Cpu, X, Lightbulb, Rocket,
} from 'lucide-react';
import type { Career, Roadmap } from '@/lib/supabase';
import { supabase } from '@/lib/supabase';
import { iconFor } from '@/lib/icons';
import SkillModal from './SkillModal';

interface Props {
  career: Career;
  score?: number;
  onBack: () => void;
  onPick: (c: Career) => void;
  allCareers: Career[];
}

export default function CareerDetail({ career, score, onBack, onPick, allCareers }: Props) {
  const [roadmap, setRoadmap] = useState<Roadmap[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [skillOpen, setSkillOpen] = useState<string | null>(null);
  const Ic = iconFor(career.icon);

  const openSkill = (name: string) => setSkillOpen(name);

  useEffect(() => {
    setLoading(true);
    supabase
      .from('roadmaps')
      .select('*')
      .eq('career_id', career.id)
      .order('phase', { ascending: true })
      .then(({ data, error }) => {
        if (!error) setRoadmap((data as Roadmap[]) ?? []);
        setLoading(false);
      });
  }, [career.id]);

  const related = allCareers.filter((c) => c.category === career.category && c.id !== career.id).slice(0, 2);

  return (
    <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 py-10 animate-fade-up">
      <button onClick={onBack} className="flex items-center gap-2 text-sm text-[var(--muted)] hover:text-white transition-colors mb-8">
        <ArrowLeft className="w-4 h-4" /> Back to results
      </button>

      {/* Header */}
      <div className="glass rounded-3xl p-7 sm:p-9 relative overflow-hidden mb-8">
        <div className="absolute -top-16 -right-10 w-56 h-56 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="flex flex-col sm:flex-row sm:items-start gap-5">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-400/20 to-teal-400/20 border border-white/10 flex items-center justify-center text-sky-300 shrink-0">
            <Ic className="w-8 h-8" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-teal-300 mb-1">{career.category}</p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight">{career.title}</h1>
            <p className="text-[var(--muted)] mt-4 leading-relaxed max-w-2xl">{career.description_long}</p>

            <div className="flex flex-wrap items-center gap-3 mt-6">
              <Pill icon={<TrendingUp className="w-3.5 h-3.5" />} text={`Demand: ${career.demand}`} />
              <Pill icon={<Wallet className="w-3.5 h-3.5" />} text={`Salary: ${career.avg_salary}`} />
              {score != null && (
                <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-sky-400/15 border border-sky-400/40 text-sky-300">
                  {score}% match for you
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Roadmap timeline */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 mb-5">
            <Layers className="w-5 h-5 text-sky-300" />
            <h2 className="font-display text-xl font-semibold">Your learning roadmap</h2>
          </div>

          {loading ? (
            <div className="glass rounded-2xl p-6 text-[var(--muted)] text-sm">Loading roadmap…</div>
          ) : roadmap && roadmap.length > 0 ? (
            <ol className="relative border-l border-white/10 ml-3 sm:ml-4 space-y-6">
              {roadmap.map((phase, idx) => (
                <li key={phase.id} className="relative ml-6 sm:ml-8 animate-fade-up" style={{ animationDelay: `${idx * 0.08}s` }}>
                  <span className="absolute top-5 -left-[31px] sm:-left-[41px] w-6 h-6 rounded-full bg-gradient-to-br from-sky-400 to-teal-400 ring-4 ring-[var(--bg)] flex items-center justify-center text-[11px] font-bold text-slate-900">
                    {phase.phase}
                  </span>
                  <div className="glass rounded-2xl p-5 sm:p-6">
                    <button
                      onClick={() => openSkill(phase.title)}
                      className="w-full flex flex-wrap items-center gap-2 mb-2 text-left group/phase"
                    >
                      <h3 className="font-display font-semibold text-base group-hover/phase:text-sky-300 transition-colors">
                        {phase.title}
                      </h3>
                      <Pill icon={<Clock className="w-3 h-3" />} text={phase.duration} muted />
                      <span className="ml-auto flex items-center gap-1 text-[10px] uppercase tracking-wider text-teal-300/90 font-semibold px-2 py-1 rounded-lg bg-teal-400/10 border border-teal-400/20">
                        <BookOpen className="w-3 h-3" /> Notes
                      </span>
                    </button>
                    <p className="text-xs text-sky-300/80 mb-3">{phase.focus}</p>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-[var(--muted)] mb-2 flex items-center gap-1.5">
                          <BookOpen className="w-3 h-3" /> Topics
                        </p>
                        <ul className="space-y-1.5">
                          {phase.topics.map((t) => (
                            <li key={t}>
                              <button
                                onClick={() => openSkill(t)}
                                className="w-full text-left text-sm text-[var(--text)] flex gap-2 items-start rounded-lg px-1.5 py-1 -mx-1.5 hover:bg-sky-400/10 hover:text-sky-200 transition-colors"
                              >
                                <span className="text-teal-400 mt-1.5 w-1 h-1 rounded-full bg-teal-400 shrink-0" />
                                <span className="flex-1">{t}</span>
                                <BookOpen className="w-3.5 h-3.5 text-[var(--muted)] mt-0.5 shrink-0" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-[var(--muted)] mb-2 flex items-center gap-1.5">
                          <Cpu className="w-3 h-3" /> Resources
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {phase.resources.map((r) => (
                            <button
                              key={r}
                              onClick={() => openSkill(r)}
                              className="px-2.5 py-1.5 rounded-lg text-xs bg-white/5 border border-white/10 text-[var(--muted)] hover:border-sky-400/50 hover:text-sky-200 hover:bg-sky-400/10 transition-all"
                            >
                              {r}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-white/5 flex gap-2.5">
                      <Flag className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                      <p className="text-sm text-[var(--text)]">
                        <span className="text-amber-300/90 font-medium">Milestone: </span>
                        {phase.milestone}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <div className="glass rounded-2xl p-6 text-[var(--muted)] text-sm">
              No roadmap phases found for this career yet.
            </div>
          )}
        </div>

        {/* Sidebar: skills & technologies */}
        <div className="space-y-6">
          <div className="glass rounded-2xl p-6">
            <h3 className="font-display font-semibold text-base mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-sky-300" /> Core skills
            </h3>
            <p className="text-xs text-[var(--muted)] mb-3">Tap any skill to open its notes</p>
            <div className="flex flex-wrap gap-2">
              {career.key_skills.map((s) => (
                <button
                  key={s}
                  onClick={() => openSkill(s)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs bg-teal-400/10 border border-teal-400/20 text-teal-200 hover:border-teal-400/60 hover:bg-teal-400/20 transition-all"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="glass rounded-2xl p-6">
            <h3 className="font-display font-semibold text-base mb-1 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-sky-300" /> Technologies to learn
            </h3>
            <p className="text-xs text-[var(--muted)] mb-3">Tap any technology for notes from basics to advanced</p>
            <div className="flex flex-wrap gap-2">
              {career.technologies.map((t) => (
                <button
                  key={t}
                  onClick={() => openSkill(t)}
                  className="px-3 py-1.5 rounded-lg text-xs bg-sky-400/10 border border-sky-400/20 text-sky-200 hover:border-sky-400/60 hover:bg-sky-400/20 transition-all"
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {related.length > 0 && (
            <div className="glass rounded-2xl p-6">
              <h3 className="font-display font-semibold text-base mb-3">Related paths</h3>
              <div className="space-y-2">
                {related.map((c) => {
                  const RIc = iconFor(c.icon);
                  return (
                    <button
                      key={c.id}
                      onClick={() => onPick(c)}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 transition-colors text-left group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-sky-300">
                        <RIc className="w-4 h-4" />
                      </div>
                      <span className="text-sm flex-1">{c.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[var(--muted)] group-hover:text-white transition-colors" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Skill detail modal */}
      {skillOpen && <SkillModal name={skillOpen} onClose={() => setSkillOpen(null)} />}
    </div>
  );
}

function Pill({ icon, text, muted }: { icon: React.ReactNode; text: string; muted?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs border ${
        muted ? 'bg-white/5 border-white/10 text-[var(--muted)]' : 'bg-white/5 border-white/10 text-[var(--text)]'
      }`}
    >
      {icon}
      {text}
    </span>
  );
}
