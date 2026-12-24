import { useMemo, useState } from 'react';
import { ArrowRight, ArrowLeft, Check, CheckSquare, Square, Pencil, Home } from 'lucide-react';
import { QUESTIONS } from '@/lib/questions';
import { DIMENSIONS, DIMENSION_LABELS, computeScores, type Answers, type OtherText } from '@/lib/engine';

interface Props {
  onComplete: (
    answers: Answers,
    scores: ReturnType<typeof computeScores>,
    otherText: OtherText,
  ) => void;
  onBack: () => void;
  level: string;
  setLevel: (l: string) => void;
  name: string;
  setName: (n: string) => void;
  /** Prefilled answers when resuming/editing a saved assessment. */
  initialAnswers?: Answers;
  initialOtherText?: OtherText;
}

const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

export default function AssessmentWizard({
  onComplete, onBack, level, setLevel, name, setName,
  initialAnswers, initialOtherText,
}: Props) {
  // Step 0 = profile; steps 1..N = questions.
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>(initialAnswers ?? {});
  const [otherText, setOtherText] = useState<OtherText>(initialOtherText ?? {});
  const total = QUESTIONS.length;
  const isProfile = step === 0;
  const qIndex = step - 1;
  const question = !isProfile && qIndex >= 0 && qIndex < total ? QUESTIONS[qIndex] : null;

  const answeredCount = Object.values(answers).filter((a) => a && a.length > 0).length;
  const progress = isProfile ? 4 : Math.round(((qIndex + 1) / (total + 1)) * 100);

  const toggleOption = (qid: string, idx: number) => {
    setAnswers((prev) => {
      const current = prev[qid] ?? [];
      const next = current.includes(idx)
        ? current.filter((i) => i !== idx)
        : [...current, idx];
      return { ...prev, [qid]: next };
    });
  };

  const hasAnswered = (qid: string) => {
    const picks = answers[qid];
    if (!picks || picks.length === 0) return false;
    // "Other" alone without text doesn't count as answered
    const otherOnly = picks.every((i) => QUESTIONS.find((q) => q.id === qid)?.options[i]?.isOther);
    if (otherOnly) {
      const anyTyped = picks.some((i) => (otherText[`${qid}_${i}`] ?? '').trim().length > 0);
      return anyTyped;
    }
    return true;
  };
  const canAdvance = !isProfile && question ? hasAnswered(question.id) : false;

  const goNext = () => {
    if (isProfile) { setStep(1); return; }
    if (!canAdvance) return;
    if (step < total) setStep((s) => s + 1);
    else onComplete(answers, computeScores(answers), otherText);
  };

  const goBack = () => {
    if (step === 0) onBack();
    else setStep((s) => s - 1);
  };

  const isLast = step === total;
  const currentScores = useMemo(() => computeScores(answers), [answers]);

  return (
    <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-3xl animate-fade-up">
        {/* Header / progress */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={goBack}
            className="flex items-center gap-2 text-sm text-[var(--muted)] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {step === 0 ? 'Home' : 'Previous'}
          </button>
          <div className="flex items-center gap-3">
            {step > 0 && (
              <button
                onClick={onBack}
                className="flex items-center gap-1.5 text-sm text-[var(--muted)] hover:text-white transition-colors"
              >
                <Home className="w-4 h-4" />
                Home
              </button>
            )}
            <span className="font-display font-semibold text-white text-xs">
              {isProfile ? 'Profile' : `Question ${qIndex + 1} / ${total}`}
            </span>
          </div>
        </div>

        <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden mb-8">
          <div
            className="h-full bg-gradient-to-r from-sky-400 to-teal-400 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="glass rounded-3xl p-7 sm:p-10">
          {isProfile ? (
            <ProfileStep
              name={name} setName={setName}
              level={level} setLevel={setLevel}
              onStart={() => setStep(1)}
            />
          ) : question ? (
            <div key={question.id} className="animate-fade-up">
              <p className="text-xs uppercase tracking-[0.2em] text-sky-400/80 mb-3">
                {question.hint ?? 'Select all that apply'}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold leading-snug mb-2">
                {question.text}
              </h2>
              <p className="text-sm text-[var(--muted)] mb-6">
                You can choose more than one — pick everything that fits you.
              </p>

              <div className="grid gap-3">
                {question.options.map((opt, i) => {
                  const picks = answers[question.id] ?? [];
                  const active = picks.includes(i);
                  return (
                    <div key={i}>
                      <button
                        onClick={() => toggleOption(question.id, i)}
                        className={`w-full text-left px-5 py-4 rounded-2xl border bg-white/[0.02] hover:border-sky-400/60 hover:bg-sky-400/5 transition-all flex items-center gap-3 group ${
                          active ? 'option-active' : 'border-white/10'
                        }`}
                      >
                        <span className="shrink-0 text-sky-400">
                          {active ? <CheckSquare className="w-6 h-6" /> : <Square className="w-6 h-6 text-white/25 group-hover:text-sky-400/60" />}
                        </span>
                        <span className="text-[15px] flex-1">{opt.text}</span>
                        {opt.isOther && <Pencil className="w-4 h-4 text-[var(--muted)]" />}
                        {!opt.isOther && opt.dimension && (
                          <span className="text-[10px] uppercase tracking-wider text-[var(--muted)] hidden sm:block">
                            {DIMENSION_LABELS[opt.dimension]}
                          </span>
                        )}
                      </button>

                      {/* free-text input for "Other" options */}
                      {opt.isOther && active && (
                        <textarea
                          value={otherText[`${question.id}_${i}`] ?? ''}
                          onChange={(e) =>
                            setOtherText((prev) => ({ ...prev, [`${question.id}_${i}`]: e.target.value }))
                          }
                          placeholder="Tell us in your own words…"
                          rows={2}
                          className="mt-2 w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-sky-400/40 focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400/50 transition-colors placeholder:text-white/25 text-sm resize-none"
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* question dots / navigation */}
              <div className="flex items-center justify-between mt-8 gap-4">
                <div className="flex gap-1.5 flex-wrap">
                  {QUESTIONS.map((qq, i) => (
                    <button
                      key={qq.id}
                      onClick={() => setStep(i + 1)}
                      title={`Go to question ${i + 1}`}
                      className={`h-2 w-6 rounded-full transition-all ${
                        hasAnswered(qq.id)
                          ? 'bg-teal-400'
                          : i === qIndex
                          ? 'bg-sky-400'
                          : 'bg-white/10 hover:bg-white/20'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={goBack}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl glass-soft text-white font-medium text-sm hover:border-white/30 transition-all"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                  <button
                    onClick={goNext}
                    disabled={!canAdvance}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-500 text-slate-900 font-semibold text-sm disabled:opacity-30 disabled:cursor-not-allowed hover:bg-sky-400 transition-colors"
                  >
                    {isLast ? (
                      <>
                        See results
                        <Check className="w-4 h-4" />
                      </>
                    ) : (
                      <>
                        Next
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ) : null}

          {/* live dimension preview after a few answers */}
          {!isProfile && answeredCount >= 2 && (
            <div className="mt-8 pt-6 border-t border-white/5">
              <p className="text-[11px] uppercase tracking-wider text-[var(--muted)] mb-3">
                Your emerging profile
              </p>
              <div className="grid grid-cols-5 gap-3">
                {DIMENSIONS.map((d) => (
                  <div key={d}>
                    <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-sky-400 to-teal-400 bar-fill"
                        style={{ width: `${Math.round(currentScores[d] * 100)}%` }}
                      />
                    </div>
                    <p className="mt-1.5 text-[10px] text-[var(--muted)] truncate">{DIMENSION_LABELS[d]}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ProfileStep({
  name, setName, level, setLevel, onStart,
}: {
  name: string; setName: (n: string) => void;
  level: string; setLevel: (l: string) => void;
  onStart: () => void;
}) {
  return (
    <div className="animate-fade-up">
      <p className="text-xs uppercase tracking-[0.2em] text-sky-400/80 mb-3">Step 1 of 2</p>
      <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-2">Let's set up your profile</h2>
      <p className="text-[var(--muted)] mb-7 text-sm">
        A couple of details so we can tailor your career recommendations and learning roadmap.
      </p>

      <label className="block mb-5">
        <span className="text-sm text-[var(--muted)] mb-2 block">Your name (optional)</span>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Aarav"
          className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400/50 transition-colors placeholder:text-white/25"
        />
      </label>

      <span className="text-sm text-[var(--muted)] mb-2 block">Your current level</span>
      <div className="grid grid-cols-3 gap-3 mb-8">
        {LEVELS.map((l) => (
          <button
            key={l}
            onClick={() => setLevel(l)}
            className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
              level === l
                ? 'border-sky-400 bg-sky-400/10 text-white'
                : 'border-white/10 text-[var(--muted)] hover:border-white/25'
            }`}
          >
            {l}
          </button>
        ))}
      </div>

      <button
        onClick={onStart}
        className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-sky-500 to-teal-500 text-slate-900 font-semibold hover:from-sky-400 hover:to-teal-400 transition-all"
      >
        Start assessment
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
