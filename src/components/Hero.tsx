import { useState } from 'react';
import { ArrowRight, Sparkles, Compass, X, Flame, GraduationCap, Lightbulb, User, Mail, MapPin, Phone, Bot, TrendingUp, ShieldCheck } from 'lucide-react';

interface Props {
  onStart: () => void;
  onBrowse: () => void;
  onProfile: () => void;
  onOpenInfo: (pageId: string) => void;
  initialOpenCard?: 'trends' | 'start' | 'roadmap' | null;
  onCardClosed?: () => void;
}

type NavTab = 'about' | 'careers' | 'contact';

const CAREER_TRENDS = [
  { icon: Bot, page: 'ai-jobs', title: 'AI jobs are exploding', text: 'AI/ML roles are among the fastest-growing jobs worldwide. India alone is expected to need over 1 million AI professionals by 2028 — students who start now will have a huge advantage.' },
  { icon: TrendingUp, page: 'data-everywhere', title: 'Data is everywhere', text: 'Every company — from cricket leagues to hospitals — hires data roles. Data Scientist and Data Engineer consistently rank among the top jobs globally for pay and demand.' },
  { icon: ShieldCheck, page: 'cyber-sec', title: 'Cybersecurity never sleeps', text: 'There is a global shortage of cybersecurity professionals (millions of unfilled jobs). It is one of the few fields where demand massively outstrips supply.' },
  { icon: Flame, page: 'web-gateway', title: 'Web dev is still the gateway', text: 'Web development remains the easiest entry into tech — no degree gate, free tools, and a portfolio matters more than marks. Many devs start earning with freelance projects while still studying.' },
];

const START_TIPS = [
  { page: 'one-language', title: 'Pick ONE language first', text: 'Beginners often jump between languages and master none. Pick Python (for AI/data) or JavaScript (for web) and stick with it for 3 months before touching another.' },
  { page: 'projects-first', title: 'Projects > certificates', text: 'Ten finished certificates impress nobody; one working project does. After every topic you learn, build something tiny that uses it — that is what gets interviews.' },
  { page: 'free-resources', title: 'Free resources are enough', text: 'You do not need paid courses to start: freeCodeCamp, CS50, Kaggle Learn, The Odin Project, and the official docs cover everything. Pay for courses only after free ones stop working for you.' },
  { page: 'consistency', title: 'Consistency beats intensity', text: '1 focused hour daily beats a 10-hour Sunday marathon. Your brain learns to code through repetition — set a tiny daily target and never miss twice in a row.' },
];

const SKILL_ROADMAP = [
  { step: '1', page: 'step-1', title: 'Know your direction', text: 'Take our assessment to see which careers actually match your interests — starting without a direction is the #1 reason students waste months.' },
  { step: '2', page: 'step-2', title: 'One language + one tool', text: 'Month 1-2: learn one language deeply (Python or JavaScript) and Git/GitHub. Just these two already put you ahead of most beginners.' },
  { step: '3', page: 'step-3', title: 'Build a starter project', text: 'Month 3: build something real — a personal website, a simple AI tool, a data dashboard. Ugly is fine; finished is what matters.' },
  { step: '4', page: 'step-4', title: 'Go deep on your path', text: 'Month 4+: follow the full roadmap for your chosen career (every career page on our site has one) and keep adding projects to your portfolio.' },
];

export default function Hero({ onStart, onBrowse, onProfile, onOpenInfo, initialOpenCard, onCardClosed }: Props) {
  const [open, setOpen] = useState<string | null>(initialOpenCard ?? null);
  const [tab, setTab] = useState<NavTab>('about');

  const navTabs: { id: NavTab; label: string }[] = [
    { id: 'about', label: 'About' },
    { id: 'careers', label: 'Careers' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleTab = (t: NavTab) => {
    if (t === 'contact') {
      setTab('contact');
    } else {
      setTab(t);
      if (t === 'careers') onBrowse();
    }
  };

  const openInfo = (id: string) => {
    setOpen(null);
    onOpenInfo(id);
  };

  const closeCard = () => {
    setOpen(null);
    onCardClosed?.();
  };

  return (
    <div className="relative z-10">
      {/* Nav */}
      <header className="max-w-6xl mx-auto px-5 sm:px-8 pt-7 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 to-teal-400 flex items-center justify-center text-slate-900">
            <Compass className="w-5 h-5" />
          </div>
          <span className="font-display font-semibold text-lg tracking-tight">PathFinder AI</span>
        </div>

        <div className="hidden sm:flex items-center gap-1 p-1 rounded-xl glass-soft">
          {navTabs.map((t) => (
            <button
              key={t.id}
              onClick={() => handleTab(t.id)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                tab === t.id ? 'bg-sky-400/15 text-sky-300' : 'text-[var(--muted)] hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <button
          onClick={onProfile}
          className="flex items-center gap-2 text-sm text-[var(--muted)] hover:text-white transition-colors"
        >
          <User className="w-4 h-4" />
          Profile
        </button>
      </header>

      {/* Mobile nav tabs */}
      <div className="sm:hidden max-w-6xl mx-auto px-5 pt-5 flex items-center gap-1 p-1 rounded-xl glass-soft w-fit">
        {navTabs.map((t) => (
          <button
            key={t.id}
            onClick={() => handleTab(t.id)}
            className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all ${
              tab === t.id ? 'bg-sky-400/15 text-sky-300' : 'text-[var(--muted)]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-soft text-xs text-sky-300 mb-7 animate-fade-up">
          <Sparkles className="w-3.5 h-3.5" />
          AI-powered career guidance for students
        </div>

        <h1 className="font-display text-4xl sm:text-6xl font-bold leading-[1.05] tracking-tight max-w-4xl mx-auto animate-fade-up" style={{ animationDelay: '0.05s' }}>
          Find the <span className="text-gradient">career path</span> that fits <br className="hidden sm:block" />
          your skills and interests
        </h1>

        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl mx-auto mt-6 leading-relaxed animate-fade-up" style={{ animationDelay: '0.1s' }}>
          Answer a few questions about what you enjoy and how you think. Our engine matches you to
          real career paths, the technologies to learn, and a step-by-step roadmap to get there.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-9 animate-fade-up" style={{ animationDelay: '0.15s' }}>
          <button
            onClick={onStart}
            className="group flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-sky-500 to-teal-500 text-slate-900 font-semibold hover:from-sky-400 hover:to-teal-400 transition-all shadow-lg shadow-sky-500/20"
          >
            Take the assessment
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
          <button
            onClick={onBrowse}
            className="px-7 py-3.5 rounded-xl glass-soft text-white font-medium hover:border-white/30 transition-all"
          >
            Explore career paths
          </button>
        </div>
      </section>

      {/* About + info cards */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-24">
        <div className="text-center mb-10 animate-fade-up">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
            About this website
          </h2>
          <p className="text-[var(--muted)] mt-3 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            PathFinder AI is an AI-based career guidance system built for students. It analyzes your
            interests, skills, and academic background, then recommends career paths, the
            technologies to learn, and a learning roadmap tuned to your level. Below — three things
            every student should know before choosing a career.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 text-left stagger">
          <button onClick={() => setOpen('trends')} className="glass rounded-2xl p-6 lift text-left group">
            <div className="w-10 h-10 rounded-xl bg-sky-400/10 text-sky-300 flex items-center justify-center mb-4">
              <Flame className="w-5 h-5" />
            </div>
            <h3 className="font-display font-semibold text-base mb-2">Careers in demand right now</h3>
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              Which fields are booming in 2025 — AI, data, cybersecurity — and what it means for you.
            </p>
            <span className="inline-flex items-center gap-1.5 mt-4 text-xs font-medium text-sky-300 group-hover:gap-2.5 transition-all">
              Read more <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <button onClick={() => setOpen('start')} className="glass rounded-2xl p-6 lift text-left group">
            <div className="w-10 h-10 rounded-xl bg-teal-400/10 text-teal-300 flex items-center justify-center mb-4">
              <Lightbulb className="w-5 h-5" />
            </div>
            <h3 className="font-display font-semibold text-base mb-2">Truths no one tells beginners</h3>
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              Practical advice that saves months of confusion — projects vs certificates, free resources, daily habits.
            </p>
            <span className="inline-flex items-center gap-1.5 mt-4 text-xs font-medium text-teal-300 group-hover:gap-2.5 transition-all">
              Read more <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <button onClick={() => setOpen('roadmap')} className="glass rounded-2xl p-6 lift text-left group">
            <div className="w-10 h-10 rounded-xl bg-violet-400/10 text-violet-300 flex items-center justify-center mb-4">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h3 className="font-display font-semibold text-base mb-2">Start from zero — the plan</h3>
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              A simple month-by-month plan to go from absolute beginner to your first real project.
            </p>
            <span className="inline-flex items-center gap-1.5 mt-4 text-xs font-medium text-violet-300 group-hover:gap-2.5 transition-all">
              Read more <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      </section>

      {/* Contact modal (from nav tab) */}
      {tab === 'contact' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm animate-fade-in"
          onClick={() => setTab('about')}
        >
          <div
            className="glass rounded-3xl p-7 sm:p-9 max-w-md w-full animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <h3 className="font-display font-semibold text-2xl">Contact us</h3>
              <button
                onClick={() => setTab('about')}
                className="p-1.5 rounded-lg text-[var(--muted)] hover:text-white hover:bg-white/5 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                <div className="w-10 h-10 rounded-xl bg-sky-400/10 text-sky-300 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-[var(--muted)]">Email</p>
                  <p className="text-sm font-medium">hello@pathfinder-ai.app</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                <div className="w-10 h-10 rounded-xl bg-teal-400/10 text-teal-300 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-[var(--muted)]">Phone</p>
                  <p className="text-sm font-medium">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                <div className="w-10 h-10 rounded-xl bg-violet-400/10 text-violet-300 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-[var(--muted)]">Location</p>
                  <p className="text-sm font-medium">Mumbai, India</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Info modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm animate-fade-in"
          onClick={closeCard}
        >
          <div
            className="glass rounded-3xl p-7 sm:p-9 max-w-2xl w-full animate-scale-in max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              {open === 'trends' && (
                <h3 className="font-display font-semibold text-2xl">Careers in demand right now</h3>
              )}
              {open === 'start' && (
                <h3 className="font-display font-semibold text-2xl">Truths no one tells beginners</h3>
              )}
              {open === 'roadmap' && (
                <h3 className="font-display font-semibold text-2xl">Start from zero — the plan</h3>
              )}
              <button
                onClick={closeCard}
                className="p-1.5 rounded-lg text-[var(--muted)] hover:text-white hover:bg-white/5 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {open === 'trends' && (
              <div className="grid gap-2">
                {CAREER_TRENDS.map((t) => (
                  <button
                    key={t.title}
                    onClick={() => onOpenInfo(t.page)}
                    className="flex items-center gap-3.5 p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-sky-400/40 hover:bg-sky-400/[0.06] transition-all text-left group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-sky-400/10 text-sky-300 flex items-center justify-center shrink-0">
                      <t.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-display font-semibold text-sm mb-1">{t.title}</h4>
                      <p className="text-xs text-[var(--muted)] leading-relaxed">{t.text}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[var(--muted)] group-hover:text-sky-300 group-hover:translate-x-0.5 transition-all shrink-0" />
                  </button>
                ))}
              </div>
            )}

            {open === 'start' && (
              <div className="grid gap-2">
                {START_TIPS.map((t) => (
                  <button
                    key={t.title}
                    onClick={() => onOpenInfo(t.page)}
                    className="flex items-center gap-3.5 p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-teal-400/40 hover:bg-teal-400/[0.06] transition-all text-left group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-teal-400/10 text-teal-300 flex items-center justify-center shrink-0">
                      <Lightbulb className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-display font-semibold text-sm mb-1">{t.title}</h4>
                      <p className="text-xs text-[var(--muted)] leading-relaxed">{t.text}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[var(--muted)] group-hover:text-teal-300 group-hover:translate-x-0.5 transition-all shrink-0" />
                  </button>
                ))}
              </div>
            )}

            {open === 'roadmap' && (
              <div className="grid gap-2">
                {SKILL_ROADMAP.map((s) => (
                  <button
                    key={s.step}
                    onClick={() => onOpenInfo(s.page)}
                    className="flex items-center gap-3.5 p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-violet-400/40 hover:bg-violet-400/[0.06] transition-all text-left group"
                  >
                    <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 to-teal-400 flex items-center justify-center text-sm font-bold text-slate-900 shrink-0">
                      {s.step}
                    </span>
                    <div className="flex-1">
                      <h4 className="font-display font-semibold text-sm mb-1">{s.title}</h4>
                      <p className="text-xs text-[var(--muted)] leading-relaxed">{s.text}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[var(--muted)] group-hover:text-violet-300 group-hover:translate-x-0.5 transition-all shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
