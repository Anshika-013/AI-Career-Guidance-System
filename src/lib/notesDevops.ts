import type { TechNotes } from './techNotes';

export const NOTES_DEVOPS: Record<string, TechNotes> = {
  linux: {
    sections: [
      {
        title: 'What is Linux, in one line',
        points: [
          'Linux is the operating system that runs most servers, all Android phones, and every cloud — it is the floor under all of tech.',
          'You mostly use it through the terminal — typing commands instead of clicking — which feels alien for a week and then feels powerful forever.',
          'Every DevOps, cloud, cybersecurity, and backend job assumes you are comfortable here.',
        ],
      },
      {
        title: 'First commands (learn these cold)',
        points: [
          'pwd (where am I?), ls (what is here?), ls -la (including hidden files).',
          'cd folder, cd .. (move around), cd ~ (home).',
          'cat file.txt (read), less file.txt (scroll), head/tail -n 20 file.txt (first/last lines).',
          'mkdir, touch, cp, mv, rm — make, create, copy, move, delete. Careful: rm has no recycle bin.',
        ],
      },
      {
        title: 'The intermediate toolkit',
        points: [
          'Permissions — chmod +x script.sh makes it executable; ls -la shows rwx for owner/group/others.',
          'Pipes & grep — history | grep python, ps aux | grep node — chain commands to filter anything.',
          'sudo — run as admin; apt install (Ubuntu) installs software.',
          'Processes — top or htop (live view), kill <pid> to stop a stuck program.',
        ],
      },
      {
        title: 'Why jobs care',
        points: [
          'Servers have no GUI — deploying apps, reading logs, and fixing issues is 100% terminal work.',
          'Bash scripting (the next skill) automates any repetitive server task.',
          'OverTheWire Bandit (free game) teaches these commands as security puzzles — genuinely fun.',
        ],
      },
    ],
    code: {
      language: 'bash',
      snippet: `# Find the 5 largest files in a project
du -ah . | sort -rh | head -n 5

# Search every .log file for errors, count them
grep -c "ERROR" *.log

# Make and run a backup copy with today's date
cp app.py app_$(date +%F).bak`,
      explanation: '$(...) inserts a command\'s output into another command — here it stamps the filename with today\'s date. Pipes (|) chain small tools into powerful workflows.',
    },
    mistakes: [
      'Running rm -rf on the wrong folder — double-check the path; there is no undo.',
      'Avoiding the terminal because the GUI exists — servers do not have GUIs; comfort here is non-negotiable.',
      'Typing commands without reading output — Linux answers most questions if you read (ls, status, errors).',
    ],
    practice: [
      'Linux Journey (linuxjourney.com) — free, short, beginner-perfect chapters.',
      'OverTheWire Bandit — learn by solving terminal puzzles.',
      'Install Ubuntu in VirtualBox or use WSL on Windows — break things safely.',
    ],
    questions: [
      'Q: What does ls -la show that ls does not? — A: Hidden files (starting with .) and detailed permissions/sizes.',
      'Q: What does the pipe | do? — A: Sends one command\'s output as the next command\'s input — grep, sort, head all chain this way.',
      'Q: What does chmod +x do? — A: Marks a file executable so you can run it directly.',
      'Q: Why is rm dangerous? — A: It deletes permanently — no recycle bin — and -rf removes folders without asking.',
      'Q: What is sudo? — A: Run a command with administrator privileges — needed for system-level changes.',
    ],
  },
  bash: {
    sections: [
      {
        title: 'What is Bash, in one line',
        points: [
          'Bash is the shell — the language you are already typing when you use the Linux/Mac terminal.',
          'Scripting in Bash means chaining those commands into .sh files that automate whole workflows.',
          'It is the glue of DevOps: installs, backups, deployments, cron jobs — all Bash.',
        ],
      },
      {
        title: 'From commands to script',
        points: [
          'A script is a text file starting with #!/bin/bash, made executable with chmod +x, run with ./script.sh.',
          'Variables — NAME="Aarav" (no spaces around =), used as $NAME.',
          'Inputs — ./greet.sh Aarav → $1 is "Aarav", $@ is all arguments.',
          'Conditions & loops — if [ -f "$file" ]; then ... fi and for f in *.jpg; do ...; done.',
        ],
      },
      {
        title: 'Scripts people actually write',
        points: [
          'Backup — tar -czf backup_$(date +%F).tar.gz ./project — one line, scheduled by cron.',
          'Health check — curl -s site.com > /dev/null || echo "SITE DOWN" | mail admin — alerts when a site dies.',
          'Batch rename — for f in *.jpeg; do mv "$f" "${f%.jpeg}.jpg"; done.',
          'Setup script — every dependency install in one file so teammates start in one command.',
        ],
      },
    ],
    code: {
      language: 'bash',
      snippet: `#!/bin/bash
# Backup any folder with today's date
SRC="$1"                       # first argument
DEST="backups"
mkdir -p "$DEST"

tar -czf "$DEST/$(basename $SRC)_$(date +%F).tar.gz" "$SRC"
echo "Backup of $SRC saved to $DEST"`,
      explanation: 'A reusable backup tool in 7 lines: ./backup.sh myproject — this is the level of scripting that saves hours every week.',
    },
    mistakes: [
      'Unquoted variables ($SRC not "$SRC") — filenames with spaces explode into multiple arguments.',
      'Testing scripts on important data first — always dry-run on copies.',
      'No feedback — echo what the script did, so future-you knows it ran.',
    ],
    practice: [
      'The Missing Semester of Your CS Education (MIT) — shell lectures are legendary and free.',
      'ShellCheck (shellcheck.net) — pastes your script and explains every mistake.',
      'Write a cleanup script for your own Downloads folder — real use, real learning.',
    ],
    questions: [
      'Q: What is #!/bin/bash (shebang) for? — A: Tells the system which interpreter runs the script.',
      'Q: How do you use a script argument? — A: $1 is the first argument, $2 the second, $@ all of them.',
      'Q: Why quote "$VAR"? — A: Unquoted values split on spaces — quoting keeps a filename one word even with spaces.',
      'Q: What does [ -f "$file" ] test? — A: That the file exists and is a regular file.',
      'Q: What schedules scripts automatically? — A: cron on Linux (crontab -e to edit the schedule).',
    ],
  },
  aws: {
    sections: [
      {
        title: 'What is AWS, in one line',
        points: [
          'AWS (Amazon Web Services) is the world\'s biggest cloud — rent servers, storage, and databases by the hour instead of buying machines.',
          'Nearly every company runs on AWS or a cloud like it — that is why "cloud skills" appear in almost every tech job posting.',
          'Its free tier lets students run real servers and databases without paying.',
        ],
      },
      {
        title: 'The 5 services that cover most beginner work',
        points: [
          'EC2 — a virtual server you can SSH into; the "computer in the cloud".',
          'S3 — unlimited file storage (images, backups, static websites) accessed by URL.',
          'IAM — who can do what: users, roles, and policies. Least privilege is the golden rule.',
          'RDS — managed PostgreSQL/MySQL — no server patching, automated backups.',
          'Lambda — run small functions without any server at all (serverless).',
        ],
      },
      {
        title: 'How cloud thinking differs',
        points: [
          'Everything is a resource with an ARN and region (ap-south-1 = Mumbai) — the same app may live in several regions.',
          'You pay for what you use — which also means a forgotten EC2 instance costs real money; learn Billing alerts early.',
          'Security groups act as firewalls around instances — open only ports 22/80/443, never "all traffic".',
          'Infrastructure as code (Terraform/CloudFormation) turns clicking into reviewable, repeatable code.',
        ],
      },
    ],
    code: {
      language: 'bash',
      snippet: `# Launch commands after SSH-ing into an EC2 Ubuntu box
sudo apt update && sudo apt install -y nginx
sudo systemctl start nginx
curl http://localhost          # your first cloud-hosted page

# Copy a file to S3 with the AWS CLI
aws s3 cp report.pdf s3://my-bucket/reports/`,
      explanation: 'Same Linux commands as always — just on a machine that exists in a datacenter. That is the core secret of the cloud.',
    },
    mistakes: [
      'Leaving instances/keys running — set a billing alarm in month one.',
      'Using the root account daily — create an IAM user, enable MFA.',
      'Opening security groups to 0.0.0.0/0 on all ports — the #1 cause of hacked cloud servers.',
    ],
    practice: [
      'AWS Skill Builder free tier and the "Cloud Practitioner Essentials" course (free videos on YouTube).',
      'Free tier project: launch EC2, host a static site on S3 + CloudFront.',
      'Cloud Resume Challenge — the classic starter portfolio project for cloud jobs.',
    ],
    questions: [
      'Q: What is EC2 in plain words? — A: A rentable virtual server — you get a Linux machine you can SSH into.',
      'Q: What is S3 used for? — A: Storing and serving files — backups, images, static websites — via URLs.',
      'Q: What does IAM do? — A: Controls who (user/role) can do what (action) on which resource — least privilege.',
      'Q: What is a region like ap-south-1? — A: A physical datacenter location — Mumbai in this case.',
      'Q: Why set a billing alarm immediately? — A: Free-tier mistakes (forgotten instances) cost money; alarms catch it on day one.',
    ],
  },
  docker: {
    sections: [
      {
        title: 'What is Docker, in one line',
        points: [
          'Docker packages an app with everything it needs (runtime, libraries, system bits) into a container that runs identically on any machine.',
          'It kills the classic "works on my machine" problem — your laptop and the production server run the exact same box.',
          'It is the single most-requested skill in DevOps and backend job postings.',
        ],
      },
      {
        title: 'Core ideas (four words)',
        points: [
          'Image — the frozen template (a recipe): node:20-alpine, postgres:16.',
          'Container — a running instance of an image (the dish made from the recipe).',
          'Dockerfile — the text file describing how to build your image.',
          'Registry — Docker Hub stores images; docker pull downloads them.',
        ],
      },
      {
        title: 'Everyday commands',
        points: [
          'docker build -t myapp . — build an image from the Dockerfile in this folder.',
          'docker run -p 3000:3000 myapp — start a container, port 3000 inside mapped to your 3000.',
          'docker ps / docker ps -a — what is running / including stopped ones.',
          'docker compose up — one command to start your app + database together (docker-compose.yml).',
        ],
      },
    ],
    code: {
      language: 'dockerfile',
      snippet: `FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]`,
      explanation: 'Read it top to bottom: base image, work folder, install dependencies, copy code, open the port, start. That file builds the same app anywhere on Earth.',
    },
    mistakes: [
      'Copying everything before npm install — cache the dependency layer first (copy package.json, install, THEN copy code) or every rebuild is slow.',
      'Storing data inside containers — containers are disposable; volumes keep database data safe.',
      'Running as root inside the container — add a non-root user for anything real.',
    ],
    practice: [
      'Docker\'s official "Getting Started" workshop (docs.docker.com) — 30 minutes.',
      'Containerize any project you already built — the feeling of "it runs anywhere" is the lesson.',
      'docker compose with app + PostgreSQL — the standard local dev stack.',
    ],
    questions: [
      'Q: Image vs container? — A: Image is the frozen template; container is a live running instance of it.',
      'Q: What does -p 3000:3000 do? — A: Maps port 3000 of your machine to port 3000 inside the container.',
      'Q: What problem does Docker solve? — A: Environment differences — the same container runs identically on any machine.',
      'Q: What is docker compose for? — A: Defining and running multi-container setups (app + db) from one YAML file.',
      'Q: Why do containers stay lightweight compared to VMs? — A: They share the host kernel instead of shipping a whole guest OS.',
    ],
  },
  kubernetes: {
    sections: [
      {
        title: 'What is Kubernetes, in one line',
        points: [
          'Kubernetes (K8s) runs and manages many containers across many machines — restarting crashed ones, scaling up under load, rolling out updates safely.',
          'Docker runs one container on one machine; K8s runs fleets of them in production.',
          'It is the backbone of serious DevOps roles — and famously has a steep learning curve (learn Docker first).',
        ],
      },
      {
        title: 'The objects you meet first',
        points: [
          'Pod — the smallest unit: one or a few containers running together.',
          'Deployment — "keep 3 replicas of my app alive" — it self-heals and rolls updates.',
          'Service — a stable address/load balancer in front of changing pods.',
          'ConfigMap / Secret — inject configuration and credentials without baking them into images.',
        ],
      },
      {
        title: 'How to actually learn it',
        points: [
          'minikube or kind — a full cluster on your laptop for free practice.',
          'kubectl get pods / kubectl logs <pod> / kubectl describe pod <pod> — your first three debugging commands.',
          'Deploy something real: a Deployment + Service YAML for a small web app.',
          'Then learn Ingress (routing), HPA (auto-scaling), and Helm (packaging) — in that order.',
        ],
      },
    ],
    code: {
      language: 'yaml',
      snippet: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
spec:
  replicas: 3
  selector:
    matchLabels: { app: web }
  template:
    metadata:
      labels: { app: web }
    spec:
      containers:
        - name: web
          image: myapp:1.0
          ports: [{ containerPort: 3000 }]`,
      explanation: 'This file tells K8s: keep exactly 3 copies of myapp running. Kill one and it is recreated automatically — self-healing in 20 lines.',
    },
    mistakes: [
      'Learning K8s before Docker — understand containers first; K8s then makes sense.',
      'Debugging by guessing — kubectl describe pod and logs contain the actual reason (CrashLoopBackOff has a cause).',
      'Managing YAML by hand at scale — Helm charts or Kustomize keep it sane.',
    ],
    practice: [
      'Kubernetes official tutorials (kubernetes.io) — killercoda interactive labs are free.',
      'minikube start, then deploy the Docker image you built in the Docker lesson.',
      'Exercise: scale replicas to 5, watch kubectl get pods, then roll back a bad image.',
    ],
    questions: [
      'Q: What is a pod? — A: The smallest deployable unit — usually one container (sometimes a few) sharing network/storage.',
      'Q: What does a Deployment guarantee? — A: The desired replica count stays running; crashed pods are replaced automatically.',
      'Q: Why do Services exist? — A: Pods come and go; a Service gives them one stable internal address and load balancing.',
      'Q: What is kubectl? — A: The command-line tool to talk to a cluster: get, describe, logs, apply.',
      'Q: Which skill should come first, Docker or Kubernetes? — A: Docker — K8s orchestrates containers, so containers must make sense first.',
    ],
  },
  terraform: {
    sections: [
      {
        title: 'What is Terraform, in one line',
        points: [
          'Terraform writes your cloud infrastructure as code — servers, databases, and networks described in files, created with one command.',
          'Clicking in the AWS console cannot be reviewed or repeated; Terraform code can — that is why teams demand it (IaC = Infrastructure as Code).',
          'It works across clouds (AWS, Azure, GCP) with one workflow.',
        ],
      },
      {
        title: 'The workflow (always the same shape)',
        points: [
          'Write .tf files declaring resources — an EC2 instance, an S3 bucket.',
          'terraform init — download the cloud "providers".',
          'terraform plan — show exactly what will be created/changed/destroyed (read it!).',
          'terraform apply — make it real. terraform destroy — tear it all down cleanly.',
        ],
      },
      {
        title: 'Concepts that make it powerful',
        points: [
          'State — Terraform remembers what it created (.tfstate) and updates only what changed.',
          'Variables & outputs — parameterize region, instance size; export IPs/URLs after apply.',
          'Modules — reusable packages of infra (a "standard web server" module used ten times).',
          'Plan-before-apply — infrastructure changes get reviewed like code — no more console surprises.',
        ],
      },
    ],
    code: {
      language: 'hcl',
      snippet: `provider "aws" {
  region = "ap-south-1"
}

resource "aws_s3_bucket" "site" {
  bucket = "my-portfolio-site-2026"
}

output "bucket_name" {
  value = aws_s3_bucket.site.bucket
}`,
      explanation: 'Twelve lines create a real S3 bucket in Mumbai. terraform plan shows it first; apply creates it; destroy removes every trace.',
    },
    mistakes: [
      'Editing cloud resources by hand after Terraform created them — state drifts and the next apply fights you.',
      'Committing .tfstate or secrets to Git — state can contain credentials; use remote state storage.',
      'Skipping plan review — "apply" destroys resources too when config changes say so.',
    ],
    practice: [
      'Terraform\'s official tutorials (developer.hashicorp.com) — free, AWS-flavored.',
      'Free-tier project: Terraform an S3 static site + one EC2 instance.',
      'Read "Terraform Up & Running" (first chapters free online) — the industry book.',
    ],
    questions: [
      'Q: What does IaC mean? — A: Infrastructure as Code — defining cloud resources in versioned files instead of console clicks.',
      'Q: What is the plan → apply cycle? — A: plan previews every change; apply executes it — review always comes first.',
      'Q: What lives in the state file? — A: Terraform\'s memory of every resource it manages and their current values.',
      'Q: Why use modules? — A: Reusable, tested bundles of infrastructure — define once, instantiate everywhere.',
      'Q: What does terraform destroy do? — A: Deletes everything the configuration created — clean teardown for labs.',
    ],
  },
  'github actions': {
    sections: [
      {
        title: 'What is GitHub Actions, in one line',
        points: [
          'GitHub Actions runs automated workflows when things happen in your repo — tests on every push, deploy on every merge.',
          'It is CI/CD (Continuous Integration/Delivery) made free and built into GitHub — no separate server needed.',
          'It is how modern teams never ship broken code: the pipeline blocks mistakes automatically.',
        ],
      },
      {
        title: 'The vocabulary',
        points: [
          'Workflow — a .yml file in .github/workflows/ describing what to run and when.',
          'Trigger — on: push, pull_request, or a schedule (cron).',
          'Job & steps — a job runs on a fresh virtual machine; steps are commands or ready-made actions.',
          'Actions — reusable building blocks (actions/checkout@v4 grabs your code) — thousands exist in the Marketplace.',
        ],
      },
      {
        title: 'What students should automate first',
        points: [
          'Run tests on every push — npm install && npm test. Red cross on a broken commit = instant feedback.',
          'Build the project — catch TypeScript/build errors before anyone pulls.',
          'Deploy on merge to main — push to Vercel/Netlify, or SCP to a server. Full CD in 20 lines.',
          'Secrets (API keys) go in repo Settings → Secrets — never in the YAML.',
        ],
      },
    ],
    code: {
      language: 'yaml',
      snippet: `name: CI
on: [push, pull_request]

jobs:
  build-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: npm ci
      - run: npm run build
      - run: npm test`,
      explanation: 'Every push now builds and tests the app on a clean machine. A green tick beside each commit is what "CI passing" means on real teams.',
    },
    mistakes: [
      'Putting secrets directly in workflow files — use repository secrets (${{ secrets.KEY }}).',
      'Skipping the "on:" trigger — a workflow nobody triggers is dead code.',
      'Long monolithic jobs — split test/build/deploy into separate jobs for clear failures.',
    ],
    practice: [
      'GitHub Actions official docs — "Quickstart" is genuinely quick.',
      'Add the CI file above to any existing project and watch the green ticks appear.',
      'Then add a deploy job that publishes your site on every merge to main.',
    ],
    questions: [
      'Q: Where do workflow files live? — A: .github/workflows/*.yml inside the repository.',
      'Q: What does actions/checkout@v4 do? — A: A ready-made step that clones your repo onto the runner machine.',
      'Q: What is a "runner"? — A: The fresh virtual machine GitHub spins up to execute your job.',
      'Q: How do workflows access API keys? — A: Via repository secrets referenced as ${{ secrets.NAME }}.',
      'Q: CI vs CD — what is the difference? — A: CI checks/builds/tests every change; CD additionally deploys it automatically.',
    ],
  },
  jenkins: {
    sections: [
      {
        title: 'What is Jenkins, in one line',
        points: [
          'Jenkins is an automation server — it watches your code repository and automatically builds, tests, and deploys whenever code changes.',
          'It is the classic CI/CD tool that ran automation before cloud-native tools like GitHub Actions, and it still runs inside thousands of companies.',
          'It is free, self-hosted, and endlessly extendable with 1800+ plugins — which is both its power and its complexity.',
        ],
      },
      {
        title: 'Core concepts',
        points: [
          'Job (project) — one automated task, e.g., "build and test my app on every commit".',
          'Pipeline — a job written as code (Jenkinsfile): stages like build → test → deploy run in order.',
          'Trigger — what starts a job: a push (webhook), a schedule, or manually.',
          'Agent/Node — the machine that actually runs the job; the master coordinates.',
        ],
      },
      {
        title: 'The Jenkinsfile (pipeline as code)',
        points: [
          'Lives in your repository next to the code — versioned, reviewed, revertible like everything else.',
          'Declarative syntax: pipeline { stages { stage("Build") { steps { ... } } } } — read it top to bottom.',
          'Each stage can pass/fail independently; a failing test stage stops the pipeline before a bad deploy.',
          'Credentials (API keys, SSH keys) are stored in Jenkins\' credential store — never inside the file.',
        ],
      },
      {
        title: 'Jenkins vs GitHub Actions (honest take)',
        points: [
          'New projects and student work: use GitHub Actions — zero setup, built into the repo.',
          'Jenkins shines where companies need self-hosting, custom environments, or have heavy legacy investment.',
          'The concepts are identical (trigger → stages → artifacts); learning one makes the other a weekend switch.',
        ],
      },
    ],
    code: {
      language: 'groovy',
      snippet: `pipeline {
  agent any
  stages {
    stage('Build') {
      steps { sh 'npm install' }
    }
    stage('Test') {
      steps { sh 'npm test' }
    }
    stage('Deploy') {
      steps { sh './deploy.sh' }
    }
  }
}`,
      explanation: 'This Jenkinsfile in a repo turns every push into build → test → deploy, automatically. A failing test stops everything before users ever see the bug.',
    },
    mistakes: [
      'Clicking together jobs in the UI instead of writing a Jenkinsfile — UI jobs cannot be reviewed, backed up, or moved; keep everything as code.',
      'Running everything on the master node — real setups use agents so heavy builds do not starve the controller.',
      'Storing secrets inside the Jenkinsfile — use the credentials store and reference them by ID.',
    ],
    practice: [
      'Run Jenkins locally with Docker: docker run -p 8080:8080 jenkins/jenkins — the official getting-started guide walks through it.',
      'Exercise: create a pipeline that builds and tests one of your existing GitHub projects on every push.',
      'Then add a deploy stage that publishes the built site somewhere real (even a static host) — that is full CI/CD.',
    ],
    questions: [
      'Q: What is a Jenkinsfile? — A: A text file in your repo that defines the pipeline as code — stages, steps, and triggers.',
      'Q: What starts a pipeline automatically? — A: Triggers — usually a webhook firing on every push to the repository.',
      'Q: What is an agent? — A: The machine (or container) that executes the job\'s steps; the controller coordinates agents.',
      'Q: Where do passwords/API keys go? — A: Jenkins\' credential store, referenced by ID in the pipeline — never in plain text.',
      'Q: Jenkins vs GitHub Actions in one line? — A: Same concepts; Actions is cloud-built-in and easier to start, Jenkins is self-hosted and endlessly customizable.',
    ],
  },
  wireshark: {
    sections: [
      {
        title: 'What is Wireshark, in one line',
        points: [
          'Wireshark captures and dissects network traffic packet by packet — an X-ray for everything entering/leaving a machine.',
          'It is the standard tool network and security professionals use to answer "what is ACTUALLY going on the wire?".',
          'Learning it forces you to truly understand TCP/IP — the skill underneath all networking jobs.',
        ],
      },
      {
        title: 'First steps',
        points: [
          'Open Wireshark, pick your active interface (Wi-Fi/eth0), and watch packets stream live.',
          'Filters are the superpower — type http, dns, or tcp.port == 443 in the filter bar to slice the noise.',
          'Follow a conversation — right-click a packet → Follow → TCP/HTTP Stream to see an entire request/response as text.',
          'Color codes — green/blue/grey rows hint at traffic types; read the legend at the bottom.',
        ],
      },
      {
        title: 'Things worth capturing once',
        points: [
          'A DNS lookup — see your machine translate a name to an IP step by step.',
          'A TCP handshake — SYN → SYN-ACK → ACK, the three packets that start every connection.',
          'An HTTP login form — watch credentials fly in PLAIN TEXT, the eternal lesson about why HTTPS matters.',
          'Compare TLS traffic — same login over HTTPS shows only encrypted blobs. Security, demonstrated.',
        ],
      },
    ],
    mistakes: [
      'Capturing on public Wi-Fi without permission — sniffing traffic you do not own is illegal; use your own lab.',
      'Drowning in noise without filters — always filter (by protocol/host/port) before analyzing.',
      'Trusting one capture — re-run experiments; networks are noisy and one packet proves little.',
    ],
    practice: [
      'Wireshark\'s official sample captures (wiki.wireshark.org) — analyze real files offline.',
      'TryHackMe\'s "Wireshark: The Basics" room — guided, browser-based.',
      'Exercise: capture your own login to a test HTTP site vs an HTTPS site and compare.',
    ],
    questions: [
      'Q: What is a display filter example for HTTP? — A: Just type http in the filter bar (or tcp.port == 80).',
      'Q: What are the three packets of the TCP handshake? — A: SYN, SYN-ACK, ACK — connection setup in three round trips.',
      'Q: Why is HTTP + Wireshark a security lesson? — A: Unencrypted credentials are fully readable in captures; HTTPS hides them.',
      'Q: What does "Follow TCP Stream" do? — A: Reassembles one connection\'s packets into readable request/response text.',
      'Q: Is capturing others\' Wi-Fi traffic legal? — A: No without authorization — practice only on your own network/lab.',
    ],
  },
  nmap: {
    sections: [
      {
        title: 'What is Nmap, in one line',
        points: [
          'Nmap (Network Mapper) discovers machines on a network and which ports/services they expose — the security world\'s front door.',
          'It answers "what is reachable, what is listening, what version is running" — the first step of any authorized security test.',
          'It is free, legendary, and appears in every SOC/pen-test job description.',
        ],
      },
      {
        title: 'Scans to know',
        points: [
          'nmap <target> — basic scan of the top 1000 ports.',
          'nmap -sV <target> — also detect service VERSIONS (nginx 1.18 vs 1.24 matters).',
          'nmap -O <target> — guess the operating system.',
          'nmap -sn 192.168.1.0/24 — just discover live hosts on your home network (scan your OWN).',
        ],
      },
      {
        title: 'Reading results like an analyst',
        points: [
          'open port 22 → SSH running; 80/443 → web server; 3306 → MySQL exposed (ask: should a DB face the internet?).',
          'Version numbers feed vulnerability lookup — old versions with known CVEs are how real audits start.',
          'Always compare against intent: an open port nobody can explain is a finding by itself.',
        ],
      },
    ],
    code: {
      language: 'bash',
      snippet: `# Audit your OWN home network
nmap -sn 192.168.1.0/24        # list live devices
nmap -sV 192.168.1.10          # what is running on one of them

# Typical output:
# PORT     STATE SERVICE VERSION
# 22/tcp   open  ssh     OpenSSH 8.9
# 80/tcp   open  http    nginx 1.24.0`,
      explanation: 'In two commands you have an inventory of your network and every service version on one device — exactly how professionals begin an authorized audit.',
    },
    mistakes: [
      'Scanning networks you do not own or lack written permission to test — that is illegal, full stop.',
      'Aggressive scans (-A, -T5) against production — they can crash fragile services; scan gently, with approval.',
      'Reading ports without context — an open port is a question ("why is this open?"), not automatically a vulnerability.',
    ],
    practice: [
      'TryHackMe\'s "Nmap" rooms — legal targets, guided steps.',
      'Scan your own home lab: your router, a Raspberry Pi, a virtual machine you own.',
      'Metasploitable 2 (a deliberately vulnerable VM) — scan it in an isolated virtual network.',
    ],
    questions: [
      'Q: What does -sV add to a scan? — A: Service/version detection — not just "port 80 open" but "nginx 1.24.0".',
      'Q: What does -sn do? — A: Host discovery only — find live machines without port-scanning them.',
      'Q: Why do open ports matter to security? — A: Every open port is a possible entry point that must be intentional, patched, and protected.',
      'Q: Is scanning random websites legal? — A: No — only scan systems you own or have explicit written permission to test.',
      'Q: What usually pairs with Nmap findings afterward? — A: Version/CVE lookup and further testing of the specific service found.',
    ],
  },
  'burp suite': {
    sections: [
      {
        title: 'What is Burp Suite, in one line',
        points: [
          'Burp Suite is the workbench for testing web application security — it sits between your browser and a site, letting you intercept, inspect, and modify every request.',
          'It is the standard tool in web penetration testing; PortSwigger (its maker) runs the free Web Security Academy built around it.',
          'It teaches you how attackers see web apps — which makes you a far better developer too.',
        ],
      },
      {
        title: 'The core tools',
        points: [
          'Proxy — intercept requests/responses between browser and server; edit anything mid-flight.',
          'Repeater — take a captured request and replay it with changes — THE tool for manual testing.',
          'Intruder — automate sending many payload variants (fuzzing inputs, testing parameter changes).',
          'Decoder/Comparer — decode base64/URL-encoding; diff two responses to spot differences.',
        ],
      },
      {
        title: 'A first authorized test flow',
        points: [
          'Set up a lab (PortSwigger Web Security Academy labs are free and legal targets).',
          'Capture a login request in the Proxy → send it to Repeater.',
          'Change parameters: role=user → role=admin, price=100 → price=1 — observe how the server responds.',
          'Classify what you find against the OWASP Top 10 (broken access control, injection...) — findings become report items.',
        ],
      },
    ],
    mistakes: [
      'Testing real sites without authorization — Burp is for labs and permitted engagements only.',
      'Living in Intruder (automation) too early — manual Repeater work teaches how apps actually behave.',
      'Forgetting to turn off the proxy afterward — your browser then silently fails to load anything.',
    ],
    practice: [
      'PortSwigger Web Security Academy — free labs from SQL injection to SSRF, the gold standard.',
      'OWASP Juice Shop — a deliberately vulnerable app to attack legally, with challenges.',
      'TryHackMe\'s "Web Fundamentals" path pairs perfectly with Burp.',
    ],
    questions: [
      'Q: What does the Proxy tool do? — A: Sits between browser and server, letting you intercept and modify traffic live.',
      'Q: Why is Repeater the most-used tool? — A: It lets you replay one request with manual edits — the essence of manual web testing.',
      'Q: What is Intruder for? — A: Automated payload repetition — fuzzing parameters, enumerating values.',
      'Q: What is the OWASP Top 10? — A: The industry list of the most critical web app security risks (injection, broken access control...).',
      'Q: Where can you legally practice? — A: PortSwigger labs, OWASP Juice Shop, TryHackMe — designed targets, no real victims.',
    ],
  },
  'aws security': {
    sections: [
      {
        title: 'What is AWS security, in one line',
        points: [
          'AWS security is protecting cloud accounts and workloads — identity (IAM), network walls (security groups), encryption, logging, and monitoring.',
          'Most cloud breaches are not AWS\'s fault — they are misconfigurations (open buckets, leaked keys) — which is exactly why these jobs exist.',
          'The shared responsibility model: AWS secures the cloud itself; YOU secure what you put in it.',
        ],
      },
      {
        title: 'The pillars to learn (in order)',
        points: [
          'IAM least privilege — users/roles get only needed permissions; no root account daily use; MFA everywhere.',
          'Network — security groups (instance firewalls), no 0.0.0.0/0 on sensitive ports, private subnets for databases.',
          'Data — encrypt S3 buckets (and block public access by default), use KMS for keys.',
          'Detection — CloudTrail (who did what), GuardDuty (threat detection), CloudWatch alarms.',
        ],
      },
      {
        title: 'The classic mistakes (that make news headlines)',
        points: [
          'Public S3 bucket with customer data — enable "Block Public Access" at account level.',
          'API keys committed to GitHub — use IAM roles and secret managers; rotate any leaked key immediately.',
          'Open security groups (all traffic from anywhere) — the #1 finding in every cloud audit.',
          'No logging — without CloudTrail you cannot even answer "what happened?" after an incident.',
        ],
      },
    ],
    mistakes: [
      'Treating security as a final step — build least-privilege from day one; retrofitting is painful.',
      'Long-lived access keys for humans — prefer IAM roles and short-lived credentials.',
      'Skipping the audit tools AWS gives for free — IAM Access Analyzer and Trusted Advisor flag problems automatically.',
    ],
    practice: [
      'AWS Skill Builder\'s free "Security Fundamentals" learning path.',
      'Exercise: audit a practice account — list public S3 buckets, over-permissive IAM policies, open security groups.',
      'Aim later at the AWS Certified Security – Specialty (or Security+ first for fundamentals).',
    ],
    questions: [
      'Q: What is the shared responsibility model? — A: AWS secures the infrastructure; customers secure their data, IAM, and configurations.',
      'Q: What does "least privilege" mean? — A: Every user/role gets only the permissions it needs — nothing extra.',
      'Q: Which service records who did what in an account? — A: CloudTrail — the audit log of API activity.',
      'Q: Why are public S3 buckets a classic breach? — A: A single flag exposes entire datasets; default-deny public access prevents it.',
      'Q: What should never be committed to Git? — A: AWS access keys — anyone finding them owns your account\'s permissions.',
    ],
  },
};
