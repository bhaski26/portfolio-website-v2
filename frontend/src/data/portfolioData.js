// Centralised, verified portfolio data for Bhaskar A Gowda.
// Sources: public GitHub repositories (bhaski26/*), project README/acceptance docs,
// and existing verified portfolio records. No private personal data (e.g., phone/address).

export const personal = {
  name: "Bhaskar A Gowda",
  firstName: "Bhaskar",
  lastName: "Gowda",
  role: "Computer Science & Engineering Student",
  shortRole: "CSE · AI & Simulation",
  location: "Bengaluru, India",
  timezone: "Asia/Kolkata",
  email: "bhaskargowda726@gmail.com",
  bio: "Computer Science & Engineering student building artificial intelligence, computational simulation, optimisation, and full-stack software systems — with a long-term interest in motorsport and Formula 1 engineering.",
  longBio:
    "I am a B.Tech Computer Science and Engineering student at Dayananda Sagar University focused on applying mathematics, statistical modelling, and software engineering to complex technical problems. My work spans probabilistic simulation and race-strategy decision support in F1-RSAI, explainable medical-imaging research in TB-Sentry, and full-stack AI platforms including CodeGanak, HomieGo, and GradFund. Long term, I aim to bring computational simulation, optimisation, and data-driven decision-making into motorsport and Formula 1 engineering.",
  aboutTags: [
    "Bengaluru, India",
    "AI & ML",
    "Simulation & Optimisation",
    "Full-Stack Engineering",
  ],
  status: "Open to engineering roles, research & collaborations",
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/bhaskar-a-gowda" },
    { label: "GitHub", url: "https://github.com/bhaski26" },
    { label: "LeetCode", url: "https://leetcode.com/bhaski26" },
    { label: "Email", url: "mailto:bhaskargowda726@gmail.com" },
  ],
};

export const researchInterests = [
  "Artificial Intelligence & Machine Learning",
  "Mathematical & Probabilistic Modelling",
  "Computational Simulation & Monte Carlo",
  "Optimisation & Decision-Support Systems",
  "Explainable AI (XAI)",
  "Motorsport Analytics & Race Strategy",
  "Scientific Computing & Data Engineering",
];

export const marqueeTop = [
  "Artificial Intelligence",
  "Computational Simulation",
  "Mathematical Modelling",
  "Optimisation",
  "Software Engineering",
  "Motorsport Analytics",
];

export const marqueeBottom = [
  "Bengaluru, India",
  "F1-RSAI · Phase 11 Accepted",
  "TB-Sentry · Explainable AI",
  "Open to Research & Engineering",
];

export const stats = [
  { value: "08", label: "Verified projects" },
  { value: "8,271", label: "F1-RSAI Python tests" },
  { value: "04", label: "Verified credentials" },
  { value: "05", label: "Languages spoken" },
];

export const skills = [
  {
    group: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "Java", "C", "SQL"],
  },
  {
    group: "AI, ML & Explainability",
    items: [
      "PyTorch",
      "TensorFlow / Keras",
      "Scikit-learn",
      "DenseNet & Grad-CAM",
      "YOLOv8 & OpenCV",
      "RAG & FAISS",
      "NLP & FinBERT",
    ],
  },
  {
    group: "Simulation & Modelling",
    items: [
      "Monte Carlo Simulation",
      "Probabilistic Modelling",
      "Tyre Degradation Inference",
      "Strategy Optimisation",
      "Statistical Forecasting",
      "Data Validation",
    ],
  },
  {
    group: "Full-Stack Engineering",
    items: [
      "React",
      "FastAPI",
      "Vite",
      "Tailwind CSS",
      "REST APIs",
      "WebSockets",
      "SQLAlchemy & Alembic",
    ],
  },
  {
    group: "Databases & Data",
    items: ["PostgreSQL", "MongoDB", "MySQL", "SQLite", "Parquet", "Pandas & NumPy"],
  },
  {
    group: "Testing, QA & Tooling",
    items: [
      "Pytest",
      "Vitest & Playwright",
      "Ruff, Black & Mypy",
      "Git & GitHub Actions",
      "Docker",
      "Linux & Vercel",
    ],
  },
];

export const projectCategories = [
  { id: "all", label: "All Projects" },
  { id: "ai-simulation", label: "AI, ML & Simulation" },
  { id: "full-stack", label: "Full-Stack Systems" },
];

export const projects = [
  {
    id: "01",
    slug: "f1-rsai",
    title: "F1-RSAI",
    subtitle: "Formula 1 Race Strategy AI & Simulation Studio",
    featured: "flagship",
    badge: "Flagship · Phase 11 Accepted",
    category: "ai-simulation",
    client: "Independent Research System",
    year: "2026",
    role: "Creator / Simulation & Systems Engineer",
    status: "Phase 11 Offline Research Accepted · v1.0.0 Hosted Preview",
    summary:
      "A research-oriented Formula 1 race strategy simulation, probabilistic modelling, and decision-support platform combining canonical data validation, tyre degradation inference, bounded pit-stop optimisation, conditional Monte Carlo race simulation, and explainable strategy recommendations.",
    problem:
      "Evaluating Formula 1 pit-stop timing, tyre compound allocation, weather transitions, and safety-car responses under stochastic uncertainty using only publicly available data.",
    approach:
      "Architected an 11-phase modular Python and React/TypeScript/ECharts engineering workstation covering leakage-aware pace baselines, hierarchical tyre degradation modelling, deterministic & mid-race conditional Monte Carlo simulation, race-state reconstruction, telemetry visualization, and auditable decision histories.",
    capabilities: [
      "Race strategy optimisation with physical tyre inventory and stint constraints",
      "Full-race and conditional mid-race Monte Carlo simulation with safety car, VSC, and red-flag modelling",
      "Hierarchical tyre degradation inference and weather-aware race-state reconstruction",
      "Explainable strategy recommendations, counterfactual analysis, and reproducible SHA-256 provenance",
      "Responsive F1-RSAI Studio frontend (React 19, TypeScript, ECharts, TanStack Query, Zustand)",
    ],
    contribution:
      "End-to-end architecture, simulation kernel, canonical schemas, test suite, operational readiness controls, and interactive Studio workstation.",
    verification:
      "Phase 11 acceptance verified: 8,271 passing Python regression tests (10 platform-dependent skipped, 69 subtests, 0 failures), 18 passing frontend tests (5 files), Ruff, Black, Mypy, TypeScript, ESLint, and zero-vulnerability npm audits.",
    limitations:
      "Independent research project — not affiliated with Formula 1, the FIA, or any F1 team, and not authorized for operational race decisions. Public Jolpica lap archives lack tyre stint and high-frequency telemetry detail; authenticated online FastF1 acquisition remains deferred pending authorization services (validated offline reference archive: 2024 Japanese GP, 907 laps, 20 drivers). The hosted v1.0.0 preview serves verified synthetic race strategy evidence.",
    tags: ["Python", "Monte Carlo", "Optimisation", "React / TypeScript", "ECharts"],
    image: "/projects/f1-rsai.png",
    imageAlt: "F1-RSAI Studio interactive race strategy research workstation showing historical archives and synthetic simulation session controls",
    href: "https://github.com/bhaski26/f1-rsai",
    liveUrl: "https://f1-rsai.vercel.app",
    external: true,
  },
  {
    id: "02",
    slug: "tb-sentry",
    title: "TB-Sentry",
    subtitle: "Explainable AI for Tuberculosis Screening from Chest X-Rays",
    featured: "capstone",
    badge: "B.Tech Final-Year Capstone",
    category: "ai-simulation",
    client: "B.Tech CSE Capstone · DSU",
    year: "2026",
    role: "ML & Explainability Researcher",
    status: "Core Research Prototype · Experimentally Evaluated",
    summary:
      "A final-year B.Tech capstone investigating binary tuberculosis screening from chest X-rays with ImageNet-pretrained DenseNet-121, Grad-CAM visual explanations, quantitative spatial consistency against TBX11K localization boxes, and confidence-localization correlation analysis.",
    problem:
      "Exploring whether the spatial consistency of post-hoc Grad-CAM explanations with tuberculosis bounding-box annotations provides useful reliability signals alongside model confidence when reviewing potentially unreliable predictions.",
    approach:
      "Built a reproducible PyTorch research pipeline on the TBX11K dataset (8,400 labelled images) featuring SHA-256 exact-duplicate and near-duplicate exclusion audits, class-weighted cross-entropy training, 3-seed validation, quantitative Grad-CAM box-coverage metrics, Spearman correlation analysis, and a Streamlit review demo.",
    capabilities: [
      "TBX11K dataset ingestion, manifest generation, and SHA-256 duplicate-leakage auditing",
      "Frozen ImageNet-pretrained DenseNet-121 binary classifier with class-weighted cross-entropy",
      "Grad-CAM class-activation heatmaps quantitatively evaluated against TBX11K localization boxes",
      "Multiseed evaluation (3 seeds) and Spearman confidence-localization association testing",
      "13 automated software tests and an interactive Streamlit demonstration layer",
    ],
    contribution:
      "Dataset audit workflow, classification & multiseed experiments, Grad-CAM spatial-consistency evaluation scripts, automated tests, and Streamlit interface.",
    verification:
      "Preliminary TBX11K validation (threshold 0.50): 3-seed mean ROC-AUC 0.9615 ± 0.0023 (duplicate-aware), near-duplicate-excluded F1 0.7624, Spearman correlation 0.3014 between confidence and union box coverage, and 13 passing automated tests.",
    limitations:
      "Academic research prototype only — not clinically validated, not a certified medical device, and must not be used for medical diagnosis or patient treatment. Experiments used 1 epoch with a frozen backbone, reused the validation split, and did not resolve the TBX11K test-directory file discrepancy.",
    tags: ["PyTorch", "DenseNet-121", "Grad-CAM", "Explainable AI", "Streamlit"],
    image: "/projects/tb-sentry.svg",
    imageAlt: "TB-Sentry research pipeline diagram illustrating TBX11K audit, DenseNet-121 classification, Grad-CAM spatial consistency analysis, and Streamlit demo",
    href: "https://github.com/bhaski26/TB-Sentry",
    liveUrl: null,
    external: true,
  },
  {
    id: "03",
    slug: "codeganak",
    title: "CodeGanak",
    subtitle: "AI-Powered Codebase Analysis & Architecture Platform",
    featured: null,
    badge: null,
    category: "full-stack",
    client: "Independent Platform",
    year: "2026",
    role: "Creator / Full-Stack & AI Engineer",
    status: "Active Development · Hosted Preview",
    summary:
      "An AI-powered software engineering platform that helps developers understand unfamiliar codebases by combining repository import, source parsing, semantic search, interactive React Flow architecture visualization, and dependency graph exploration.",
    problem:
      "Onboarding onto large, evolving repositories requires piecing together component relationships, dependencies, and design intent across scattered source files.",
    approach:
      "Designed a service-oriented React/TypeScript frontend paired with a FastAPI and MongoDB backend supporting GitHub and ZIP repository imports, indexing, graph analysis, JWT authentication, and an extensible AI reasoning layer.",
    capabilities: [
      "GitHub repository and ZIP archive import with workspace management",
      "Interactive architecture visualization and dependency graph exploration via React Flow",
      "Semantic repository search and AI-assisted codebase understanding",
      "JWT-authenticated FastAPI + MongoDB backend containerized with Docker Compose",
    ],
    contribution:
      "System architecture, React + TypeScript + React Flow UI, FastAPI backend services, repository parsing pipeline, and deployment configuration.",
    verification:
      "Public repository and live preview deployed on Vercel with architecture, parser, security, and backend documentation.",
    limitations:
      "Under active iterative development; advanced AI pipeline optimizations and CI automation remain on the project roadmap.",
    tags: ["React", "TypeScript", "FastAPI", "MongoDB", "React Flow"],
    image:
      "https://images.unsplash.com/photo-1720962158789-9389a4f399da?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwyfHxkYXJrJTIwVUl8ZW58MHx8fGJsYWNrfDE3NzgwNjM2NzZ8MA&ixlib=rb-4.1.0&q=85",
    imageAlt: "Dark software interface representing CodeGanak repository analysis and architecture visualization",
    href: "https://github.com/bhaski26/CodeGanak",
    liveUrl: "https://codeganak.vercel.app/",
    external: true,
  },
  {
    id: "04",
    slug: "homiego",
    title: "HomieGo",
    subtitle: "Roommate Matching & Shared-Living SaaS Platform",
    featured: null,
    badge: null,
    category: "full-stack",
    client: "Independent Product",
    year: "2026",
    role: "Full-Stack Systems Engineer",
    status: "Full-Stack Release · Hosted Preview",
    summary:
      "An end-to-end full-stack platform for roommate discovery, transparent deterministic compatibility scoring across 8 lifestyle categories, shared accommodation listings, real-time WebSocket messaging, and decimal-exact household expense splitting.",
    problem:
      "Finding compatible flatmates and managing shared apartments typically fragments across unorganized social posts, lifestyle guesswork, and error-prone rent spreadsheets.",
    approach:
      "Built a React 19 + Vite frontend and modular FastAPI + SQLAlchemy 2.x + PostgreSQL backend with 33 normalized tables, Argon2id hashing, rotating HttpOnly refresh cookies, double-submit CSRF protection, WebSockets, and greedy expense settlement simplification.",
    capabilities: [
      "Deterministic 8-category weighted roommate compatibility engine with dealbreaker alerts",
      "Authenticated FastAPI WebSocket messaging with typing indicators and read receipts",
      "Decimal-exact shared expenses (integer minor currency units) and greedy settlement simplification",
      "Pytest, Vitest, Playwright two-user E2E tests, Docker Compose, and GitHub Actions CI",
    ],
    contribution:
      "Full-stack architecture, security controls, compatibility algorithm, database schema & Alembic migrations, real-time messaging, and automated test suites.",
    verification:
      "Public repository with Pytest, Vitest, Playwright E2E suites, GitHub Actions CI pipeline, and live preview deployment.",
    limitations:
      "Cloud production requires external SMTP/S3 credentials; settlements are recorded manually off-platform.",
    tags: ["React 19", "FastAPI", "WebSockets", "PostgreSQL", "Playwright"],
    image: "/projects/homiego.png",
    imageAlt: "HomieGo personalized dashboard screenshot showing shared living workspace and compatibility tools",
    href: "https://github.com/bhaski26/HomieGo",
    liveUrl: "https://homie-go.vercel.app",
    external: true,
  },
  {
    id: "05",
    slug: "gradfund",
    title: "GradFund",
    subtitle: "AI-Assisted Personal Finance Platform for Students",
    featured: null,
    badge: null,
    category: "full-stack",
    client: "Independent Product",
    year: "2026",
    role: "Full-Stack & AI Engineer",
    status: "Deployed Application · Hosted Preview",
    summary:
      "A full-stack personal finance management platform enabling students to track income and expenses in INR, monitor a continuous 0–100 Financial Health Score, analyse multi-month cash flow trends, export CSV reports, and consult a transaction-aware Gemini AI coach.",
    problem:
      "Students need structured visibility into monthly budgets, cash flow trends, and savings discipline without relying on generic financial advice disconnected from their actual records.",
    approach:
      "Engineered a React 19 + TypeScript + Tailwind v4 frontend backed by FastAPI, SQLAlchemy 2.0, Alembic, and PostgreSQL with JWT (HS256) account isolation, deterministic Financial Health Score V2 scoring, and Google Gemini integration.",
    capabilities: [
      "Per-user JWT + bcrypt account isolation with automatic monthly budget initialization",
      "Continuous 0–100 Financial Health Score V2 (40% savings, 35% budget discipline, 25% margin)",
      "3M / 6M / 12M cash flow analytics, category breakdowns, and UTF-8 CSV exports",
      "Transaction-aware Google Gemini financial coach with per-user conversation memory",
    ],
    contribution:
      "Full-stack application, Financial Health Score V2 model, database migrations, Gemini context pipeline, and frontend/backend testing.",
    verification:
      "Public repository with live Vercel deployment and interactive FastAPI OpenAPI documentation.",
    limitations:
      "AI coaching outputs provide informational financial guidance grounded in user-entered records, not regulated financial advice.",
    tags: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Gemini AI"],
    image: "/projects/gradfund.png",
    imageAlt: "GradFund live personal finance web application showing key features and account sign-in interface",
    href: "https://github.com/bhaski26/GradFund",
    liveUrl: "https://grad-fund-eight.vercel.app",
    external: true,
  },
  {
    id: "06",
    slug: "shopfloor-sop-assistant",
    title: "ShopFloor SOP Assistant",
    subtitle: "Strictly Grounded Manufacturing RAG System",
    featured: null,
    badge: null,
    category: "ai-simulation",
    client: "Independent Project",
    year: "2025",
    role: "AI / RAG Engineer",
    status: "Deployed Streamlit Application",
    summary:
      "A Streamlit-based manufacturing assistant that answers operator questions strictly from user-uploaded SOPs, work instructions, and safety documents using FAISS vector retrieval, reranking, and explicit abstention when supporting evidence is absent.",
    problem:
      "Manufacturing operators need fast, verifiable answers from dense SOP documents without the risk of ungrounded language-model hallucinations on safety-critical procedures.",
    approach:
      "Implemented document parsing (PDF, DOCX, TXT, MD), chunking, FAISS indexing, top-15 retrieval with similarity filtering and reranking to top-5 chunks, and grounded answer generation via Qwen/Qwen2.5-1.5B-Instruct.",
    capabilities: [
      "Multi-format SOP upload (PDF, DOCX, TXT, MD) with automatic FAISS vector indexing",
      "Top-15 candidate retrieval, similarity filtering, and top-5 chunk reranking",
      "Explicit abstention ('Information not found in uploaded documents.') when evidence is missing",
      "Safety warning extraction, procedure steps, source citations, and exportable summaries",
    ],
    contribution:
      "Document loader, FAISS vector store, RAG reranking engine, abstention guardrails, and Streamlit operator interface.",
    verification:
      "Public repository and live Streamlit Community Cloud deployment.",
    limitations:
      "Local/hosted lightweight 1.5B model inference latency depends on available compute; intended as a retrieval assistant rather than an autonomous safety controller.",
    tags: ["Python", "RAG", "FAISS", "Qwen2.5", "Streamlit"],
    image:
      "https://images.unsplash.com/photo-1642239817395-6cfe3bada398?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NjZ8MHwxfHNlYXJjaHw0fHwzRCUyMHdlYnxlbnwwfHx8YmxhY2t8MTc3ODA2MzY4OHww&ixlib=rb-4.1.0&q=85",
    imageAlt: "Abstract dark geometric visual representing ShopFloor SOP Assistant document retrieval architecture",
    href: "https://github.com/bhaski26/ShopFloor-SOP-Assistant",
    liveUrl: "https://shop-floor-sop-assistant-0.streamlit.app/",
    external: true,
  },
  {
    id: "07",
    slug: "indian-bank-stock-prediction",
    title: "Predictive Stock Modelling",
    subtitle: "Indian Bank Stock Forecasting with LSTM & FinBERT",
    featured: null,
    badge: null,
    category: "ai-simulation",
    client: "Academic Project",
    year: "2025",
    role: "ML / NLP Engineer",
    status: "Deployed Streamlit Application",
    summary:
      "A hybrid financial forecasting application combining LSTM deep learning time-series modelling, FinBERT sentiment analysis, and live Yahoo Finance market data to generate multi-day price forecasts for major Indian banks.",
    problem:
      "Purely price-based time-series models ignore financial news sentiment that frequently drives short-term movements in banking equities.",
    approach:
      "Combined TensorFlow/Keras LSTM sequence forecasting with FinBERT financial sentiment scoring and live yFinance data ingestion inside an interactive Streamlit visualization dashboard.",
    capabilities: [
      "Multi-day stock price forecasting for major Indian banks using LSTM networks",
      "FinBERT financial sentiment integration alongside historical market data",
      "Live market data retrieval via yFinance and Scikit-learn preprocessing",
      "Interactive Streamlit dashboard with exploratory signal summaries",
    ],
    contribution:
      "Time-series preprocessing, LSTM + FinBERT integration, live yFinance pipeline, and Streamlit GUI.",
    verification:
      "Public repository and live Streamlit Community Cloud application.",
    limitations:
      "Academic forecasting experiment; financial market predictions carry inherent uncertainty and are not investment advice.",
    tags: ["Python", "TensorFlow / Keras", "FinBERT", "LSTM", "Streamlit"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1Mjh8MHwxfHNlYXJjaHwxfHxkYXNoYm9hcmR8ZW58MHx8fGJsYWNrfDE3NzgwNjM2NzZ8MA&ixlib=rb-4.1.0&q=85",
    imageAlt: "Financial analytics visualization representing Predictive Stock Modelling for Indian banks",
    href: "https://github.com/bhaski26/Prediction-of-Stock-Prices-of-Top-Indian-Banks",
    liveUrl: "https://bank-stock-prediction-lstm-finbert-0.streamlit.app/",
    external: true,
  },
  {
    id: "08",
    slug: "realtime-object-detection",
    title: "Real-Time Object Detection",
    subtitle: "Multi-Object Video Stream Detection Pipeline",
    featured: null,
    badge: null,
    category: "ai-simulation",
    client: "Academic Coursework",
    year: "2024",
    role: "Computer Vision Engineer",
    status: "Academic Coursework (Not Public)",
    summary:
      "A real-time computer vision pipeline built with Python, OpenCV, and YOLOv8 for low-latency detection and tracking of multiple object classes across live video streams.",
    problem:
      "Performing continuous multi-object detection across live video frames while maintaining responsive frame processing.",
    approach:
      "Integrated YOLOv8 inference with OpenCV video capture and frame-annotation pipelines in Python for real-time bounding-box rendering and class tracking.",
    capabilities: [
      "Real-time multi-class object detection across video streams using YOLOv8",
      "OpenCV frame preprocessing, bounding-box overlays, and confidence visualization",
    ],
    contribution:
      "End-to-end Python video inference pipeline and real-time visualization.",
    verification:
      "Retained from existing verified portfolio coursework inventory.",
    limitations:
      "Academic coursework implementation; source repository is not publicly published.",
    tags: ["Python", "OpenCV", "YOLOv8", "Computer Vision"],
    image:
      "https://images.unsplash.com/photo-1614020661596-366a1afbb319?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODl8MHwxfHNlYXJjaHw0fHxtb2JpbGUlMjBhcHB8ZW58MHx8fGJsYWNrfDE3NzgwNjM2ODh8MA&ixlib=rb-4.1.0&q=85",
    imageAlt: "Dark computer vision visual representing Real-Time Object Detection with YOLOv8 and OpenCV",
    href: null,
    liveUrl: null,
    external: false,
  },
];

export const education = [
  {
    year: "2023 — 2027",
    role: "B.Tech in Computer Science & Engineering",
    company: "Dayananda Sagar University",
    location: "Bengaluru South, Karnataka",
    score: "Undergraduate · CSE",
    note: "Foundational training across mathematics, algorithms, computer architecture, artificial intelligence, machine learning, and research methodology — complemented by independent simulation and full-stack software engineering.",
  },
];

export const courseworkGroups = [
  {
    category: "Mathematics",
    courses: [
      "Linear Algebra & Differential Equations",
      "Single & Multivariate Calculus",
      "Probability & Statistics",
      "Discrete Mathematics & Graph Theory",
      "Transforms & Numerical Techniques",
    ],
  },
  {
    category: "AI & Data Science",
    courses: [
      "Introduction to Artificial Intelligence",
      "Machine Learning",
      "Computer Vision",
      "Introduction to Data Mining",
    ],
  },
  {
    category: "Computer Science",
    courses: [
      "Data Structures",
      "Design & Analysis of Algorithms",
      "Theory of Computation",
      "Operating Systems",
      "Computer Organization & Architecture",
      "Database Management System",
      "Computer Networks",
      "Compiler Design & System Software",
    ],
  },
  {
    category: "Engineering & Research",
    courses: [
      "Engineering Physics",
      "Engineering Mechanics",
      "Embedded System Design",
      "Industrial Robotics",
      "Research Methodology",
      "Minor Project",
    ],
  },
];

export const certifications = [
  {
    title: "Google Prompting Essentials",
    issuer: "Google",
    year: "2026",
    url: "https://coursera.org/verify/specialization/SN1EN5B5ROR4",
  },
  {
    title: "Cloud Computing Fundamentals",
    issuer: "IBM",
    year: "2026",
    url: "https://www.credly.com/badges/3cdae79e-9b0a-4ae9-9789-14f7dc2c1245/public_url",
  },
  {
    title: "Microsoft UX Design",
    issuer: "Microsoft",
    year: "2026",
    url: "https://coursera.org/verify/specialization/OAUT3QAEYLAM",
  },
  {
    title: "Google Agile Essentials",
    issuer: "Google",
    year: "2026",
    url: "https://coursera.org/verify/specialization/NSP61AURDAYV",
  },
];

export const achievements = [
  "Engineered F1-RSAI through Phase 11 offline operational acceptance with 8,271 passing Python tests, 18 passing frontend tests, and a live v1.0.0 research preview.",
  "Developed TB-Sentry, a final-year B.Tech explainable deep learning capstone evaluating Grad-CAM spatial consistency and confidence correlation on TBX11K.",
  "Built and deployed full-stack engineering platforms including CodeGanak, HomieGo, and GradFund with automated testing and modern React/FastAPI architectures.",
  "Designed ShopFloor SOP Assistant, a FAISS + Qwen2.5 RAG system with strict evidence grounding and explicit abstention for manufacturing SOPs.",
  "Verified credentials across Generative AI Prompting, IBM Cloud Computing Fundamentals, Microsoft UX Design, and Google Agile Essentials.",
];

export const languages = ["Kannada", "English", "Hindi", "Telugu", "Tamil"];
