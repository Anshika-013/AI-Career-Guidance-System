import { useState } from 'react';
import { ArrowLeft, ArrowRight, Search, User, CalendarDays, Pencil, Eye, Lock, EyeOff, Check, X } from 'lucide-react';
import type { Assessment } from '@/lib/supabase';
import { supabase } from '@/lib/supabase';

interface Props {
  onHome: () => void;
  onStartNew: () => void;
  onResume: (a: Assessment, mode: 'view' | 'edit') => void;
}

// Password policy: min 8 chars, at least one uppercase, one number, one special character.
function validatePassword(pw: string): string | null {
  if (pw.length < 8) return 'At least 8 characters';
  if (!/[A-Z]/.test(pw)) return 'At least one uppercase letter (A-Z)';
  if (!/[0-9]/.test(pw)) return 'At least one number (0-9)';
  if (!/[^A-Za-z0-9]/.test(pw)) return 'At least one special character (!@#$…)';
  return null;
}

async function sha256(text: string): Promise<string> {
  const data = new TextEncoder().encode(text);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

type Stage = 'lookup' | 'enterPw' | 'createPw' | 'unlocked';

export default function Profile({ onHome, onStartNew, onResume }: Props) {
  const [name, setName] = useState('');
  const [searching, setSearching] = useState(false);
  const [stage, setStage] = useState<Stage>('lookup');
  const [found, setFound] = useState<Assessment | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [pw, setPw] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [pwError, setPwError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const lookup = async () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setSearching(true);
    setError(null);
    setFound(null);
    setStage('lookup');
    const { data, error: err } = await supabase
      .from('assessments')
      .select('*')
      .eq('name', trimmed)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();
    setSearching(false);
    if (err) { setError(err.message); return; }
    if (!data) { setError(`No saved assessment found for "${trimmed}". Take the assessment once and your profile will be saved under this name.`); return; }
    const assessment = data as Assessment;
    setFound(assessment);
    // No password set yet → create one. Otherwise verify.
    setStage(assessment.passcode_hash ? 'enterPw' : 'createPw');
  };

  const submitPw = async () => {
    if (!found) return;
    setBusy(true);
    setPwError(null);
    try {
      if (stage === 'createPw') {
        const problem = validatePassword(pw);
        if (problem) { setPwError(problem); return; }
        const hash = await sha256(pw);
        const { error: upErr } = await supabase
          .from('assessments')
          .update({ passcode_hash: hash })
          .eq('id', found.id);
        if (upErr) { setPwError(upErr.message); return; }
        setStage('unlocked');
      } else {
        const hash = await sha256(pw);
        if (hash !== found.passcode_hash) {
          setPwError('Incorrect password — try again.');
          return;
        }
        setStage('unlocked');
      }
    } finally {
      setBusy(false);
    }
  };

  const rules = [
    { label: '8+ characters', ok: pw.length >= 8 },
    { label: 'Uppercase (A-Z)', ok: /[A-Z]/.test(pw) },
    { label: 'Number (0-9)', ok: /[0-9]/.test(pw) },
    { label: 'Special character (!@#$)', ok: /[^A-Za-z0-9]/.test(pw) },
  ];

  return (
    <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 py-10 animate-fade-up">
      <button onClick={onHome} className="flex items-center gap-2 text-sm text-[var(--muted)] hover:text-white transition-colors mb-8">
        <ArrowLeft className="w-4 h-4" /> Home
      </button>

      <div className="glass rounded-3xl p-7 sm:p-10">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-400/20 to-teal-400/20 border border-white/10 flex items-center justify-center text-sky-300 mb-5">
          <User className="w-7 h-7" />
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold mb-2">Your profile</h1>
        <p className="text-sm text-[var(--muted)] mb-7">
          Enter the same name you used in the assessment. Your results are protected with a password
          only you know — we never store the password itself.
        </p>

        {stage === 'lookup' && (
          <>
            <div className="flex flex-col sm:flex-row gap-3 mb-2">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && lookup()}
                placeholder="Enter your name, e.g. Aarav"
                className="flex-1 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400/50 transition-colors placeholder:text-white/25"
              />
              <button
                onClick={lookup}
                disabled={!name.trim() || searching}
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-sky-500 text-slate-900 font-semibold text-sm disabled:opacity-30 hover:bg-sky-400 transition-colors"
              >
                <Search className="w-4 h-4" />
                {searching ? 'Looking up…' : 'Find my profile'}
              </button>
            </div>
            {error && <p className="text-sm text-amber-300/90 mt-4">{error}</p>}
          </>
        )}

        {(stage === 'enterPw' || stage === 'createPw') && found && (
          <div className="animate-scale-in">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-sky-400/10 text-sky-300 flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <p className="font-display font-semibold">{found.name}'s profile</p>
                <p className="text-xs text-[var(--muted)]">
                  {stage === 'createPw' ? 'Create a password to protect your results' : 'Enter your password to continue'}
                </p>
              </div>
            </div>

            <div className="relative mb-2">
              <input
                type={showPw ? 'text' : 'password'}
                value={pw}
                onChange={(e) => { setPw(e.target.value); setPwError(null); }}
                onKeyDown={(e) => e.key === 'Enter' && submitPw()}
                placeholder={stage === 'createPw' ? 'Create a strong password' : 'Your password'}
                autoFocus
                className="w-full px-4 py-3 pr-12 rounded-xl bg-white/[0.03] border border-white/10 focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400/50 transition-colors placeholder:text-white/25"
              />
              <button
                onClick={() => setShowPw((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[var(--muted)] hover:text-white transition-colors"
              >
                {showPw ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            {stage === 'createPw' && (
              <div className="grid grid-cols-2 gap-1.5 mt-3 mb-2">
                {rules.map((r) => (
                  <div key={r.label} className={`flex items-center gap-1.5 text-[11px] ${r.ok ? 'text-teal-300' : 'text-[var(--muted)]'}`}>
                    {r.ok ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                    {r.label}
                  </div>
                ))}
              </div>
            )}

            {pwError && <p className="text-xs text-red-300/90 mt-3">{pwError}</p>}

            <div className="flex gap-3 mt-5">
              <button
                onClick={submitPw}
                disabled={!pw || busy}
                className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-sky-500 text-slate-900 font-semibold text-sm disabled:opacity-30 hover:bg-sky-400 transition-colors"
              >
                <Lock className="w-4 h-4" />
                {busy ? 'Checking…' : stage === 'createPw' ? 'Save password & continue' : 'Unlock'}
              </button>
              <button
                onClick={() => { setStage('lookup'); setPw(''); setPwError(null); }}
                className="px-5 py-3 rounded-xl glass-soft text-white font-medium text-sm hover:border-white/30 transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {stage === 'unlocked' && found && (
          <div className="mt-2 pt-7 border-t border-white/10 animate-scale-in">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <p className="font-display font-semibold text-lg">{found.name}</p>
                <p className="text-xs text-[var(--muted)] flex items-center gap-1.5 mt-0.5">
                  <CalendarDays className="w-3.5 h-3.5" />
                  Last assessment: {new Date(found.created_at).toLocaleDateString()} · Level: {found.level}
                </p>
              </div>
              {found.recommended_careers?.[0] && (
                <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-sky-400/15 border border-sky-400/40 text-sky-300">
                  Top match: {found.recommended_careers[0].title} ({found.recommended_careers[0].score}%)
                </span>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <button
                onClick={() => onResume(found, 'view')}
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-teal-500 text-slate-900 font-semibold text-sm hover:from-sky-400 hover:to-teal-400 transition-all"
              >
                <Eye className="w-4 h-4" /> View my results
              </button>
              <button
                onClick={() => onResume(found, 'edit')}
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl glass-soft text-white font-medium text-sm hover:border-white/30 transition-all"
              >
                <Pencil className="w-4 h-4" /> Edit my answers
              </button>
            </div>
          </div>
        )}

        {stage === 'lookup' && (
          <div className="mt-8 pt-6 border-t border-white/5">
            <p className="text-xs text-[var(--muted)] mb-3">New here, or want a fresh start?</p>
            <button
              onClick={onStartNew}
              className="flex items-center gap-2 text-sm font-medium text-sky-300 hover:text-sky-200 transition-colors"
            >
              Take a new assessment <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
