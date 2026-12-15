export const resumeData = {
    name: 'Prathamesh Surendra Fuke',
    role: 'Full Stack Developer Intern at VenXR | AI/ML Engineer',
    // Built from this file by scripts/resume.mjs on every push (see .github/workflows/resume.yml).
    resumeLink: '/resume.pdf',
    cvLink: '/cv.pdf',

    personal: {
        email: 'prathameshfuke@icloud.com',
        phone: '+91-7249371213',
        location: 'Kothrud, Pune, Maharashtra 411038',
        links: {
            linkedin: 'https://linkedin.com/in/prathamesh-fuke-094642282',
            github: 'https://github.com/prathameshfuke',
            codeforces: 'https://codeforces.com/profile/shuracodes',
            portfolio: 'https://prathameshfukeresume.netlify.app',
            gcp: 'https://www.skills.google/public_profiles/51593f1b-e3d7-4e4d-bdea-9322678914bd'
        },
        oneLiner: 'Building production AI systems, from agentic workflows and RAG pipelines to fine-tuned LLMs and applied ML research.',
        bio: 'Final-year B.E. student in Electronics and Telecommunication Engineering (Honours in Data Science) at MMCOE Pune. Full Stack Developer Intern at VenXR. Previously shipped a hybrid RAG pipeline that cut government document review by 95%, filed a patent on IoT healthcare hardware, and built graph-based fraud detection systems.'
    },

    experience: [
        {
            company: 'VenXR',
            role: 'Full Stack Developer Intern',
            duration: 'Sep 2026 - Present',
            location: 'Pune',
            description: 'Building AdsGPT, an AI-first workspace to create, govern and analyze ad campaigns across Meta Ads, Google Ads, Amazon Ads and DV360.',
            achievements: [
                'Built a usage analytics platform: a read-only Python and PostgreSQL service with daily caching that computes 20+ metrics (active users, retention cohorts, feature adoption, churn-risk and customer-value scores), with a responsive React and TypeScript admin dashboard. Shipped with a CI workflow and about 195 automated tests, each metric verified against independent queries.',
                'Building governance features for the AI ad-management assistant: campaign group rules, threshold and period-comparison alerts, overspend protection and confirmed campaign actions, on a common adapter for Meta and Google Ads.',
                'Building automated quality control: upload a rulebook (PDF, DOCX, XLSX, CSV), parse it into rules and evaluate campaigns as Pass, Fail or N/A with explanations, through cancellable background jobs with progress tracking and Excel reports.'
            ],
            skills: ['Python', 'Django', 'React', 'TypeScript', 'PostgreSQL', 'Claude Code', 'CI/CD'],
            active: true
        },
        {
            company: 'AIGenity (formerly Datasmith AI)',
            role: 'Generative AI Engineer Intern',
            duration: 'Feb 2026 - Aug 2026',
            location: 'Hybrid, Pune',
            description: 'Architected production RAG systems for government tender document processing. The company was called Datasmith AI during the internship and has since rebranded to AIGenity.',
            achievements: [
                'Reduced government tender document review time by over 95% (4+ hours to under 3 minutes per document) by architecting a production hybrid RAG pipeline combining BM25 and FAISS via LangChain with GGUF-quantized LLaMA and Mistral at zero GPU infrastructure cost.',
                'Achieved 85 to 90% structured extraction accuracy across 50+ complex PDF types by designing a dedicated table extraction stage evaluated end to end with RAGAS (semantic similarity, answer relevance, factual correctness).',
                'Engineered multi-turn stateful LangGraph agentic workflows with tool-calling, persistent memory and structured JSON output, served through a FastAPI backend with PostgreSQL storage and Redis caching.'
            ],
            skills: ['LangChain', 'LangGraph', 'FAISS', 'BM25', 'LLaMA', 'Mistral', 'GGUF', 'FastAPI', 'RAGAS', 'PostgreSQL', 'Redis']
        },
        {
            company: 'Kombai',
            companyLocation: 'San Francisco, CA',
            role: 'Developer Advocate, Research and Evaluation',
            duration: 'Jan 2026 - Feb 2026',
            location: 'Remote',
            description: 'Evaluated an AI-to-frontend code generation agent for reliability and accuracy.',
            achievements: [
                'Identified and documented 3 major failure categories (hallucinations, layout drift, CSS misattribution) across 100+ test cases by building adversarial prompt suites against an AI-to-frontend code generation agent.',
                'Produced structured root-cause taxonomy reports that informed pipeline improvements.'
            ],
            skills: ['Prompt Engineering', 'LLM Evaluation', 'Frontend Systems']
        },
        {
            company: 'Infosys Springboard',
            role: 'AI/ML Intern',
            duration: 'Oct 2025 - Dec 2025',
            location: 'Remote',
            description: 'Led a team of 5 on applied ML research. Built ScoreSight, an EPL match and season outcome predictor.',
            achievements: [
                'Led a team of 5 on applied ML research and built ScoreSight, an EPL match and season outcome predictor, with 54 leakage-safe features, strict temporal train-test splits and a LightGBM and XGBoost ensemble. Result: 97.2% accuracy for league winner classification and R-squared of 0.977 for score regression.',
                'Reduced preprocessing code by 70% across 10 MLflow-tracked experiments by designing reusable Scikit-learn pipelines with ColumnTransformer.',
                'Applied SHAP for post-hoc interpretability in publication-ready visuals for senior researchers.',
                'Completed 15 AI/ML certifications (90% on the AI Primer test).'
            ],
            skills: ['Python', 'Scikit-learn', 'LightGBM', 'XGBoost', 'SHAP', 'Optuna', 'MLflow', 'Pandas']
        },
        {
            company: 'Multiverz',
            role: 'Agentic AI Intern',
            duration: 'Nov 2025 - Dec 2025',
            location: 'Remote',
            description: 'Designed a multi-agent enterprise advisory platform for a Sri Lankan listed company.',
            achievements: [
                'Delivered board-ready strategic insights in under 30 minutes by designing AgentBoard, a 4-agent enterprise advisory platform (Growth, Strategy and Ops, ESG, M&A) for a Sri Lankan listed company, orchestrated with LangGraph and CrewAI over a hybrid RAG layer combining a vector database and a knowledge graph.'
            ],
            skills: ['LangGraph', 'CrewAI', 'Vector DB', 'Knowledge Graph', 'Python']
        },
        {
            company: 'Nelviq',
            role: 'Forward Deployed Engineer',
            duration: 'Aug 2025 - Sep 2026',
            location: 'Pune',
            description: 'Built AgeWell (eldercare IoT health monitoring) and SAHA (agentic meeting intelligence). Patent filed with the Government of India.',
            achievements: [
                'AgeWell: eldercare IoT health monitoring platform. React + Vite frontend, Flask backend, Supabase (PostgreSQL), Groq and Gemini APIs for the LLM health assistant.',
                'Real-time monitoring of SpO2, heart rate, temperature and blood pressure via ESP32 sensors over MQTT. Kalman filter sensor fusion cut sensor noise by 40%, with false caregiver alerts under 2% in production.',
                'Prescription OCR at 95% accuracy, multi-channel emergency alerting (WhatsApp and push), caregiver-elder linking through 6-character codes, and medication dispensing hardware integration.',
                'Government of India patent filed: App. No. 202621035936.',
                'Top 300 of 3,000+ applicants at VibeCon 2026. Produced the MMRPS seed funding proposal and NDA.',
                'SAHA: agentic meeting intelligence platform with multi-GPU inference, multilingual ASR, speaker diarisation, and semantic search.'
            ],
            skills: ['React', 'Vite', 'Flask', 'Supabase', 'ESP32', 'MQTT', 'Groq', 'Gemini', 'PyTorch']
        },
        {
            company: 'IUCAA',
            role: 'Research Intern',
            duration: 'May 2019',
            location: 'Pune',
            description: 'School Students Summer Programme at the Inter-University Centre for Astronomy and Astrophysics.',
            achievements: [
                'Studied Mars retrograde motion and its gravitational effects, developed IoT-based instrumentation, and worked with senior researchers on computational data analysis.'
            ],
            skills: ['Physics', 'IoT', 'Computational Analysis']
        }
    ],

    projects: [
        {
            title: 'Smriti',
            logo: '/logos/smriti.png',
            subtitle: 'Offline-First Companion for Dementia Care',
            tags: ['AI/ML', 'Web Dev'],
            description: 'Offline-first progressive web app for elderly dementia patients and their caregivers in North Eastern India (Smart India Hackathon problem SIH26003).',
            details: [
                '"Ask Smriti" companion grounded in each patient\'s Memory Bank, running on Groq with an OpenRouter fallback.',
                '15 cognitive games, 7 languages with Bhashini speech, Web Push reminders and encrypted backup.',
                'Works offline first, so it stays usable on unreliable rural connections.',
                'Built with AI-driven development: I directed product and architecture.'
            ],
            tech: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Groq', 'Bhashini', 'PWA'],
            metrics: { games: 15, languages: 7 },
            github: 'https://github.com/prathameshfuke/smriti',
            demo: 'https://smritimemory.vercel.app',
            year: '2026'
        },
        {
            title: 'nuace-db',
            logo: '/logos/nuace-db.svg',
            subtitle: 'Version Control for the Reasoning Behind AI-Written Code',
            tags: ['AI/ML', 'Open Source'],
            description: 'git blame tells you who changed a line; git why tells you why. Records every edit an AI coding agent makes between commits, with the prompt and the agent\'s reasoning, inside the git repo. An open-source, local-first take on the idea behind Zed\'s DeltaDB, written in Rust.',
            details: [
                'Every edit is a delta with a permanent id, stored in a Loro CRDT document, so a line keeps its history as code moves and teammates\' histories merge without conflicts.',
                'git why <file>:<line> returns the prompt, the reasoning and the session behind any line.',
                'Visual timeline: lines coloured by the agent session that wrote them, file replay edit by edit, live refresh while an agent works.',
                'MCP server so agents check why code exists before changing it; sync through the normal git remote, no server.',
                '2 MB binary for macOS, Linux and Windows; desktop app of about 2.5 MB built with Tauri; one-line install.'
            ],
            tech: ['Rust', 'Loro CRDT', 'MCP', 'Tauri', 'Git', 'GitHub Actions'],
            metrics: { binary: '2 MB', platforms: 5 },
            github: 'https://github.com/prathameshfuke/nuace-db',
            demo: 'https://prathameshfuke.github.io/nuace-db/',
            year: '2026'
        },
        {
            title: 'ARGUS',
            logo: '/logos/argus.svg',
            subtitle: 'Abuse-Ring Graph-based User Sentinel',
            tags: ['AI/ML', 'Web Dev'],
            description: 'Graph-based collusion detection and analyst triage platform for merchant fraud prevention. Fraud rings are invisible to rule-based engines because each account looks legitimate on its own.',
            details: [
                'IDF-weighted multigraph where accounts are vertices and shared identifiers are edges (device 1.0, payment token 0.9, IP 0.7, billing or shipping address 0.5).',
                'Louvain community detection (gamma 1.00) with a residual re-detection pass for tight sub-rings.',
                '6-factor composite collusion score: graph density 30%, refund rate 25%, promo usage 20%, transaction velocity 10%, young account fraction 10%, edge type diversity 5%.',
                'Threshold calibration: 0.50 gives 93.9% precision and 62.0% recall (31 rings, $1,325 review cost).',
                'Dataset: 50,000 synthetic accounts, 587 fraud ring accounts, 50 injected rings, 2,508,209 transactions, 39,269 edges.',
                'Analyst workstation: score cutoff slider, ranked triage queue, evidence dossier with 6-bar score decomposition, interactive network graph. 28 automated tests passing.'
            ],
            tech: ['Python', 'FastAPI', 'React 19', 'Cytoscape.js', 'NetworkX', 'Louvain', 'Docker'],
            metrics: { precision: '93.9%', recall: '62.0%', rings: 31 },
            github: 'https://github.com/prathameshfuke/argus',
            demo: 'https://argus-ten-topaz.vercel.app',
            year: '2026'
        },
        {
            title: 'AgeWell',
            logo: '/logos/agewell.svg',
            subtitle: 'AI-Powered Elderly Health Monitoring Platform',
            tags: ['AI/ML', 'Web Dev', 'IoT'],
            description: 'Real-time elderly health monitoring platform using ESP32 sensors for SpO2, heart rate, temperature and blood pressure. Government of India patent filed.',
            details: [
                'React + Vite frontend, Flask backend, Supabase (PostgreSQL), with an LLM health assistant on Groq and Gemini.',
                'Kalman filter sensor fusion cut sensor noise by 40%, with false caregiver alerts under 2% in production.',
                'Prescription OCR at 95% accuracy, multi-channel emergency alerting, caregiver-elder linking through 6-character codes.',
                'Patent App. No. 202621035936 (IoT-Enabled Automated Medicine Dispensing System).'
            ],
            tech: ['React', 'Vite', 'Flask', 'Supabase', 'ESP32', 'MQTT', 'Groq', 'Gemini'],
            metrics: { ocrAccuracy: '95%', noiseReduction: '40%', falseAlerts: '<2%' },
            github: 'https://github.com/prathameshfuke/agewell',
            demo: 'https://agewell-pi.vercel.app',
            patent: '202621035936',
            year: '2025'
        },
        {
            title: 'ScoreSight',
            logo: '/logos/scoresight.svg',
            logoFull: true,
            subtitle: 'EPL Match and Season Outcome Prediction',
            tags: ['AI/ML', 'Research'],
            description: 'End-to-end ML system predicting EPL match outcomes and season results. Built during the Infosys Springboard internship.',
            details: [
                '54 leakage-safe features with strict temporal train-test splits.',
                'LightGBM and XGBoost ensemble: 97.2% classification accuracy, R-squared 0.977 for score regression.',
                '10 MLflow-tracked experiments with reusable Scikit-learn pipelines.'
            ],
            tech: ['Python', 'LightGBM', 'XGBoost', 'Scikit-learn', 'Streamlit', 'MLflow'],
            metrics: { accuracy: '97.2%', rSquared: '0.977' },
            github: 'https://github.com/prathameshfuke/scoresight',
            demo: 'https://scoresight.streamlit.app',
            year: '2025'
        },
        {
            title: 'TenderExtractPro',
            logo: '/logos/tenderextractpro.svg',
            logoFull: true,
            subtitle: 'Production Hybrid RAG Pipeline',
            tags: ['AI/ML'],
            description: 'Hybrid retrieval pipeline for structured data extraction from government tender documents at zero infrastructure cost.',
            details: [
                'Hybrid retrieval: BM25 sparse + FAISS dense + dedicated table extraction.',
                '85 to 90% accuracy on 50+ government tender PDF types.',
                'GGUF-quantized LLaMA on CPU via FastAPI, structured JSON output with per-source citations.',
                'Built-in RAGAS evaluation (semantic similarity, answer relevance, factual correctness).'
            ],
            tech: ['Python', 'LangChain', 'BM25', 'FAISS', 'LLaMA', 'GGUF', 'FastAPI', 'RAGAS'],
            metrics: { accuracy: '85-90%', reviewTime: '<3 min' },
            github: 'https://github.com/prathameshfuke/TenderExtractPro',
            demo: null,
            year: '2026'
        },
        {
            title: 'L-EXEC',
            logo: '/logos/l-exec.svg',
            logoFull: true,
            subtitle: 'Execution-Aware Loss for Limit Order Book Prediction',
            tags: ['Research'],
            description: 'Custom PyTorch loss that penalises limit order book price predictions by real execution costs (spread, queue depth, fill probability). Preprint in preparation.',
            details: [
                'Sharpe 1.87 against a 1.24 CrossEntropy baseline and about +1.8% PnL (p < 0.001).',
                'Validated with Diebold-Mariano tests across 3 volatility regimes, with a full ablation over the 3 loss components.',
                'Trained on the FI-2010 benchmark with a DeepLOB backbone.'
            ],
            tech: ['PyTorch', 'DeepLOB', 'FI-2010', 'NumPy', 'SciPy'],
            metrics: { sharpe: '1.87', pnlImprovement: '+1.8%' },
            github: 'https://github.com/prathameshfuke/quantres',
            demo: null,
            year: '2026'
        },
        {
            title: 'ContextWeave',
            logo: '/logos/contextweave.png',
            subtitle: 'Persistent Agentic Memory Layer',
            tags: ['AI/ML', 'Open Source'],
            description: 'Local-first memory and knowledge graph for AI coding agents. Hybrid BM25 and vector search, cosine-similarity memory consolidation, 15 MCP tools, Claude Code integration.',
            details: [
                'SQLite (WAL mode), FTS5, sqlite-vec for hybrid search.',
                '15 tools via FastMCP server with Pre/PostToolUse hooks.',
                'Obsidian vault sync and D3.js force-directed knowledge graph viewer.'
            ],
            tech: ['Python', 'SQLite', 'FTS5', 'sqlite-vec', 'FastMCP', 'sentence-transformers'],
            metrics: { tools: 15 },
            github: 'https://github.com/prathameshfuke/contextweave',
            demo: null,
            year: '2026'
        },
        {
            title: 'nash',
            logo: '/logos/nash.svg',
            logoFull: true,
            subtitle: 'Competing Agents for Claude Code',
            tags: ['AI/ML', 'Open Source'],
            description: 'Claude Code plugin with 5 agent skills (decide, review, debug, test, loop) where parallel agents compete on the same problem and the best answer wins.',
            details: [
                'In development runs, 5 agents produced 5 distinct approaches where a single agent produced 1.',
                'The test skill raised mutation score from 38% to 100%.'
            ],
            tech: ['Claude Code', 'Agent Skills', 'Parallel Agents'],
            metrics: { skills: 5, mutationScore: '38% to 100%' },
            github: 'https://github.com/prathameshfuke/nash',
            demo: null,
            year: '2026'
        },
        {
            title: 'GyanBit',
            logo: '/logos/gyanbit.svg',
            logoFull: true,
            subtitle: 'DIY 8-Bit STEM Game Console',
            tags: ['Hackathon', 'IoT'],
            description: 'Complete software stack for a STEM game console aimed at students aged 12 to 17. A working game takes about 10 lines of code.',
            details: [
                'C HAL, PIO assembly display driver, JS interpreter in 264KB RAM, and a bit.* API.',
                'Judges Choice Special Award at HackSprint v7.0 (Toycathon 2026 category, 120+ teams).'
            ],
            tech: ['C', 'PIO Assembly', 'Raspberry Pi RP2040', 'JavaScript'],
            metrics: { award: 'Judges Choice Special Award' },
            github: null,
            demo: null,
            year: '2026'
        },
        {
            title: 'HealthSentinel',
            logo: '/logos/healthsentinel.svg',
            logoFull: true,
            subtitle: 'Medical NER and Outbreak Detection',
            tags: ['AI/ML', 'Hackathon'],
            description: 'SIH 2025 semi-finalist, 2nd of 120 teams in the internal round.',
            details: [
                'bert-base-uncased fine-tuned with LoRA adapters: 95% precision on medical NER.',
                '40% fewer trainable parameters, sub-500ms inference on Firebase Cloud Functions.',
                'React Native app with Firestore real-time sync.'
            ],
            tech: ['Python', 'BERT', 'LoRA/PEFT', 'HuggingFace', 'Firebase', 'React Native', 'TypeScript'],
            metrics: { precision: '95%', inferenceTime: '<500ms' },
            github: 'https://github.com/prathameshfuke/healthsentinel',
            demo: 'https://youtu.be/JUrta4EyUmA',
            year: '2025'
        },
        {
            title: 'AgentBoard',
            logo: '/logos/agentboard.svg',
            logoFull: true,
            subtitle: 'Multi-Agent Enterprise Advisory Platform',
            tags: ['AI/ML'],
            description: 'Built at Multiverz. 4-agent enterprise advisory system for a public listed company in Sri Lanka.',
            details: [
                'Growth, Strategy and Ops, ESG, and M&A agents orchestrated with LangGraph and CrewAI.',
                'Hybrid RAG over vector database and knowledge graph.',
                'Board-ready strategic insights in under 30 minutes.'
            ],
            tech: ['LangGraph', 'CrewAI', 'Vector DB', 'Knowledge Graph'],
            metrics: { responseTime: '<30 min' },
            github: null,
            demo: null,
            year: '2025'
        },
        {
            title: 'PrimeTrade',
            logo: '/logos/primetrade.svg',
            logoFull: true,
            subtitle: 'Crypto Behavioural Finance Analysis',
            tags: ['AI/ML'],
            description: 'NLP sentiment analysis linking the Bitcoin Fear and Greed Index to 10,000+ trader records.',
            details: [
                'Momentum and contrarian patterns found (p < 0.05).'
            ],
            tech: ['Python', 'NLP', 'Pandas'],
            metrics: {},
            github: 'https://github.com/prathameshfuke/primetrade',
            demo: null,
            year: '2024'
        }
    ],

    skills: {
        languages: ['Python', 'JavaScript'],
        ai_ml: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'XGBoost', 'LightGBM', 'HuggingFace Transformers', 'BERT', 'LoRA/PEFT', 'SHAP', 'Optuna', 'MLflow', 'YOLOv5'],
        agentic_tools: ['Claude Code', 'Codex', 'Cursor', 'Kiro'],
        agent_orchestration: ['Multi-agent orchestration', 'Parallel and competing agents', 'Claude Code subagents', 'Agent Skills and plugins', 'Hooks', 'MCP servers', 'LangGraph', 'CrewAI'],
        llms_agents: ['LangChain', 'LangGraph', 'CrewAI', 'FAISS', 'BM25', 'LLaMA', 'Mistral', 'GGUF quantization', 'RAG', 'RAGAS', 'MCP (FastMCP)', 'Prompt Engineering', 'NLP'],
        backend_db: ['FastAPI', 'Flask', 'REST APIs', 'SQL', 'PostgreSQL', 'Supabase', 'Firebase', 'Redis', 'SQLite', 'MongoDB basics'],
        frontend: ['React', 'React Native', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS', 'Framer Motion'],
        cloud_devops: ['GCP (47 badges)', 'Vertex AI', 'AWS basics', 'Docker', 'Git', 'GitHub', 'Linux', 'Vercel', 'Netlify'],
        embedded: ['Raspberry Pi RP2040', 'PIO Assembly', 'ESP32', 'MQTT']
    },

    education: {
        degree: {
            name: 'B.E. Electronics and Telecommunication Engineering (Honours in Data Science)',
            university: "Marathwada Mitra Mandal's College of Engineering (MMCOE), Pune",
            affiliation: 'Savitribai Phule Pune University',
            location: 'Pune, Maharashtra',
            year: '2023 - 2027',
            cgpa: '9.56',
            highlight: 'Academic Rank 1 for two consecutive years. Top 3 across all semesters.',
            semesters: [
                { sem: 'I', sgpa: '9.59' },
                { sem: 'II', sgpa: '9.50' },
                { sem: 'III', sgpa: '8.86' },
                { sem: 'IV', sgpa: '10.00' },
                { sem: 'V', sgpa: '9.43' },
                { sem: 'VI', sgpa: '10.00' }
            ]
        },
        secondary: [
            {
                name: 'Higher Secondary Certificate (PCM)',
                institution: 'Abasaheb Garware College, Pune',
                year: '2021 - 2023',
                score: '80%'
            },
            {
                name: 'Secondary School Certificate',
                institution: "Bharatiya Vidya Bhavan's Paranjpye Vidya Mandir",
                year: '2021',
                score: '92%'
            }
        ]
    },

    achievements: [
        { title: 'Amazon ML Summer School 2026 Trainee', description: 'Selected from 1,34,000+ applicants.', year: '2026' },
        { title: 'Academic Rank 1 at MMCOE', description: 'Two consecutive years.', year: '2023-2025' },
        { title: 'Patent Filed', description: 'IoT-Enabled Automated Medicine Dispensing System. App. No. 202621035936, Government of India.', year: '2026' },
        { title: 'Judges Choice Special Award, HackSprint v7.0', description: '120+ teams. Toycathon 2026 category.', year: '2026' },
        { title: 'ET India Hackathon Semi-finalist', description: 'Solo participant.', year: '2026' },
        { title: 'VibeCon 2026', description: 'Top 300 of 3,000+ applicants.', year: '2026' },
        { title: 'SIH 2025 Semi-finalist', description: '2nd of 120 teams, internal round.', year: '2025' },
        { title: 'Codeforces Specialist', description: 'Handle: shuracodes.', year: '2026' },
        { kind: 'certification', title: 'Anthropic: Introduction to Model Context Protocol', description: 'Verified credential.', year: '2026', verifyLink: 'https://verify.skilljar.com/c/65opg2ksk5qv' },
        { kind: 'certification', title: 'Anthropic: Model Context Protocol: Advanced Topics', description: 'Verified credential.', year: '2026', verifyLink: 'https://academy.claude.com/verify/a830d2f6543f1dc97cf510c8eb246174' },
        { kind: 'certification', title: 'Anthropic: AI Fluency Framework and Foundations', description: 'Verified credential.', year: '2026', verifyLink: 'https://verify.skilljar.com/c/9gf2un6427s6' },
        { kind: 'certification', title: 'Anthropic: Building Effective Human-Agent Teams', description: 'Verified credential (beta).', year: '2026', verifyLink: 'https://academy.claude.com/verify/dfc0a08aa56b61fcf32258c119835203' },
        { kind: 'certification', title: 'Anthropic: AI Fluency for Builders', description: 'Verified credential.', year: '2026', verifyLink: 'https://academy.claude.com/verify/a78aff1c18abffbfd7fe087ed523b2d3' },
        { kind: 'certification', title: 'Oracle Cloud AI Foundations (1Z0-1122-25)', description: 'Credential 102972266OCI25AICFA.', year: '2025' },
        { kind: 'certification', title: 'Google Cloud: 47 Skill Badges', description: 'Vertex AI, Kubernetes, BigQuery ML, and more.', year: '2025', verifyLink: 'https://www.skills.google/public_profiles/51593f1b-e3d7-4e4d-bdea-9322678914bd' },
        { kind: 'certification', title: 'Infosys Springboard AI/ML', description: '15 certifications.', year: '2025' }
    ],

    // Each pull request: status 'merged' or 'open'. Keep descriptions factual; link every PR.
    openSource: [
        {
            title: 'DIPY',
            subtitle: 'Diffusion MRI in Python',
            link: 'https://github.com/dipy/dipy',
            description: 'Documentation and tutorials for the diffusion MRI library. Both PRs merged and released in DIPY 1.12.0.',
            details: 'Shipped in DIPY 1.12.0.',
            prs: [
                { number: 3793, title: 'Add documentation for the PAM5 file format', url: 'https://github.com/dipy/dipy/pull/3793', status: 'merged' },
                { number: 3800, title: 'Tutorial for saving and loading QuickBundles clustering results', url: 'https://github.com/dipy/dipy/pull/3800', status: 'merged' }
            ]
        },
        {
            title: 'ChunkHound',
            subtitle: 'Local-first codebase search for AI agents',
            link: 'https://github.com/chunkhound/chunkhound',
            description: 'A storage fix in the DuckDB backend, a clearer error for a packaging trap, and clearer UI. All three PRs merged.',
            details: 'DuckDB, packaging, UI.',
            prs: [
                { number: 590, title: 'Count overflow blocks when measuring DuckDB fragmentation', url: 'https://github.com/chunkhound/chunkhound/pull/590', status: 'merged' },
                { number: 591, title: 'Hover tooltips for the site navigation icons', url: 'https://github.com/chunkhound/chunkhound/pull/591', status: 'merged' },
                { number: 600, title: 'Explain a source-tree stub that shadows the installed wheel', url: 'https://github.com/chunkhound/chunkhound/pull/600', status: 'merged' }
            ]
        },
        {
            title: 'Mesa',
            subtitle: 'Agent-based modeling in Python',
            link: 'https://github.com/mesa/mesa',
            description: 'Fixes in the core library and the examples repo: a Schelling model crash, pickling and deepcopy of models with meta-agents, and warehouse robot behaviour. All merged.',
            details: 'Bug fixes.',
            prs: [
                { number: 4286, title: 'Keep unhappy Schelling agents in place when the grid is full', url: 'https://github.com/mesa/mesa/pull/4286', status: 'merged' },
                { number: 4302, title: 'Make models with meta-agents picklable', url: 'https://github.com/mesa/mesa/pull/4302', status: 'merged' },
                { number: 4307, title: 'Make ContinuousState and Threshold handlers follow a deepcopy', url: 'https://github.com/mesa/mesa/pull/4307', status: 'merged' },
                { number: 511, title: 'Keep warehouse robots on the floor while driving', url: 'https://github.com/mesa/mesa-examples/pull/511', status: 'merged' },
                { number: 512, title: 'Drive warehouse robots to the loading dock before finishing a task', url: 'https://github.com/mesa/mesa-examples/pull/512', status: 'merged' }
            ]
        },
        {
            title: 'mpmath',
            subtitle: 'Arbitrary-precision arithmetic in Python',
            link: 'https://github.com/mpmath/mpmath',
            description: 'Correctness fixes in numeric edge cases: zeta zeros, poles of psi, reflected floor division and invalid complex strings. All four merged.',
            details: 'Numerics.',
            prs: [
                { number: 1263, title: 'Fix AttributeError converting invalid complex strings', url: 'https://github.com/mpmath/mpmath/pull/1263', status: 'merged' },
                { number: 1265, title: 'Add mpf.__rfloordiv__ and __rdivmod__', url: 'https://github.com/mpmath/mpmath/pull/1265', status: 'merged' },
                { number: 1271, title: 'Raise ValueError from psi() at poles for order m >= 1', url: 'https://github.com/mpmath/mpmath/pull/1271', status: 'merged' },
                { number: 1272, title: 'Fix nzeros() near zeta zeros at higher precision', url: 'https://github.com/mpmath/mpmath/pull/1272', status: 'merged' }
            ]
        },
        {
            title: 'PySPEDAS',
            subtitle: 'Space physics data analysis',
            link: 'https://github.com/spedas/pyspedas',
            description: 'Fixes to data cleaning: deflag with several flags and integer data, and NaN handling in smoothing. All three merged.',
            details: 'Data cleaning.',
            prs: [
                { number: 1599, title: 'Fix deflag with multiple flags and method=linear/repeat', url: 'https://github.com/spedas/pyspedas/pull/1599', status: 'merged' },
                { number: 1601, title: 'Fix deflag on integer data with method=linear or replace', url: 'https://github.com/spedas/pyspedas/pull/1601', status: 'merged' },
                { number: 1603, title: 'Fix NaN handling in smooth/tsmooth for numpy arrays', url: 'https://github.com/spedas/pyspedas/pull/1603', status: 'merged' }
            ]
        },
        {
            title: 'Stingray',
            subtitle: 'Time-series analysis for X-ray astronomy',
            link: 'https://github.com/StingraySoftware/stingray',
            description: 'Indexing and slicing fixes in Stingray, plus two I/O fixes in its HENDRICS command-line tools. All five merged.',
            details: 'Indexing, I/O.',
            prs: [
                { number: 1055, title: 'Clip out-of-range slice bounds in Lightcurve.__getitem__', url: 'https://github.com/StingraySoftware/stingray/pull/1055', status: 'merged' },
                { number: 1057, title: 'Handle negative and out-of-range integer indices in StingrayObject.__getitem__', url: 'https://github.com/StingraySoftware/stingray/pull/1057', status: 'merged' },
                { number: 1060, title: 'Fix fold_events failing with a single event', url: 'https://github.com/StingraySoftware/stingray/pull/1060', status: 'merged' },
                { number: 212, title: 'Read one-element arrays back from NetCDF files as arrays', url: 'https://github.com/StingraySoftware/HENDRICS/pull/212', status: 'merged' },
                { number: 214, title: 'Respect the start value and the length of np.arange in memmapped_arange', url: 'https://github.com/StingraySoftware/HENDRICS/pull/214', status: 'merged' }
            ]
        },
        {
            title: 'pvlib',
            subtitle: 'Solar energy modelling in Python',
            link: 'https://github.com/pvlib/pvlib-python',
            description: 'NaN and integer handling fixes in the clear-sky and shading models. Both merged.',
            details: 'Bug fixes.',
            prs: [
                { number: 2977, title: 'Return NaN from masking_angle_passias for NaN surface_tilt', url: 'https://github.com/pvlib/pvlib-python/pull/2977', status: 'merged' },
                { number: 2978, title: 'Fix clearsky.haurwitz for integer and NaN zenith', url: 'https://github.com/pvlib/pvlib-python/pull/2978', status: 'merged' }
            ]
        },
        {
            title: 'PlasmaPy',
            subtitle: 'Plasma physics in Python',
            link: 'https://github.com/PlasmaPy/PlasmaPy',
            description: 'A numerically stable kappa distribution normalisation and a copy fix for ParticleList. Both merged.',
            details: 'Numerics.',
            prs: [
                { number: 3415, title: 'Fix copy.copy for ParticleList', url: 'https://github.com/PlasmaPy/PlasmaPy/pull/3415', status: 'merged' },
                { number: 3417, title: 'Use gammaln for the kappa distribution normalization', url: 'https://github.com/PlasmaPy/PlasmaPy/pull/3417', status: 'merged' }
            ]
        },
        {
            title: 'Cantera',
            subtitle: 'Chemical kinetics and thermodynamics',
            link: 'https://github.com/Cantera/cantera',
            description: 'Made the ck2yaml mechanism converter handle an empty THERMO section. Merged.',
            details: 'Parser fix.',
            prs: [
                { number: 2220, title: '[ck2yaml] Handle an empty THERMO section', url: 'https://github.com/Cantera/cantera/pull/2220', status: 'merged' }
            ]
        },
        {
            title: 'Particle',
            subtitle: 'Particle physics data in Python',
            link: 'https://github.com/scikit-hep/particle',
            description: 'Corrected the antiparticle flag for two resonances. Merged.',
            details: 'Data fix.',
            prs: [
                { number: 837, title: 'Fix antiparticle flag of a(4)(1970)+ and pi(2)(1880)+', url: 'https://github.com/scikit-hep/particle/pull/837', status: 'merged' }
            ]
        },
        {
            title: 'Accord Project',
            subtitle: 'Smart legal contract templates',
            link: 'https://github.com/accordproject/template-playground',
            description: 'Clearer, more accurate error states in the Template Playground editor.',
            details: 'Developer experience.',
            prs: [
                { number: 1183, title: 'Stop reporting request and response types as missing when the model has errors', url: 'https://github.com/accordproject/template-playground/pull/1183', status: 'open' },
                { number: 1185, title: 'Hide the trigger link for a message that was not sent', url: 'https://github.com/accordproject/template-playground/pull/1185', status: 'open' }
            ]
        },
        {
            title: 'FURY-GL',
            subtitle: 'Scientific 3D visualization',
            link: 'https://github.com/fury-gl/fury',
            description: 'OpenGL rendering components, a fix for a Windows documentation build crash, and RST warning cleanup.',
            details: 'OpenGL, docs.',
            prs: []
        }
    ],

    // Open upstream PRs awaiting review (from GitHub, Dec 2026).
    openSourceInReview: [
        { repo: 'PlasmaPy/PlasmaPy', title: 'Fix Linear.curve_fit intercept uncertainty and list input', url: 'https://github.com/PlasmaPy/PlasmaPy/pull/3419' },
        { repo: 'spacepy/spacepy', title: 'datamodel, pycdf: write scalar variables as NRV', url: 'https://github.com/spacepy/spacepy/pull/862' },
        { repo: 'spacepy/spacepy', title: 'pycdf.istp: validrange reports NaN values', url: 'https://github.com/spacepy/spacepy/pull/863' },
        { repo: 'opencobra/cobrapy', title: 'Keep the objective direction in JSON and YAML models', url: 'https://github.com/opencobra/cobrapy/pull/1514' },
        { repo: 'wradlib/wradlib', title: 'cum_beam_block_frac no longer raises for all-NaN beams', url: 'https://github.com/wradlib/wradlib/pull/818' },
        { repo: 'lmmentel/mendeleev', title: 'Return a float from interpolate_property', url: 'https://github.com/lmmentel/mendeleev/pull/291' },
        { repo: 'scikit-bio/scikit-bio', title: 'Keep the root in TreeNode.shear when no tip is retained', url: 'https://github.com/scikit-bio/scikit-bio/pull/2716' },
        { repo: 'chunkhound/chunkhound', title: 'Replace chunks whose line range moved on incremental reindex', url: 'https://github.com/chunkhound/chunkhound/pull/629' },
        { repo: 'mesa/mesa-geo', title: 'Keep RasterLayer total_bounds and transform in agreement after to_crs', url: 'https://github.com/mesa/mesa-geo/pull/347' },
        { repo: 'herdrdev/herdr-app', title: 'Keep folded agents off the divider above them', url: 'https://github.com/herdrdev/herdr-app/pull/1842' }
    ],

    interests: [
        'Quantitative Finance and Market Microstructure',
        'Game Theory and Computational Social Choice',
        'Generative AI and LLM Research',
        'Behavioural AI and Human-AI Interaction',
        'Competitive Programming'
    ],

    contact: {
        email: 'prathameshfuke@icloud.com',
        phone: '+91-7249371213',
        location: 'Kothrud, Pune, Maharashtra 411038',
        links: {
            linkedin: 'https://linkedin.com/in/prathamesh-fuke-094642282',
            github: 'https://github.com/prathameshfuke',
            codeforces: 'https://codeforces.com/profile/shuracodes'
        },
        availability: 'Open to new opportunities and collaborations.'
    }
}

resumeData.sections = [
    { id: 'experience', name: 'Experience', icon: 'Briefcase', color: '#00E5FF', lat: 0, lon: 90, orbitRadius: 10.5, content: resumeData.experience },
    { id: 'skills', name: 'Skills', icon: 'Cpu', color: '#FF0055', lat: 30, lon: 0, orbitRadius: 12.0, content: resumeData.skills },
    { id: 'achievements', name: 'Achievements', icon: 'Trophy', color: '#00ff88', lat: 50, lon: 45, orbitRadius: 13.5, content: resumeData.achievements },
    { id: 'contact', name: 'Contact', icon: 'Mail', color: '#ff8a3d', lat: -50, lon: -45, orbitRadius: 15.0, content: resumeData.contact },
    { id: 'projects', name: 'Projects', icon: 'Rocket', color: '#FFB300', lat: -30, lon: 180, orbitRadius: 16.5, content: resumeData.projects },
    { id: 'open_source', name: 'Open Source', icon: 'Globe', color: '#4f8cff', lat: 60, lon: -45, orbitRadius: 18.0, content: resumeData.openSource },
    { id: 'education', name: 'Education', icon: 'GraduationCap', color: '#a485ff', lat: 0, lon: -90, orbitRadius: 19.5, content: resumeData.education },
    { id: 'interests', name: 'Interests', icon: 'Heart', color: '#ff7ad9', lat: 80, lon: 0, orbitRadius: 21.0, content: resumeData.interests }
]

