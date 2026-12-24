import type { SkillInfo } from './skillInfo';
import { NOTES_WEB } from './notesWeb';
import { NOTES_DEVOPS } from './notesDevops';
import { NOTES_DATA } from './notesData';

export interface TechNotes {
  /** Sections of easy notes, shown in order. */
  sections: { title: string; points: string[] }[];
  /** A tiny code sample, if relevant. */
  code?: { language: string; snippet: string; explanation: string };
  /** Common beginner mistakes. */
  mistakes: string[];
  /** Where to practice free. */
  practice: string[];
  /** Quick self-test questions (optional). */
  questions?: string[];
}

export type TechNotesMap = Record<string, TechNotes>;

export const TECH_NOTES: TechNotesMap = {
  python: {
    sections: [
      {
        title: 'What is Python, in one line',
        points: [
          'Python is a programming language that reads almost like English — that is why beginners love it.',
          'It powers AI/ML, data analysis, automation, websites, and even games.',
          'You write code in plain text files (.py) and the Python interpreter runs it line by line.',
        ],
      },
      {
        title: 'Core ideas you must know first',
        points: [
          'Variables — named boxes that store values: name = "Aarav", age = 20',
          'Data types — str (text), int/float (numbers), bool (True/False), list (many values), dict (key-value pairs)',
          'if/else — make decisions: if age >= 18: print("Adult")',
          'Loops — repeat work: for i in range(5): or while condition:',
          'Functions — reusable blocks: def greet(name): return "Hello " + name',
        ],
      },
      {
        title: 'The 20% you will use 80% of the time',
        points: [
          'Lists and dictionaries — almost every program stores collections of data.',
          'String methods — .strip(), .split(), .lower() are everywhere in real code.',
          'Reading/writing files — open("data.txt") — needed from day one in jobs.',
          'Importing libraries — import pandas, import math — this is Python\'s real superpower.',
        ],
      },
    ],
    code: {
      language: 'python',
      snippet: `# A tiny program that averages marks\nmarks = [78, 85, 92, 67]\naverage = sum(marks) / len(marks)\n\nif average >= 75:\n    print(f"Great! You scored {average:.1f}%")\nelse:\n    print(f"Keep practising — {average:.1f}%")`,
      explanation: 'This shows a list, a built-in function (sum, len), an if/else, and an f-string — four things you will use in almost every Python program.',
    },
    mistakes: [
      'Indentation matters in Python — spaces at the start of a line decide what is inside a loop or if. Wrong indentation is the #1 beginner error.',
      'Confusing "=" (assign a value) with "==" (check equality).',
      'Forgetting that input() always returns a string — convert with int() or float() before doing math.',
    ],
    practice: [
      'Install Python from python.org or use Google Colab (zero installation, runs in browser).',
      'freeCodeCamp\'s "Python for Beginners" YouTube course — complete and well-paced.',
      'Practice site: HackerRank (Easy Python track) or Codewars (8 kyu problems).',
      'First project idea: an expense tracker that stores spends in a list and prints the monthly total and the biggest expense.',
    ],
    questions: [
      'Q: What does this print? x = "5"; print(int(x) + 3) — A: 8 ("5" was converted from string to number first).',
      'Q: What is the difference between a list and a dictionary? — A: A list stores values in order (my_list[0]); a dictionary stores them by key (my_dict["name"]).',
      'Q: What does len("hello") return? — A: 5 — it counts characters in a string (or items in a list).',
      'Q: How do you write an if-else for marks >= 40 printing "Pass" else "Fail"? — A: if marks >= 40: print("Pass") else: print("Fail") — remember the colon and indentation.',
      'Q: What is 7 // 2 and 7 % 2 in Python? — A: // gives 3 (floor division), % gives 1 (remainder).',
    ],
  },
  sql: {
    sections: [
      {
        title: 'What is SQL, in one line',
        points: [
          'SQL (Structured Query Language) is how you ask questions of a database — "show me all students who scored above 80".',
          'Almost every company stores data in tables, and SQL is the universal language to read, add, change, or delete it.',
          'One query can replace hours of manual spreadsheet work — this is why analysts and engineers use it daily.',
        ],
      },
      {
        title: 'The 5 commands that cover most work',
        points: [
          'SELECT — choose columns: SELECT name, marks FROM students',
          'WHERE — filter rows: WHERE marks > 80',
          'ORDER BY — sort results: ORDER BY marks DESC (highest first)',
          'GROUP BY — summarize: SELECT city, AVG(marks) FROM students GROUP BY city',
          'JOIN — combine two tables: JOIN orders ON orders.customer_id = customers.id',
        ],
      },
      {
        title: 'Thinking in tables',
        points: [
          'A database table is like a spreadsheet: rows are records, columns are attributes.',
          'Primary key — the unique ID of a row (like roll number). Foreign key — an ID that points to another table\'s row.',
          'NULL means "no value" — it is not zero and not empty string, and it needs special handling (IS NULL).',
        ],
      },
    ],
    code: {
      language: 'sql',
      snippet: `-- Top 3 students by average marks\nSELECT name, AVG(marks) AS avg_marks\nFROM students\nGROUP BY name\nORDER BY avg_marks DESC\nLIMIT 3;`,
      explanation: 'Read it top to bottom: choose the columns, average the marks, group rows per student, sort highest first, keep only 3 rows.',
    },
    mistakes: [
      'Forgetting WHERE when using UPDATE or DELETE — that changes every row in the table. Always double-check.',
      'Using GROUP BY with a column that is not grouped or aggregated — SQL will error.',
      'Writing = NULL instead of IS NULL — NULL is never equal to anything, including itself.',
    ],
    practice: [
      'sqlbolt.com — interactive lessons, zero setup, finish it in a weekend.',
      'sqlzoo.net and Mode SQL tutorial — great second steps.',
      'Download a dataset (e.g. movies or cricket) into SQLite (free tool: DB Browser for SQLite) and answer 10 of your own questions.',
      'First project idea: query a movies database for the top-rated film of every decade.',
    ],
    questions: [
      'Q: Which keyword filters rows BEFORE grouping, and which filters groups AFTER? — A: WHERE filters rows first; HAVING filters after GROUP BY.',
      'Q: What does SELECT COUNT(*) FROM students return? — A: One number — the total number of rows in the students table.',
      'Q: Difference between LEFT JOIN and INNER JOIN? — A: INNER keeps only matching rows; LEFT keeps ALL rows from the left table, with NULLs where the right side has no match.',
      'Q: Write a query to get the top 5 highest-paid employees. — A: SELECT name, salary FROM employees ORDER BY salary DESC LIMIT 5;',
      'Q: Why does WHERE age = NULL never match? — A: NULL means "unknown" — you must write WHERE age IS NULL instead.',
    ],
  },
  react: {
    sections: [
      {
        title: 'What is React, in one line',
        points: [
          'React is a JavaScript library for building user interfaces out of small reusable pieces called components.',
          'A component is like a LEGO block — a button, a card, a navbar — you combine them to build full pages.',
          'When data changes, React automatically re-renders only the parts of the screen that need updating. That is its magic.',
        ],
      },
      {
        title: 'Concepts to learn in order',
        points: [
          'JSX — writing HTML-like code inside JavaScript: <button onClick={...}>Click</button>',
          'Props — how a parent passes data into a child component (like function arguments).',
          'State — data a component remembers and changes with useState. Changing it re-renders the screen.',
          'useEffect — run code when the component appears or data changes: fetching API data lives here.',
          'Rendering lists — array.map() to turn data into UI, e.g. a list of career cards.',
        ],
      },
      {
        title: 'Project structure that scales',
        points: [
          'Keep each component in its own file, grouped by feature (components/, pages/).',
          'Lift shared state to the closest common parent — or use Context when it must reach deep.',
          'Use the React DevTools browser extension to inspect your components like a live tree.',
        ],
      },
    ],
    code: {
      language: 'jsx',
      snippet: `function CareerCard({ title, score }) {\n  return (\n    <div className="card">\n      <h2>{title}</h2>\n      <p>Match: {score}%</p>\n    </div>\n  );\n}\n\n// Using it:\n<CareerCard title="Web Developer" score={92} />`,
      explanation: 'Props (title, score) flow into the component, and JSX returns the UI. This tiny pattern is the heart of every React app.',
    },
    mistakes: [
      'Changing state directly (count = 5) instead of using the setter (setCount(5)) — React will not re-render.',
      'Forgetting the "key" prop when rendering lists — React needs it to track items.',
      'Putting everything in one giant component — split into small focused pieces early.',
    ],
    practice: [
      'react.dev — the official tutorial is genuinely the best starting point (build a tic-tac-toe game).',
      'Use Vite for setup: npm create vite@latest my-app -- --template react',
      'Build: a weather app that fetches from a free API and shows a card per city.',
      'Then: a to-do app with add/delete/complete — the classic for a reason.',
    ],
    questions: [
      'Q: What is the difference between props and state? — A: Props come from the parent (read-only); state is the component\'s own memory that changes with its setter.',
      'Q: Why does changing a variable directly not update the screen? — A: React only re-renders when state changes through its setter function (e.g. setCount(5)).',
      'Q: What is the "key" prop for in a list? — A: It gives each item a stable identity so React can track which items were added, moved, or removed.',
      'Q: When does useEffect run? — A: By default after every render; with a dependency array [x], only when x changes; with [] only once on mount.',
      'Q: What does .map() return that makes it perfect for rendering lists? — A: A new array of JSX elements, which React renders as UI.',
    ],
  },
  tensorflow: {
    sections: [
      {
        title: 'What is TensorFlow, in one line',
        points: [
          'TensorFlow is Google\'s library for building and training neural networks — the software behind image recognition, translation, and recommendation systems.',
          'You describe a model as layers of math, feed it examples, and it learns patterns on its own.',
          'It runs on laptops, servers, and even phones (TensorFlow Lite).',
        ],
      },
      {
        title: 'Core workflow (memorize this shape)',
        points: [
          '1. Get data — images, numbers, text, converted to tensors (multi-dimensional arrays).',
          '2. Build a model — stack layers: model = tf.keras.Sequential([...]).',
          '3. Compile — choose an optimizer and a loss function (how wrong is the model?).',
          '4. Fit — model.fit(data, labels, epochs=10) — training happens here.',
          '5. Evaluate & predict — model.evaluate() on test data, model.predict() on new data.',
        ],
      },
      {
        title: 'Key vocabulary',
        points: [
          'Epoch — one full pass over all the training data.',
          'Loss — a number measuring how wrong the model is; training makes it go down.',
          'Overfitting — the model memorized the training data but fails on new data. Fix with more data, simpler model, or dropout.',
        ],
      },
    ],
    code: {
      language: 'python',
      snippet: `import tensorflow as tf\n\nmodel = tf.keras.Sequential([\n    tf.keras.layers.Dense(64, activation='relu'),\n    tf.keras.layers.Dense(10, activation='softmax'),\n])\n\nmodel.compile(optimizer='adam', loss='sparse_categorical_crossentropy', metrics=['accuracy'])\nmodel.fit(x_train, y_train, epochs=5)`,
      explanation: 'This is the classic 4-step shape: build layers → compile → fit → predict. Nearly every beginner TensorFlow model follows it.',
    },
    mistakes: [
      'Training on raw, un-normalized data — always scale inputs (e.g. divide pixels by 255).',
      'Too many epochs without validation — the model memorizes instead of learning.',
      'Starting with a huge network — begin small (1-2 layers) and grow only if it underfits.',
    ],
    practice: [
      'The official TensorFlow quickstart trains a digit classifier in ~20 lines — do it first.',
      'Google Colab gives you a free GPU — perfect for training small models.',
      'Kaggle\'s "Intro to Deep Learning" course uses Keras/TensorFlow hands-on.',
      'First project: classify handwritten digits (MNIST), then try fashion items (Fashion-MNIST).',
    ],
    questions: [
      'Q: What is an epoch? — A: One complete pass over the entire training dataset.',
      'Q: If training loss keeps dropping but validation loss rises, what is happening? — A: Overfitting — the model memorizes training data; fix with more data, dropout, or early stopping.',
      'Q: Why normalize inputs (e.g. divide pixels by 255)? — A: It keeps numbers small and stable so the optimizer converges faster and more reliably.',
      'Q: What is the difference between model.fit and model.predict? — A: fit trains (adjusts weights); predict only uses the trained model to make predictions on new data.',
      'Q: What does the last layer\'s activation="softmax" do? — A: Converts the outputs into probabilities that add up to 1 across the classes.',
    ],
  },
  pytorch: {
    sections: [
      {
        title: 'What is PyTorch, in one line',
        points: [
          'PyTorch is a deep learning library (from Meta) loved by researchers — most modern AI papers and even ChatGPT-class models are built with it.',
          'It feels like normal Python, which makes it easier to debug than older frameworks.',
          'Its "autograd" feature automatically calculates gradients — the math that lets neural networks learn.',
        ],
      },
      {
        title: 'The training loop (the heart of PyTorch)',
        points: [
          'Tensor — like a NumPy array that can run on GPU and track gradients.',
          'Dataset & DataLoader — feed data to the model in small shuffled batches.',
          'nn.Module — the base class for every model; you define layers in __init__ and the forward pass in forward().',
          'Loss & optimizer — loss.backward() computes gradients, optimizer.step() updates weights.',
          'Repeat per epoch — that loop IS training.',
        ],
      },
      {
        title: 'PyTorch vs TensorFlow (honest take)',
        points: [
          'PyTorch dominates research and is now standard in most new projects and jobs at AI labs.',
          'TensorFlow is still strong in production/mobile deployments.',
          'Learn ONE deeply — the concepts transfer in a week to the other.',
        ],
      },
    ],
    code: {
      language: 'python',
      snippet: `for epoch in range(5):\n    for batch_x, batch_y in loader:\n        optimizer.zero_grad()      # clear old gradients\n        pred = model(batch_x)      # forward pass\n        loss = loss_fn(pred, batch_y)\n        loss.backward()            # compute gradients\n        optimizer.step()           # update weights`,
      explanation: 'This 6-line loop trains any neural network. Every PyTorch model you will ever write uses this exact shape.',
    },
    mistakes: [
      'Forgetting optimizer.zero_grad() — gradients accumulate and training silently breaks.',
      'Leaving the model in train mode during evaluation — call model.eval() and use torch.no_grad().',
      'Forgetting .to(device) — your model on CPU and data on GPU will error, or worse, train 50x slower.',
    ],
    practice: [
      'Official PyTorch "Learn the Basics" and "60 Minute Blitz" tutorials.',
      'fast.ai course — builds real models from lesson one using PyTorch underneath.',
      'First project: train a CNN on MNIST with the training loop above, then tweak layers and watch accuracy change.',
      'Kaggle GPU notebooks let you train real models free — no hardware needed.',
    ],
    questions: [
      'Q: Why call optimizer.zero_grad() at the start of every batch? — A: Gradients accumulate by default; without clearing, each batch mixes gradients from earlier batches and training breaks.',
      'Q: What does loss.backward() do? — A: Computes gradients of the loss with respect to every weight (backpropagation) — optimizer.step() then uses them to update weights.',
      'Q: Why .to(device)? — A: Moves the model and data to the same device (GPU or CPU); mismatched devices error out.',
      'Q: What is model.eval() for? — A: Switches off training-only behavior (like dropout) during evaluation so results are stable.',
      'Q: What is a tensor? — A: A multi-dimensional array (like NumPy\'s) that can also run on GPU and track gradients.',
    ],
  },
  'scikit-learn': {
    sections: [
      {
        title: 'What is scikit-learn, in one line',
        points: [
          'scikit-learn is Python\'s classic machine-learning library — regression, classification, clustering, all with one clean consistent API.',
          'It is the first ML library every data scientist learns, because a working model takes 5 lines.',
          'It also includes preprocessing, model evaluation, and every classic algorithm — everything except deep learning.',
        ],
      },
      {
        title: 'The universal fit/predict pattern',
        points: [
          'Split data: train_test_split(X, y, test_size=0.2).',
          'Pick a model: model = RandomForestClassifier().',
          'Fit: model.fit(X_train, y_train) — learning happens here.',
          'Predict: model.predict(X_test) and score: model.score(X_test, y_test).',
          'Every model in the library uses this same pattern — learn one, use all.',
        ],
      },
      {
        title: 'Models to learn first',
        points: [
          'LinearRegression / LogisticRegression — the baselines every job expects you to understand.',
          'RandomForest — powerful, hard to mess up, great default choice.',
          'KMeans — the classic clustering algorithm for unlabeled data.',
        ],
      },
    ],
    code: {
      language: 'python',
      snippet: `from sklearn.model_selection import train_test_split\nfrom sklearn.ensemble import RandomForestClassifier\n\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)\nmodel = RandomForestClassifier()\nmodel.fit(X_train, y_train)\nprint("Accuracy:", model.score(X_test, y_test))`,
      explanation: 'Five lines and you have a real ML model. This exact pattern works for dozens of algorithms — just swap the class.',
    },
    mistakes: [
      'Evaluating on the training data — always score on held-out test data the model never saw.',
      'Skipping preprocessing — many models need scaled or encoded features to work well.',
      'Jumping to complex models first — a simple baseline often gets 90% of the result.',
    ],
    practice: [
      'scikit-learn\'s own "Getting Started" guide — short and excellent.',
      'Kaggle Learn\'s "Intro to Machine Learning" course walks through it interactively.',
      'Join the Titanic competition on Kaggle — the classic first project.',
      'Then try predicting house prices (regression) on a local dataset.',
    ],
    questions: [
      'Q: What is the difference between classification and regression? — A: Classification predicts categories (spam/not spam); regression predicts numbers (price).',
      'Q: Why split data into train and test sets? — A: To measure how the model performs on data it has never seen — the honest measure of skill.',
      'Q: What does fit() do vs predict()? — A: fit() learns patterns from training data; predict() applies the learned model to new data.',
      'Q: What is cross-validation? — A: Splitting data into several folds and rotating the test fold — a more reliable score than one single split.',
      'Q: Which model is a good first choice and why? — A: RandomForest — powerful, needs little tuning, and rarely embarrasses itself.',
    ],
  },
  pandas: {
    sections: [
      {
        title: 'What is pandas, in one line',
        points: [
          'pandas is Python\'s spreadsheet on steroids — it loads, cleans, filters, and summarizes tabular data in a few lines of code.',
          'The DataFrame — a table with named columns — is the central object you will work with.',
          'Every data science and ML project starts with pandas: load CSV → inspect → clean → analyze.',
        ],
      },
      {
        title: 'The 80% you will use daily',
        points: [
          'df = pd.read_csv("data.csv") — load data.',
          'df.head(), df.info(), df.describe() — first look at any dataset.',
          'df[df["age"] > 25] — filter rows; df["city"].value_counts() — count categories.',
          'df.groupby("city")["marks"].mean() — the workhorse for summaries.',
          'df["new_col"] = df["a"] / df["b"] — create columns from existing ones.',
        ],
      },
      {
        title: 'Cleaning like a pro',
        points: [
          'df.isnull().sum() — find missing values per column.',
          'df.dropna() or df.fillna(0) — handle them (think first: is a blank meaningful?).',
          'df["col"].str.strip().str.lower() — clean messy text columns.',
        ],
      },
    ],
    code: {
      language: 'python',
      snippet: `import pandas as pd\n\ndf = pd.read_csv("students.csv")\nprint(df.describe())\ntop = df[df["marks"] > 80].groupby("city").size().sort_values(ascending=False)\nprint(top.head(10))`,
      explanation: 'Load a CSV, filter, group, sort — this four-step pattern answers most real business questions in seconds.',
    },
    mistakes: [
      'Using a for-loop over rows — pandas vectorized operations are 100x faster and cleaner.',
      'Chained indexing (df["a"][0]) — use .loc and .iloc instead to avoid silent bugs.',
      'Modifying a slice of a DataFrame and getting the SettingWithCopyWarning — copy explicitly with .copy().',
    ],
    practice: [
      'Kaggle Learn\'s "Pandas" course — 4 hours, hands-on in browser.',
      'Download any dataset that interests you (movies, cricket, crypto) and answer 10 questions with pandas.',
      'First project: analyze your own bank/UPI statement CSV — total spends by category per month.',
    ],
    questions: [
      'Q: How do you read a CSV into a DataFrame? — A: df = pd.read_csv("file.csv")',
      'Q: What does df.isnull().sum() tell you? — A: The count of missing values in every column — the first look at data quality.',
      'Q: Difference between df["col"] and df[["col1", "col2"]]? — A: Single bracket gives a Series (one column); double bracket gives a DataFrame (multiple columns).',
      'Q: How do you get average marks per city? — A: df.groupby("city")["marks"].mean()',
      'Q: Why prefer .loc over chained indexing like df["a"][0]? — A: .loc is unambiguous and avoids silent copy bugs that chained indexing can create.',
    ],
  },
  numpy: {
    sections: [
      {
        title: 'What is NumPy, in one line',
        points: [
          'NumPy gives Python fast numerical arrays and vectorized math — the foundation under pandas, scikit-learn, and every ML framework.',
          'Its speed comes from doing math in optimized C code over whole arrays at once — no Python loops.',
          'If you will touch AI/ML or data science at all, NumPy arrays are unavoidable — learn them early.',
        ],
      },
      {
        title: 'Core concepts',
        points: [
          'Array creation — np.array([1,2,3]), np.zeros((3,3)), np.arange(10).',
          'Shape — every array has .shape; rows and columns for 2D data. Reshape with .reshape(2, 5).',
          'Broadcasting — np.array([1,2,3]) * 2 doubles every element without a loop.',
          'Slicing — a[1:5], a[:, 0] (first column) — same as list slicing but per-dimension.',
          'Aggregations — .sum(), .mean(), .max(axis=0) — with optional axis.',
        ],
      },
      {
        title: 'Why ML people care',
        points: [
          'Images are NumPy-shaped arrays (height × width × color channels).',
          'Model weights, embeddings, batches — all are NumPy-style tensors.',
          'Understanding shape errors now saves hours of confusion in PyTorch/TensorFlow later.',
        ],
      },
    ],
    code: {
      language: 'python',
      snippet: `import numpy as np\n\na = np.array([1, 2, 3, 4])\nprint(a * 2)            # [2 4 6 8] — no loop!\n\nm = np.array([[1, 2], [3, 4]])\nprint(m.mean(axis=0))   # column means: [2. 3.]`,
      explanation: 'Vectorized operations (a*2) and axis-based aggregation (mean(axis=0)) are the two NumPy ideas you will use everywhere.',
    },
    mistakes: [
      'Looping over arrays element by element — think in whole-array operations instead.',
      'Ignoring shape errors — print .shape when something breaks; the answer is usually there.',
      'Confusing copies and views — some slices share memory with the original array.',
    ],
    practice: [
      'numpy.org\'s "absolute beginner" tutorial — official and short.',
      'Re-implement small math (mean, standard deviation) both with loops and with NumPy — feel the difference.',
      'Kaggle Learn\'s Python course covers NumPy in its later lessons.',
    ],
    questions: [
      'Q: What does np.array([1,2,3]) * 2 do? — A: Doubles every element: [2, 4, 6] — no loop needed (vectorization).',
      'Q: What does .shape tell you? — A: The size of the array in each dimension — a (3, 4) array has 3 rows and 4 columns.',
      'Q: What does m.mean(axis=0) compute for a 2D array? — A: The mean of each COLUMN (going down the rows); axis=1 gives row means.',
      'Q: Why is NumPy faster than a Python for-loop? — A: The math runs in optimized C code over whole arrays at once instead of looping in Python.',
      'Q: What does np.arange(10) create? — A: An array [0, 1, 2, ..., 9] — ten numbers starting from 0.',
    ],
  },
  mlflow: {
    sections: [
      {
        title: 'What is MLflow, in one line',
        points: [
          'MLflow tracks your ML experiments — which model, which parameters, which accuracy — so you never lose your best run again.',
          'Without it, people compare models by scrolling through old notebook outputs. With it, every run is logged and comparable in a UI.',
          'It also packages and deploys models, making it a key MLOps tool.',
        ],
      },
      {
        title: 'Core pieces',
        points: [
          'Tracking — log parameters, metrics, and artifacts (plots, model files) per run.',
          'Projects — package code so others can re-run your experiment exactly.',
          'Models — a standard format to save and load models across tools.',
          'Registry — version models (staging → production) like a app store for models.',
        ],
      },
      {
        title: 'The 3 lines that matter',
        points: [
          'with mlflow.start_run(): — opens a tracked run.',
          'mlflow.log_param("n_trees", 100) — record any setting.',
          'mlflow.log_metric("accuracy", 0.92) — record any result.',
        ],
      },
    ],
    code: {
      language: 'python',
      snippet: `import mlflow\n\nwith mlflow.start_run():\n    mlflow.log_param("model", "RandomForest")\n    model.fit(X_train, y_train)\n    acc = model.score(X_test, y_test)\n    mlflow.log_metric("accuracy", acc)`,
      explanation: 'Wrap training in start_run, log settings and results — now every experiment is saved and comparable forever.',
    },
    mistakes: [
      'Not logging the model itself (mlflow.sklearn.log_model) — only metrics are useless without the artifact.',
      'Logging hundreds of runs without naming them — use meaningful run names and tags.',
      'Mixing tracking servers — keep one project = one experiment.',
    ],
    practice: [
      'MLflow\'s official quickstart (10 minutes).',
      'Take any Kaggle model you built and add MLflow logging — then compare 5 variations in the UI.',
      'Run the local UI with: mlflow ui',
    ],
    questions: [
      'Q: What is a "run" in MLflow? — A: One recorded training session — its params, metrics, and saved model files.',
      'Q: Difference between log_param and log_metric? — A: Params are settings you choose BEFORE training (n_trees=100); metrics are results you measure AFTER (accuracy=0.92).',
      'Q: Why log the model itself, not just metrics? — A: Without the saved model artifact, a great accuracy score is useless — you have nothing to deploy.',
      'Q: What does the Model Registry add? — A: Versioning and stages (staging → production) so teams know exactly which model is live.',
      'Q: What command opens MLflow\'s comparison UI locally? — A: mlflow ui (then open localhost:5000 in the browser).',
    ],
  },
  mlops: {
    sections: [
      {
        title: 'What is MLOps, in one line',
        points: [
          'MLOps makes machine learning reliable in production — versioned data and models, automated retraining, monitoring for drift.',
          'A model that works in a notebook is 20% of the work; running it reliably for months in the real world is the other 80% — that is the MLOps job.',
          'It borrows ideas from DevOps (automation, CI/CD, monitoring) and applies them to ML-specific problems.',
        ],
      },
      {
        title: 'The pieces of a real ML system',
        points: [
          'Data versioning — same code + different data = different model; track both (DVC, LakeFS).',
          'Experiment tracking — MLflow or Weights & Biases for reproducibility.',
          'Model serving — expose the model via an API (FastAPI + Docker is the common stack).',
          'Monitoring — accuracy drifts as the world changes; catch it and retrain.',
          'CI/CD for ML — automated tests on data and models before any deploy.',
        ],
      },
      {
        title: 'Why companies pay for this',
        points: [
          'Models silently degrade as user behavior changes — monitoring catches it.',
          'Reproducibility — "which exact data and code produced this model?" must have an answer.',
          'Speed — automated pipelines let teams ship new models in days, not months.',
        ],
      },
    ],
    mistakes: [
      'Treating a deployed model as "done" — it starts degrading the day it ships.',
      'Skipping data validation — one bad upstream column can silently poison training.',
      'No rollback plan — always keep the previous model ready to redeploy.',
    ],
    practice: [
      'Learn Docker and FastAPI first — they are the backbone of model serving.',
      'Read Google\'s "MLOps: Continuous delivery and automation pipelines in machine learning" (free article).',
      'Project: deploy a scikit-learn model behind a FastAPI endpoint in Docker, then monitor predictions.',
    ],
    questions: [
      'Q: Why is a model in a notebook not "production"? — A: Production needs serving, monitoring, retraining, and rollback — none of which exist in a notebook.',
      'Q: What is model drift? — A: Accuracy slowly degrading because real-world data changed after training — monitoring catches it and triggers retraining.',
      'Q: What does data versioning solve? — A: Reproducing results — "which exact data produced this model?" must always have an answer.',
      'Q: What is the common stack for serving an ML model? — A: FastAPI (API layer) + Docker (packaging) behind a load balancer.',
      'Q: Why keep a rollback plan? — A: If a new model misbehaves in production, you must restore the previous one within minutes.',
    ],
  },
  'power bi': {
    sections: [
      {
        title: 'What is Power BI, in one line',
        points: [
          'Power BI is Microsoft\'s business dashboarding tool — connect it to data, drag and drop charts, and share interactive dashboards with anyone.',
          'It is one of the most demanded skills in analyst job postings, especially in corporate India.',
          'No coding needed to start — though its DAX formula language rewards those who learn it.',
        ],
      },
      {
        title: 'The workflow',
        points: [
          'Get Data — connect to Excel, CSV, or a database (Power BI Desktop is free).',
          'Power Query — clean and reshape data inside the tool (rename, merge, remove rows).',
          'Build visuals — drag fields onto bar/line/map charts; slicers make them interactive.',
          'DAX — calculated measures like Total Sales = SUM(Sales[Amount]) for advanced logic.',
          'Publish — share to the Power BI service so others can explore live.',
        ],
      },
      {
        title: 'What makes a dashboard good',
        points: [
          'One clear question answered per page — not 20 charts nobody reads.',
          'Filters (slicers) so viewers explore instead of asking you for new versions.',
          'Consistent colors and a clear title with the key takeaway on every page.',
        ],
      },
    ],
    mistakes: [
      'Loading messy data straight to visuals — spend time in Power Query first; it pays off.',
      'Too many charts — 4-6 strong visuals beat 15 weak ones.',
      'Ignoring data types (date as text) — they break sorting and time intelligence.',
    ],
    practice: [
      'Microsoft Learn\'s free "Get started with Power BI" learning path.',
      'Download Power BI Desktop (free, Windows) and connect any CSV.',
      'First project: an Indian-states sales dashboard with slicers for year and category — publish to Power BI Public and share on LinkedIn.',
    ],
    questions: [
      'Q: What is the difference between Power Query and DAX? — A: Power Query cleans and reshapes data BEFORE loading; DAX creates calculated measures AFTER loading.',
      'Q: What is a slicer? — A: A visual filter — viewers click year/category buttons and every chart on the page updates.',
      'Q: Why fix data types in Power Query (date stored as text)? — A: Wrong types break sorting, filtering, and time-based calculations later.',
      'Q: What does SUM(Sales[Amount]) do in DAX? — A: Adds up the Amount column from the Sales table — the basis of most total measures.',
      'Q: How many visuals should one dashboard page have? — A: About 4-6 strong ones answering one clear question — not 15 competing for attention.',
    ],
  },
  tableau: {
    sections: [
      {
        title: 'What is Tableau, in one line',
        points: [
          'Tableau is the most popular visual-analytics platform — it turns messy tables into interactive dashboards without any code.',
          'Analysts use it to explore data visually and to share insights with non-technical teams.',
          'Tableau Public is completely free and doubles as your portfolio — published dashboards are shareable links.',
        ],
      },
      {
        title: 'Core ideas',
        points: [
          'Dimensions vs Measures — categorical fields (city, product) vs numeric ones (sales, profit).',
          'Shelves — drag fields onto Rows/Columns/Color/Size to build charts visually.',
          'Chart types — bars for comparison, lines for trends, maps for geography, scatter for relationships.',
          'Dashboards — combine multiple worksheets with filters that apply across all of them.',
        ],
      },
      {
        title: 'Analyst thinking',
        points: [
          'Start with the question, not the chart: "which region is growing?" — then pick the visual.',
          'Highlight the insight (one colored bar among grey ones) instead of explaining it in text.',
          'Iterate: first draft, feedback, second draft — real dashboards are never one-shot.',
        ],
      },
    ],
    mistakes: [
      'Using pie charts for many categories — bars are almost always clearer.',
      'Truncating axes to exaggerate differences — misleading charts destroy trust.',
      'Not cleaning data before importing — Tableau is not a data-cleaning tool.',
    ],
    practice: [
      'Download Tableau Public (free) and do the official "Get Started" training videos.',
      'MakeoverMonday (website) — weekly datasets and a community redesigning charts: perfect practice.',
      'First project: visualize a topic you care about (Bollywood movies, IPL stats) and publish the dashboard publicly.',
    ],
    questions: [
      'Q: What is the difference between a dimension and a measure? — A: Dimensions are categories (city, product); measures are numbers you aggregate (sales, profit).',
      'Q: Why are bar charts usually better than pie charts? — A: Humans compare bar lengths precisely but judge pie angles poorly, especially with many categories.',
      'Q: What does a dashboard filter (action) do? — A: Selecting a mark on one chart filters all connected charts — instant cross-exploration.',
      'Q: Why is a truncated axis misleading? — A: Cutting the y-axis exaggerates small differences and destroys viewer trust.',
      'Q: Where can you publish Tableau dashboards free? — A: Tableau Public — every published dashboard doubles as a portfolio link.',
    ],
  },
  r: {
    sections: [
      {
        title: 'What is R, in one line',
        points: [
          'R is a programming language built by statisticians — it is still dominant in research, biology, finance, and anywhere deep statistical rigor is needed.',
          'Where Python is a general-purpose language that does stats, R was designed for stats from day one.',
          'Its tidyverse packages (dplyr, ggplot2) are famous for beautiful, expressive data work.',
        ],
      },
      {
        title: 'Core pieces',
        points: [
          'Vectors — the basic data structure: c(1, 2, 3). Almost everything is a vector.',
          'Data frames — like pandas DataFrames; tables of data with named columns.',
          'dplyr — data wrangling with readable verbs: filter(), select(), group_by(), summarize().',
          'ggplot2 — the legendary plotting package; layered grammar of graphics.',
          'RMarkdown/Quarto — mix code, output, and writing in one reproducible document.',
        ],
      },
      {
        title: 'When to choose R over Python',
        points: [
          'Heavy statistics, clinical/biological research, or academic publishing — R leads here.',
          'You want publication-quality plots with minimal effort — ggplot2 wins.',
          'Already in a team that uses R — matching your team matters more than language wars.',
        ],
      },
    ],
    code: {
      language: 'r',
      snippet: `library(dplyr)\n\nstudents %>%\n  filter(marks > 80) %>%\n  group_by(city) %>%\n  summarize(avg = mean(marks)) %>%\n  arrange(desc(avg))`,
      explanation: 'The pipe (%>%) reads top-to-bottom like a recipe: filter, group, summarize, arrange — this tidyverse style is why R users love it.',
    },
    mistakes: [
      'Fighting R\'s indexing — it starts at 1, not 0 like Python.',
      'Ignoring tidyverse style and writing base R spaghetti — the modern ecosystem is much cleaner.',
      'Not using projects (RStudio .Rproj) — file paths break without them.',
    ],
    practice: [
      'Swirl (swirlstats.com) teaches R interactively inside R itself.',
      '"R for Data Science" (r4ds.hadley.nz) — the classic free book.',
      'First project: an exploratory analysis of any Kaggle dataset, published as an RMarkdown notebook.',
    ],
    questions: [
      'Q: What does c(1, 2, 3) create in R? — A: A vector — the basic data structure; almost everything in R is a vector.',
      'Q: What is the pipe %>% for? — A: Chaining steps left to right — data %>% filter() %>% group_by() %>% summarize() reads like a recipe.',
      'Q: What does R indexing start at, 0 or 1? — A: 1 — unlike Python and most languages.',
      'Q: What package makes data wrangling readable? — A: dplyr — with verbs filter(), select(), group_by(), summarize().',
      'Q: What is ggplot2 famous for? — A: Publication-quality plots built by layering a "grammar of graphics".',
    ],
  },
  'state management': {
    sections: [
      {
        title: 'What is state management, in one line',
        points: [
          'State is the data an app remembers as you use it — cart items, login status, filters, theme.',
          'State management is the discipline of deciding where that data lives and how components share it without chaos.',
          'Done well, the whole app feels instant and consistent; done badly, buttons stop working for no visible reason.',
        ],
      },
      {
        title: 'Levels of state (learn in this order)',
        points: [
          'Local state — useState inside one component. Use this by default.',
          'Lifted state — when two components need the same data, move it to their closest common parent.',
          'Context — for data many distant components need (theme, current user). Avoid overusing it.',
          'Server state — data from an API is often better handled by a library (TanStack Query) than Redux.',
          'Global stores — Redux Toolkit or Zustand for complex apps where the above are not enough.',
        ],
      },
      {
        title: 'Rules of thumb',
        points: [
          'Keep state as local as possible — global state is a last resort, not a default.',
          'Derive, don\'t duplicate — if a value can be computed from existing state, compute it instead of storing it.',
          'Name state after what it holds (isLoggedIn, not flag).',
        ],
      },
    ],
    code: {
      language: 'jsx',
      snippet: `const [count, setCount] = useState(0);\n\n// Derived — no extra state needed:\nconst isMax = count >= 10;\n\n<button onClick={() => setCount(c => c + 1)}>\n  {count} {isMax ? "(max)" : ""}\n</button>`,
      explanation: 'isMax is computed from count, not stored separately — one source of truth means they can never disagree.',
    },
    mistakes: [
      'Storing derived data as separate state — the copies drift apart and cause weird bugs.',
      'Putting everything in Redux "just in case" — most state should be local.',
      'Mutating state directly (cart.push(item)) instead of replacing it (setCart([...cart, item])).',
    ],
    practice: [
      'Build a to-do app with filters — add/edit/delete teaches lifted state naturally.',
      'Then build a small shopping cart — the classic multi-component state problem.',
      'React docs\' "Managing State" chapter — genuinely great.',
    ],
    questions: [
      'Q: When should you lift state up? — A: When two sibling components need the same data — move it to their closest common parent and pass it down.',
      'Q: Why is storing derived data as separate state a bug? — A: The two copies can disagree — compute derived values from existing state instead of storing them.',
      'Q: What is wrong with mutating state (cart.push(item))? — A: React sees the same array reference, skips re-render; replace instead: setCart([...cart, item]).',
      'Q: When is Context the right tool? — A: Data many distant components need (theme, current user) — not just to avoid passing props two levels.',
      'Q: What is "server state" and why does it differ? — A: Data from an API that lives outside your app — libraries like TanStack Query handle caching and refetching better than manual state.',
    ],
  },
  'mobile ui': {
    sections: [
      {
        title: 'What makes mobile UI different',
        points: [
          'Thumbs, not cursors — primary actions belong in the bottom third of the screen where fingers rest.',
          'Tiny screens force sharp decisions — every element must earn its place.',
          'Touch targets need to be big — Apple recommends 44pt minimum; small tap areas frustrate instantly.',
          'Gestures (swipe, pull-to-refresh) replace buttons — but never hide essential actions behind them alone.',
        ],
      },
      {
        title: 'Principles that instantly improve a mobile screen',
        points: [
          'One primary action per screen — make it visually dominant.',
          'Readable type — 16px+ body text; mobile users are often moving and in imperfect light.',
          'Generous whitespace — cramming feels lazy on mobile; spacing feels premium.',
          'Skeleton loaders — show structure while content loads instead of a blank screen.',
        ],
      },
      {
        title: 'Patterns to know by name',
        points: [
          'Bottom navigation — thumb-reachable top-level tabs (Instagram, most apps).',
          'Floating Action Button — the round + button for the primary create action.',
          'Bottom sheets — slides up for quick context without leaving the screen.',
          'Pull-to-refresh — expected standard for feed-style screens.',
        ],
      },
    ],
    mistakes: [
      'Cramming a desktop layout onto a phone — mobile needs fewer elements, bigger text, and thumb-reachable actions.',
      'Tiny tap targets — anything smaller than about 44px is frustrating to hit with a thumb.',
      'Hiding the main action behind gestures only — discoverability suffers; gestures should be shortcuts, not the only way.',
    ],
    practice: [
      'Read Google\'s Material Design guidelines (material.io) — the vocabulary of mobile design.',
      'Screenshot 3 apps you love and reverse-engineer why each screen works.',
      'Rebuild 3 screens of your favourite app in Figma — pixel for pixel.',
    ],
    questions: [
      'Q: Why do primary actions sit at the bottom of mobile screens? — A: Thumbs rest there — bottom-third actions are reachable one-handed, top actions are not.',
      'Q: What is the minimum comfortable touch target? — A: About 44pt/44px — smaller targets cause constant mis-taps.',
      'Q: What is a bottom sheet? — A: A panel sliding up from the bottom for quick context without leaving the current screen.',
      'Q: Why keep one primary action per screen? — A: Small screens punish choice overload — a visually dominant action tells users exactly what to do.',
      'Q: What are skeleton loaders? — A: Grey placeholder shapes showing content structure while data loads, instead of a blank screen.',
    ],
  },
  firebase: {
    sections: [
      {
        title: 'What is Firebase, in one line',
        points: [
          'Firebase is Google\'s ready-made backend — authentication, a realtime database, file storage, and hosting with a few lines of code.',
          'It removes the need to build a server for your first apps — perfect for students shipping fast.',
          'Its Firestore database syncs to all connected devices in realtime — chat apps work out of the box.',
        ],
      },
      {
        title: 'The pieces you will actually use',
        points: [
          'Authentication — email/password and Google sign-in in ~10 lines of code.',
          'Firestore — a NoSQL database of documents and collections, readable live from the client.',
          'Storage — upload images/files with simple APIs.',
          'Hosting — deploy your web app free with one command.',
        ],
      },
      {
        title: 'Firestore mental model',
        points: [
          'Collections hold documents; documents hold fields (and can nest sub-collections).',
          'You query collections — getDocs(users where city == "Mumbai").',
          'onSnapshot gives realtime updates — the UI refreshes automatically on any change.',
        ],
      },
    ],
    code: {
      language: 'js',
      snippet: `import { getAuth, signInWithEmailAndPassword } from "firebase/auth";\n\nconst auth = getAuth();\nawait signInWithEmailAndPassword(auth, email, password);\n// User is signed in — auth.currentUser is set.`,
      explanation: 'This is complete login code — no server, no password storage, no session handling. That is why Firebase is perfect for a first full-stack app.',
    },
    mistakes: [
      'Storing sensitive data in Firestore without security rules — configure rules from day one.',
      'Modeling Firestore like SQL — it is NoSQL; design collections around your queries.',
      'Ignoring offline behavior — Firestore caches reads; understand it before fighting it.',
    ],
    practice: [
      'Firebase\'s official codelabs — build a friendly chat app in an afternoon.',
      'First project: a notes or journal app with Google login and realtime sync across your laptop and phone.',
    ],
    questions: [
      'Q: What are Firestore\'s two main building blocks? — A: Collections (like folders) holding documents (like records with fields).',
      'Q: What does onSnapshot give you? — A: Realtime updates — the callback fires whenever the data changes, so the UI refreshes automatically.',
      'Q: Why must Firestore have security rules from day one? — A: Without rules, any client can read/write anything — a real data leak.',
      'Q: How is Firestore different from SQL? — A: It is NoSQL — you design collections around your queries, not around normalized tables with joins.',
      'Q: What does Firebase remove the need to build for a first app? — A: The entire backend: auth, database, storage, and hosting are ready-made.',
    ],
  },
  expo: {
    sections: [
      {
        title: 'What is Expo, in one line',
        points: [
          'Expo is the friendliest way to build React Native apps — it wraps the toolchain so you can code and test instantly without Xcode or Android Studio.',
          'Scan a QR code with the Expo Go app and your app runs on your real phone — updates appear as you save.',
          'When you are ready for app stores, Expo\'s EAS Build handles the painful native build process.',
        ],
      },
      {
        title: 'Why students love it',
        points: [
          'Zero native setup — no installing gigabytes of IDEs to see your app.',
          'npx create-expo-app — one command and you have a running project.',
          'Expo SDK gives ready modules for camera, location, notifications, and more.',
          'Share a development build with teammates by link — no app store needed.',
        ],
      },
      {
        title: 'The workflow',
        points: [
          'Create — npx create-expo-app my-app.',
          'Start — npx expo start, then scan the QR with Expo Go (iOS/Android).',
          'Code — edit App.js; the app hot-reloads on your phone in seconds.',
          'Ship — eas build when you want a real store binary.',
        ],
      },
    ],
    mistakes: [
      'Ejecting from Expo too early — the managed workflow handles 95% of apps.',
      'Testing only on the simulator — real-device testing reveals touch and performance issues.',
      'Ignoring platform differences — iOS and Android render shadows and safe-areas differently.',
    ],
    practice: [
      'expo.dev tutorial — running on your own phone within 10 minutes.',
      'First project: a personal to-do or expense app you actually use daily — test on your phone, not the simulator.',
    ],
    questions: [
      'Q: How do you test an Expo app on your real phone? — A: Run npx expo start and scan the QR code with the Expo Go app — no cables or IDEs needed.',
      'Q: What command creates a new Expo project? — A: npx create-expo-app my-app',
      'Q: What is EAS Build for? — A: Building real app-store binaries in the cloud when you are ready to publish.',
      'Q: Why avoid ejecting from Expo early? — A: The managed workflow handles 95% of apps; native code is a last resort, not a default.',
      'Q: Why test on real devices, not just simulators? — A: Touch targets, performance, and platform quirks show up only on real hardware.',
    ],
  },
  swift: {
    sections: [
      {
        title: 'What is Swift, in one line',
        points: [
          'Swift is Apple\'s modern language for iPhone, iPad, and Mac apps — safe, fast, and expressive.',
          'It replaced Objective-C and is now the standard for all new iOS development.',
          'SwiftUI, its UI framework, lets you build interfaces with declarative code that previews live.',
        ],
      },
      {
        title: 'Core language ideas',
        points: [
          'let vs var — constants by default (let), variables only when needed (var).',
          'Optionals — String? means "might be nothing" — Swift forces you to handle that safely.',
          'Structs and classes — structs are preferred for most data in modern Swift.',
          'Closures — functions as values, used everywhere (like callbacks in JS).',
        ],
      },
      {
        title: 'SwiftUI in one breath',
        points: [
          'Views are structs with a body property returning UI descriptions.',
          'State drives UI — change @State and the view re-renders automatically.',
          'Previews show your UI live as you type — no simulator needed for layout work.',
        ],
      },
    ],
    code: {
      language: 'swift',
      snippet: `struct ContentView: View {\n    @State private var count = 0\n\n    var body: some View {\n        Button("Tapped \\(count) times") {\n            count += 1\n        }\n    }\n}`,
      explanation: 'A working interactive iOS screen in 8 lines — @State changes and SwiftUI re-renders. This declarative style is why SwiftUI feels magical.',
    },
    mistakes: [
      'Fighting optionals with force-unwrapping (!) — crashes lurk there; unwrap safely with if let.',
      'Skipping Swift\'s safety features — they feel strict but prevent whole bug classes.',
      'Starting with UIKit (the old framework) — learn SwiftUI first unless a job requires UIKit.',
    ],
    practice: [
      'Apple\'s free "Swift Playgrounds" app (iPad/Mac) teaches Swift like a game.',
      'Apple\'s SwiftUI tutorials (developer.apple.com) — official and excellent.',
      'First project: a unit-converter or tip-calculator app — small, satisfying, and app-store ready.',
    ],
    questions: [
      'Q: What is the difference between let and var in Swift? — A: let makes a constant (default choice); var makes a variable you can change.',
      'Q: What does String? mean? — A: An optional — the value might be nothing (nil), and Swift forces you to handle that safely.',
      'Q: Why avoid force-unwrapping with !? — A: Unwrapping a nil value crashes the app — if let or guard let unwrap safely instead.',
      'Q: What is SwiftUI\'s core idea? — A: You describe the UI as a function of state; change @State and the view re-renders automatically.',
      'Q: Which framework should iOS beginners learn first? — A: SwiftUI — modern, declarative, with live previews; UIKit only if a job demands it.',
    ],
  },
  kotlin: {
    sections: [
      {
        title: 'What is Kotlin, in one line',
        points: [
          'Kotlin is Google\'s preferred language for Android apps — concise, safe against null-pointer crashes, and a pleasure compared to older Java code.',
          'It runs on the JVM, so all existing Java libraries work — but with far less boilerplate.',
          'Jetpack Compose, its modern UI toolkit, builds interfaces declaratively (like React/SwiftUI).',
        ],
      },
      {
        title: 'Core language ideas',
        points: [
          'val vs var — immutable by default (val), mutable when needed (var).',
          'Null safety — types with ? can be null; the compiler forces you to handle it.',
          'Data classes — one line for a class with auto-generated equals, hashCode, and toString.',
          'Coroutines — simple async code that reads sequentially.',
        ],
      },
      {
        title: 'Jetpack Compose basics',
        points: [
          'Composable functions describe UI — @Composable fun Greeting(name: String).',
          'State — remember { mutableStateOf(0) }; changes re-compose the affected UI.',
          'Layout — Column, Row, and Modifier chains replace XML files.',
        ],
      },
    ],
    code: {
      language: 'kotlin',
      snippet: `@Composable\nfun Counter() {\n    var count by remember { mutableStateOf(0) }\n    Button(onClick = { count++ }) {\n        Text("Tapped $count times")\n    }\n}`,
      explanation: 'A complete interactive Android UI in 7 lines — state changes and Compose re-renders. Compare that to the old XML+Activity way.',
    },
    mistakes: [
      'Writing Java-style Kotlin — embrace data classes, lambdas, and the null-safe type system.',
      'Forgetting Compose recomposition rules — reading state in the wrong scope breaks updates.',
      'Skipping coroutines and blocking the main thread — the UI freezes and Android may kill the app.',
    ],
    practice: [
      'Google\'s free "Android Basics with Compose" course — official and beginner-perfect.',
      'Kotlin Playground (play.kotlinlang.org) — try the language in the browser, zero setup.',
      'First project: a notes app with Room database and Compose UI.',
    ],
    questions: [
      'Q: What is the difference between val and var in Kotlin? — A: val is read-only (immutable, the default); var is mutable.',
      'Q: How does Kotlin prevent null-pointer crashes? — A: Types with ? can hold null and the compiler forces safe handling — plain types can never be null.',
      'Q: What does a data class give you for free? — A: equals, hashCode, toString, and copy — auto-generated from the properties.',
      'Q: What does remember { mutableStateOf(0) } do in Compose? — A: Keeps a value across recompositions; changing it re-renders the parts that read it.',
      'Q: Why never block the main thread? — A: The UI freezes and Android may kill the app — use coroutines for background work.',
    ],
  },
  'react native': {
    sections: [
      {
        title: 'What is React Native, in one line',
        points: [
          'React Native builds real iOS and Android apps using the React you already know — one codebase, both phones.',
          'Instead of web <div>s you use mobile primitives: View, Text, and ScrollView — the mental model transfers directly.',
          'Companies from Discord to Shopify ship with it, which makes it a very employable skill.',
        ],
      },
      {
        title: 'From web React to native',
        points: [
          'div → View, img → Image, button → Pressable/TouchableOpacity.',
          'No CSS — styles are JS objects with camelCase properties (flex, marginTop).',
          'Flexbox is the default and only layout system — but flexDirection defaults to column.',
          'Navigation — React Navigation package replaces browser routing.',
        ],
      },
      {
        title: 'What changes day-to-day',
        points: [
          'Platform differences — Shadows, safe areas, and permissions differ between iOS and Android.',
          'Performance — lists need FlatList (virtualized), not .map() over thousands of items.',
          'Native modules — when JS is not enough, you can drop into native code (rare with Expo).',
        ],
      },
    ],
    code: {
      language: 'jsx',
      snippet: `import { View, Text, Pressable, StyleSheet } from "react-native";\n\nexport default function App() {\n  return (\n    <View style={styles.box}>\n      <Pressable onPress={() => alert("Hi")}>\n        <Text style={styles.text}>Tap me</Text>\n      </Pressable>\n    </View>\n  );\n}`,
      explanation: 'Same component mindset as web React — only the building blocks changed. That is the entire pitch of React Native.',
    },
    mistakes: [
      'Using ScrollView for long lists — FlatList recycles items and stays fast.',
      'Absolute pixel positions — use flexbox; screens come in many sizes.',
      'Testing on one platform only — iOS and Android will surprise you.',
    ],
    practice: [
      'Start with Expo (npx create-expo-app) — zero native setup.',
      'React Native\'s official "Learn the Basics" tutorial.',
      'First project: a weather or notes app that runs on your own phone via the Expo Go app.',
    ],
    questions: [
      'Q: What do you use instead of div, img, and button in React Native? — A: View, Image, and Pressable/TouchableOpacity — mobile primitives with the same component mindset.',
      'Q: How is styling done (no CSS)? — A: JavaScript style objects with camelCase properties (marginTop, flex).',
      'Q: Why use FlatList over .map() for long lists? — A: FlatList virtualizes — it renders only visible items and stays fast with thousands of rows.',
      'Q: What is the default flex direction in React Native? — A: Column (unlike web CSS, where it is row).',
      'Q: What replaces browser routing in a native app? — A: The React Navigation package.',
    ],
  },
  flutter: {
    sections: [
      {
        title: 'What is Flutter, in one line',
        points: [
          'Flutter is Google\'s framework for building mobile (and web/desktop) apps from one codebase using the Dart language.',
          'It renders every pixel itself, so designs look identical on both platforms and animations are famously smooth.',
          'Its hot-reload shows changes on a live device instantly — one of the best dev experiences anywhere.',
        ],
      },
      {
        title: 'Core ideas',
        points: [
          'Everything is a widget — text, buttons, padding, even the app itself are composable widgets.',
          'StatelessWidget vs StatefulWidget — static UI vs UI with data that changes.',
          'setState — tells Flutter "data changed, rebuild this part of the screen".',
          'Dart — the language: if you know Java/JavaScript, you will be productive in a weekend.',
        ],
      },
      {
        title: 'Flutter vs React Native (honest take)',
        points: [
          'Flutter — consistent visuals, great performance, one rendering engine; but it uses Dart, not JS.',
          'React Native — leverages web React knowledge and JS ecosystem; native feel via platform components.',
          'Both are excellent — pick by the ecosystem you already know.',
        ],
      },
    ],
    code: {
      language: 'dart',
      snippet: `int count = 0;\n\nElevatedButton(\n  onPressed: () => setState(() => count++),\n  child: Text('Tapped $count times'),\n)`,
      explanation: 'setState triggers a rebuild and the UI updates — the same idea as React state, in Dart clothing.',
    },
    mistakes: [
      'Deep widget nesting without extracting — unreadable code; extract widgets early.',
      'Rebuilding whole screens when only a small widget needs setState — use scoped state.',
      'Ignoring the widget tree in DevTools — it explains 90% of layout surprises.',
    ],
    practice: [
      'The official "Write your first Flutter app" codelab — genuinely beginner-friendly.',
      'Flutter\'s widget catalog — browse it like a menu of building blocks.',
      'First project: a habit tracker with local storage and beautiful animations.',
    ],
    questions: [
      'Q: What is the core idea of Flutter? — A: Everything is a widget — text, buttons, padding, even the app itself are composable widgets.',
      'Q: What is the difference between StatelessWidget and StatefulWidget? — A: Stateless UI never changes; stateful UI holds data that changes and calls setState to rebuild.',
      'Q: What language does Flutter use? — A: Dart — familiar if you know Java or JavaScript.',
      'Q: Why do Flutter apps look identical on iOS and Android? — A: Flutter renders every pixel itself — it does not rely on the platform\'s UI components.',
      'Q: What does hot reload do? — A: Shows code changes on a running device instantly — one of the best dev experiences anywhere.',
    ],
  },
  scripting: {
    sections: [
      {
        title: 'What is scripting, in one line',
        points: [
          'Scripting means writing small programs that automate repetitive tasks — renaming 500 files, scraping a price, backing up folders, sending scheduled reports.',
          'Scripts are the highest ROI skill in tech: 20 lines of Python can save hours every week.',
          'Python and Bash are the two scripting languages that cover almost everything.',
        ],
      },
      {
        title: 'Everyday scripting wins',
        points: [
          'Files & folders — os and shutil modules: batch rename, sort, and clean up directories.',
          'Web scraping — requests + BeautifulSoup to pull data from websites (respect robots.txt).',
          'Task automation — schedule scripts with cron (Linux) or Task Scheduler (Windows).',
          'Working with Excel/CSV — pandas reads and writes both effortlessly.',
        ],
      },
      {
        title: 'Bash one-liners worth memorizing',
        points: [
          'grep -ri "error" logs/ — find anything in files fast.',
          'find . -name "*.jpg" -size +1M — locate big files.',
          '| (pipes) — chain commands: history | grep python',
        ],
      },
    ],
    code: {
      language: 'python',
      snippet: `from pathlib import Path\n\nfor f in Path("downloads").glob("*.jpg"):\n    new = f"{f.stem}_compressed{f.suffix}"\n    f.rename(f.with_name(new))\n    print(f"Renamed {f.name} -> {new}")`,
      explanation: 'Ten lines that rename every JPG in a folder — the kind of script that saves an hour the second time you need it.',
    },
    mistakes: [
      'Testing scripts directly on important files — always test on a copy first.',
      'Hard-coding paths and values — use variables and arguments so the script is reusable.',
      'Not handling failures — what if a file is missing or the network drops? Check before you act.',
    ],
    practice: [
      'Automate the Boring Stuff with Python (free online book) — THE scripting book.',
      'Pick one annoying task from your own week and script it this weekend.',
      'Learn basic Bash alongside — even 10 commands multiply your productivity.',
    ],
    questions: [
      'Q: What does Path("downloads").glob("*.jpg") return? — A: Every file ending in .jpg inside the downloads folder — ready to loop over.',
      'Q: Why test scripts on a copy first? — A: Scripts rename/move/delete in bulk — one wrong line on real files is not undoable.',
      'Q: What does history | grep python do? — A: Pipes your command history into grep, showing only lines containing "python".',
      'Q: What schedules a Python script to run daily on Linux? — A: cron — a built-in scheduler.',
      'Q: Which two libraries handle web scraping in Python? — A: requests (fetch the page) + BeautifulSoup (extract the data).',
    ],
  },
  splunk: {
    sections: [
      {
        title: 'What is Splunk, in one line',
        points: [
          'Splunk is a security-monitoring platform that ingests logs from across a company — servers, firewalls, apps — and lets analysts search and hunt threats.',
          'It is a SIEM (Security Information and Event Management) tool — the cockpit security teams stare at all day.',
          'Splunk skills show up constantly in SOC (Security Operations Center) analyst job postings.',
        ],
      },
      {
        title: 'Core concepts',
        points: [
          'Data ingestion — anything that produces logs can feed Splunk (syslog, Windows events, app logs).',
          'Search Processing Language (SPL) — query logs like SQL: index=web status=500 | stats count by host.',
          'Pipelines — search → filter → transform → visualize/alert.',
          'Dashboards & alerts — real-time views and automatic notifications on suspicious patterns.',
        ],
      },
      {
        title: 'What SOC analysts actually do',
        points: [
          'Triage alerts — is this failed login a mistake or an attack?',
          'Hunt proactively — search for patterns (impossible travel, brute force) before alerts fire.',
          'Document everything — a finding you cannot explain is a finding that did not happen.',
        ],
      },
    ],
    code: {
      language: 'spl',
      snippet: `index=auth source="win:security" action=failure\n| stats count by user, src_ip\n| where count > 10\n| sort -count`,
      explanation: 'This SPL finds users with more than 10 failed logins — a classic brute-force hunt. Reading logs this way is the core SOC skill.',
    },
    mistakes: [
      'Searching everything with no time bounds — always scope the time range first.',
      'Ignoring the data model — knowing which index/source holds what makes searches 10x faster.',
      'Alert fatigue — too many noisy alerts and the real one gets missed. Tune thresholds.',
    ],
    practice: [
      'Splunk Free (500MB/day) — the official "Splunk Fundamentals" course is free.',
      'Boss of the SOC (BOTS) datasets — realistic mock investigations, genuinely fun.',
      'TryHackMe\'s Splunk rooms — guided investigations in the browser.',
    ],
    questions: [
      'Q: What does SIEM stand for? — A: Security Information and Event Management — log collection, search, and alerting in one platform.',
      'Q: What does SPL stand for and what does it do? — A: Search Processing Language — queries logs like SQL: index=web status=500 | stats count by host.',
      'Q: Why always set a time range first in Splunk searches? — A: Unbounded searches over all logs are slow and expensive — scoping makes them fast and focused.',
      'Q: What does | stats count by user do? — A: Groups events per user and counts them — the base of many threat hunts (e.g. failed-login counts).',
      'Q: What is alert fatigue? — A: Too many noisy alerts make analysts ignore them — tune thresholds so the real alert stands out.',
    ],
  },
};

export function getTechNotes(name: string): TechNotes | null {
  const key = name.toLowerCase();
  return (
    TECH_NOTES[key] ??
    NOTES_WEB[key] ??
    NOTES_DEVOPS[key] ??
    NOTES_DATA[key] ??
    null
  );
}

// Every skill gets notes — dedicated ones when available, a structured
// basic-to-advanced fallback otherwise, so no Notes tab is ever empty.
export function getNotesOrGeneric(name: string): TechNotes {
  const direct = getTechNotes(name);
  if (direct) return direct;
  return {
    sections: [
      {
        title: `What is ${name}, in one line`,
        points: [
          `"${name}" is an important skill for this career path — it shows up in real job descriptions and in the daily work of this role.`,
          'Every skill follows the same learning shape: understand what it is → learn the basics → practice small → build a project → go advanced.',
          'You do not need talent to learn it — you need one finished course, daily hands-on time, and one real project.',
        ],
      },
      {
        title: 'Basics — start here',
        points: [
          'Pick ONE structured free course (YouTube, freeCodeCamp, or the official docs) and finish it start to end — do not jump between courses.',
          'Learn the core vocabulary: what problems it solves, and the 5-10 terms people use when talking about it.',
          'Type every basic example yourself instead of just reading — muscle memory is part of understanding.',
        ],
      },
      {
        title: 'Intermediate — practice small',
        points: [
          'Do small exercises daily — repetition is where skill actually forms, not marathon sessions.',
          'Break things on purpose: change examples, cause errors, then read the error messages carefully — they teach more than tutorials.',
          'Combine it with what you already know — use it inside a tiny project instead of studying it in isolation.',
        ],
      },
      {
        title: 'Advanced — build and go deep',
        points: [
          'Build one real project using this skill plus what you learned before — finished matters more than fancy.',
          'Read the official documentation beyond the beginner sections — the advanced features live there.',
          'Teach it: explain it to a friend or write short notes — gaps in your understanding show up instantly.',
        ],
      },
    ],
    mistakes: [
      'Jumping between tutorials without finishing one — pick a single course and complete it before opening another.',
      'Only watching or reading without typing the work yourself — hands-on time is where learning actually happens.',
      'Skipping error messages — they usually point exactly at what went wrong and how to fix it.',
    ],
    practice: [
      `Search "${name} tutorial for beginners" on YouTube or freeCodeCamp — one structured course, finished.`,
      `Keep the official "${name}" documentation open beside the course and read each topic twice.`,
      `First project idea: build one tiny thing with ${name} this week — anything you would personally use.`,
    ],
    questions: [
      `Q: What problem does ${name} solve? — A: Write the one-line answer in your own words — if you cannot, revisit the intro material.`,
      'Q: What are its 5 core terms? — A: List them from memory and define each in one sentence.',
      'Q: What will you build with it first? — A: Name one concrete mini project — a specific plan beats vague studying.',
      'Q: Where exactly are you stuck right now? — A: Write the exact error or confusion — searching that exact text is how developers actually learn.',
    ],
  };
}