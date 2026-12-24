import { useState } from 'react';
import { ArrowLeft, ArrowRight, X, Sparkles } from 'lucide-react';
import { getInfoPage } from '@/lib/infoPages';

interface Props {
  pageId: string;
  onBack: () => void;
  backLabel?: string;
  onStart?: () => void;
  onClose?: () => void;
}

export default function InfoPage({ pageId, onBack, backLabel, onStart, onClose }: Props) {
  const page = getInfoPage(pageId);
  const [ctaOpen, setCtaOpen] = useState(false);

  if (!page) {
    return (
      <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 py-16 text-center">
        <p className="text-[var(--muted)] mb-6">This page could not be found.</p>
        <button
          onClick={onBack}
          className="px-6 py-3 rounded-xl glass-soft text-white font-medium hover:border-white/30 transition-all"
        >
          Go back home
        </button>
      </div>
    );
  }

  const Ic = page.icon;

  return (
    <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 py-10 animate-fade-up">
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-[var(--muted)] hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> {backLabel ?? 'Back to home'}
        </button>
        {onClose && (
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-[var(--muted)] hover:text-white hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Header */}
      <header className="mb-10">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-400/20 to-teal-400/20 border border-white/10 flex items-center justify-center text-sky-300 mb-5">
          <Ic className="w-6 h-6" />
        </div>
        <p className="text-[10px] uppercase tracking-[0.25em] text-teal-300/90 mb-2">{page.eyebrow}</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight tracking-tight">{page.title}</h1>
        <p className="text-[var(--muted)] mt-5 text-base leading-relaxed">{page.intro}</p>
      </header>

      {/* Content blocks */}
      <div className="space-y-5">
        {page.blocks.map((b, i) => (
          <section
            key={b.heading}
            className="glass rounded-2xl p-6 sm:p-7 animate-fade-up"
            style={{ animationDelay: `${i * 0.06}s` }}
          >
            <h2 className="font-display font-semibold text-lg mb-4 flex items-center gap-3">
              <span className="w-7 h-7 rounded-lg bg-sky-400/10 text-sky-300 flex items-center justify-center text-xs font-bold shrink-0">
                {i + 1}
              </span>
              {b.heading}
            </h2>
            <ul className="space-y-3">
              {b.points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-sm text-[var(--muted)] leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-1.5 shrink-0" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {/* Takeaway */}
      {page.takeaway && (
        <div className="mt-6 rounded-2xl p-6 bg-gradient-to-r from-sky-500/10 to-teal-500/10 border border-sky-400/25">
          <p className="text-xs uppercase tracking-wider text-sky-300 font-semibold mb-2 flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5" /> The one thing to remember
          </p>
          <p className="text-sm text-[var(--text)] leading-relaxed">{page.takeaway}</p>
        </div>
      )}

      {/* CTA */}
      {onStart && (
        <div className="mt-8 glass rounded-2xl p-6 text-center">
          <p className="text-sm text-[var(--muted)] mb-4">
            Want to know which career path fits you best? Take the 10-question assessment.
          </p>
          {ctaOpen ? (
            <p className="text-sm text-teal-300 font-medium flex items-center justify-center gap-2">
              Opening the assessment… <ArrowRight className="w-4 h-4" />
            </p>
          ) : (
            <button
              onClick={() => { setCtaOpen(true); onStart(); }}
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-teal-500 text-slate-900 font-semibold hover:from-sky-400 hover:to-teal-400 transition-all"
            >
              Take the assessment
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
