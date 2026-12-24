import type { TechNotes } from './techNotes';

export const NOTES_WEB: Record<string, TechNotes> = {
  javascript: {
    sections: [
      {
        title: 'What is JavaScript, in one line',
        points: [
          'JavaScript is the programming language of the web — every button, form, and animation on a website runs on it.',
          'It runs in every browser, so you can start with zero installation: press F12 → Console and type code.',
          'It also runs on servers (Node.js) and mobile apps (React Native) — one language, many jobs.',
        ],
      },
      {
        title: 'Basics first (week 1-2)',
        points: [
          'Variables — let age = 20; const name = "Aarav" (const means it cannot change).',
          'Types — strings "hello", numbers 42, booleans true/false, arrays [1,2,3], objects {name: "Aarav"}.',
          'Decisions & loops — if (marks > 40) {...} and for (let i = 0; i < 5; i++) {...}.',
          'Functions — function greet(name) { return "Hi " + name; } — or the arrow style: const greet = (name) => "Hi " + name;',
        ],
      },
      {
        title: 'The intermediate level (where most beginners stop — do not)',
        points: [
          'DOM — document.querySelector("#btn") lets your code grab and change the actual webpage: btn.addEventListener("click", ...).',
          'Arrays methods — .map(), .filter(), .find() turn data into UI; you will use .map() daily in React.',
          'async/await — fetching data: const res = await fetch(url); const data = await res.json();',
          'Destructuring & spread — const {name, age} = user; const copy = [...list, newItem]; — modern JS uses these everywhere.',
        ],
      },
      {
        title: 'Advanced ideas (learn after the basics feel easy)',
        points: [
          'Closures — a function remembering the variables around it; the secret behind React hooks.',
          'Promises — how JavaScript handles "wait for the server" without freezing the page.',
          'this and prototypes — how objects share methods; understanding this fixes many confusing bugs.',
          'Modules — import/export to split code across files, exactly like this project does.',
        ],
      },
    ],
    code: {
      language: 'js',
      snippet: `const students = [
  { name: "Aarav", marks: 82 },
  { name: "Diya", marks: 67 },
];

const passed = students
  .filter(s => s.marks >= 75)
  .map(s => s.name);

console.log(passed); // ["Aarav"]`,
      explanation: 'filter keeps objects matching the condition, map extracts the name — this two-step pattern answers most data questions in real apps.',
    },
    mistakes: [
      'Using = (assign) instead of === (compare) inside if — if (x = 5) is always true.',
      'Forgetting that const objects can still be modified — const stops reassignment, not changes inside.',
      'Mixing up quotation marks or missing a bracket — read the console error; it points at the exact line.',
    ],
    practice: [
      'freeCodeCamp "JavaScript Algorithms and Data Structures" — free, certificate included.',
      'javascript.info — the best free deep-dive book, with exercises.',
      'First project: a quiz app in the browser — questions, score counter, and a restart button.',
    ],
    questions: [
      'Q: Difference between let and const? — A: let can be reassigned; const cannot. Use const by default.',
      'Q: What does [1,2,3].map(n => n * 2) return? — A: [2, 4, 6] — map returns a NEW array with the function applied to each item.',
      'Q: What is === and why prefer it over ==? — A: === compares value AND type ("5" === 5 is false); == converts types first and causes confusing bugs.',
      'Q: What does async/await do? — A: Lets you write asynchronous code (API calls) that reads top-to-bottom instead of nested callbacks.',
      'Q: What is the DOM? — A: The browser\'s live tree of the webpage; JavaScript reads and changes it to update what the user sees.',
    ],
  },
  typescript: {
    sections: [
      {
        title: 'What is TypeScript, in one line',
        points: [
          'TypeScript is JavaScript with type labels — you describe what kind of data functions expect, and mistakes get caught before running.',
          'It compiles to plain JavaScript, so everything JS can do, TS can do — plus safety.',
          'Most companies now write new code in TypeScript; job postings list it alongside JavaScript.',
        ],
      },
      {
        title: 'The types you will use daily',
        points: [
          'Primitives — let name: string = "Aarav"; let age: number = 20; let ok: boolean = true;',
          'Arrays — let marks: number[] = [80, 92];',
          'Objects — interface Student { name: string; marks: number; } then const s: Student = {...}.',
          'Functions — function total(a: number, b: number): number { return a + b; }',
        ],
      },
      {
        title: 'Intermediate superpowers',
        points: [
          'Union types — let status: "idle" | "loading" | "done"; — impossible states become compile errors.',
          'Optional properties — interface User { email?: string } — email may or may not exist.',
          'Generics — function first<T>(arr: T[]): T — works for any type while staying type-safe.',
          'Type inference — TS often knows the type without you writing it; annotate function boundaries, let the rest be inferred.',
        ],
      },
    ],
    code: {
      language: 'ts',
      snippet: `interface Student {
  name: string;
  marks: number;
}

function toPass(s: Student): boolean {
  return s.marks >= 75;
}

// Error caught BEFORE running:
toPass({ name: "Aarav", marks: "eighty" });
//        ^ Type 'string' is not a number`,
      explanation: 'The type system blocks wrong data at coding time — the bug never reaches your users.',
    },
    mistakes: [
      'Using any everywhere — it switches TypeScript off; if you must, use unknown and narrow it.',
      'Annotating every single variable — let inference work; types on function inputs/outputs matter most.',
      'Fighting types with `as` casts — usually a sign the interface should be shaped differently.',
    ],
    practice: [
      'TypeScript\'s official "TS for JS Programmers" and the Handbook (typescriptlang.org).',
      'Convert a small JavaScript project to TS — the best exercise there is.',
      'Total TypeScript free tutorials by Matt Pocock — for when basics feel comfortable.',
    ],
    questions: [
      'Q: What does interface User { email?: string } mean? — A: email is optional — it may be undefined, and TS forces you to check before using it.',
      'Q: Why is any dangerous? — A: It disables type checking for that value — errors sneak through to runtime.',
      'Q: What is a union type? — A: A value allowed to be one of several types: "idle" | "loading" | "done".',
      'Q: Does TypeScript run in the browser? — A: No — it compiles to plain JavaScript first; the browser only ever sees JS.',
      'Q: What is the benefit over plain JavaScript? — A: Mistakes surface while coding, autocomplete improves, and refactors become safe.',
    ],
  },
  'node.js': {
    sections: [
      {
        title: 'What is Node.js, in one line',
        points: [
          'Node.js runs JavaScript outside the browser — on your machine and on servers — which made "JavaScript everywhere" possible.',
          'With Node you build the backend: APIs that store data, check passwords, and talk to databases.',
          'npm — the package manager — comes with it: one command installs thousands of free libraries.',
        ],
      },
      {
        title: 'Basics first',
        points: [
          'Run a file: node app.js. Run the REPL: just type node.',
          'Modules — const fs = require("fs") or modern import fs from "fs"; — Node ships with fs (files), http (servers), path.',
          'npm init -y creates a project; npm install express adds a library; package.json records your dependencies.',
          'Everything is asynchronous — file reads and network calls use callbacks/promises so the server never freezes.',
        ],
      },
      {
        title: 'What real Node servers do',
        points: [
          'Listen on a port — app.listen(3000) — and answer HTTP requests (GET /users, POST /login).',
          'Read request data — req.body (needs express.json() middleware), req.params, req.query.',
          'Talk to a database — PostgreSQL or MongoDB — then send JSON back: res.json(users).',
          'Environment variables — process.env.SECRET — keep passwords out of your code.',
        ],
      },
    ],
    code: {
      language: 'js',
      snippet: `import express from "express";
const app = express();
app.use(express.json());

app.get("/hello", (req, res) => {
  res.json({ message: "Namaste!" });
});

app.listen(3000, () => console.log("Running on :3000"));`,
      explanation: 'A working web server in 8 lines — visit localhost:3000/hello and you get JSON back. This is the seed of every backend.',
    },
    mistakes: [
      'Blocking the server with synchronous calls (fs.readFileSync) in request handlers — use async versions.',
      'Committing node_modules to Git — .gitignore it; package-lock.json is enough to reinstall.',
      'Storing secrets in code — use .env files and process.env.',
    ],
    practice: [
      'Node.js official "Introduction to Node.js" guides (nodejs.org).',
      'Build a tiny API: /notes endpoints that add, list, and delete notes (in memory first).',
      'Then connect PostgreSQL and make the notes survive restarts — that is full-stack.',
    ],
    questions: [
      'Q: What is Node.js in one sentence? — A: A runtime that executes JavaScript outside the browser, mainly for servers and tools.',
      'Q: What is npm? — A: Node\'s package manager — installs libraries and records them in package.json.',
      'Q: Why is asynchronous code important in Node? — A: One server thread handles thousands of requests by never waiting idle on I/O.',
      'Q: What does app.use(express.json()) do? — A: Middleware that parses JSON request bodies so req.body works.',
      'Q: Where do you store API keys in Node? — A: In a .env file, read via process.env — never in code or Git.',
    ],
  },
  express: {
    sections: [
      {
        title: 'What is Express, in one line',
        points: [
          'Express is the standard Node.js web framework — it turns "handle raw HTTP" into a few clean lines: routes, middleware, and JSON.',
          'Almost every Node backend tutorial and job uses Express — it is the de-facto starter.',
          'It is tiny on purpose: you add exactly the pieces you need.',
        ],
      },
      {
        title: 'Core building blocks',
        points: [
          'Routes — app.get("/users", handler), app.post("/users", handler) — match method + path.',
          'Route params — app.get("/users/:id", ...) then req.params.id — one route serves many users.',
          'Middleware — functions that run before the handler (logging, auth, JSON parsing) via app.use(...).',
          'Responses — res.json(data), res.status(404).json({error: "Not found"}).',
        ],
      },
      {
        title: 'Structuring a real API',
        points: [
          'Split by concern: routes/ (URLs), controllers/ (handlers), db/ (queries) — one giant app.js dies fast.',
          'Validate inputs — never trust req.body; check types and lengths before using data.',
          'Error middleware — app.use((err, req, res, next) => ...) catches errors in one place.',
          'Keep auth in middleware — decode the token once, attach the user to req.user.',
        ],
      },
    ],
    code: {
      language: 'js',
      snippet: `app.post("/notes", (req, res) => {
  const { title } = req.body;
  if (!title) {
    return res.status(400).json({ error: "title required" });
  }
  const note = { id: notes.length + 1, title };
  notes.push(note);
  res.status(201).json(note);
});`,
      explanation: 'Validate first, then act, then respond with a status code — 400 for bad input, 201 for created. This shape repeats in every endpoint you will ever write.',
    },
    mistakes: [
      'Trusting req.body blindly — always validate; missing fields cause crashes deep in the handler.',
      'Forgetting next(err) in error handling — errors silently vanish.',
      'Putting every route in one file — split by feature once you have more than a handful.',
    ],
    practice: [
      'Express official "Getting started" guide (expressjs.com) — 20 minutes, genuinely good.',
      'Build /api/tasks with GET, POST, DELETE — then add a validation middleware.',
      'Full Stack Open (University of Helsinki) parts 3-4 — the best free backend course.',
    ],
    questions: [
      'Q: What is middleware in Express? — A: A function that runs between the request arriving and the response leaving — parsing, logging, auth.',
      'Q: How do you read :id from the URL? — A: Define the route as /users/:id and read req.params.id inside the handler.',
      'Q: What does res.status(201) mean? — A: 201 = "Created" — the correct success code after a POST that created something.',
      'Q: How does Express handle errors? — A: Middleware with four arguments (err, req, res, next) — everything thrown routes to it.',
      'Q: Is Express a database? — A: No — it is the web layer; you connect PostgreSQL/Mongo yourself.',
    ],
  },
  postgresql: {
    sections: [
      {
        title: 'What is PostgreSQL, in one line',
        points: [
          'PostgreSQL (Postgres) is the world\'s most loved open-source relational database — reliable, free, and used by Instagram to Reddit.',
          'It stores data in tables with strict types and relationships — the "post-" world\'s favorite backend store.',
          'You talk to it with SQL — everything you learned in SQL applies directly.',
        ],
      },
      {
        title: 'Basics',
        points: [
          'Install or use a free cloud version (Supabase, Neon) — then connect with psql or a GUI like pgAdmin/DBeaver.',
          'Create: CREATE TABLE students (id serial PRIMARY KEY, name text, marks int);',
          'Constraints — PRIMARY KEY (unique id), NOT NULL, UNIQUE, FOREIGN KEY (points to another table) — they protect data quality.',
          'Types matter — text vs int vs timestamptz vs boolean — correct types give correct sorting and math.',
        ],
      },
      {
        title: 'What makes Postgres special',
        points: [
          'JSONB — store flexible JSON AND query it with SQL — best of both worlds.',
          'Indexes — CREATE INDEX ON students (marks); — makes searches fast at scale.',
          'Transactions — BEGIN/COMMIT groups changes so failures never leave half-written data.',
          'Row Level Security — rules at the database level about who can see which rows (this website\'s Supabase uses it!).',
        ],
      },
    ],
    code: {
      language: 'sql',
      snippet: `CREATE TABLE results (
  id serial PRIMARY KEY,
  student_id int REFERENCES students(id),
  subject text NOT NULL,
  marks int CHECK (marks >= 0 AND marks <= 100)
);

INSERT INTO results (student_id, subject, marks)
VALUES (1, 'Math', 87);`,
      explanation: 'The CHECK rejects impossible marks (like 150), and the FOREIGN KEY rejects results for students that do not exist — the database defends itself.',
    },
    mistakes: [
      'Storing everything as text — wrong types break sorting, math, and dates.',
      'No foreign keys — orphan rows pile up and joins quietly lie.',
      'N+1 queries in app code — fetch related data with JOINs, not one query per row.',
    ],
    practice: [
      'Postgres tutorial on postgresqltutorial.com — structured and free.',
      'Supabase or Neon free tier — a real Postgres in the cloud in 2 minutes.',
      'Project: design students + courses + results tables, write 10 real queries across them.',
    ],
    questions: [
      'Q: What does serial PRIMARY KEY do? — A: Auto-numbering id (1, 2, 3...) that uniquely identifies each row.',
      'Q: What is a FOREIGN KEY? — A: A column pointing to another table\'s primary key — invalid references get rejected.',
      'Q: Why use transactions? — A: Multiple changes succeed together or fail together — no half-written data.',
      'Q: What is an index? — A: A lookup structure that makes searching a column dramatically faster, like a book\'s index.',
      'Q: What is JSONB? — A: Postgres\' binary JSON type — flexible storage you can still query and index with SQL.',
    ],
  },
  'tailwind css': {
    sections: [
      {
        title: 'What is Tailwind CSS, in one line',
        points: [
          'Tailwind is utility-first CSS — instead of writing stylesheets, you style directly in HTML with small classes like flex, pt-4, text-sky-400.',
          'It is now the default styling choice in modern React projects — including the website you are using right now.',
          'No naming things, no context-switching files — build layouts dramatically faster.',
        ],
      },
      {
        title: 'The classes that cover 80% of work',
        points: [
          'Layout — flex, grid, gap-4, items-center, justify-between.',
          'Spacing — p-4 (padding all sides), mt-6, px-5 — the numbers follow a 4px scale (4 = 16px).',
          'Colors & text — bg-white/5, text-slate-400, font-semibold, text-sm.',
          'Borders & rounding — border, border-white/10, rounded-xl, rounded-full.',
        ],
      },
      {
        title: 'Responsive + states',
        points: [
          'Breakpoints — sm: px-8 means "apply from small screens up"; md:, lg: go bigger.',
          'Hover/focus — hover:bg-sky-400/20, focus:ring-2 — interactive states without CSS files.',
          'Dark-ready colors — opacity slashes like bg-sky-500/10 create glassy translucent panels.',
          'Custom design tokens still work — this project maps CSS variables into Tailwind config.',
        ],
      },
    ],
    code: {
      language: 'html',
      snippet: `<div class="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4
            hover:border-sky-400/40 transition-all sm:p-6">
  <img class="w-10 h-10 rounded-full" />
  <p class="text-sm text-slate-300">Card built with utilities only</p>
</div>`,
      explanation: 'Read the classes out loud: flex row, centered, gap, rounded, bordered, translucent, padded, hover effect, responsive padding — the whole design is in the markup.',
    },
    mistakes: [
      'Copy-pasting class soups without understanding — learn the 4px spacing scale and it all becomes readable.',
      'Fighting specificity with ! everywhere — restructure the markup instead.',
      'Forgetting mobile-first: base styles are mobile; sm:/md:/lg: only ADD bigger-screen changes.',
    ],
    practice: [
      'Tailwind official docs (tailwindcss.com) — search any class, see it live.',
      'Rebuild a card, navbar, and modal from a screenshot using only utilities.',
      'Exercise: make a 3-column grid that collapses to 1 column on phones (grid sm:grid-cols-3 gap-4).',
    ],
    questions: [
      'Q: What does p-4 mean? — A: Padding of 16px on all sides — Tailwind\'s scale multiplies by 4px.',
      'Q: What does sm:grid-cols-3 do? — A: From small screens upward, the element becomes a 3-column grid; below that, the base layout applies.',
      'Q: What is hover:bg-sky-400/20? — A: On hover, a sky background at 20% opacity — the /20 is the alpha channel.',
      'Q: Why "utility-first"? — A: Each class does one small thing; you compose dozens of them instead of writing custom CSS.',
      'Q: How do you center children in a flex row? — A: flex items-center (vertically) + justify-center (horizontally).',
    ],
  },
  git: {
    sections: [
      {
        title: 'What is Git, in one line',
        points: [
          'Git is a time machine for code — every save (commit) snapshots your project so you can undo, branch, and collaborate without fear.',
          'GitHub is the website where Git repositories live — it doubles as your public coding portfolio.',
          'Recruiters check GitHub activity — pushing daily is the cheapest career advantage a student has.',
        ],
      },
      {
        title: 'The daily flow (learn this cold)',
        points: [
          'git status — what changed? Always start here.',
          'git add . — stage your changes; git commit -m "add login form" — snapshot them.',
          'git push — upload to GitHub; git pull — fetch teammates\' work.',
          'git log --oneline — your project\'s story, one line per commit.',
        ],
      },
      {
        title: 'Level up: branches and undo',
        points: [
          'git switch -c feature/login — experiment on a branch; the main branch stays stable. Merge when done.',
          'git restore file.js — throw away uncommitted changes to a file (the "undo" beginners wish they knew).',
          'git revert <hash> — safely undo an old commit by adding a reverse commit.',
          '.gitignore — list files Git should never track (node_modules, .env).',
        ],
      },
    ],
    code: {
      language: 'bash',
      snippet: `git init                        # start tracking a project
git add .                       # stage everything
git commit -m "first commit"    # snapshot
git branch -M main
git remote add origin <url>     # connect to GitHub
git push -u origin main         # upload`,
      explanation: 'Five commands take a folder from "just files" to "backed up on GitHub with history" — memorize this sequence once, reuse it forever.',
    },
    mistakes: [
      'One giant commit at midnight — commit small and often; each commit should be one logical change.',
      'Committing secrets or node_modules — add .gitignore on day one.',
      'Copy-pasting Git commands blindly from Stack Overflow — understand what each does before running; force-push can erase teammates\' work.',
    ],
    practice: [
      'learngitbranching.js.org — visual, interactive, an afternoon well spent.',
      'GitHub Skills (skills.github.com) — guided courses in real repos.',
      'Habit: push something (anything) every day — the green squares compound.',
    ],
    questions: [
      'Q: Difference between git add and git commit? — A: add stages files for the snapshot; commit actually takes the snapshot.',
      'Q: What is a branch for? — A: Parallel versions of the project — try features without breaking the stable main branch.',
      'Q: How do you undo uncommitted changes to one file? — A: git restore filename.',
      'Q: What goes in .gitignore? — A: Generated/secret files — node_modules, build output, .env — anything Git should never track.',
      'Q: What is the difference between Git and GitHub? — A: Git is the version-control tool on your machine; GitHub hosts repositories online and adds collaboration.',
    ],
  },
};
