import type { LucideIcon } from 'lucide-react';
import {
  Bot, TrendingUp, ShieldCheck, Flame, Lightbulb, Rocket, CalendarCheck,
  Compass, Layers, FolderOpen, GraduationCap,
} from 'lucide-react';

export interface InfoPageContent {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  icon: LucideIcon;
  blocks: { heading: string; points: string[] }[];
  takeaway?: string;
}

export const INFO_PAGES: Record<string, InfoPageContent> = {
  // ---- Careers in demand right now ----
  'ai-jobs': {
    id: 'ai-jobs',
    eyebrow: 'Careers in demand',
    title: 'AI jobs are exploding',
    icon: Bot,
    intro:
      'AI/ML roles are among the fastest-growing jobs worldwide. India alone is expected to need over 1 million AI professionals by 2028 — students who start now will have a huge advantage. Here is what is really happening and how to position yourself.',
    blocks: [
      {
        heading: 'Which roles are growing fastest',
        points: [
          'ML Engineer — builds and deploys the models behind AI products. The most in-demand AI role in India right now.',
          'Data Scientist — turns data into predictions and business decisions.',
          'AI/ML product roles — companies now hire people who understand both AI basics and users.',
          'Prompt engineering and LLM application development — new roles that barely existed three years ago.',
        ],
      },
      {
        heading: 'Why the demand is real (not just hype)',
        points: [
          'Every company is adding AI features, but far fewer people can build them — the supply of skilled people is tiny compared to demand.',
          'Government and industry reports (NASSCOM, WEF) consistently list AI/ML among the top emerging jobs in India.',
          'Salaries for even entry AI/ML roles are above most other entry tech roles — because the skill is genuinely rare.',
        ],
      },
      {
        heading: 'What you should do as a student',
        points: [
          'Get strong in Python first — it is the language of 90% of AI work.',
          'Learn the math that matters: linear algebra basics, probability, statistics. You do not need to be a genius — just comfortable.',
          'Build 2-3 small ML projects (a spam classifier, a movie recommender) and put them on GitHub.',
          'Learn one deep learning tool (PyTorch or TensorFlow) — pick one, not both at once.',
        ],
      },
    ],
    takeaway:
      'The window is open right now. Two consistent years of focused learning while you study can make you one of the few genuinely skilled AI graduates in your batch.',
  },
  'data-everywhere': {
    id: 'data-everywhere',
    eyebrow: 'Careers in demand',
    title: 'Data is everywhere',
    icon: TrendingUp,
    intro:
      'Every company — from cricket leagues to hospitals — hires data roles. Data Scientist and Data Engineer consistently rank among the top jobs globally for pay and demand. Here is the honest map of data careers.',
    blocks: [
      {
        heading: 'The data career family (they are different jobs)',
        points: [
          'Data Analyst — answers business questions with dashboards and reports. Easiest entry point; SQL + Excel + Power BI/Tableau.',
          'Data Scientist — predicts and models (ML, statistics). Builds on analyst skills plus Python and math.',
          'Data Engineer — builds the pipelines that move and store data. Heavy SQL, Python, Spark, cloud. Highest demand, least crowded.',
          'Analytics Engineer — the bridge: clean data models using tools like dbt.',
        ],
      },
      {
        heading: 'Skills every one of them needs',
        points: [
          'SQL — the single most requested skill in every data job posting. Non-negotiable.',
          'Python (pandas) — for anything beyond what SQL can do.',
          'Communication — explaining findings in simple language is what actually gets analysts promoted.',
        ],
      },
      {
        heading: 'How to start this month',
        points: [
          'Finish an interactive SQL course (sqlbolt.com) — a weekend of honest effort.',
          'Pick a dataset you love (IPL, movies, your own UPI statement) and answer 10 real questions with it.',
          'Publish one dashboard to Tableau Public or Power BI service — it becomes a portfolio link on your LinkedIn.',
        ],
      },
    ],
    takeaway:
      'Data roles are the most accessible tech careers for non-CS students too — your degree branch matters far less than a visible portfolio of real analysis.',
  },
  'cyber-sec': {
    id: 'cyber-sec',
    eyebrow: 'Careers in demand',
    title: 'Cybersecurity never sleeps',
    icon: ShieldCheck,
    intro:
      'There is a global shortage of cybersecurity professionals — millions of unfilled jobs. It is one of the few fields where demand massively outstrips supply, and it will stay that way as long as attackers keep attacking.',
    blocks: [
      {
        heading: 'The main directions inside security',
        points: [
          'SOC / Security Analyst — monitors alerts and hunts threats. The classic entry job.',
          'Penetration Tester (ethical hacker) — paid to break into systems with permission.',
          'Security Engineer — builds the defenses: firewalls, IAM, secure pipelines.',
          'GRC (Governance, Risk, Compliance) — the less technical side: audits, policies, standards.',
        ],
      },
      {
        heading: 'Why the shortage will not end soon',
        points: [
          'Every company moving to cloud creates new attack surface faster than defenders are trained.',
          'AI is helping attackers too — phishing and deepfakes raise the value of human security experts.',
          'Regulations (DPDP Act in India, GDPR globally) force companies to hire security staff.',
        ],
      },
      {
        heading: 'How to start safely and legally',
        points: [
          'Learn networking basics first (TCP/IP, DNS, ports) — security is 50% networking.',
          'Practice only on legal platforms: TryHackMe, HackTheBox, OverTheWire. Never test systems you do not own.',
          'Aim for beginner certifications later: CompTIA Security+ or Google Cybersecurity Certificate.',
        ],
      },
    ],
    takeaway:
      'Security rewards curiosity and patience more than marks. Six months of consistent labs on TryHackMe can make you employable at the junior SOC level.',
  },
  'web-gateway': {
    id: 'web-gateway',
    eyebrow: 'Careers in demand',
    title: 'Web dev is still the gateway',
    icon: Flame,
    intro:
      'Web development remains the easiest entry into tech — no degree gate, free tools, and a portfolio matters more than marks. Many devs start earning with freelance projects while still studying. Here is why it is still the smartest first door.',
    blocks: [
      {
        heading: 'Why it is the best first career door',
        points: [
          'Instant feedback — you write code and see the result in the browser. That fast loop keeps beginners going.',
          'Every company needs a web presence — from local shops to unicorns, so jobs exist in every city and remote.',
          'The skills transfer: React ideas carry into React Native (mobile), Node.js ideas into backend and full-stack.',
        ],
      },
      {
        heading: 'The honest 2026 landscape',
        points: [
          'Plain HTML/CSS alone is not a career anymore — learn JavaScript deeply, then a framework like React.',
          'AI tools can write boilerplate, which means employers pay for people who understand, debug, and ship — not just paste.',
          'Full-stack (frontend + backend + database) juniors are the most hireable profile.',
        ],
      },
      {
        heading: 'Your 6-month path',
        points: [
          'Months 1-2: HTML, CSS, JavaScript fundamentals (freeCodeCamp / The Odin Project).',
          'Months 3-4: React + build 2 real projects (not clones of tutorials).',
          'Months 5-6: Node.js + a database, deploy everything online, and apply with your portfolio link — not just a resume.',
        ],
      },
    ],
    takeaway:
      'Ten finished certificates impress nobody; three deployed projects with links get interviews. Web dev is where you can show that fastest.',
  },

  // ---- Truths no one tells beginners ----
  'one-language': {
    id: 'one-language',
    eyebrow: 'Truths for beginners',
    title: 'Pick ONE language first',
    icon: Lightbulb,
    intro:
      'Beginners often jump between languages and master none. It feels like progress ("I know Python AND JavaScript AND Java!") but it is the most common reason students waste their first year.',
    blocks: [
      {
        heading: 'Why jumping hurts you',
        points: [
          'Programming concepts (loops, functions, data structures) are 80% of the work — you learn them by going DEEP in one language, not shallow in three.',
          'Every language switch resets your confidence to zero right when things get hard — and things always get hard around week 3.',
          'Interviewers test depth, not variety. One language solved well beats five languages barely known.',
        ],
      },
      {
        heading: 'Which one to pick (simple rule)',
        points: [
          'Want AI/ML or data? Pick Python. Full stop.',
          'Want web or app development? Pick JavaScript (with HTML/CSS alongside).',
          'Confused? Pick Python anyway — it reads like English and transfers everywhere later.',
        ],
      },
      {
        heading: 'The 3-month rule',
        points: [
          'Give your one language 3 months of daily practice before even touching another.',
          'Track what you build, not what you watch: one tiny project per week.',
          'After 3 months, the second language will take you weeks — not months — because the concepts already live in your head.',
        ],
      },
    ],
    takeaway:
      'Depth first, breadth later. The second language is a reward you earn, not a backup plan you need on day one.',
  },
  'projects-first': {
    id: 'projects-first',
    eyebrow: 'Truths for beginners',
    title: 'Projects > certificates',
    icon: Rocket,
    intro:
      'Ten finished certificates impress nobody; one working project does. Recruiters spend seconds on your resume — a GitHub link with real, running projects changes the conversation instantly.',
    blocks: [
      {
        heading: 'Why certificates alone fail',
        points: [
          'A certificate proves you sat through videos. A project proves you can create — which is the only thing the job actually needs.',
          'Course platforms sell certificates; companies hire portfolios. Optimize for who is actually paying you.',
          'In interviews, every project becomes a story: what broke, how you fixed it. That is where beginners shine or disappear.',
        ],
      },
      {
        heading: 'The project ladder (climb it in order)',
        points: [
          'Level 1 — a calculator, quiz app, or expense tracker in one file. Proves you can start and finish.',
          'Level 2 — something with data: weather app with an API, a dashboard from a CSV. Proves you can connect things.',
          'Level 3 — a full project with a database and login (even simple). This is resume-worthy.',
          'Put every level on GitHub with a README: what it does, how to run it, screenshot.',
        ],
      },
      {
        heading: 'How to pick projects that teach',
        points: [
          'Build things YOU would use — a note app for your study plan, an IPL score tracker. Motivation survives longer.',
          'Follow the 20% rule: watch/read at most 20% of a tutorial, then close it and build the rest yourself.',
          'Ugly and finished beats beautiful and abandoned. Every single time.',
        ],
      },
    ],
    takeaway:
      'After every topic you learn, build something tiny that uses it within 48 hours — that is the habit that gets interviews.',
  },
  'free-resources': {
    id: 'free-resources',
    eyebrow: 'Truths for beginners',
    title: 'Free resources are enough',
    icon: CalendarCheck,
    intro:
      'You do not need paid courses to start. freeCodeCamp, CS50, Kaggle Learn, The Odin Project, and official documentation cover everything — pay for courses only after free ones stop working for you.',
    blocks: [
      {
        heading: 'The free stack that rivals any paid course',
        points: [
          'freeCodeCamp — web dev, Python, data: full structured curricula with projects, 100% free.',
          'CS50 (Harvard, free on edX/YouTube) — the best "how computers actually work" foundation ever recorded.',
          'The Odin Project — full-stack web dev path that forces you to build.',
          'Kaggle Learn — hands-on Python, pandas, and ML in the browser, no setup.',
          'Official docs (react.dev, python.org, sqlbolt) — boring-looking, brutally effective.',
        ],
      },
      {
        heading: 'When paying actually makes sense',
        points: [
          'When you need structure and deadlines and have already failed twice with free resources.',
          'For a recognized certification in some fields (cloud, security) where the exam itself matters.',
          'Never as your FIRST step — if you have not finished a free course, a paid one will not fix that.',
        ],
      },
      {
        heading: 'YouTube channels worth your time',
        points: [
          'freeCodeCamp\'s channel — full multi-hour courses on almost everything.',
          'Traversy Media and Net Ninja — crisp web dev tutorials.',
          'StatQuest — statistics and ML concepts explained with patience and humor.',
        ],
      },
    ],
    takeaway:
      'The internet already contains a world-class CS education for free. The only paid requirement is your own daily attention.',
  },
  'consistency': {
    id: 'consistency',
    eyebrow: 'Truths for beginners',
    title: 'Consistency beats intensity',
    icon: CalendarCheck,
    intro:
      '1 focused hour daily beats a 10-hour Sunday marathon. Your brain learns to code through repetition — set a tiny daily target and never miss twice in a row.',
    blocks: [
      {
        heading: 'Why marathons fail',
        points: [
          'Skill comes from spaced repetition — touching code daily wires it deeper than one heroic session.',
          'Sunday marathons create burnout and guilt; small daily wins create momentum.',
          'Attendance matters more than performance: showing up badly 6 days a week beats showing up brilliantly once.',
        ],
      },
      {
        heading: 'Build a system, not motivation',
        points: [
          'Fix a time and place (even 30 minutes after dinner) — decisions drain willpower, routines do not.',
          'Set a floor you cannot fail: "open the editor and write one line" counts. Starting is the hard part.',
          'The never-miss-twice rule: missing one day is life; missing two starts a new habit — of missing.',
        ],
      },
      {
        heading: 'Track it visibly',
        points: [
          'GitHub\'s green squares are a free streak tracker — commit something tiny every day.',
          'Keep a one-line learning log: "today I learned X". Reread it monthly — the progress will surprise you.',
          'Join a study group or find one accountability friend; public commitment doubles follow-through.',
        ],
      },
    ],
    takeaway:
      'A year of one honest hour a day makes you more skilled than 95% of students who "plan to start soon". Small and daily wins.',
  },

  // ---- Start from zero: the plan ----
  'step-1': {
    id: 'step-1',
    eyebrow: 'The plan · Step 1',
    title: 'Know your direction',
    icon: Compass,
    intro:
      'Take our assessment to see which careers actually match your interests — starting without a direction is the #1 reason students waste months. Here is how to use that direction well.',
    blocks: [
      {
        heading: 'Why direction first, skills second',
        points: [
          'The same 6 months spent on the right path makes you employable; on the wrong path it makes you only tired.',
          'A direction does not lock you forever — it just gives your next 3 months a target. You can and should re-assess.',
          'Confusion feels safe but is expensive: every "maybe I should learn X instead" week is a week of depth lost.',
        ],
      },
      {
        heading: 'How to choose honestly',
        points: [
          'Notice what you already do for fun — editing videos, organizing spreadsheets, styling your blog — each maps to a real career.',
          'Try a 2-hour taste of each path that attracts you (a tiny Python script, a small webpage, a SQL query) before committing.',
          'Talk to people 2-3 years ahead of you — their day-to-day reality beats any brochure.',
        ],
      },
      {
        heading: 'Turn the direction into a target',
        points: [
          'Write one sentence: "By next December, I want to build [type of project] using [technologies]."',
          'Find 3 job postings for that role today and note the skills they repeat — that list is your syllabus.',
          'Share the target with one person who will ask you about it monthly.',
        ],
      },
    ],
    takeaway:
      'An honest direction plus a written target turns "I am learning coding" into "I am becoming a developer" — a different thing entirely.',
  },
  'step-2': {
    id: 'step-2',
    eyebrow: 'The plan · Step 2',
    title: 'One language + one tool',
    icon: Layers,
    intro:
      'Months 1-2: learn one language deeply (Python or JavaScript) and Git/GitHub. Just these two already put you ahead of most beginners. Here is exactly how to spend those two months.',
    blocks: [
      {
        heading: 'Month 1 — the language',
        points: [
          'Weeks 1-2: variables, data types, if/else, loops, functions — small exercises daily.',
          'Weeks 3-4: lists/arrays, dictionaries/objects, string handling, reading files, and a 30-line mini project.',
          'Resource: freeCodeCamp or Kaggle Learn for Python; freeCodeCamp or javascript.info for JavaScript.',
        ],
      },
      {
        heading: 'Month 2 — Git/GitHub (the tool that gets you hired)',
        points: [
          'Learn the daily flow: edit → git add → git commit → git push. That alone puts your work on a public profile.',
          'Learn branches when you need them — do not study Git theory for weeks; use it for real.',
          'Play learngitbranching.js.org for an afternoon — it teaches visually what articles make confusing.',
        ],
      },
      {
        heading: 'What "learned it" means (be honest with yourself)',
        points: [
          'You can build the mini project again from scratch without the tutorial open.',
          'You can read someone else\'s simple code and explain what it does.',
          'You have pushed at least 15 commits to GitHub — evidence beats memory.',
        ],
      },
    ],
    takeaway:
      'Two months, two things, done deeply. Most students fail not from learning too little, but from learning too many things lightly.',
  },
  'step-3': {
    id: 'step-3',
    eyebrow: 'The plan · Step 3',
    title: 'Build a starter project',
    icon: FolderOpen,
    intro:
      'Month 3: build something real — a personal website, a simple AI tool, a data dashboard. Ugly is fine; finished is what matters. This is the month you stop being a student of tutorials.',
    blocks: [
      {
        heading: 'Choosing a starter project that works',
        points: [
          'It should need ONLY what you already learned — a new framework is a different month, not this one.',
          'It should do something real: track your expenses, show your resume, analyze data you care about.',
          'Scope it to 2-3 weeks. Anything bigger at this stage dies half-built.',
        ],
      },
      {
        heading: 'Ideas that fit every direction',
        points: [
          'Web: your own portfolio site — it doubles as your resume and GitHub showcase.',
          'AI/ML: a spam detector or movie recommender using scikit-learn on a Kaggle dataset.',
          'Data: a dashboard from an IPL or movies dataset with 5 clear insights written on top.',
          'Write a short README for it: what it does, a screenshot, how to run it. This habit is gold.',
        ],
      },
      {
        heading: 'How to actually finish',
        points: [
          'Version 0.1 rule: make it work for ONE input, ONE output. Then improve.',
          'When stuck more than 30 minutes, search the exact error — then ask a community (Stack Overflow, Discord, college seniors).',
          'Ship it imperfect. Deploy (GitHub Pages / Vercel / a public notebook) and share the link. Finished feels amazing and fuels month 4.',
        ],
      },
    ],
    takeaway:
      'One finished project changes how you see yourself: from "learning to code" to "someone who builds things". Protect that milestone.',
  },
  'step-4': {
    id: 'step-4',
    eyebrow: 'The plan · Step 4',
    title: 'Go deep on your path',
    icon: GraduationCap,
    intro:
      'Month 4+: follow the full roadmap for your chosen career (every career page on our site has one) and keep adding projects to your portfolio. This is where you turn momentum into employability.',
    blocks: [
      {
        heading: 'Use the roadmap properly',
        points: [
          'Open your career\'s detail page and work phase by phase — each phase has topics, free resources, and a milestone.',
          'Click every technology and topic on those pages: each opens simple notes from basics to advanced.',
          'Do not skip phases because they look basic — the milestones are how you prove progress to yourself.',
        ],
      },
      {
        heading: 'Portfolio-building rhythm',
        points: [
          'One project per phase, however small. Six small finished projects beat one giant abandoned dream.',
          'Polish two of them into "flagships": deployed, documented, with a clear README and screenshots.',
          'Update your LinkedIn with each finished project — recruiters search for exactly this evidence.',
        ],
      },
      {
        heading: 'The student advantage (use it before it expires)',
        points: [
          'Free cloud credits (GitHub Student Pack, AWS Educate), free certifications from college programs, internship eligibility.',
          'Open-source contributions count double: real collaboration experience on your resume while still studying.',
          'Start applying to internships 3-4 months before you feel "ready" — feeling ready arrives after applying, not before.',
        ],
      },
    ],
    takeaway:
      'Month 4 onward, every week should produce one visible artifact: a commit streak, a project, a blog post. Visibility compounds.',
  },
};

export function getInfoPage(id: string): InfoPageContent | null {
  return INFO_PAGES[id] ?? null;
}
