import { useEffect, useMemo, useState } from 'react';
import type { Assessment, Career, CareerDimensions } from '@/lib/supabase';
import { supabase } from '@/lib/supabase';
import { computeScores, rankCareers, pickedCareerHints, type Answers, type OtherText, type RankedCareer } from '@/lib/engine';
import { QUESTIONS } from '@/lib/questions';
import Hero from '@/components/Hero';
import InfoPage from '@/components/InfoPage';
import AssessmentWizard from '@/components/AssessmentWizard';
import Results from '@/components/Results';
import CareerDetail from '@/components/CareerDetail';
import BrowseCareers from '@/components/BrowseCareers';
import Profile from '@/components/Profile';

type View = 'home' | 'assessment' | 'results' | 'detail' | 'browse' | 'profile' | 'info';

function splitAnswers(raw: Record<string, number[] | number | string>): {
  answers: Answers;
  otherText: OtherText;
} {
  const answers: Answers = {};
  const otherText: OtherText = {};
  for (const q of QUESTIONS) {
    const v = raw[q.id];
    if (Array.isArray(v)) answers[q.id] = v;
  }
  const ot = raw.other_text;
  if (ot && typeof ot === 'object') {
    for (const [k, v] of Object.entries(ot)) {
      if (typeof v === 'string') otherText[k] = v;
    }
  }
  return { answers, otherText };
}

export default function App() {
  const [view, setView] = useState<View>('home');
  const [careers, setCareers] = useState<Career[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);

  // assessment state
  const [name, setName] = useState('');
  const [level, setLevel] = useState('Beginner');
  const [answers, setAnswers] = useState<Answers>({});
  const [otherText, setOtherText] = useState<OtherText>({});
  const [scores, setScores] = useState<CareerDimensions | null>(null);
  const [ranked, setRanked] = useState<RankedCareer[]>([]);
  const [editingSaved, setEditingSaved] = useState<Assessment | null>(null);

  // detail state
  const [selected, setSelected] = useState<Career | null>(null);
  const [selectedScore, setSelectedScore] = useState<number | undefined>(undefined);

  // info page state (opened from the home page cards)
  const [infoPageId, setInfoPageId] = useState<string | null>(null);
  // which home card's modal should re-open when navigating back one step
  const [reopenCard, setReopenCard] = useState<'trends' | 'start' | 'roadmap' | null>(null);

  useEffect(() => {
    supabase
      .from('careers')
      .select('*')
      .order('title', { ascending: true })
      .then(({ data, error }) => {
        if (error) setLoadError(error.message);
        else setCareers((data as Career[]) ?? []);
      });
  }, []);

  const rankedForResults = useMemo<RankedCareer[]>(() => ranked, [ranked]);

  const showResults = (
    finalAnswers: Answers,
    finalScores: CareerDimensions,
    ranking: RankedCareer[],
  ) => {
    setAnswers(finalAnswers);
    setScores(finalScores);
    setRanked(ranking);
    setView('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAssessmentComplete = (
    finalAnswers: Answers,
    finalScores: CareerDimensions,
    finalOtherText: OtherText,
  ) => {
    setOtherText(finalOtherText);
    const hints = pickedCareerHints(finalAnswers);
    const ranking = rankCareers(finalScores, careers, hints);
    showResults(finalAnswers, finalScores, ranking);

    // persist the assessment (update in place when editing a saved one)
    const payload = {
      name: name?.trim() || 'Student',
      level,
      answers: { ...finalAnswers, other_text: finalOtherText },
      scores: finalScores,
      recommended_careers: ranking.slice(0, 5).map((r) => ({
        career_id: r.career.id,
        score: r.score,
        title: r.career.title,
      })),
    };

    const save = editingSaved
      ? supabase.from('assessments').update(payload).eq('id', editingSaved.id)
      : supabase.from('assessments').insert(payload);

    save.then(({ error }) => {
      if (error) console.warn('Could not save assessment:', error.message);
    });
  };

  // Load a saved assessment from the Profile page.
  // mode = 'view' shows results; mode = 'edit' opens the wizard prefilled.
  const resumeAssessment = (a: Assessment, mode: 'view' | 'edit') => {
    const { answers: savedAnswers, otherText: savedOther } = splitAnswers(a.answers ?? {});
    setName(a.name || '');
    setLevel(a.level || 'Beginner');
    setEditingSaved(a);

    if (mode === 'edit') {
      setAnswers(savedAnswers);
      setOtherText(savedOther);
      setView('assessment');
    } else {
      // Re-run the ranking with the saved answers so scores are fresh.
      const savedScores = a.scores as CareerDimensions | null;
      const finalScores = savedScores ?? computeScores(savedAnswers);
      const hints = pickedCareerHints(savedAnswers);
      const ranking = rankCareers(finalScores, careers, hints);
      showResults(savedAnswers, finalScores, ranking);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startNewAssessment = () => {
    setEditingSaved(null);
    setAnswers({});
    setOtherText({});
    setScores(null);
    setRanked([]);
    setView('assessment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const pickCareer = (c: Career) => {
    const match = ranked.find((r) => r.career.id === c.id);
    setSelected(c);
    setSelectedScore(match?.score);
    setView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHome = (reopenCardId?: 'trends' | 'start' | 'roadmap') => {
    setReopenCard(reopenCardId ?? null);
    setView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Which home card each info page belongs to — back from a detail page
  // should re-open that card's modal (one step back, not straight home).
  const INFO_PARENT: Record<string, 'trends' | 'start' | 'roadmap'> = {
    'ai-jobs': 'trends',
    'data-everywhere': 'trends',
    'cyber-sec': 'trends',
    'web-gateway': 'trends',
    'one-language': 'start',
    'projects-first': 'start',
    'free-resources': 'start',
    'consistency': 'start',
    'step-1': 'roadmap',
    'step-2': 'roadmap',
    'step-3': 'roadmap',
    'step-4': 'roadmap',
  };

  const openInfoPage = (id: string) => {
    setInfoPageId(id);
    setView('info');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen relative">
      <div className="aurora" />

      {view === 'home' && (
        <Hero
          onStart={startNewAssessment}
          onBrowse={() => setView('browse')}
          onProfile={() => setView('profile')}
          onOpenInfo={openInfoPage}
          initialOpenCard={reopenCard}
          onCardClosed={() => setReopenCard(null)}
        />
      )}

      {view === 'info' && infoPageId && (
        <InfoPage
          pageId={infoPageId}
          onBack={() => goHome(INFO_PARENT[infoPageId])}
          backLabel="Back"
          onStart={startNewAssessment}
        />
      )}

      {view === 'assessment' && (
        <AssessmentWizard
          name={name} setName={setName}
          level={level} setLevel={setLevel}
          initialAnswers={editingSaved ? splitAnswers(editingSaved.answers ?? {}).answers : undefined}
          initialOtherText={editingSaved ? splitAnswers(editingSaved.answers ?? {}).otherText : undefined}
          onComplete={handleAssessmentComplete}
          onBack={goHome}
        />
      )}

      {view === 'results' && scores && (
        <Results
          name={name}
          level={level}
          ranked={rankedForResults}
          scores={scores}
          onPick={pickCareer}
          onEdit={() => setView('assessment')}
          onRestart={startNewAssessment}
          onHome={goHome}
        />
      )}

      {view === 'browse' && (
        <BrowseCareers careers={careers} onPick={pickCareer} onHome={goHome} />
      )}

      {view === 'profile' && (
        <Profile
          onHome={goHome}
          onStartNew={startNewAssessment}
          onResume={(a, mode) => resumeAssessment(a, mode)}
        />
      )}

      {view === 'detail' && selected && (
        <CareerDetail
          career={selected}
          score={selectedScore}
          onBack={() => (scores ? setView('results') : setView('browse'))}
          onPick={pickCareer}
          allCareers={careers}
        />
      )}

      {loadError && view === 'home' && (
        <p className="relative z-10 text-center text-xs text-amber-300/80 pb-10">
          Could not load career data: {loadError}
        </p>
      )}

      <footer className="relative z-10 text-center text-xs text-white/30 py-8">
        PathFinder AI — AI-based Career Guidance System · prototype
      </footer>
    </div>
  );
}
