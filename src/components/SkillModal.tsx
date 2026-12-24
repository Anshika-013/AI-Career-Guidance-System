import { useState } from 'react';
import { X, Lightbulb, Rocket, Cog, NotebookPen, AlertTriangle, Dumbbell, Search } from 'lucide-react';
import { getSkillInfo } from '@/lib/skillInfo';
import { getNotesOrGeneric } from '@/lib/techNotes';

interface Props {
  name: string;
  onClose: () => void;
}

type Tab = 'about' | 'how' | 'notes';

export default function SkillModal({ name, onClose }: Props) {
  const info = getSkillInfo(name);
  const notes = getNotesOrGeneric(name);
  const [tab, setTab] = useState<Tab>('about');

  const tabs: { id: Tab; label: string }[] = [
    { id: 'about', label: 'About' },
    { id: 'how', label: 'How it works' },
    { id: 'notes', label: 'Notes' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="glass rounded-3xl p-6 sm:p-8 max-w-2xl w-full animate-scale-in max-h-[88vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-sky-400/80 mb-1">Skill guide</p>
            <h3 className="font-display font-semibold text-2xl">{name}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[var(--muted)] hover:text-white hover:bg-white/5 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1.5 mb-6 p-1 rounded-xl bg-white/[0.03] border border-white/10 w-fit">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all ${
                tab === t.id ? 'bg-sky-400/15 text-sky-300 border border-sky-400/30' : 'text-[var(--muted)] hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* About tab */}
        {tab === 'about' && (
          <div className="animate-fade-in">
            <div className="flex items-center gap-2.5 mb-2">
              <Lightbulb className="w-4 h-4 text-teal-300" />
              <p className="text-xs uppercase tracking-wider text-teal-300 font-semibold">What is this?</p>
            </div>
            <p className="text-sm text-[var(--muted)] leading-relaxed mb-6">{info.what}</p>

            <div className="flex items-center gap-2.5 mb-2">
              <Rocket className="w-4 h-4 text-sky-300" />
              <p className="text-xs uppercase tracking-wider text-sky-300 font-semibold">How to start learning</p>
            </div>
            <p className="text-sm text-[var(--muted)] leading-relaxed">{info.start}</p>
          </div>
        )}

        {/* How it works tab */}
        {tab === 'how' && (
          <div className="animate-fade-in space-y-6">
            {notes.sections.map((s) => (
              <div key={s.title}>
                <div className="flex items-center gap-2.5 mb-2.5">
                  <Cog className="w-4 h-4 text-sky-300" />
                  <h4 className="font-display font-semibold text-sm">{s.title}</h4>
                </div>
                <ul className="space-y-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm text-[var(--muted)] leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-1.5 shrink-0" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {notes.code && (
              <div>
                <div className="flex items-center gap-2.5 mb-2.5">
                  <Cog className="w-4 h-4 text-teal-300" />
                  <h4 className="font-display font-semibold text-sm">A tiny example</h4>
                </div>
                <pre className="overflow-x-auto rounded-xl bg-black/40 border border-white/10 p-4 text-xs leading-relaxed text-sky-100">
                  <code>{notes.code.snippet}</code>
                </pre>
                <p className="text-xs text-[var(--muted)] mt-2.5 leading-relaxed">{notes.code.explanation}</p>
              </div>
            )}
          </div>
        )}

        {/* Notes tab */}
        {tab === 'notes' && (
          <div className="animate-fade-in space-y-6">
            <div>
              <div className="flex items-center gap-2.5 mb-2.5">
                <NotebookPen className="w-4 h-4 text-teal-300" />
                <h4 className="font-display font-semibold text-sm">Quick revision notes</h4>
              </div>
              <div className="grid gap-2.5">
                {notes.sections.map((s, i) => (
                  <div key={s.title} className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                    <p className="text-xs font-semibold text-teal-300 mb-2">Note {i + 1} · {s.title}</p>
                    <ul className="space-y-1.5">
                      {s.points.map((p) => (
                        <li key={p} className="text-xs text-[var(--muted)] leading-relaxed flex gap-2">
                          <span className="text-teal-400/70 shrink-0">•</span>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2.5 mb-2.5">
                <AlertTriangle className="w-4 h-4 text-amber-300" />
                <h4 className="font-display font-semibold text-sm">Common beginner mistakes</h4>
              </div>
              <ul className="space-y-2">
                {notes.mistakes.map((m) => (
                  <li key={m} className="flex items-start gap-2.5 text-sm text-[var(--muted)] leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-2.5 mb-2.5">
                <Dumbbell className="w-4 h-4 text-sky-300" />
                <h4 className="font-display font-semibold text-sm">Where to practice (free)</h4>
              </div>
              <ul className="space-y-2">
                {notes.practice.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm text-[var(--muted)] leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-1.5 shrink-0" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            {notes.questions && notes.questions.length > 0 && (
              <div>
                <div className="flex items-center gap-2.5 mb-2.5">
                  <Search className="w-4 h-4 text-teal-300" />
                  <h4 className="font-display font-semibold text-sm">Test yourself</h4>
                </div>
                <div className="grid gap-2">
                  {notes.questions.map((q) => (
                    <div key={q} className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
                      <p className="text-xs text-[var(--muted)] leading-relaxed">{q}</p>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-[var(--muted)] mt-2.5 leading-relaxed">
                  Try answering before reading each answer — recall is what makes it stick.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
