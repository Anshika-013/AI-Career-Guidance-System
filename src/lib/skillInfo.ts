export interface SkillInfo {
  what: string;
  start: string;
}

const INFO: Record<string, SkillInfo> = {
  javascript: {
    what: 'The programming language of the web. Almost every website runs JavaScript — it makes pages interactive, handles clicks, and talks to servers.',
    start: 'Start with "JavaScript Fundamentals" on freeCodeCamp or the MDN docs. Practice by building a to-do app or a small calculator in the browser.',
  },
  typescript: {
    what: 'JavaScript with type checking added. It catches mistakes before your code runs, which is why big companies and most modern projects use it.',
    start: 'Learn JavaScript first, then do the official TypeScript handbook\'s "Everyday Types" section. Convert a small JS project to TS as practice.',
  },
  react: {
    what: 'The most popular library for building user interfaces. You write components (reusable UI pieces) and React efficiently updates the screen when data changes.',
    start: 'The official React docs (react.dev) have a brilliant free tutorial. Build a weather app or movie search using a public API.',
  },
  'node.js': {
    what: 'Lets you run JavaScript on servers, not just browsers. It powers the backend — handling logins, saving data, and responding to app requests.',
    start: 'Learn after JavaScript basics. Follow a "Node.js + Express crash course" on YouTube and build a simple REST API that returns JSON.',
  },
  apis: {
    what: 'APIs are how programs talk to each other. When a weather app shows tomorrow\'s forecast, it fetched it from a weather API.',
    start: 'Practice with free public APIs (e.g. OpenWeather). Learn how GET/POST requests work, then fetch data into a small web page.',
  },
  git: {
    what: 'Version control — it saves snapshots of your code so you can undo mistakes and collaborate with others. GitHub is where those snapshots live online.',
    start: 'Learn git basics (clone, commit, push, branch) in a day. GitHub\'s own skills courses and the "Git & GitHub for Beginners" freeCodeCamp video are great.',
  },
  python: {
    what: 'The #1 language for AI, data science, and automation. It reads almost like English, which makes it the best first language for most students.',
    start: 'FreeCodeCamp\'s Python course or "Python for Everybody" (Coursera). Build a small project like an expense tracker to make it stick.',
  },
  sql: {
    what: 'The language for asking questions of databases. Every company stores data, and SQL is how you retrieve, filter, and summarize it.',
    start: 'Try "SQLBolt" (interactive lessons) or Mode\'s SQL tutorial. Practice on a real dataset — e.g. query a movies dataset for top-rated films.',
  },
  databases: {
    what: 'Where apps permanently store data — users, orders, posts. Knowing how to design and query them is a core skill for nearly every tech role.',
    start: 'Learn relational basics (tables, keys, joins) with PostgreSQL or Supabase. Design a small schema for a library or college app.',
  },
  'machine learning': {
    what: 'Teaching computers to find patterns in data instead of hard-coding rules — the engine behind recommendations, fraud detection, and chatbots.',
    start: 'Andrew Ng\'s Machine Learning Specialization (audit for free) or Kaggle Learn. Start with linear regression on a simple dataset.',
  },
  'deep learning': {
    what: 'The branch of ML behind modern AI — neural networks that power image recognition, translation, and ChatGPT-style models.',
    start: 'Fast.ai\'s "Practical Deep Learning" course is the most hands-on. Train an image classifier on your own photos as a first project.',
  },
  'mathematics & statistics': {
    what: 'The foundation under all of AI and data science. Statistics tells you if a result is real or a fluke; linear algebra and probability power the models.',
    start: 'Khan Academy\'s statistics and linear algebra courses. Learn alongside projects — don\'t wait to "finish" math before building things.',
  },
  'data visualization': {
    what: 'Turning numbers into charts people understand instantly. A good chart can convince a team faster than a 50-slide report.',
    start: 'Learn the principles (Storytelling with Data book), then build dashboards in Tableau Public or Power BI with a free dataset.',
  },
  storytelling: {
    what: 'Data storytelling means presenting findings as a clear narrative — context, insight, recommendation — so decision-makers actually act on them.',
    start: 'Read "Storytelling with Data". Practice: take any chart and rewrite the insight in one sentence a manager would care about.',
  },
  figma: {
    what: 'The industry-standard tool for designing app and website screens. Designers, and increasingly developers, use it for wireframes and prototypes.',
    start: 'Figma\'s own YouTube tutorials are excellent. Recreate the UI of an app you use daily as practice.',
  },
  'user research': {
    what: 'Talking to real users and watching how they use a product, so you design for what people actually do — not what you assume they do.',
    start: 'Read the Nielsen Norman Group\'s beginner articles. Practice by interviewing 3 classmates about an app they use, then summarize pain points.',
  },
  wireframing: {
    what: 'Sketching screen layouts before designing them — like an architect\'s blueprint for an app. Fast, rough, and focused on structure.',
    start: 'Take a flow you know (ordering food) and sketch every screen on paper. Then rebuild it in Figma.',
  },
  prototyping: {
    what: 'Building a clickable mock-up of a design so users can "try" it before a line of code is written. It saves weeks of wasted development.',
    start: 'Figma prototyping: link your screens with hotspots and share a clickable demo with friends for feedback.',
  },
  'design systems': {
    what: 'A reusable kit of colors, buttons, and components that keeps every screen of a product consistent — used by every serious design team.',
    start: 'Study Material Design from Google, then build your own mini design kit in Figma (buttons, cards, inputs).',
  },
  linux: {
    what: 'The operating system that runs most servers, cloud machines, and security tools. Comfort with the Linux command line is a superpower in IT jobs.',
    start: 'Install a VM or use an online terminal, then do "OverTheWire: Bandit" — a game that teaches the command line level by level.',
  },
  networking: {
    what: 'How computers talk to each other — IP addresses, DNS, TCP/IP. Every cybersecurity and cloud role is built on this foundation.',
    start: 'TryHackMe\'s "Network Fundamentals" path explains it interactively with zero prior knowledge needed.',
  },
  cryptography: {
    what: 'The math that keeps messages secret — passwords, WhatsApp chats, and banking all depend on it.',
    start: 'Start with "CryptoPals" challenges or Cloudflare\'s "What is encryption?" articles, then go deeper into symmetric vs asymmetric encryption.',
  },
  'threat analysis': {
    what: 'Thinking like an attacker: figuring out how a system could be abused before real attackers do, then fixing it.',
    start: 'Practice on TryHackMe and HackTheBox. Read write-ups of real breaches to learn how attacks unfold.',
  },
  'incident response': {
    what: 'The calm, ordered process when a company gets hacked: detect, contain, remove the threat, and learn from it.',
    start: 'Blue Team Labs Online and the "Incident Response" rooms on TryHackMe simulate real incidents safely.',
  },
  'cloud platforms': {
    what: 'Renting servers over the internet (AWS, Google Cloud, Azure) instead of owning machines. Nearly every modern app runs in the cloud.',
    start: 'AWS\'s free tier + the "AWS Cloud Practitioner" course on YouTube. Deploy one simple website to the cloud yourself.',
  },
  'ci/cd': {
    what: 'Automated pipelines that test and deploy code every time a developer saves changes — how modern teams ship safely, fast.',
    start: 'GitHub Actions is the easiest start: make a workflow that runs tests on your repo whenever you push.',
  },
  docker: {
    what: 'Packages an app and everything it needs into a "container" that runs identically on any machine — ending the "works on my laptop" problem.',
    start: 'Docker\'s official "Get Started" tutorial. Containerize a small web app, then share it with a friend to test.',
  },
  kubernetes: {
    what: 'Orchestrates hundreds of containers across many servers — restarting broken ones and scaling popular apps automatically.',
    start: 'Learn Docker first. Then "Kubernetes by Example" and a local minikube cluster.',
  },
  terraform: {
    what: 'Infrastructure as code: you describe servers in files, and Terraform creates them. Cloud setups become reviewable and repeatable.',
    start: 'Terraform\'s official tutorials. Write a config that creates a cloud storage bucket, then destroy and re-create it.',
  },
  'react native': {
    what: 'Build real iOS and Android apps using the React you already know — one codebase, both phones.',
    start: 'Expo (expo.dev) is the fastest start — code in the browser, test on your own phone with the Expo Go app.',
  },
  flutter: {
    what: 'Google\'s framework for building mobile apps from one codebase using the Dart language. Known for smooth, beautiful animations.',
    start: 'The official Flutter codelab ("Write your first app") is genuinely beginner-friendly.',
  },
  'data modeling': {
    what: 'Deciding what data your system stores and how it relates — the invisible design decision that makes apps fast or painfully slow.',
    start: 'Study normal forms (1NF, 2NF, 3NF) with a concrete example like a school database, then sketch an ER diagram for a food-delivery app.',
  },
  'etl/elt': {
    what: 'Extract-Transform-Load: the pipelines that move data from apps into warehouses so analysts can use it. The plumbing of data science.',
    start: 'Learn with Airflow + dbt tutorials. Build a pipeline that daily loads a CSV into a database and cleans it.',
  },
  'apache spark': {
    what: 'Processes datasets too big for one computer by spreading work across many machines — used by Netflix, Uber, and every data team at scale.',
    start: 'Try Spark with PySpark on Databricks\' free Community Edition. Re-run a pandas analysis on a big dataset.',
  },
  airflow: {
    what: 'Schedules and monitors data pipelines — "every night at 2am, fetch new data, clean it, load it — and alert me if any step fails."',
    start: 'Airflow\'s official quickstart with Docker. Build a daily pipeline with two tasks and a retry rule.',
  },
  tensorflow: {
    what: 'Google\'s deep learning library — used to train and deploy neural networks, from image classifiers to production-scale models.',
    start: 'The official TensorFlow quickstart: train a handwritten-digit classifier in ~20 lines of code.',
  },
  pytorch: {
    what: 'The research community\'s favourite deep learning library — ChatGPT-class models are trained with PyTorch. Flexible and Pythonic.',
    start: 'The official "PyTorch Fundamentals" tutorials. Reimplement a simple neural network from scratch to understand the machinery.',
  },
  'scikit-learn': {
    what: 'Python\'s classic ML library — regression, clustering, decision trees, all with a clean, consistent API. The first ML library everyone learns.',
    start: 'Do the scikit-learn "Getting Started" guide, then enter a Kaggle beginner competition (Titanic) using it.',
  },
  pandas: {
    what: 'Python\'s spreadsheet-on-steroids. Loads, cleans, filters, and summarizes tabular data in a few lines of code.',
    start: 'Kaggle Learn\'s "Pandas" course. Then download any CSV (movies, cricket scores) and answer 10 questions with it.',
  },
  numpy: {
    what: 'Fast numerical computing in Python — the foundation under pandas, scikit-learn, and every ML framework.',
    start: 'Learn arrays, broadcasting, and vectorized operations. numpy.org\'s "absolute basics" tutorial covers it well.',
  },
  mlflow: {
    what: 'Tracks your ML experiments — which model, which parameters, which accuracy — so you never lose your best run again.',
    start: 'MLflow\'s quickstart. Log a few training runs of a small model and compare them in the UI.',
  },
  mlops: {
    what: 'Making ML reliable in production: versioning data and models, monitoring drift, automating retraining. The engineering half of ML jobs.',
    start: 'After basics: learn MLflow + Docker, and read Google\'s "MLOps: Continuous delivery and automation pipelines".',
  },
  'power bi': {
    what: 'Microsoft\'s business dashboarding tool — drag-and-drop charts connected live to company data. Hugely demanded in analyst jobs.',
    start: 'Microsoft Learn\'s free Power BI path. Publish a dashboard on a public dataset and share the link on LinkedIn.',
  },
  tableau: {
    what: 'The most popular visualization platform for analysts. Turns messy tables into interactive dashboards without code.',
    start: 'Download Tableau Public (free) and complete the "Get Started" training. Recreate a dashboard from a news graph you like.',
  },
  r: {
    what: 'A programming language built by statisticians. Still dominant in research, biology, and anywhere heavy statistical rigor is needed.',
    start: 'Swirl (in R) teaches R inside R interactively. "R for Data Science" is the classic free book.',
  },
  'state management': {
    what: 'How an app remembers things as users click around — cart items, login status, filters. Done well, the whole app feels instant.',
    start: 'Learn React\'s built-in useState/useContext first, then Zustand or Redux Toolkit for bigger apps.',
  },
  'mobile ui': {
    what: 'Designing for small touch screens: thumb-friendly buttons, clear hierarchies, and smooth transitions. Small screens demand sharper decisions.',
    start: 'Study Google\'s Material Design guidelines for mobile, then rebuild 3 screens of your favourite app in Figma.',
  },
  firebase: {
    what: 'Google\'s ready-made backend: authentication, database, and file storage with a few lines of code. Perfect for a first full app.',
    start: 'Build a chat or notes app with Firebase Auth + Firestore following the official codelab.',
  },
  expo: {
    what: 'The friendliest way to build React Native apps — test instantly on your phone, and publish to app stores without native-code headaches.',
    start: 'expo.dev\'s tutorial: you\'ll have an app running on your own phone within 10 minutes.',
  },
  swift: {
    what: 'Apple\'s language for iPhone apps. Modern, safe, and the only door to truly native iOS development.',
    start: 'Apple\'s free "Swift Playgrounds" app teaches Swift like a game on iPad or Mac.',
  },
  kotlin: {
    what: 'Google\'s preferred language for native Android apps — concise, safe, and a joy compared to older Java code.',
    start: 'Google\'s "Android Basics with Compose" free course teaches Kotlin by building real apps.',
  },
  scripting: {
    what: 'Writing small programs that automate repetitive tasks — renaming 500 files, scraping a price, backing up folders. Instant productivity.',
    start: 'Pick a task you hate doing manually and script it in Python or Bash. Automation is the best teacher.',
  },
  splunk: {
    what: 'A security-monitoring platform that ingests logs from across a company and lets analysts hunt threats with searches and alerts.',
    start: 'Splunk offers free training ("Splunk Fundamentals") and the Boss of the SOC (BOTS) datasets are fun practice.',
  },
};

export function getSkillInfo(name: string): SkillInfo {
  return (
    INFO[name.toLowerCase()] ?? {
      what: `"${name}" is an important skill for this career path — it shows up in real job descriptions and in the daily work of this role.`,
      start: `Learn it basic → advanced in this order: (1) search "${name} tutorial for beginners" on YouTube or freeCodeCamp for a structured free course, (2) read the official documentation side by side, (3) build one tiny project with it the same week, (4) go deeper with guides and communities once the basics feel solid. Open the Notes tab above for the full beginner-to-advanced notes.`,
    }
  );
}
