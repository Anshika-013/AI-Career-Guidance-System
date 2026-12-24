/*
# AI Career Guidance System - Schema & Knowledge Base

## Purpose
Stores a career knowledge base (career paths, recommended technologies, learning roadmaps)
and student assessment profiles so the frontend can score a student's answers against
each career and recommend the best matches with a tailored learning roadmap.

## 1. New Tables
- `careers`
  - `id` (uuid, pk)
  - `title` (text) — e.g. "Machine Learning Engineer"
  - `category` (text) — e.g. "AI/ML", "Web Development"
  - `description` (text) — short overview of the role
  - `description_long` (text) — fuller description shown on the detail page
  - `icon` (text) — lucide icon name used by the frontend
  - `avg_salary` (text) — salary range text shown in UI
  - `demand` (text) — demand level text, e.g. "Very High"
  - `tags` (text[]) — skill tags that match assessment answers
  - `key_skills` (text[]) — core skills for the role
  - `technologies` (text[]) — technologies/tools to learn
  - `weight` (jsonb) — scoring weights per assessment dimension (analytical, creative, social, technical, business)
  - `created_at` (timestamptz)
- `roadmaps`
  - `id` (uuid, pk)
  - `career_id` (uuid, fk -> careers.id ON DELETE CASCADE)
  - `title` (text) — phase title, e.g. "Foundation (Months 1-3)"
  - `phase` (int) — ordering of the phase (1..n)
  - `duration` (text) — e.g. "3 months"
  - `focus` (text) — what this phase focuses on
  - `topics` (text[]) — concrete topics to study
  - `resources` (text[]) — suggested resource types
  - `milestone` (text) — the project/milestone to complete in this phase
  - `created_at` (timestamptz)
- `assessments`
  - `id` (uuid, pk)
  - `name` (text) — optional student name
  - `level` (text) — e.g. "Beginner", "Intermediate"
  - `answers` (jsonb) — the full answers object from the wizard
  - `scores` (jsonb) — computed dimension scores
  - `recommended_careers` (jsonb) — array of {career_id, score, title}
  - `created_at` (timestamptz)

## 2. Security
- Enable RLS on all tables.
- This is a no-auth prototype (no sign-in screen), so policies use `TO anon, authenticated`
  with `USING (true)` / `WITH CHECK (true)` because the data is intentionally public/shared
  (career knowledge base + saved assessment results).
- Grants: careers & roadmaps -> SELECT to anon, authenticated (read-only knowledge base).
  assessments -> full CRUD to anon, authenticated.

## 3. Notes
- The `weight` jsonb on careers drives the recommendation scoring: the frontend computes a
  per-dimension score from the student's answers and dot-products it against each career's
  weights to produce a match percentage.
- Seeded careers cover AI/ML, Data Science, Software/Web Development, Cybersecurity,
  UI/UX Design, Cloud/DevOps, Mobile Development, and Data Engineering — a broad set so the
  recommendation engine has meaningful options to rank.
*/

-- ---------- careers ----------
CREATE TABLE IF NOT EXISTS careers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  category text NOT NULL,
  description text NOT NULL,
  description_long text NOT NULL DEFAULT '',
  icon text NOT NULL DEFAULT 'Briefcase',
  avg_salary text NOT NULL DEFAULT '',
  demand text NOT NULL DEFAULT '',
  tags text[] NOT NULL DEFAULT '{}',
  key_skills text[] NOT NULL DEFAULT '{}',
  technologies text[] NOT NULL DEFAULT '{}',
  weight jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE careers ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON careers TO anon, authenticated;

DROP POLICY IF EXISTS "read_careers" ON careers;
CREATE POLICY "read_careers" ON careers FOR SELECT
TO anon, authenticated USING (true);

-- ---------- roadmaps ----------
CREATE TABLE IF NOT EXISTS roadmaps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  career_id uuid NOT NULL REFERENCES careers(id) ON DELETE CASCADE,
  title text NOT NULL,
  phase int NOT NULL,
  duration text NOT NULL DEFAULT '',
  focus text NOT NULL DEFAULT '',
  topics text[] NOT NULL DEFAULT '{}',
  resources text[] NOT NULL DEFAULT '{}',
  milestone text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE roadmaps ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON roadmaps TO anon, authenticated;

DROP POLICY IF EXISTS "read_roadmaps" ON roadmaps;
CREATE POLICY "read_roadmaps" ON roadmaps FOR SELECT
TO anon, authenticated USING (true);

-- ---------- assessments ----------
CREATE TABLE IF NOT EXISTS assessments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL DEFAULT 'Student',
  level text NOT NULL DEFAULT 'Beginner',
  answers jsonb NOT NULL DEFAULT '{}'::jsonb,
  scores jsonb NOT NULL DEFAULT '{}'::jsonb,
  recommended_careers jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE assessments ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON assessments TO anon, authenticated;

DROP POLICY IF EXISTS "read_assessments" ON assessments;
CREATE POLICY "read_assessments" ON assessments FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "insert_assessments" ON assessments;
CREATE POLICY "insert_assessments" ON assessments FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "update_assessments" ON assessments;
CREATE POLICY "update_assessments" ON assessments FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "delete_assessments" ON assessments;
CREATE POLICY "delete_assessments" ON assessments FOR DELETE
TO anon, authenticated USING (true);

-- ============================================================
-- SEED DATA — careers (weights on a 0..1 scale across 5 dims:
-- analytical, creative, social, technical, business)
-- ============================================================

INSERT INTO careers (title, category, description, description_long, icon, avg_salary, demand, tags, key_skills, technologies, weight) VALUES
('Machine Learning Engineer', 'AI/ML',
 'Build and deploy intelligent models that learn from data.',
 'Machine Learning Engineers design, train, and deploy algorithms that let systems learn from data and make predictions. You will work on everything from feature engineering and model training to optimizing inference in production — sitting at the intersection of software engineering and applied mathematics.',
 'Brain', '$110k - $180k', 'Very High',
 ARRAY['math','python','data','research','algorithms'],
 ARRAY['Python','Mathematics & Statistics','Deep Learning','MLOps','Data Structures'],
 ARRAY['Python','TensorFlow','PyTorch','scikit-learn','Pandas','NumPy','Docker','MLflow'],
 '{"analytical":1.0,"technical":0.9,"creative":0.4,"business":0.2,"social":0.2}'::jsonb)
ON CONFLICT DO NOTHING;

INSERT INTO careers (title, category, description, description_long, icon, avg_salary, demand, tags, key_skills, technologies, weight) VALUES
('Data Scientist', 'Data Science',
 'Turn raw data into insights, models, and business decisions.',
 'Data Scientists extract meaning from data through statistics, visualization, and machine learning. You will frame business questions, clean and explore datasets, build predictive models, and communicate findings to stakeholders — blending analytical rigor with storytelling.',
 'BarChart3', '$100k - $160k', 'Very High',
 ARRAY['math','statistics','python','data','communication'],
 ARRAY['Python','Statistics','SQL','Data Visualization','Storytelling'],
 ARRAY['Python','R','SQL','Tableau','Power BI','Pandas','Jupyter','scikit-learn'],
 '{"analytical":1.0,"business":0.7,"technical":0.6,"creative":0.5,"social":0.4}'::jsonb)
ON CONFLICT DO NOTHING;

INSERT INTO careers (title, category, description, description_long, icon, avg_salary, demand, tags, key_skills, technologies, weight) VALUES
('Full-Stack Web Developer', 'Web Development',
 'Build the complete web apps people use every day, front to back.',
 'Full-Stack Developers build both the user-facing interface and the server logic behind web applications. You will work with modern frontend frameworks, design REST/GraphQL APIs, manage databases, and ship reliable products end-to-end.',
 'Code2', '$80k - $150k', 'High',
 ARRAY['coding','javascript','web','logic','building'],
 ARRAY['JavaScript','React','Node.js','Databases','APIs'],
 ARRAY['JavaScript','TypeScript','React','Node.js','Express','PostgreSQL','Tailwind CSS','Git'],
 '{"technical":1.0,"analytical":0.7,"creative":0.6,"business":0.3,"social":0.2}'::jsonb)
ON CONFLICT DO NOTHING;

INSERT INTO careers (title, category, description, description_long, icon, avg_salary, demand, tags, key_skills, technologies, weight) VALUES
('Cybersecurity Analyst', 'Cybersecurity',
 'Defend systems and data from threats and attacks.',
 'Cybersecurity Analysts protect networks, applications, and data from attacks. You will monitor for threats, run vulnerability assessments, respond to incidents, and harden infrastructure — a field where curiosity, attention to detail, and an attacker mindset are assets.',
 'ShieldCheck', '$90k - $150k', 'Very High',
 ARRAY['security','networks','systems','problem-solving','analysis'],
 ARRAY['Networking','Linux','Cryptography','Threat Analysis','Incident Response'],
 ARRAY['Linux','Wireshark','Nmap','Burp Suite','Python','Splunk','AWS Security'],
 '{"analytical":0.9,"technical":0.9,"social":0.3,"creative":0.3,"business":0.4}'::jsonb)
ON CONFLICT DO NOTHING;

INSERT INTO careers (title, category, description, description_long, icon, avg_salary, demand, tags, key_skills, technologies, weight) VALUES
('UI/UX Designer', 'Design',
 'Design beautiful, intuitive experiences for real people.',
 'UI/UX Designers shape how products look and feel. You will research users, map flows, build wireframes and prototypes, and craft visual systems — bridging human empathy and visual design to make technology usable and delightful.',
 'PenTool', '$70k - $130k', 'High',
 ARRAY['design','creativity','empathy','visual','prototyping'],
 ARRAY['User Research','Wireframing','Prototyping','Visual Design','Design Systems'],
 ARRAY['Figma','Adobe XD','Prototyping','Design Systems','User Research','Illustrator'],
 '{"creative":1.0,"social":0.7,"analytical":0.4,"technical":0.3,"business":0.5}'::jsonb)
ON CONFLICT DO NOTHING;

INSERT INTO careers (title, category, description, description_long, icon, avg_salary, demand, tags, key_skills, technologies, weight) VALUES
('Cloud / DevOps Engineer', 'Cloud & DevOps',
 'Run and scale the infrastructure behind modern software.',
 'Cloud/DevOps Engineers automate how applications are built, deployed, and scaled. You will work with cloud providers, containerization, CI/CD pipelines, and infrastructure-as-code to keep services reliable and fast.',
 'Cloud', '$100k - $170k', 'Very High',
 ARRAY['cloud','automation','systems','infrastructure','linux'],
 ARRAY['Linux','Cloud Platforms','CI/CD','Containers','Scripting'],
 ARRAY['AWS','Docker','Kubernetes','Terraform','Jenkins','Linux','Bash','GitHub Actions'],
 '{"technical":1.0,"analytical":0.7,"business":0.3,"creative":0.2,"social":0.2}'::jsonb)
ON CONFLICT DO NOTHING;

INSERT INTO careers (title, category, description, description_long, icon, avg_salary, demand, tags, key_skills, technologies, weight) VALUES
('Mobile App Developer', 'Mobile Development',
 'Build native and cross-platform apps for iOS and Android.',
 'Mobile Developers build the apps people carry in their pockets. You will design responsive interfaces, manage offline state, integrate device features, and ship to app stores — focusing on performance and a smooth user experience.',
 'Smartphone', '$80k - $140k', 'High',
 ARRAY['coding','mobile','ui','building','javascript'],
 ARRAY['JavaScript/TypeScript','React Native','Mobile UI','State Management','APIs'],
 ARRAY['React Native','Flutter','Swift','Kotlin','Firebase','Expo','TypeScript'],
 '{"technical":0.9,"creative":0.6,"analytical":0.6,"business":0.3,"social":0.2}'::jsonb)
ON CONFLICT DO NOTHING;

INSERT INTO careers (title, category, description, description_long, icon, avg_salary, demand, tags, key_skills, technologies, weight) VALUES
('Data Engineer', 'Data Science',
 'Build the pipelines that move and store data at scale.',
 'Data Engineers design the systems that collect, clean, and store data so analysts and scientists can use it. You will build pipelines, work with big-data tools, and ensure data quality and reliability across the organization.',
 'Database', '$95k - $160k', 'Very High',
 ARRAY['data','sql','pipelines','systems','coding'],
 ARRAY['SQL','Python','Data Modeling','ETL/ELT','Distributed Systems'],
 ARRAY['Python','SQL','Apache Spark','Airflow','Kafka','Snowflake','dbt','PostgreSQL'],
 '{"technical":0.9,"analytical":0.8,"business":0.3,"creative":0.2,"social":0.2}'::jsonb)
ON CONFLICT DO NOTHING;

-- ============================================================
-- SEED DATA — roadmaps (phased learning plans per career)
-- ============================================================

-- Helper: insert roadmap phases keyed by career title via subquery.

INSERT INTO roadmaps (career_id, title, phase, duration, focus, topics, resources, milestone)
SELECT id, 'Build Your Foundation', 1, '2-3 months', 'Programming, math, and CS fundamentals',
ARRAY['Python basics & data structures','Linear algebra & probability essentials','Git & command line','How computers represent data'],
ARRAY['FreeCodeCamp / CS50','Khan Academy math','Python Crash Course book'],
'Write a Python script that analyzes a small CSV dataset and prints insights.'
FROM careers WHERE title='Machine Learning Engineer'
ON CONFLICT DO NOTHING;

INSERT INTO roadmaps (career_id, title, phase, duration, focus, topics, resources, milestone)
SELECT id, 'Core Machine Learning', 2, '3-4 months', 'Classical ML algorithms and evaluation',
ARRAY['Supervised vs unsupervised learning','Regression, decision trees, SVM','Model evaluation & cross-validation','Feature engineering'],
ARRAY['scikit-learn docs','Hands-On ML with Scikit-Learn & TF','Kaggle Learn courses'],
'Complete 3 Kaggle beginner competitions and beat the baseline score.'
FROM careers WHERE title='Machine Learning Engineer'
ON CONFLICT DO NOTHING;

INSERT INTO roadmaps (career_id, title, phase, duration, focus, topics, resources, milestone)
SELECT id, 'Deep Learning & Deployment', 3, '3-4 months', 'Neural networks and shipping models',
ARRAY['Neural networks & backpropagation','CNNs for vision / RNNs & Transformers for NLP','PyTorch or TensorFlow','Model serving & MLOps basics'],
ARRAY['Fast.ai course','PyTorch tutorials','MLflow docs','Docker basics'],
'Deploy a trained model as an API endpoint using Docker.'
FROM careers WHERE title='Machine Learning Engineer'
ON CONFLICT DO NOTHING;

INSERT INTO roadmaps (career_id, title, phase, duration, focus, topics, resources, milestone)
SELECT id, 'Build a Portfolio', 4, 'Ongoing', 'Projects, community, and interviewing',
ARRAY['End-to-end ML project with writeup','Read & reproduce research papers','Mock technical interviews','Open-source contribution'],
ARRAY['GitHub','Towards Data Science','ML interview prep books'],
'Ship 2 portfolio projects with clean READMEs and a public demo.'
FROM careers WHERE title='Machine Learning Engineer'
ON CONFLICT DO NOTHING;

-- Data Scientist
INSERT INTO roadmaps (career_id, title, phase, duration, focus, topics, resources, milestone)
SELECT id, 'Foundations of Data', 1, '2 months', 'Python, statistics, and SQL',
ARRAY['Python for data analysis','Descriptive & inferential statistics','SQL queries & joins','Spreadsheets to datasets'],
ARRAY['Khan Academy statistics','Mode SQL tutorial','Pandas tutorials'],
'Query a public dataset and produce a 1-page statistical summary.'
FROM careers WHERE title='Data Scientist'
ON CONFLICT DO NOTHING;

INSERT INTO roadmaps (career_id, title, phase, duration, focus, topics, resources, milestone)
SELECT id, 'Analysis & Visualization', 2, '2-3 months', 'EDA and telling stories with data',
ARRAY['Exploratory data analysis','Data visualization principles','Tableau / Power BI dashboards','Communicating findings'],
ARRAY['Storytelling with Data book','Tableau Public','DataCamp visualization track'],
'Build an interactive dashboard from a real-world dataset.'
FROM careers WHERE title='Data Scientist'
ON CONFLICT DO NOTHING;

INSERT INTO roadmaps (career_id, title, phase, duration, focus, topics, resources, milestone)
SELECT id, 'Modeling & Business Impact', 3, '3-4 months', 'Predictive modeling tied to decisions',
ARRAY['Regression & classification','A/B testing & experimentation','Metrics that matter to business','Stakeholder communication'],
ARRAY['scikit-learn','Kaggle competitions','Google A/B testing guide'],
'Deliver an end-to-end case study with a business recommendation.'
FROM careers WHERE title='Data Scientist'
ON CONFLICT DO NOTHING;

-- Full-Stack Web Developer
INSERT INTO roadmaps (career_id, title, phase, duration, focus, topics, resources, milestone)
SELECT id, 'Web Fundamentals', 1, '1-2 months', 'HTML, CSS, and JavaScript basics',
ARRAY['HTML semantics & CSS layout','JavaScript fundamentals & DOM','Responsive design','Accessibility basics'],
ARRAY['MDN Web Docs','The Odin Project','freeCodeCamp Responsive Web Design'],
'Build and deploy a responsive personal landing page.'
FROM careers WHERE title='Full-Stack Web Developer'
ON CONFLICT DO NOTHING;

INSERT INTO roadmaps (career_id, title, phase, duration, focus, topics, resources, milestone)
SELECT id, 'Frontend with React', 2, '2-3 months', 'Component-based UI and state',
ARRAY['React components & props','Hooks (useState, useEffect)','Routing & forms','API integration'],
ARRAY['React docs','Full Stack Open course','Epic React'],
'Build a CRUD app using React and a public API.'
FROM careers WHERE title='Full-Stack Web Developer'
ON CONFLICT DO NOTHING;

INSERT INTO roadmaps (career_id, title, phase, duration, focus, topics, resources, milestone)
SELECT id, 'Backend & Databases', 3, '2-3 months', 'Servers, APIs, and data persistence',
ARRAY['Node.js & Express','REST API design','Databases & SQL','Authentication basics'],
ARRAY['Node.js docs','PostgreSQL tutorial','Supabase docs'],
'Ship a full-stack app with a database and user auth.'
FROM careers WHERE title='Full-Stack Web Developer'
ON CONFLICT DO NOTHING;

INSERT INTO roadmaps (career_id, title, phase, duration, focus, topics, resources, milestone)
SELECT id, 'Deploy & Polish', 4, '1-2 months', 'Production, testing, and CI',
ARRAY['Deployment (Vercel/Netlify)','Testing with Vitest/Jest','CI/CD pipelines','Performance & SEO'],
ARRAY['Vercel docs','Testing Library','web.dev performance'],
'Deploy a portfolio project with tests and a CI pipeline.'
FROM careers WHERE title='Full-Stack Web Developer'
ON CONFLICT DO NOTHING;

-- Cybersecurity Analyst
INSERT INTO roadmaps (career_id, title, phase, duration, focus, topics, resources, milestone)
SELECT id, 'Networking & Systems', 1, '2-3 months', 'How networks and OS work',
ARRAY['TCP/IP & OSI model','Linux fundamentals','Windows administration','Command line tools'],
ARRAY['TryHackMe','CompTIA Network+ material','OverTheWire Bandit'],
'Complete a TryHackMe beginner path and document your notes.'
FROM careers WHERE title='Cybersecurity Analyst'
ON CONFLICT DO NOTHING;

INSERT INTO roadmaps (career_id, title, phase, duration, focus, topics, resources, milestone)
SELECT id, 'Offensive & Defensive Skills', 2, '3-4 months', 'Attacking and defending systems',
ARRAY['Vulnerability scanning','Web app security (OWASP Top 10)','SIEM & log analysis','Incident response'],
ARRAY['PortSwigger Web Security Academy','HackTheBox','Splunk fundamentals'],
'Find and report a vulnerability in a intentionally-vulnerable app.'
FROM careers WHERE title='Cybersecurity Analyst'
ON CONFLICT DO NOTHING;

INSERT INTO roadmaps (career_id, title, phase, duration, focus, topics, resources, milestone)
SELECT id, 'Certifications & Specialization', 3, 'Ongoing', 'Validate skills and go deeper',
ARRAY['Security+ or CEH certification','Cloud security (AWS/Azure)','Threat hunting','Purple teaming basics'],
ARRAY['CompTIA Security+','AWS Certified Security','Blue Team Labs Online'],
'Earn a security certification and complete a capstone CTF.'
FROM careers WHERE title='Cybersecurity Analyst'
ON CONFLICT DO NOTHING;

-- UI/UX Designer
INSERT INTO roadmaps (career_id, title, phase, duration, focus, topics, resources, milestone)
SELECT id, 'Design Foundations', 1, '1-2 months', 'Visual and UX principles',
ARRAY['Color, typography, layout','Design thinking process','User research methods','Wireframing'],
ARRAY['Refactoring UI','Google UX Design Certificate','Nielsen Norman Group articles'],
'Redesign an existing app screen and document your rationale.'
FROM careers WHERE title='UI/UX Designer'
ON CONFLICT DO NOTHING;

INSERT INTO roadmaps (career_id, title, phase, duration, focus, topics, resources, milestone)
SELECT id, 'Figma & Prototyping', 2, '2 months', 'Hands-on tooling and flows',
ARRAY['Figma components & auto-layout','Prototyping interactions','Design systems','Handoff to developers'],
ARRAY['Figma Academy','Design+Code Figma course'],
'Build a small design system and a clickable prototype.'
FROM careers WHERE title='UI/UX Designer'
ON CONFLICT DO NOTHING;

INSERT INTO roadmaps (career_id, title, phase, duration, focus, topics, resources, milestone)
SELECT id, 'Portfolio & Case Studies', 3, '2-3 months', 'Real projects that show thinking',
ARRAY['End-to-end case studies','Usability testing','Portfolio website','Interviewing & critique'],
ARRAY['Behance','Bestfolios','ADPList mentoring'],
'Publish 2 case studies on a portfolio site and get peer feedback.'
FROM careers WHERE title='UI/UX Designer'
ON CONFLICT DO NOTHING;

-- Cloud / DevOps Engineer
INSERT INTO roadmaps (career_id, title, phase, duration, focus, topics, resources, milestone)
SELECT id, 'Linux & Scripting', 1, '2 months', 'Solid systems foundation',
ARRAY['Linux administration','Bash scripting','Networking basics','Git workflows'],
ARRAY['Linux Journey','The Missing Semester (MIT)','Bash scripting tutorial'],
'Automate a recurring system task with a Bash script.'
FROM careers WHERE title='Cloud / DevOps Engineer'
ON CONFLICT DO NOTHING;

INSERT INTO roadmaps (career_id, title, phase, duration, focus, topics, resources, milestone)
SELECT id, 'Cloud & Containers', 2, '3 months', 'Cloud platforms and Docker',
ARRAY['AWS core services (EC2, S3, IAM)','Docker & images','Networking & security groups','Storage & databases'],
ARRAY['AWS Cloud Practitioner','Docker docs','Cloud Resume Challenge'],
'Containerize a web app and run it on AWS.'
FROM careers WHERE title='Cloud / DevOps Engineer'
ON CONFLICT DO NOTHING;

INSERT INTO roadmaps (career_id, title, phase, duration, focus, topics, resources, milestone)
SELECT id, 'CI/CD & IaC', 3, '2-3 months', 'Automating deployments',
ARRAY['CI/CD pipelines','Terraform / IaC','Kubernetes basics','Monitoring & logging'],
ARRAY['Terraform Up & Running','GitHub Actions docs','Kubernetes docs'],
'Set up a fully automated deploy pipeline for a sample app.'
FROM careers WHERE title='Cloud / DevOps Engineer'
ON CONFLICT DO NOTHING;

-- Mobile App Developer
INSERT INTO roadmaps (career_id, title, phase, duration, focus, topics, resources, milestone)
SELECT id, 'Programming Foundations', 1, '1-2 months', 'JS/TS and mobile basics',
ARRAY['JavaScript & TypeScript fundamentals','React basics','Mobile UI patterns','Git'],
ARRAY['React Native docs','Expo tutorials','TypeScript handbook'],
'Build a simple mobile screen with Expo.'
FROM careers WHERE title='Mobile App Developer'
ON CONFLICT DO NOTHING;

INSERT INTO roadmaps (career_id, title, phase, duration, focus, topics, resources, milestone)
SELECT id, 'Build Mobile Apps', 2, '2-3 months', 'Real app features and state',
ARRAY['Navigation & routing','State management','REST API integration','Local storage & offline'],
ARRAY['React Navigation docs','Zustand/Redux','AsyncStorage'],
'Ship a to-do app with local persistence and navigation.'
FROM careers WHERE title='Mobile App Developer'
ON CONFLICT DO NOTHING;

INSERT INTO roadmaps (career_id, title, phase, duration, focus, topics, resources, milestone)
SELECT id, 'Polish & Publish', 3, '2 months', 'Performance, release, and portfolio',
ARRAY['Performance optimization','App store deployment','Testing on devices','Portfolio project'],
ARRAY['Expo EAS Build','Fastlane','App Store / Play Store docs'],
'Publish an app to a store (or TestFlight) with a polished UI.'
FROM careers WHERE title='Mobile App Developer'
ON CONFLICT DO NOTHING;

-- Data Engineer
INSERT INTO roadmaps (career_id, title, phase, duration, focus, topics, resources, milestone)
SELECT id, 'SQL & Programming', 1, '2 months', 'Core data skills',
ARRAY['Advanced SQL','Python for data','Data modeling concepts','Relational databases'],
ARRAY['Mode SQL tutorial','DataLemur SQL','Python for data engineering'],
'Build a normalized database schema and write analytical SQL queries.'
FROM careers WHERE title='Data Engineer'
ON CONFLICT DO NOTHING;

INSERT INTO roadmaps (career_id, title, phase, duration, focus, topics, resources, milestone)
SELECT id, 'Pipelines & Warehouses', 2, '3 months', 'ETL and modern data stacks',
ARRAY['ETL/ELT concepts','Airflow orchestration','Data warehouses (Snowflake/BigQuery)','Data quality & testing'],
ARRAY['Airflow docs','dbt Learn','Snowflake quickstarts'],
'Build an Airflow pipeline that loads and transforms data daily.'
FROM careers WHERE title='Data Engineer'
ON CONFLICT DO NOTHING;

INSERT INTO roadmaps (career_id, title, phase, duration, focus, topics, resources, milestone)
SELECT id, 'Big Data & Streaming', 3, '3 months', 'Scale and real-time processing',
ARRAY['Apache Spark','Streaming with Kafka','Distributed processing','Cloud data services'],
ARRAY['Spark documentation','Kafka tutorials','Databricks academy'],
'Process a large dataset with Spark and summarize the results.'
FROM careers WHERE title='Data Engineer'
ON CONFLICT DO NOTHING;
