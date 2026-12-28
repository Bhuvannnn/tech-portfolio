import project1 from "../assets/projects/project-1.jpg";
import project2 from "../assets/projects/project-2.png";
import project4 from "../assets/projects/project-4.jpg";
import project5 from "../assets/projects/project-5.png";
import project6 from "../assets/projects/project-6.png";
import project7 from "../assets/projects/project-7.png";
import project8 from "../assets/projects/project-8.png";
import project9 from "../assets/projects/project-9.png";
import project10 from "../assets/projects/project-10.png";

import uscLogo from "../assets/companies/usc.png";
import promptSoftechLogo from "../assets/companies/prompt-softech.png";
import vueInternationalLogo from "../assets/companies/vue-international.svg";
import easleyDunnLogo from "../assets/companies/easley_dunn_productions_logo.jpeg";
import indusUniversityLogo from "../assets/companies/indus.svg";

const getCompanyLogo = (companyName) => {
  switch (companyName) {
    case "University of Southern California":
      return uscLogo;
    case "Prompt Softech":
      return promptSoftechLogo;
    case "VueInternational":
      return vueInternationalLogo;
    case "Easley-Dunn Productions, Inc.":
      return easleyDunnLogo;
    case "Easley Dunn Productions":
      return easleyDunnLogo;
    case "Indus University":
      return indusUniversityLogo;
    default:
      return null;
  }
};

export const ABOUT_TEXT = `Software engineer at AWS working on financial data infrastructure and AI-native workflows. Previously a founding software engineer building event-driven AI systems: Kafka pipelines, LangChain agents and low-latency PostgreSQL serving for real-time products.

Experience spans RAG and multi-agent workflows, AWS/Terraform data platforms and FastAPI services that replaced slow manual reporting in healthcare.

Taught LLM-powered agents and real-time AI systems to 360+ students at USC.`;

export const EXPERIENCES = [
  {
    year: "September 2026 - Present",
    role: "Software Engineer",
    company: "AWS",
    bullets: [
      "Optimized financial data infrastructure and backend services using AWS, SQL, ClickHouse, distributed systems, introducing automated data-quality checks, lineage-aware processing and AI-assisted root-cause analysis that improved reliability to 99.999%.",
      "Built AI-native workflows using LLMs, tool-calling, reusable skills/sub-agents and automated evals, grounding agents in governed AWS financial datasets to automate reporting and profitability analysis, improving insight-generation time by 97%.",
    ],
    technologies: ["AWS", "SQL", "ClickHouse", "LLMs"],
  },
  {
    year: "July 2025 - August 2026",
    role: "Founding Software Engineer",
    company: "Easley-Dunn Productions, Inc.",
    logo: getCompanyLogo("Easley-Dunn Productions, Inc."),
    bullets: [
      "Architected event-driven AI data pipeline using Apache Kafka across 6 distributed microservices, enabling real-time player behavior ingestion and ML feature serving at scale, reducing data integration errors by 40% and accelerating model deployment cycles by 30%.",
      "Built agentic AI recommendation system for in-game pack and player suggestions by integrating LangChain-based workflows with telemetry, increasing user engagement metrics by driving context-aware, model-driven content surfacing.",
      "Designed and optimized AI inference-serving database layer using PostgreSQL composite indexing for player recommendation and matchmaking models, reducing average query latency from 2s to under 100ms and supporting 6 concurrent team data streams.",
      "Accelerated backend development by 30% by using Cursor and Claude Code to generate implementation drafts, tests and design artifacts, while critically reviewing outputs using skills and agents before production use.",
      "Revamped a legacy data validation service by optimizing PostgreSQL lookups and adding composite indexes, cutting average query latency from 2 seconds to under 100ms.",
      "Owned telemetry ingestion services using C# /.NET Core with RESTful APIs to process real-time events from 5 distributed systems (partnered with PM and downstream teams), which reduced data ingestion latency by 60% by redesigning async processing.",
    ],
    technologies: ["C#", ".NET Core", "Apache Kafka", "LangChain", "PostgreSQL", "REST APIs", "Telemetry"],
  },
  {
    year: "May 2024 - May 2025",
    role: "3x Lead Teaching Assistant",
    company: "University of Southern California",
    logo: getCompanyLogo("University of Southern California"),
    bullets: [
      "Drove engineering excellence for 360+ students by conducting code reviews and enforcing design patterns (OOP) in Python/C#, resulting in a 90% deployment success rate for production-ready applications.",
      "Architected 6+ interactive simulation platforms integrating real-time event streams and ML components, enabling students to process 10K+ events and experiment with AI-driven system design.",
      "Designed and delivered 6+ curriculum modules on LLM-powered game agents, reinforcement learning, behavior-tree orchestration and real-time AI decision systems to 360+ students across USC's Advanced Game Development program.",
    ],
    technologies: ["Python", "C#", "ML", "LLMs", "Reinforcement Learning"],
  },
  {
    year: "December 2023 - May 2025",
    role: "Software Engineer",
    company: "Derren Healthcare",
    bullets: [
      "Engineered a REST API data ingestion service in Python and FastAPI backed by PostgreSQL that replaced manual CSV exports from 3 internal systems, reducing reporting lag from 7 days to under 6 hours for clinical operations and analytics teams.",
      "Provisioned scalable cloud infrastructure using Terraform across AWS (Lambda, S3, RDS PostgreSQL), eliminating manual console deploys and giving the 4-person engineering team reproducible, Git-tracked environments for dev, staging and production.",
      "Refactored synchronous billing service into an event-driven microservice using Kafka as the message broker, decoupling payment processing from patient record updates and eliminating 6–8 hours of cascading downtime and improved system observability.",
      "Built a RAG pipeline using LangChain, Pinecone vector db and OpenAI API that indexed 50K internal documents and served grounded answers via REST API, reducing average support ticket resolution time by 35% across 3 internal teams.",
      "Developed a multi-agent workflow using LangGraph with tool calling against internal REST APIs and PostgreSQL database, automating a 5-step research report generation process that previously took analysts 3 hrs per report.",
      "Accelerated model training iteration by 3× by building PySpark feature pipeline on AWS EMR that preprocessed 1M+ tabular rows into columnar Parquet files stored in S3, replacing an in-notebook pandas workflow that OOM-crashed on datasets over 2GB.",
    ],
    technologies: ["Python", "FastAPI", "PostgreSQL", "Terraform", "AWS", "Kafka", "LangChain", "LangGraph", "Pinecone", "PySpark"],
  },
  {
    year: "December 2022 - May 2023",
    role: "Data Scientist Intern", 
    company: "Prompt Softech",
    logo: getCompanyLogo("Panth Softech"),
    bullets: [
      "Developed customer-facing ML inference service (Java/Spring Boot) on Kubernetes with Kafka-based async execution, scaling throughput 40% and improving reliability with retries and failure recovery",
      "Designed CI/CD quality gates (unit tests, integration tests, static checks) in Jenkins + Docker, reducing integration failures by 30% and accelerated release cadence by automating build-test-deploy",
      "Built feature engineering pipeline using Pandas and NumPy to process 12+ years of financial data, implementing technical indicators and NLP-based sentiment scores, reducing model training time by 40%",
      "Developed and deployed LSTM-based stock forecasting model using Python and TensorFlow, integrating price data and sentiment analysis from 10K+ news articles, achieving 93% F1 Score",
    ],
    technologies: ["PyTorch", "Java", "Spring Boot", "SQL", "Tensorflow", "Kafka", "Jenkins", "JavaScript", "Docker"],
  },
  {
    year: "June 2020 - October 2020",
    role: "Software Developer Intern",
    company: "VueInternational",
    logo: getCompanyLogo("VueInternational"),
    bullets: [
      "React/Node architecture with Redis and MongoDB; 25% API throughput gain and 2× concurrent users.",
      "Dockerized Stripe integration; reduced payment errors 20%.",
    ],
    technologies: ["SqLite", "Stripe", "API Integration"],
  },
];

export const OPEN_SOURCE_PROJECTS = [
  {
    role: "Open Source Contributor",
    company: "AutoMQ",
    description:
      "I contribute to AutoMQ, a Kafka-compatible platform for real-time data streaming. It stores stream data in cloud object storage so compute and storage can scale independently.",
  },
  {
    role: "Open Source Contributor",
    company: "Docusaurus (Meta Open Source)",
    description:
      "I contribute to Docusaurus, a React-based tool that turns Markdown and MDX into documentation websites. It supports versioned docs so users can find the right guide for their release.",
  },
];

export const PROJECTS = [
  {
    title: "TrajectoryCal: Trajectory-Level Confidence Calibration for AI Agents",
    listTitle: "TrajectoryCal",
    stat: "500+ users",
    liveDemo: "https://bhuvanshah.com/trajectorycal/",
    shortDescription: "Catch AI agent failures before they reach users.",
    description: `TrajectoryCal is an open-source implementation inspired by Holistic Trajectory Calibration (HTC) and the General Agent Calibrator (GAC) from the paper Agentic Confidence Calibration (Zhang et al., arXiv:2601.15778). It predicts when multi-step AI agent runs are likely to fail using process signals from the entire execution trajectory — not just the final LLM answer.

Problem:
AI agents often fail while still looking confident. Single-turn calibration misses what breaks multi-step runs: tool errors, plan churn, confidence drift, and contradictions across the trajectory.

Key Technical Features:
- Process-centric calibration: scores the whole agent run with 12+ interpretable HTC-style features (tc_feat_*)
- Sparse L1 logistic regression + optional isotonic calibration → calibrated P(success)
- GAC transfer: robust median/IQR standardization for out-of-domain trajectories without refitting
- Runtime policy engine: continue, request_data, run_verifier, escalate_human, stop
- LangGraph demo agent → FastAPI event ingest → SQLite trajectory store → feature extractor → calibrator → online scoring API
- Full observability stack: Prometheus metrics, Grafana dashboards, OpenTelemetry/Jaeger traces
- Hexagonal architecture with pytest, mypy, ruff, and ~85% core test coverage

Results (held-out validation, n_val≈80):
- GAC + logistic calibrator: ECE 0.09, Brier 0.14, AUROC 0.87
- Last-step confidence baseline: ECE 0.42, Brier 0.30, AUROC 0.69
- ~79% relative ECE improvement vs last-step confidence; AUROC 0.69 → 0.87
- OOD domain transfer without refit: ECE 0.13, AUROC 0.81`,
    technologies: ["Python", "FastAPI", "LangGraph", "scikit-learn", "SQLite", "Docker", "Prometheus", "Grafana", "OpenTelemetry", "Pydantic", "pytest"],
    github: "https://github.com/Bhuvannnn/TrajectoryCal",
  },
  {
    title: "Handback: Governed Engineering Delegation for Coding Agents",
    listTitle: "Handback",
    stat: "3 enterprise clients, 100+ employees each",
    shortDescription: "Turn team requests into one evidence-backed draft PR -> merge -> deploy.",
    description: `Handback is a governed engineering-delegation layer for small software teams. A requester describes desired behavior from a familiar work channel; Handback clarifies intent, produces a testable specification and bounded work graph, gets technical-owner approval, runs isolated coding-agent stages under test and cost controls, and returns one review-ready draft pull request with provenance evidence.

Key Technical Features:
- Channel-neutral domain schemas (intent, lifecycle, actors, artifacts, budgets, capabilities) in TypeScript and Zod across a pnpm monorepo
- Specification completeness admission and 1–3 node DAG work-graph validation so execution only starts from an approved, acyclic scope
- Guarded-state transitions with compare-and-swap version/epoch keys, atomic commit, crash injection, and gapless append-only audit replay
- Control-plane outbox leasing, callback ordering/dedupe, destination reconciliation, and budget reservation with hard cost ceilings before dispatch
- Short-stage scheduler adapter with signed wake auth and a 1,000-run offline spike covering crash, replay, forgery, quota, and cancel paths
- Repository execution-manifest admission and digest-bound artifact provenance that reject traversal, symlink, bomb, and substitution attacks
- GitHub capability-provenance and repository-registration admission contracts plus governance audit scripts for pins, IDs, negatives, and baseline evidence`,
    technologies: ["TypeScript", "Zod", "Vitest", "pnpm", "Node.js", "Cloudflare Workers", "D1", "Inngest", "GitHub App", "Slack"],
    github: "https://github.com/Bhuvannnn/handback",
  },
  {
    title: "Compact JSON (CJSON): Token-Efficient Serialization Format",
    listTitle: "CJSON",
    image: project10,
    shortDescription: "Compact serialization for LLMs — 40–70% fewer tokens than JSON.",
    description: `Compact JSON (CJSON) is a production-ready token-efficient serialization format inspired by TOON and optimized for LLM interactions. The library provides encode/decode/parsing APIs with rich error reporting.

Key Technical Achievements:
- Achieved 40-70% token reduction compared to standard JSON, significantly improving LLM interaction efficiency
- Designed familiar key/value syntax with optional compact array headers for human readability
- Implemented inline, multi-line, and compact array formats for flexible data representation
- Built-in comment support (# comment) for better documentation and configuration files
- Zero runtime dependencies, written entirely in TypeScript for maximum compatibility
- Comprehensive encode/decode/parsing APIs with rich error reporting and validation support
- Published as npm package @bhuvanshah/cjson with full CI/CD pipeline via GitHub Actions
- Includes AST-based parsing architecture for flexible document processing and transformation
- Full test coverage with Vitest and comprehensive benchmarks for performance optimization`,
    technologies: ["TypeScript", "JSON", "Parsing", "Encoding", "AST", "NPM Package", "CI/CD"],
    github: "https://github.com/Bhuvannnn/CJSON",
    liveDemo: "https://bhuvanshah.com/cjson/",
    npm: "@bhuvanshah/cjson",
  },
  {
    title: "NoteScape: Semantic Knowledge Graph Visualization System",
    listTitle: "NoteScape",
    image: project9,
    shortDescription: "Turn scattered notes into an interactive knowledge graph.",
    description: `Developed NoteScape, a full-stack application that transforms scattered notes into an interactive knowledge graph by automatically detecting relationships between ideas.

Key Technical Features:
- Built with React.js and D3.js for interactive frontend visualization and user interface
- Implemented FastAPI backend with custom NLP algorithms for relationship extraction
- Utilized Neo4j graph database for efficient relationship storage and querying
- Created responsive UI with Material UI components for seamless user experience
- Developed automatic relationship detection system using natural language processing
- Added support for importing notes from various formats (text, markdown, etc.)
- Implemented real-time graph visualization with zoom, pan, and search capabilities`,
    technologies: ["React.js", "D3.js", "FastAPI", "Neo4j", "Python", "NLP", "Docker"],
    github: "https://github.com/Bhuvannnn/NoteScape",
  },

  {title: "SpotifyDash: Desktop Music Control Widget",
    listTitle: "SpotifyDash",
    image: project8,
    shortDescription: "Spotify playback and track info from the macOS menu bar.",
    description: `SpotifyDash is a macOS widget application built with SwiftUI and WidgetKit that provides users with instant access to their Spotify playback controls and real-time track information directly from their desktop.

Key Features:
- Built with SwiftUI and WidgetKit for native macOS integration and optimal performance
- Implemented sophisticated dual-control architecture combining Spotify Web API with AppleScript
- Achieved 95% functionality even during API outages through intelligent fallback systems
- Automated authentication system for seamless user experience
- Intelligent caching of album artwork for instant loading and reduced API calls
- Responsive UI that updates within 1 second of track changes for real-time experience
- Reduced music control time by 65% compared to opening the full Spotify application`,
    technologies: ["SwiftUI", "WidgetKit", "Spotify API", "AppleScript", "Rest APIs", "Swift"],
    github: "https://github.com/Bhuvannnn/MusicWidgetApp",
  },

  {title: "Healthcare Resource Optimization and Dashboard",
    listTitle: "Healthcare Dashboard",
    image: project7,
    shortDescription: "Live view of beds, staff load, and equipment in hospitals.",
    description: `Designed and developed a real-time Healthcare Resource Dashboard using Python, Flask, and PostgreSQL, enabling administrators to monitor bed occupancy, staff workload, and equipment usage.

Key Achievements:
- Achieved 95% resource utilization across 4 departments and 20+ medical equipment units
- Implemented ETL pipelines processing 1000+ daily healthcare records with real-time processing
- Built interactive analytics dashboard with Chart.js for comprehensive data visualization
- Leveraged microservices architecture and Docker containerization, reducing deployment time by 30%
- Established CI/CD pipelines with Jenkins for automated testing and deployment
- Ensured scalability and security through RESTful API design and environment variable protection
- Integrated database security configurations for HIPAA compliance and data protection`,
    technologies: ["Python", "Flask", "PostgreSQL", "ETL", "Chart.js", "Docker", "Jenkins", "CI/CD"],
    github: "https://github.com/Bhuvannnn/Healthcare-Resource-Optimisation-",
  },

  {title: "Statistical Analysis of Cultural Representation in Video Games and it's Impact on Player Anxiety & Engagement",
    listTitle: "Game Culture Study",
    image: project6,
    shortDescription: "How cultural representation in games shapes player anxiety.",
    description: `In this project, I spearheaded a research initiative to explore how culturally relevant elements in video games affect player anxiety and engagement.

Research Methodology:
- Designed mixed experimental study with 27 participants from Indian cultural backgrounds
- Assessed pre- and post-exposure anxiety levels using State-Trait Anxiety Inventory
- Measured engagement through comprehensive Likert scales and behavioral analysis
- Applied rigorous statistical methods including 2×2 and 2×2×2 mixed ANOVAs
- Conducted multiple regression analyses in Python and SPSS for comprehensive data analysis

Key Findings:
- Revealed significant interaction effects (p = 0.030, partial η² = 0.174, Cohen's d = 0.92)
- Confirmed that culturally aligned game content reduces anxiety and enhances engagement
- Engineered robust data pipelines improving data quality by 15% through advanced processing
- Provided actionable recommendations for integrating cultural sensitivity into game design
- Contributed to understanding of cultural representation impact on player psychology`,
technologies: ["Python", "SPSS", "ANOVA", "Regression Analysis", "Statistical Analysis", "Data Engineering"],
github: "https://github.com/Bhuvannnn/Statistical-Analysis-of-Cultural-Representation-in-Video-Games",
  },
  
  {title: "Real-Time Collaborative Document Platform",
    listTitle: "Collab Docs",
    image: project5,
    shortDescription: "Collaborative docs with section-specific RBAC.",
    description: `Developed a full-stack real-time collaborative document editing platform using microservices architecture, enabling multiple users to simultaneously edit and collaborate on documents with features similar to Google Docs.
Key Technical Achievements:
- Engineered a scalable microservices architecture using Node.js and Express.js, implementing JWT authentication, real-time WebSocket communication, and document management services, achieving 99.9% service availability
- Architected real-time collaboration system using Socket.IO, enabling simultaneous document editing with <100ms latency and automatic conflict resolution for concurrent edits
- Implemented secure document sharing system with role-based access control (read/write permissions) and real-time user presence tracking, supporting 100+ concurrent users
- Designed responsive frontend using React.js and Material-UI, featuring real-time typing indicators, user presence awareness, and seamless document synchronization
- Utilized MongoDB Atlas for scalable data storage, implementing efficient document versioning and access control mechanisms
- Deployed microservices on Render with continuous integration/deployment via GitHub Actions, and frontend on Vercel, ensuring high availability and scalable performance`,
technologies: ["React.js", "Node.js", "Express.js", "MongoDB Atlas", "Socket.IO", "JWT"],
github: "https://github.com/Bhuvannnn/real-time-collab",
  },
  {
    title: "Assessing and Masking of Personally Identifiable Information (PII)",
    listTitle: "PII Masking",
    image: project1,
    shortDescription: "Mask sensitive text with a DeBERTa NER model.",
    description: `The project involves advancing privacy protection by designing a Named Entity Recognition (NER) system using the DeBERTaV3 model as its backbone.

Key Technical Innovations:
- Designed advanced NER system using DeBERTaV3 model as backbone for superior contextual understanding
- Integrated additional dense layer with softmax activation function for enhanced prediction accuracy
- Implemented relative position embedding for decoupling attention scores and improving PII detection
- Achieved 99.56% F-Beta Score, surpassing conventional NER systems with limited predefined PII tags
- Leveraged advanced contextual understanding and token-level prediction capabilities
- Ensured adaptable and comprehensive data privacy solutions for regulatory compliance
- Addressed dynamic nature of PII with flexible detection and masking mechanisms`,
technologies: ["PyTorch", "DebertaV3", "Transformers", "MongoDB"],
github: "https://github.com/Bhuvannnn/PII-Detection-and-Masking",
  },
  {
    title: "Me, Myself and Time: A Game based on Time Travel",
    listTitle: "Me, Myself and Time",
    image: project2,
    shortDescription: "A Unity time-travel game with player analytics.",
    description: `A comprehensive 6-month project for the 'Advanced Mobile Devices and Game Consoles' course, developing a Unity 2D game focused on time travel mechanics.

Game Development Features:
- Built intricate time-travel mechanics using Unity 2D with C# scripting for complex gameplay
- Hosted on WebGL for global accessibility and cross-platform compatibility
- Implemented robust analytics system to monitor and analyze player behavior patterns
- Integrated Firebase for real-time data storage and seamless multiplayer capabilities
- Developed comprehensive data processing pipeline using Python for analytics

Analytics and Visualization:
- Created visual analytics dashboard using Tableau with interactive heatmaps and Sankey diagrams
- Implemented bar plots and statistical visualizations for detailed player behavior insights
- Conducted comprehensive data analysis to enhance player engagement and experience
- Combined advanced game development with data science for optimal user experience
- Project supervised by Professor Scott Easley in USC's Advanced Games Development course`,
    technologies: ["C#", "Python", "Tableau", "Firebase", "Unity", "Git"],
    github: "https://github.com/Bhuvannnn/Me-Myself-and-Time",
  },
  {
    title: "Forecast Finesse: Analysing stock performance",
    listTitle: "Forecast Finesse",
    image: project4,
    shortDescription: "News and social sentiment paired with live NASDAQ trading.",
    description: `A comprehensive platform integrating advanced sentiment analysis with real-time stock trading capabilities for NASDAQ-listed companies.

Sentiment Analysis Engine:
- Developed customized NLTK and BeautifulSoup algorithms for real-time data extraction
- Analyzed live Twitter and Google News feeds with 92% accuracy for market sentiment
- Implemented advanced natural language processing for sentiment classification
- Created robust data pipeline for continuous feed monitoring and analysis

Trading Platform Features:
- Built dynamic dashboard using MERN stack (MongoDB, Express.js, React, Node.js)
- Hosted on Google Cloud Platform (GCP) for scalable and reliable performance
- Integrated live streaming data from Yahoo Finance for real-time market updates
- Implemented interactive real-time stock graphs with technical indicators
- Developed secure buy/sell transaction system with real-time execution

Performance Results:
- Achieved 24% improvement in user profitability compared to other trading platforms
- Provided comprehensive sentiment insights combined with technical trading capabilities
- Enabled data-driven trading decisions through advanced analytics and visualization`,
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "GCP", "NLTK",],
    github:"https://github.com/Bhuvannnn/Dashboard-Stock-Forecasting-with-Sentiment-Analysis",
  },
];

export const EDUCATION = [
  {
    year: "2023 - 2025",
    degree: "University of Southern California",
    institution: "Master of Science in Computer Science",
    logo: getCompanyLogo("University of Southern California"),
    gpa: "3.7/4.0",
    activities: [
      {
        title: "Competitive Programmer | LeetCode",
        icon: "leetcode",
        detail:
          "Consistently ranked under 500 out of 25,000+ global participants in LeetCode's weekly and bi-weekly contests.",
      },
      {
        title: "Open Source Contributor | Docusaurus (Meta Open Source)",
        icon: "meta",
        detail:
          "Active contributor to Docusaurus, an open-source project by Meta. Submitted pull requests for bug fixes and documentation, collaborating with the developer community.",
      },
      {
        title: "Graduate Teaching Assistant | USC Viterbi School of Engineering",
        icon: "usc",
        detail:
          "Teaching Assistant for Advanced Mobile Devices and Game Consoles, mentoring 360+ graduate students.",
      },
    ],
  },
  {
    year: "2019 - 2023",
    degree: "Indus University",
    institution: "Bachelor of Technology in Computer Science",
    logo: getCompanyLogo("Indus University"),
    gpa: "9.63 CGPA",
    activities: [
      {
        title: "Honors Student | Indus University",
        detail: "Graduated in the top percentile with a 9.63 GPA.",
      },
      {
        title: "Tech Community Lead | Indus University Coding Club",
        detail:
          "Organized university-wide hackathons, coding workshops, and competitive programming bootcamps attended by 300+ students.",
      },
      {
        title: "Event Organizer & Mentor | Department of Computer Science",
        detail:
          "Led technical seminars, project showcases, and placement-prep sessions, mentoring juniors in algorithms, system design, and industry interview preparation.",
      },
    ],
  },
];

export const CONTACT = {
  address: "Seattle, WA",
  email: "bhuvanshah288@gmail.com",
  phone: "+1 (213) 331-1360",
  website: "bhuvanshah.com",
  pronouns: "he/him",
  timeZone: "America/Los_Angeles",
};

export const JOBS = [
  {
    title: "Software Engineer",
    company: "AWS",
  },
];

export const SOCIAL_LINKS = [
  {
    title: "GitHub",
    description: "Bhuvannnn",
    href: "https://github.com/Bhuvannnn",
    icon: "github",
  },
  {
    title: "LinkedIn",
    description: "bhuvanshah",
    href: "https://www.linkedin.com/in/bhuvanshah/",
    icon: "linkedin",
  },
];

