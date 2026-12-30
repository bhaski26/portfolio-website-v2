// Centralised, verified portfolio data for Bhaskar A Gowda.
// Sources: public GitHub repositories (bhaski26/*), project README documentation,
// and existing verified portfolio records. No private personal data (e.g., phone/address)
// and no internal development progress metrics or test counts in public copy.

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
    "I am a B.Tech Computer Science and Engineering student at Dayananda Sagar University focused on applying mathematics, statistical modelling, and software engineering to complex real-world problems. My work spans probabilistic race-strategy simulation in F1-RSAI, explainable medical-imaging research in TB-Sentry, financial forecasting, and full-stack platforms including CodeGanak, GradFund, and HomieGo. Long term, I aim to bring computational simulation, optimisation, and data-driven decision-making into motorsport and Formula 1 engineering.",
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
  "F1-RSAI · Race Strategy Simulation",
  "TB-Sentry · Explainable AI",
  "Open to Research & Engineering",
];

export const stats = [
  { value: "06", label: "Featured projects" },
  { value: "04", label: "Certifications" },
  { value: "05", label: "Languages spoken" },
  { value: "06", label: "Focus areas" },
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
      "NLP & FinBERT",
      "Generative AI",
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
    group: "Engineering & Tooling",
    items: [
      "Git & GitHub Actions",
      "Docker",
      "Linux",
      "Vercel",
      "AWS",
      "VS Code & IntelliJ IDEA",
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
    subtitle: "Formula 1 Race Strategy Simulation & Decision Support",
    featured: "flagship",
    badge: "Flagship Project",
    category: "ai-simulation",
    client: "Independent Research System",
    year: "2026",
    role: "Creator / Simulation & Systems Engineer",
    summary:
      "A research-oriented Formula 1 race strategy simulation and decision-support platform combining canonical data validation, tyre degradation inference, bounded pit-stop optimisation, conditional Monte Carlo race simulation, and explainable strategy recommendations.",
    problem:
      "Evaluating Formula 1 pit-stop timing, tyre compound allocation, weather transitions, and safety-car responses under stochastic race uncertainty using only publicly available data.",
    approach:
      "Engineered a modular Python simulation kernel and React/TypeScript/ECharts engineering workstation spanning leakage-aware pace baselines, hierarchical tyre degradation modelling, deterministic and mid-race conditional Monte Carlo simulation, race-state reconstruction, telemetry visualization, and explainable decision histories.",
    capabilities: [
      "Pit-stop strategy optimisation respecting tyre inventory and stint constraints",
      "Full-race and conditional mid-race Monte Carlo simulation with safety car, VSC, and red-flag modelling",
      "Hierarchical tyre degradation inference and weather-aware race-state reconstruction",
      "Explainable strategy recommendations, counterfactual scenario analysis, and reproducible provenance",
      "Interactive F1-RSAI Studio workstation built with React, TypeScript, ECharts, and FastAPI",
    ],
    significance:
      "Demonstrates end-to-end mathematical modelling, probabilistic simulation, and interactive engineering tool design for high-uncertainty sequential decision problems.",
    limitations:
      "Independent research project — not affiliated with Formula 1, the FIA, or any F1 team, and not intended for operational race decisions. Public Jolpica lap archives lack tyre stint and high-frequency telemetry detail; authenticated online FastF1 acquisition remains deferred, and the hosted preview runs on synthetic race strategy scenarios.",
    tags: ["Python", "Monte Carlo", "Optimisation", "TypeScript", "ECharts"],
    image: "/projects/f1-rsai.jpg",
    imageAlt:
      "Carbon-fiber Formula 1 style single-seater race car cornering under night circuit floodlights",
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
    badge: "B.Tech Capstone",
    category: "ai-simulation",
    client: "B.Tech CSE Capstone · DSU",
    year: "2026",
    role: "ML & Explainability Researcher",
    summary:
      "A final-year B.Tech capstone investigating binary tuberculosis screening from chest X-rays using DenseNet-121, Grad-CAM visual explanations, quantitative spatial consistency against TBX11K localization boxes, and confidence-localization analysis.",
    problem:
      "Investigating whether the spatial consistency of post-hoc Grad-CAM explanations with tuberculosis localization annotations provides useful reliability signals alongside prediction confidence.",
    approach:
      "Built a reproducible PyTorch research pipeline on the TBX11K dataset featuring SHA-256 duplicate auditing, class-weighted cross-entropy training with ImageNet-pretrained DenseNet-121, multiseed validation, Grad-CAM bounding-box coverage metrics, Spearman confidence-localization analysis, and a Streamlit demonstration interface.",
    capabilities: [
      "TBX11K dataset ingestion, manifest validation, and duplicate-leakage auditing",
      "ImageNet-pretrained DenseNet-121 binary classifier with class-weighted cross-entropy",
      "Grad-CAM class-activation heatmaps quantitatively compared with TB localization boxes",
      "Multiseed stability evaluation and confidence-localization association analysis",
      "Interactive Streamlit interface for inspecting predictions and activation heatmaps",
    ],
    significance:
      "Explores explainability faithfulness and prediction reliability in medical imaging rather than treating classification accuracy in isolation.",
    limitations:
      "Academic research prototype only — not clinically validated, not a certified medical device, and must not be used for medical diagnosis or patient treatment.",
    tags: ["PyTorch", "DenseNet-121", "Grad-CAM", "Explainable AI", "Streamlit"],
    image: "/projects/tb-sentry.jpg",
    imageAlt:
      "Monochrome chest X-ray radiograph illuminated on a modern glass lightbox in a dimly lit radiology research environment",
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
    summary:
      "An AI-powered software engineering platform that helps developers understand unfamiliar codebases by combining repository import, source parsing, semantic search, interactive React Flow architecture visualization, and dependency graph exploration.",
    problem:
      "Onboarding onto large, evolving repositories requires piecing together component relationships, dependencies, and architecture across scattered source files.",
    approach:
      "Designed a service-oriented React and TypeScript frontend paired with a FastAPI and MongoDB backend supporting GitHub and ZIP repository imports, repository indexing, dependency graph analysis, JWT authentication, and AI-assisted code reasoning.",
    capabilities: [
      "GitHub repository and ZIP archive import with multi-workspace management",
      "Interactive architecture visualization and dependency graph exploration via React Flow",
      "Semantic repository search and natural-language codebase understanding",
      "Containerized FastAPI and MongoDB backend services with JWT authentication",
    ],
    significance:
      "Transforms raw source repositories into navigable architectural knowledge to reduce developer onboarding and maintenance friction.",
    limitations:
      "Active independent platform; expanded parser language coverage and advanced AI analysis pipelines are ongoing.",
    tags: ["React", "TypeScript", "FastAPI", "MongoDB", "React Flow"],
    image:
      "https://images.unsplash.com/photo-1720962158789-9389a4f399da?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwyfHxkYXJrJTIwVUl8ZW58MHx8fGJsYWNrfDE3NzgwNjM2NzZ8MA&ixlib=rb-4.1.0&q=85",
    imageAlt:
      "Dark software interface representing CodeGanak repository analysis and architecture visualization",
    href: "https://github.com/bhaski26/CodeGanak",
    liveUrl: "https://codeganak.vercel.app/",
    external: true,
  },
  {
    id: "04",
    slug: "indian-bank-stock-prediction",
    title: "Predictive Stock Modelling",
    subtitle: "Indian Bank Stock Forecasting with LSTM & FinBERT",
    featured: null,
    badge: null,
    category: "ai-simulation",
    client: "Academic Project",
    year: "2025",
    role: "ML / NLP Engineer",
    summary:
      "A hybrid financial forecasting application combining LSTM deep learning time-series modelling, FinBERT sentiment analysis, and live Yahoo Finance market data to generate multi-day price forecasts for major Indian banks.",
    problem:
      "Purely price-based time-series models ignore financial news sentiment that frequently drives short-term movements in banking equities.",
    approach:
      "Combined TensorFlow/Keras LSTM sequence forecasting with FinBERT financial sentiment scoring and live yFinance data ingestion inside an interactive Streamlit visualization dashboard.",
    capabilities: [
      "Multi-day stock price forecasting for major Indian banks using LSTM networks",
      "FinBERT financial sentiment integration alongside historical market data",
      "Live market data retrieval via yFinance with Scikit-learn preprocessing",
      "Interactive Streamlit dashboard presenting forecast trends and signal summaries",
    ],
    significance:
      "Combines quantitative sequence modelling with domain-specific financial NLP inside an accessible interactive forecasting interface.",
    limitations:
      "Academic forecasting study; financial market predictions carry inherent uncertainty and are not investment advice.",
    tags: ["Python", "TensorFlow / Keras", "FinBERT", "LSTM", "Streamlit"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1Mjh8MHwxfHNlYXJjaHwxfHxkYXNoYm9hcmR8ZW58MHx8fGJsYWNrfDE3NzgwNjM2NzZ8MA&ixlib=rb-4.1.0&q=85",
    imageAlt:
      "Financial analytics visualization representing Predictive Stock Modelling for Indian banks",
    href: "https://github.com/bhaski26/Prediction-of-Stock-Prices-of-Top-Indian-Banks",
    liveUrl: "https://bank-stock-prediction-lstm-finbert-0.streamlit.app/",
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
    summary:
      "A full-stack personal finance management platform enabling students to track income and expenses, monitor a continuous Financial Health Score, analyse multi-month cash flow trends, export CSV reports, and consult a transaction-aware Gemini AI coach.",
    problem:
      "Students need structured visibility into monthly budgets, cash flow trends, and savings discipline rather than generic financial advice disconnected from their actual records.",
    approach:
      "Built a React, TypeScript, and Tailwind CSS frontend backed by FastAPI, SQLAlchemy, Alembic, and PostgreSQL with per-user JWT account isolation, a deterministic 0–100 Financial Health Score model, and transaction-aware Google Gemini integration.",
    capabilities: [
      "Per-user JWT and bcrypt account isolation with automatic monthly budget setup",
      "Continuous 0–100 Financial Health Score combining savings, budget discipline, and margin",
      "Multi-month cash flow analytics, category breakdowns, and UTF-8 CSV report exports",
      "Transaction-aware Google Gemini financial coach grounded in user financial records",
    ],
    significance:
      "Unifies deterministic financial health modelling, clean relational data isolation, and context-grounded AI coaching for student personal finance.",
    limitations:
      "AI coaching provides informational guidance based on user-entered records, not regulated financial advice.",
    tags: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Gemini AI"],
    image: "/projects/gradfund.jpg",
    imageAlt:
      "Minimalist dark evening study desk with hardcover academic books, leather notebook, financial calculator, and architectural lamp",
    href: "https://github.com/bhaski26/GradFund",
    liveUrl: "https://grad-fund-eight.vercel.app",
    external: true,
  },
  {
    id: "06",
    slug: "homiego",
    title: "HomieGo",
    subtitle: "Roommate Matching & Shared-Living SaaS Platform",
    featured: null,
    badge: null,
    category: "full-stack",
    client: "Independent Product",
    year: "2026",
    role: "Full-Stack Systems Engineer",
    summary:
      "An end-to-end full-stack platform for roommate discovery, transparent deterministic compatibility scoring across eight lifestyle categories, shared accommodation listings, real-time WebSocket messaging, and decimal-exact household expense splitting.",
    problem:
      "Finding compatible flatmates and running a shared apartment typically fragments across unorganized listings, lifestyle guesswork, and error-prone rent and utility spreadsheets.",
    approach:
      "Built a React and Vite frontend with a modular FastAPI, SQLAlchemy, and PostgreSQL backend featuring Argon2id password hashing, rotating HttpOnly refresh cookies, CSRF protection, authenticated WebSockets, and greedy settlement simplification.",
    capabilities: [
      "Explainable deterministic roommate compatibility scoring across eight lifestyle categories with dealbreaker alerts",
      "Real-time authenticated FastAPI WebSocket messaging with typing indicators and read receipts",
      "Shared accommodation marketplace, household roles, recurring chores, and bill reminders",
      "Decimal-exact shared expense splitting in minor currency units with greedy settlement simplification",
    ],
    significance:
      "Demonstrates production-minded full-stack architecture combining security controls, real-time communication, and exact financial ledger arithmetic.",
    limitations:
      "Cloud deployments require external SMTP/S3 credentials; settlements are recorded manually off-platform.",
    tags: ["React", "FastAPI", "WebSockets", "PostgreSQL", "Docker"],
    image: "/projects/homiego.jpg",
    imageAlt:
      "Contemporary dark concrete and glass residential apartment building illuminated warmly at dusk",
    href: "https://github.com/bhaski26/HomieGo",
    liveUrl: "https://homie-go.vercel.app",
    external: true,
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
  "Architected F1-RSAI, an independent Formula 1 race strategy simulation and decision-support platform combining tyre degradation modelling, conditional Monte Carlo simulation, and an interactive engineering studio.",
  "Developed TB-Sentry, a final-year B.Tech explainable deep learning capstone investigating DenseNet-121 classification and Grad-CAM spatial consistency on chest X-ray screening.",
  "Built and deployed full-stack engineering platforms including CodeGanak, GradFund, and HomieGo across React, TypeScript, FastAPI, PostgreSQL, and real-time WebSockets.",
  "Completed verified credentials across Generative AI Prompting, IBM Cloud Computing Fundamentals, Microsoft UX Design, and Google Agile Essentials.",
];

export const languages = ["Kannada", "English", "Hindi", "Telugu", "Tamil"];
