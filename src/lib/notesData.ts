import type { TechNotes } from './techNotes';

export const NOTES_DATA: Record<string, TechNotes> = {
  jupyter: {
    sections: [
      {
        title: 'What is Jupyter, in one line',
        points: [
          'Jupyter Notebook runs Python in your browser, mixing code, output, notes, and charts in one document — the standard workspace of data science.',
          'Code runs in cells — run one block at a time, see results instantly, iterate on analysis without rerunning everything.',
          'Notebooks double as reports: they show your work, which is why interviewers love them.',
        ],
      },
      {
        title: 'Basics',
        points: [
          'Install with pip install notebook, or skip it all with Google Colab (free, cloud, zero setup).',
          'Cells: Markdown cells (text/notes) and Code cells — Shift+Enter runs the current cell.',
          'The kernel holds your variables between cells — restart it (Kernel → Restart) when things get weird.',
          'Print often, plot often — df.head(), df.describe(), plt.hist(...) are your heartbeat checks.',
        ],
      },
      {
        title: 'Notebook craft (learned the hard way)',
        points: [
          'Run cells top-to-bottom and keep the order clean — a notebook that only works when run out of order is a bug factory.',
          'Section headers with Markdown (## Part 1: Cleaning) make notebooks readable months later.',
          'Save the final dataset inside the notebook (df.to_csv) so analysis is reproducible.',
          'For big projects, move proven code from notebook into .py modules — notebooks explore, modules ship.',
        ],
      },
    ],
    code: {
      language: 'python',
      snippet: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("marks.csv")
df["marks"].hist(bins=20)
plt.title("Marks distribution")
plt.show()`,
      explanation: 'Two imports, one line to load data, one to see it — this instant code→chart loop is exactly why notebooks took over data science.',
    },
    mistakes: [
      'Hidden state chaos — variables from deleted cells still live in the kernel; Restart & Run All to verify the notebook truly works.',
      'Notebooks 500 cells long — split into sections or move stable code to modules.',
      'Editing data files by hand — do transformations in code so they are repeatable.',
    ],
    practice: [
      'Google Colab — free GPUs, no installation, shareable like Google Docs.',
      'Kaggle Notebooks — datasets and notebooks live side by side.',
      'Habit: every dataset analysis you do, finish as a clean, runnable notebook on GitHub.',
    ],
    questions: [
      'Q: What is a cell in Jupyter? — A: A runnable block of code or markdown text; Shift+Enter executes it.',
      'Q: What is the kernel? — A: The Python process holding your variables between cells.',
      'Q: Why "Restart & Run All"? — A: Proves the notebook works from scratch in order — no hidden-state accidents.',
      'Q: What is Google Colab? — A: A free cloud version of Jupyter with GPUs — zero installation.',
      'Q: When does notebook code move to .py files? — A: Once code is stable and shared across analyses — notebooks explore, modules ship.',
    ],
  },
  'apache spark': {
    sections: [
      {
        title: 'What is Apache Spark, in one line',
        points: [
          'Spark processes huge datasets — too big for one machine — by splitting work across a cluster of computers in parallel.',
          'pandas dies above a few GB of RAM; Spark does not, because it distributes both data and computation.',
          'It is the engine behind "big data" engineering roles and every serious data pipeline at scale.',
        ],
      },
      {
        title: 'Core model',
        points: [
          'DataFrame API — if you know pandas, Spark DataFrames feel familiar: df.filter(...).groupBy(...).count().',
          'Transformations are lazy — nothing runs until you call an action (show, count, write) — Spark optimizes the whole plan first.',
          'Spark splits data into partitions processed in parallel across executors (machines).',
          'It runs on a cluster via YARN/Kubernetes, or standalone on your laptop for learning.',
        ],
      },
      {
        title: 'Where it is used',
        points: [
          'ETL pipelines — reading millions of rows, cleaning, and writing to a warehouse nightly.',
          'Analytics over huge logs/events — every click at a company like Netflix flows through Spark.',
          'MLlib — Spark\'s machine-learning library for models trained on distributed data.',
          'Streaming — Spark Structured Streaming processes live data in small batches.',
        ],
      },
    ],
    code: {
      language: 'python',
      snippet: `from pyspark.sql import SparkSession

spark = SparkSession.builder.appName("marks").getOrCreate()
df = spark.read.csv("students/*.csv", header=True, inferSchema=True)

top = (df.filter(df.marks > 80)
         .groupBy("city").count()
         .orderBy("count", ascending=False))
top.show()`,
      explanation: 'pandas-style code — but this scales from a laptop file to terabytes across 50 machines without changing a line. That is the entire pitch of Spark.',
    },
    mistakes: [
      'Collecting data to the driver (df.toPandas()) on huge datasets — that defeats the point and crashes the master node.',
      'Ignoring partitions and shuffles — a bad join strategy can be 100x slower; check the Spark UI.',
      'Learning Spark before SQL/pandas — the concepts build on them; Spark is step three, not step one.',
    ],
    practice: [
      'Spark\'s official "Quick Start" with PySpark on your laptop (pip install pyspark).',
      'Databricks Community Edition — free cloud notebooks with Spark built in.',
      'Exercise: redo a pandas analysis in PySpark and compare the two APIs.',
    ],
    questions: [
      'Q: When do you need Spark instead of pandas? — A: When data exceeds one machine\'s RAM/disk comfort — Spark distributes across a cluster.',
      'Q: What does "lazy evaluation" mean? — A: Transformations build a plan; nothing executes until an action like show() or count() runs.',
      'Q: What is a partition? — A: A chunk of the data processed in parallel on one executor.',
      'Q: What is PySpark? — A: Spark\'s Python API — write Spark jobs in Python.',
      'Q: What is the Spark UI for? — A: Inspecting executed jobs, stages, and shuffles to find performance problems.',
    ],
  },
  airflow: {
    sections: [
      {
        title: 'What is Airflow, in one line',
        points: [
          'Airflow schedules and monitors workflows — "every night at 2 AM: pull data, clean it, load the warehouse, then email me if anything fails".',
          'It turns scripts into managed pipelines (DAGs) with retries, logs, and a web UI showing what ran, when, and what broke.',
          'It is the industry-standard orchestrator — data engineer job postings list it constantly.',
        ],
      },
      {
        title: 'Core concepts',
        points: [
          'DAG — a Directed Acyclic Graph: your workflow as a diagram of tasks with dependencies.',
          'Task/Operator — one step (PythonOperator runs your function; sensors wait for files/tables).',
          'Scheduler — triggers runs on a schedule; the executor runs tasks (locally or on workers).',
          'The UI — green squares per successful run, red for failures, click in to read logs.',
        ],
      },
      {
        title: 'Thinking in DAGs',
        points: [
          'Ordering: extract → validate → transform → load → notify — each task small and restartable.',
          'Retries are automatic — set retries=3 so a flaky network does not wake anyone at 3 AM.',
          'Backfills — rerun last Tuesday\'s pipeline with corrected code; history is reproducible.',
          'Idempotency — a task run twice should not corrupt data; design steps so this is true.',
        ],
      },
    ],
    code: {
      language: 'python',
      snippet: `from airflow.decorators import dag, task

@dag(schedule="@daily", start_date=None, catchup=False)
def marks_pipeline():
    @task
    def extract(): return {"rows": [1, 2, 3]}
    @task
    def load(rows): print(f"Loading {rows}")

    load(extract())

marks_pipeline()`,
      explanation: 'Two tasks chained — every night Airflow runs extract then load, retries on failure, and logs everything. This 10-line shape scales to real pipelines.',
    },
    mistakes: [
      'Giant single tasks — split into small ones so failures restart only the broken step.',
      'Non-idempotent tasks — reruns duplicate data or corrupt state.',
      'Testing only in the UI — unit-test task functions like any other Python.',
    ],
    practice: [
      'Airflow\'s official tutorial and the astronomer.io free guides.',
      'Run Airflow locally (pip install apache-airflow) and schedule a small real pipeline.',
      'Exercise: build a DAG that downloads a CSV daily, cleans it with pandas, and writes a summary.',
    ],
    questions: [
      'Q: What is a DAG? — A: A workflow defined as tasks with dependencies — the unit Airflow schedules and monitors.',
      'Q: What does a sensor do? — A: A task that waits for a condition (file arrives, table exists) before letting the pipeline continue.',
      'Q: Why idempotent tasks? — A: Retries and backfills rerun tasks; rerun-safe design prevents duplicate/corrupt data.',
      'Q: What is a backfill? — A: Re-running past scheduled intervals with current code — historical data stays reproducible.',
      'Q: Where do you see failures? — A: The web UI — red runs, click into the task, read the logs.',
    ],
  },
  kafka: {
    sections: [
      {
        title: 'What is Kafka, in one line',
        points: [
          'Kafka is a massive, durable message pipeline — services publish events ("order placed") and other services read them at their own pace.',
          'It decouples systems: the checkout app does not need to know or wait for email, fraud, and analytics services — Kafka delivers each its own stream.',
          'It handles millions of events per second, which makes it the backbone of real-time data at big companies.',
        ],
      },
      {
        title: 'Core vocabulary',
        points: [
          'Topic — a named stream of events (orders, clicks, payments).',
          'Producer — writes events to a topic; Consumer — reads from it.',
          'Partition — a topic is split into partitions for parallelism; order is guaranteed within one partition.',
          'Offset — a consumer\'s bookmark — it can stop, restart, and resume where it left off.',
        ],
      },
      {
        title: 'Where Kafka shines',
        points: [
          'Event-driven microservices — one event triggers many independent consumers.',
          'Real-time analytics — clicks and sensor data streamed into processing systems like Spark.',
          'Log aggregation and change-data-capture — databases publish every change as events.',
          'Replayability — consumers can re-read yesterday\'s events after fixing a bug — a superpower over queues.',
        ],
      },
    ],
    code: {
      language: 'python',
      snippet: `from kafka import KafkaProducer, KafkaConsumer

producer = KafkaProducer(bootstrap_servers="localhost:9092")
producer.send("orders", b'{"item": "book", "qty": 2}')

consumer = KafkaConsumer("orders", group_id="email-service")
for msg in consumer:
    print("Handling order:", msg.value)`,
      explanation: 'A producer publishes an event once; ANY number of consumer groups receive it independently — add a fraud service later without touching the checkout code.',
    },
    mistakes: [
      'Assuming global ordering — order is guaranteed only within a single partition.',
      'No consumer group planning — rebalances pause processing; design group membership deliberately.',
      'Kafka for tiny projects — a simple queue or DB is enough below thousands of events/second.',
    ],
    practice: [
      'Kafka\'s official quickstart — run it locally with Docker Compose in minutes.',
      'Conduktor\'s Kafka tutorials — visual and beginner-friendly.',
      'Exercise: two Python services — one publishes temperature readings, another alerts on spikes.',
    ],
    questions: [
      'Q: What is a topic? — A: A named, durable stream of events that producers write and consumers read.',
      'Q: What is an offset? — A: A consumer\'s saved position in a partition — its resume bookmark.',
      'Q: Why partitions? — A: Parallelism — multiple consumers process different partitions of one topic simultaneously.',
      'Q: What makes Kafka "replayable"? — A: Events are stored (by retention policy), so consumers can re-read past data after fixes.',
      'Q: Producer vs consumer? — A: Producers publish events to topics; consumers subscribe and process them.',
    ],
  },
  snowflake: {
    sections: [
      {
        title: 'What is Snowflake, in one line',
        points: [
          'Snowflake is a cloud data warehouse — a database built specifically for fast analytics over huge amounts of data, paid per usage.',
          'It separates storage from compute, so queries scale up (fast, costly) or down (cheap) independently, and many teams can query at once without fighting.',
          'It is a fixture of modern data engineering — "warehouse skills" on a resume means Snowflake/BigQuery-style thinking.',
        ],
      },
      {
        title: 'What makes it special',
        points: [
          'Virtual warehouses — isolated compute clusters; finance and analytics query the same data without slowing each other.',
          'Standard SQL — everything you know about SQL works; plus JSON support via the VARIANT type.',
          'Time Travel — query a table AS IT WAS yesterday — accidental deletes become recoverable.',
          'Data sharing — share live datasets with other companies/teams without copying them.',
        ],
      },
      {
        title: 'How data gets in',
        points: [
          'Stage files (S3/internal) → COPY INTO table — the classic bulk load.',
          'Snowpipe — continuous, automatic loading as files arrive (streaming ingestion).',
          'Connectors/ETL tools (Fivetran, Airflow) push transformed data in from operational databases.',
          'Then analysts and BI tools (Tableau, Power BI) query it directly — one source of truth for the company.',
        ],
      },
    ],
    code: {
      language: 'sql',
      snippet: `COPY INTO students
FROM @my_stage/students/
FILE_FORMAT = (TYPE = CSV, SKIP_HEADER = 1);

-- Query data as it looked an hour ago
SELECT * FROM students
  AT (OFFSET => -3600);`,
      explanation: 'COPY INTO bulk-loads from a stage; the AT clause reads historical data — Time Travel turning "oops" into a one-line fix.',
    },
    mistakes: [
      'Leaving warehouses at large sizes — auto-suspend and right-size them; idle compute burns credits.',
      'Treating it like an OLTP database — it is built for analytics; row-by-row transactions belong elsewhere.',
      'Loading dirty data — warehouses amplify whatever quality you give them; clean upstream.',
    ],
    practice: [
      'Snowflake\'s free 30-day trial with sample datasets — the official "Quick Tour".',
      'Snowflake University — free badges/courses (the "Hands-On Essentials" series is great).',
      'Exercise: load a public CSV, write 10 analytical queries, try Time Travel on a mistaken delete.',
    ],
    questions: [
      'Q: What is a virtual warehouse? — A: An isolated compute cluster — size/pause it independently of storage and other teams.',
      'Q: What is Time Travel? — A: Querying table history (e.g., an hour ago) — recover from accidental changes.',
      'Q: What does Snowpipe do? — A: Continuous automatic ingestion — files land, data loads without manual jobs.',
      'Q: Is Snowflake SQL different? — A: Mostly standard SQL plus extras like VARIANT for JSON.',
      'Q: Why separate storage and compute? — A: Scale/pay for each independently — cheap storage, elastic query power.',
    ],
  },
  dbt: {
    sections: [
      {
        title: 'What is dbt, in one line',
        points: [
          'dbt (data build tool) turns SQL files into tested, documented, dependency-ordered transformations inside your warehouse.',
          'Analysts write SELECT statements; dbt handles materialization, ordering, testing, and documentation — software-engineering discipline for data.',
          'It has become the standard "T" in ELT — analytics engineering is basically the dbt job title.',
        ],
      },
      {
        title: 'How it works',
        points: [
          'Models are .sql files with one SELECT — dbt builds each as a table/view in the warehouse.',
          'ref() — ref("stg_orders") creates dependency AND environment safety; the DAG builds itself.',
          'Layers — staging (clean 1:1), intermediate (joins/logic), marts (business-ready tables).',
          'Tests — assert not null, unique, accepted values: dbt test fails the build on bad data.',
        ],
      },
      {
        title: 'Why teams love it',
        points: [
          'Version-controlled SQL — pull requests review data logic like application code.',
          'dbt docs — auto-generated documentation and lineage: click any table, see what feeds it.',
          'Reproducibility — the same code rebuilds dev/staging/prod environments identically.',
          'Snapshots — track slowly changing dimensions (a customer\'s address over time) declaratively.',
        ],
      },
    ],
    code: {
      language: 'sql',
      snippet: `-- models/marts/students_summary.sql
with cleaned as (
  select * from {{ ref('stg_students') }}
)
select
  city,
  count(*) as students,
  avg(marks) as avg_marks
from cleaned
group by city`,
      explanation: 'One SELECT becomes a built table. {{ ref(...) }} tells dbt "build stg_students first" — the dependency graph emerges from the code itself.',
    },
    mistakes: [
      'Skipping tests — untested models quietly corrupt dashboards; test uniqueness and nulls on keys first.',
      'No layering — mixing staging logic into marts makes everything unchangeable; keep layers strict.',
      'SELECT * everywhere — explicit columns make breaking changes visible instead of silent.',
    ],
    practice: [
      'dbt Learn (courses.getdbt.com) — free official courses, excellent quality.',
      'dbt Core is free/open-source — run it on a local DuckDB or a cloud warehouse trial.',
      'The jaffle_shop example project — the classic starter repo to dissect.',
    ],
    questions: [
      'Q: What does {{ ref("stg_orders") }} do? — A: References another model — creating a build dependency and correct environment wiring.',
      'Q: What is the T in ELT? — A: Transform — dbt\'s job: transform raw loaded data inside the warehouse.',
      'Q: What do dbt tests check? — A: Data assertions — unique keys, not-null columns, accepted values — failing builds stop bad data.',
      'Q: Name the typical model layers. — A: Staging → intermediate → marts (business-facing tables).',
      'Q: What does dbt docs generate? — A: A documentation site with model descriptions and lineage graphs.',
    ],
  },
  figma: {
    sections: [
      {
        title: 'What is Figma, in one line',
        points: [
          'Figma is the browser-based design tool where modern UI is designed — screens, components, and clickable prototypes, all collaborative like Google Docs.',
          'It is the #1 tool in every UI/UX job posting; learning it is the entry ticket to design careers.',
          'Developers use it too — reading designs, inspecting spacing/colors, and exporting assets.',
        ],
      },
      {
        title: 'The fundamentals',
        points: [
          'Frames — your artboards (one per screen, e.g., 375×812 for iPhone).',
          'Auto Layout — boxes that resize with content (like CSS flexbox) — the single most important skill for real components.',
          'Components — reusable masters; edit one button, every instance updates. Variants = states (default/hover/disabled).',
          'Styles — shared colors/typography so the whole file stays consistent.',
        ],
      },
      {
        title: 'Prototyping and handoff',
        points: [
          'Prototype tab — link frames with interactions (on click → navigate) to make a clickable demo users can try.',
          'Inspect panel — developers read exact paddings, colors, and font sizes; export assets as SVG/PNG.',
          'Comments — teammates pin feedback directly on the canvas.',
          'Community files — thousands of free UI kits to study how good files are organized.',
        ],
      },
    ],
    code: {
      language: 'text',
      snippet: `Practice drill (30 min):
1. Frame 375x812 named "Home".
2. Card: Auto Layout, padding 16, gap 12, radius 12.
3. Make it a Component → add "hover" Variant.
4. Prototype: Home → Detail → Back.
5. Share the prototype link.`,
      explanation: 'This five-step drill contains the actual job skills: frames, Auto Layout, components with variants, prototyping, and sharing — repeat with different screens.',
    },
    mistakes: [
      'Designing without Auto Layout — everything breaks on real devices; Auto Layout is non-negotiable.',
      'One frame per idea scattered across pages — organize pages (Wireframes / Final / Components) like a professional file.',
      'Ignoring constraints — set how elements resize (fill/hug) so designs survive different content lengths.',
    ],
    practice: [
      'Figma\'s official "Learn design" course (free, inside Figma Academy).',
      'Rebuild 3 screens of an app you love — pixel by pixel, with Auto Layout.',
      'Then design your own portfolio site in Figma BEFORE building it in code — designers who code are rare and valuable.',
    ],
    questions: [
      'Q: What is Auto Layout? — A: Containers that size themselves with padding/gap/fill rules — Figma\'s version of flexbox.',
      'Q: What is a component variant? — A: One component with multiple states (default/hover/disabled) grouped together.',
      'Q: What are frames used for? — A: Artboards — each screen of the design at real device dimensions.',
      'Q: How do you make a clickable demo? — A: Prototype mode — wire frames with click/tap interactions.',
      'Q: Why do developers love Figma? — A: Inspect gives exact specs, exports are clean, and the file is always the current truth.',
    ],
  },
  'adobe xd': {
    sections: [
      {
        title: 'What is Adobe XD, in one line',
        points: [
          'Adobe XD is Adobe\'s UI design and prototyping tool — the closest alternative to Figma, deep in the Adobe ecosystem.',
          'It designs screens, links them into interactive prototypes, and shares them for feedback — the same workflow Figma does.',
          'It still appears in job postings (especially agencies using Illustrator/Photoshop already), but Figma now leads the market.',
        ],
      },
      {
        title: 'Core skills (transfer to any design tool)',
        points: [
          'Artboards — one per screen; repeat grids for quick lists of repeated elements.',
          'Components and states — reusable elements with hover/pressed states wired for prototypes.',
          'Auto-animate — smooth transitions between artboards based on matching layer names.',
          'Voice prototyping — XD\'s unique extra: prototype voice app flows.',
        ],
      },
      {
        title: 'Honest career advice',
        points: [
          'Learn the CONCEPTS (components, states, prototyping) — they transfer between XD and Figma in a day.',
          'Check local job listings: if they say Figma, learn Figma first; if they say XD, you now know it maps 1:1.',
          'Portfolio matters more than tool — recruiters judge the screens, not the software that drew them.',
        ],
      },
    ],
    mistakes: [
      'Choosing a tool before learning design fundamentals — color, spacing, and hierarchy matter more than XD vs Figma.',
      'Designing static screens only — prototyping reveals half the UX problems.',
      'Ignoring repeat grids — XD\'s superpower for lists/cards that repeat.',
    ],
    practice: [
      'Adobe\'s free XD tutorials (helpx.adobe.com) — official, short, project-based.',
      'Rebuild the same screen you did in Figma — noticing tool differences cements concepts.',
      'Design a 3-screen app flow and auto-animate the transitions.',
    ],
    questions: [
      'Q: What is Auto-animate? — A: XD auto-creates smooth transitions between artboards for matching layer names.',
      'Q: What is a repeat grid? — A: XD feature: drag a repeated element\'s edge to clone it many times with synced editing.',
      'Q: Is XD or Figma better for a career? — A: Figma dominates current job listings, but concepts transfer — check your local market.',
      'Q: What are component states? — A: Variations of one component (default/hover/disabled) usable in prototypes.',
      'Q: What makes XD unique? — A: Deep Adobe integration and voice prototyping.',
    ],
  },
  prototyping: {
    sections: [
      {
        title: 'What is prototyping, in one line',
        points: [
          'Prototyping means building a clickable mock of your design BEFORE building the real product — testing ideas cheaply where mistakes cost nothing.',
          'A paper sketch, a Figma flow, and a rough coded page are all prototypes at different fidelities.',
          'It is the difference between "I think users will like this" and "I watched five users struggle here" — the heart of UX.',
        ],
      },
      {
        title: 'Fidelity levels',
        points: [
          'Low-fi — paper sketches and grey boxes: layout and flow only, zero polish. Fastest feedback.',
          'Mid-fi — Figma wireframes with real structure but placeholder styling.',
          'Hi-fi — full colors, real content, clickable prototype that FEELS like the app.',
          'Coded prototype — throwaway React page to test the tricky interactions for real.',
        ],
      },
      {
        title: 'The testing loop',
        points: [
          'Give 5 users ONE task: "book a ticket" — watch silently, do not help, note where they hesitate.',
          'Ask them to think aloud; their confusion points are your redesign list.',
          'Five users find roughly 80% of major usability problems — you do not need fifty.',
          'Fix, re-prototype, retest — the loop, not the artifact, is the skill.',
        ],
      },
    ],
    mistakes: [
      'Polishing visuals too early — colors hide layout problems; test structure first in grey.',
      'Defending your design during tests — watch what users DO, not what they politely say.',
      'Skipping the paper stage — flow mistakes found on paper cost minutes, not sprints.',
    ],
    practice: [
      'Google UX Design Certificate (Coursera, financial aid available) — prototyping is a core module.',
      'Exercise: design a "library seat booking" flow — paper first, then Figma, then test with 3 friends.',
      'nn/g (Nielsen Norman Group) articles on usability testing — free and authoritative.',
    ],
    questions: [
      'Q: What is fidelity in prototyping? — A: How finished it looks — paper (low) to pixel-perfect clickable (high).',
      'Q: Why test with about five users? — A: Research shows ~5 users uncover the large majority of usability problems per round.',
      'Q: What is a usability test task? — A: A real goal given to the user ("find the refund policy") while you observe silently.',
      'Q: Why prototype before coding? — A: Changing a design costs minutes; changing shipped code costs sprints.',
      'Q: What is think-aloud testing? — A: Users narrate their thoughts while attempting tasks — confusion becomes visible.',
    ],
  },
  'design systems': {
    sections: [
      {
        title: 'What is a design system, in one line',
        points: [
          'A design system is the shared library of colors, type, components, and rules a whole product uses — so 50 screens feel like ONE product.',
          'Famous examples: Google\'s Material Design, Apple\'s Human Interface Guidelines, Shopify\'s Polaris.',
          'For teams it removes a thousand micro-decisions: the button is defined once, reused everywhere, debated never.',
        ],
      },
      {
        title: 'What is inside one',
        points: [
          'Design tokens — the named values: color-primary=#2563EB, space-md=16px, radius-lg=16px.',
          'Typography scale — defined heading/body sizes with weights and line-heights (not "make it bigger").',
          'Component library — buttons, inputs, cards with all states (hover/disabled/error), documented.',
          'Usage guidelines — when to use which component, tone of voice, accessibility rules.',
        ],
      },
      {
        title: 'Building a starter one yourself',
        points: [
          'Pick 1 primary + 1 neutral + 1 accent color; define tints/shades. Write them down.',
          'Set a type scale (e.g., 12/14/16/20/24/32) and an 8px spacing system.',
          'Build 5 core components in Figma with variants: button, input, card, badge, navbar.',
          'Use ONLY these tokens in every new screen — consistency becomes automatic.',
        ],
      },
    ],
    mistakes: [
      'Eyeballing colors and spacing per screen — drift is guaranteed; tokens keep it consistent.',
      'Components without states — a button is default AND hover AND disabled AND loading.',
      'Copying Material Design wholesale — borrow structure, but make it your product\'s own.',
    ],
    practice: [
      'Read Material Design 3 and Refactoring UI — the two best foundations.',
      'Exercise: extract a mini design system from your favorite app (colors, spacing, 5 components).',
      'Then use it to design 3 new screens — feel how fast consistent design becomes.',
    ],
    questions: [
      'Q: What are design tokens? — A: Named reusable values (colors, spacing, radii) shared between design and code.',
      'Q: Why an 8px spacing system? — A: A shared scale keeps rhythm consistent and removes arbitrary measurements.',
      'Q: What states must a button component have? — A: At least default, hover, pressed, disabled, and loading.',
      'Q: Name two famous design systems. — A: Material Design (Google) and Human Interface Guidelines (Apple).',
      'Q: Who benefits from a design system? — A: Designers (speed), developers (consistency), users (familiarity), and the business (coherence).',
    ],
  },
  'user research': {
    sections: [
      {
        title: 'What is user research, in one line',
        points: [
          'User research is studying real users — interviews, surveys, observation — so products are built on evidence, not guesses.',
          'It answers the questions design cannot: WHO is this for, WHAT do they struggle with, WHY do they behave that way?',
          'It is the first phase of every UX process and the skill that separates designers from decorators.',
        ],
      },
      {
        title: 'The core methods',
        points: [
          'User interviews — 1:1 conversations about habits and pain points; ask about past behavior, not future intentions ("tell me about the last time you...").',
          'Surveys — quantify at scale, but only AFTER interviews told you what to ask.',
          'Usability testing — watch users attempt tasks on a prototype (see prototyping skill).',
          'Field studies/analytics — observe real context or real usage data where possible.',
        ],
      },
      {
        title: 'Doing it well (student-sized)',
        points: [
          'Recruit 5 real people who match your audience — classmates who actually order food online, for a food app study.',
          'Write 5-7 open questions; never lead ("do you like X?" → "walk me through the last time you used X").',
          'Record and take notes on quotes and behaviors — patterns across users become your insights.',
          'Turn insights into design decisions visibly: "3 of 5 users missed the filter → we made it a persistent button."',
        ],
      },
    ],
    mistakes: [
      'Asking "would you use this?" — people predict badly; ask about PAST behavior instead.',
      'Leading questions — "how frustrating was X?" presumes frustration; neutral wording finds truth.',
      'Research-and-vanish — insights nobody sees change nothing; present findings with clear recommendations.',
    ],
    practice: [
      'Google UX Design Certificate — research is the first course, financial aid available.',
      'Nielsen Norman Group articles (nngroup.com) — the research gold standard, free.',
      'Exercise: interview 5 classmates about how they choose what to watch — find 3 patterns, propose a fix.',
    ],
    questions: [
      'Q: Why ask about past behavior, not future intent? — A: People are poor predictors of their own actions; history is evidence.',
      'Q: What is a leading question? — A: One that suggests the desired answer ("wasn\'t that confusing?") — it biases results.',
      'Q: How many interviews start a study? — A: About 5 for qualitative patterns — depth beats quantity.',
      'Q: What is an insight? — A: A pattern across users that explains behavior and suggests a design action.',
      'Q: Quantitative vs qualitative? — A: Numbers (surveys, analytics) say HOW MUCH; interviews/observation say WHY.',
    ],
  },
  illustrator: {
    sections: [
      {
        title: 'What is Illustrator, in one line',
        points: [
          'Illustrator is Adobe\'s vector graphics editor — artwork built from mathematical paths that scale to any size without blurring.',
          'Vectors are logos, icons, and illustrations — the "SVG world" — as opposed to Photoshop\'s pixel-based photos.',
          'For UI/UX careers it matters for icon design and custom illustrations; Figma covers most day-to-day UI work.',
        ],
      },
      {
        title: 'Core tools',
        points: [
          'Pen tool — the legendary tool: place anchor points, curve handles — drawing with precision. Practice it deliberately.',
          'Shape builder & pathfinder — combine/subtract basic shapes into complex icons in seconds.',
          'Layers and groups — organize artwork; naming layers is a habit worth building early.',
          'Export — SVG for web/UI work, PNG for previews — vectors stay sharp at every size.',
        ],
      },
      {
        title: 'The designer\'s judgment call',
        points: [
          'Logos and icons MUST be vectors — they resize from favicon to billboard.',
          'Grid-based icon design (24px grid, consistent stroke weight) is what makes icon sets feel professional.',
          'Alternatives exist: Figma (free-ish, web), Inkscape (free, open-source) teach the same vector concepts.',
        ],
      },
    ],
    mistakes: [
      'Tracing everything with the brush tool instead of learning the pen tool — precision is the actual skill.',
      'Raster effects (drop-shadow pixel settings) in vector files — keep artwork pure vector until export.',
      'Not using a grid for icons — inconsistent optical sizes look amateur instantly.',
    ],
    practice: [
      'Illustrator\'s "Get Started" tutorials by Adobe — official and short.',
      'Exercise: redraw 5 popular app icons on a 24px grid — hardest but best icon drill.',
      'Free alternative: Inkscape teaches identical vector concepts at zero cost.',
    ],
    questions: [
      'Q: Vector vs raster? — A: Vectors are paths (infinite zoom, small files); rasters are pixels (photos, blur when enlarged).',
      'Q: What is the pen tool? — A: The core precision drawing tool — anchor points and bezier handles.',
      'Q: Why must logos be vector? — A: They scale from 16px favicon to hoarding without quality loss.',
      'Q: What exports for UI icons? — A: SVG — the web-native vector format.',
      'Q: What makes icon sets look professional? — A: A consistent grid and stroke weight across every icon.',
    ],
  },
};
