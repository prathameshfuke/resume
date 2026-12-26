import synced from './openSourcePRs.json' with { type: 'json' }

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
            title: 'Phasor',
            logo: '/logos/phasor.svg',
            subtitle: 'Blind RF Signal Analysis',
            tags: ['AI/ML', 'Research'],
            description: 'Give it a radio recording and it tells you what is in it: modulation, symbol rate, carrier, bandwidth, noise, faults and, for simple digital modulations, the bits. Reads .iq and .wav files and runs on a CPU.',
            details: [
                'Signal processing measures everything that has a unit. A neural network (1D ResNet and bidirectional GRU) only names the modulation, out of ten classes.',
                'Named 235 of 240 synthetic test captures correctly between 0 and 20 dB SNR, and all 120 at 10 dB and above.',
                'Finds jamming, dropouts, spurs, carrier drift, I/Q imbalance, clipping and oscillator leakage, each with its frequency or time.',
                'Recovers carrier, timing and phase, then the bits for BPSK, QPSK and GFSK.'
            ],
            tech: ['Python', 'PyTorch', 'NumPy', 'SciPy', 'FastAPI', 'React', 'TypeScript'],
            metrics: { accuracy: '235 of 240 captures' },
            github: null,
            demo: null,
            video: '/videos/phasor.mp4',
            year: '2026'
        },
        {
            title: 'Airgap',
            logo: '/logos/airgap.svg',
            subtitle: 'Private AI Workbench for Confidential Engineering Work',
            tags: ['AI/ML', 'Open Source'],
            description: 'Reads scanned reports and drawings, checks them against your own procedures, and hands back Word, Excel, PowerPoint and Python files. Runs open-weight models on your own server, so nothing has to go to a cloud service.',
            details: [
                'The model finds readings and limits. Code confirms each number is printed in the source, then does every comparison.',
                'Agent code runs in a sandbox with no network, and an HMAC-chained audit log records every step.',
                'Hybrid search (sqlite-vec and BM25) cites the file, page and section behind each answer.',
                'A router picks the best installed model for each request. Adding a model is one YAML entry.'
            ],
            tech: ['Python', 'FastAPI', 'React', 'Ollama', 'Qwen2.5', 'sqlite-vec', 'BM25', 'RapidOCR'],
            metrics: {},
            github: 'https://github.com/prathameshfuke/airgap',
            demo: null,
            video: '/videos/airgap.mp4',
            year: '2026'
        },
        {
            title: 'Quits',
            logo: '/logos/quits.png',
            subtitle: 'Split Bills with Friends',
            tags: ['Web Dev'],
            description: 'Expense splitting for trips, homes and couples. Create a group, send one link, and friends add themselves. Repeat bills, receipt photos, budgets, group chat and UPI payments are all free.',
            details: [
                'Debt simplification turns a web of who owes whom into a few direct payments.',
                'All money is stored in whole minor units, so splits always add up exactly.',
                'Every expense keeps its own exchange rate, so one group can mix currencies.',
                'Each deploy first runs its tests against the real database, and stops if any check fails.'
            ],
            tech: ['JavaScript', 'PostgreSQL', 'Neon', 'Vercel', 'PWA'],
            metrics: {},
            github: null,
            demo: 'https://quits-zeta.vercel.app',
            video: '/videos/quits.mp4',
            year: '2026'
        },
        {
            title: 'SideSlab',
            logo: '/logos/sideslab.png',
            subtitle: 'A Mac Notch for Developers',
            tags: ['Open Source'],
            description: 'A small black notch that slides out from any edge of the Mac\'s screen. It shows which Claude agents need you, which builds broke and what is next in your day, and doubles as a launcher, clipboard history and window manager.',
            details: [
                'Allow or deny what a Claude Code agent wants to do, with the exact command in front of you.',
                'Follows each GitHub push live, job by job, and alerts when a pull request needs review or has conflicts.',
                'Native Swift and SwiftUI with no third-party packages. A few megabytes, about 30 MB of memory.',
                'No account, server or tracking. Updates itself, and only to copies signed with the same key.'
            ],
            tech: ['Swift', 'SwiftUI', 'macOS', 'GitHub Actions'],
            metrics: {},
            github: 'https://github.com/prathameshfuke/sideslab',
            demo: null,
            video: '/videos/sideslab.mp4',
            year: '2026'
        },
        {
            title: 'Lowgear',
            logo: '/logos/lowgear.svg',
            subtitle: 'Start Small, Shift Up',
            tags: ['AI/ML', 'Open Source'],
            description: 'A harness for coding agents with long task lists. Every task starts on the smallest model that fits and shifts up only when it has to, and a separate grader checks each result before the next task starts.',
            details: [
                'The grader scores each result from 1 to 5 on meeting the criteria, correctness and completeness. Every score has to reach 4.',
                'Progress lives in a Markdown file, not in the chat, so a new session picks up where the last one stopped.',
                'Blocks edits to protected tests, and stops an agent that repeats the same step 5 times in 10.',
                'Works with Claude Code, with experimental support for Codex.'
            ],
            tech: ['Python', 'Claude Code', 'Codex', 'Hooks', 'Agent Skills'],
            metrics: {},
            github: 'https://github.com/prathameshfuke/lowgear',
            demo: 'https://prathameshfuke.github.io/lowgear/',
            year: '2026'
        },
        {
            title: 'Laali',
            logo: '/logos/laali.png',
            subtitle: 'A Period Tracker Built for Two',
            tags: ['AI/ML', 'Web Dev'],
            description: 'Period and cycle tracking that says how sure it is. Every prediction comes with a range, and a partner can be let in without ever seeing the logs or notes.',
            details: [
                'The prediction engine drops missed entries, favours recent cycles, and learns the luteal phase from temperature shifts when they are logged.',
                'A cycle-length model trained on 1,665 cycles from 159 women refines the estimate, with an on-device model as the offline fallback.',
                'Partners pair with a code and get a small snapshot: phase, cycle day, next expected period and what would help today.',
                'Ask Laali answers cycle questions. Urgent symptoms, self-harm and medicine questions get fixed, safe replies and never reach the model.',
                'Row Level Security on every table, a doctor report, CSV and JSON export, and an installable app that opens offline.'
            ],
            tech: ['React', 'TypeScript', 'Supabase', 'Clerk', 'Python', 'scikit-learn', 'Groq', 'PWA'],
            metrics: {},
            github: 'https://github.com/prathameshfuke/laali',
            demo: 'https://laalii.vercel.app',
            year: '2026'
        },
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

    // Hand-written project cards. Their pull requests are filled in from openSourcePRs.json (synced daily from
    // GitHub by scripts/sync-prs.mjs): every merged or open PR to the listed repos. Repos with a merged PR but no
    // card here get an automatic card; open PRs to repos with no card go to openSourceInReview.
    openSource: [
        {
            title: 'DIPY',
            repos: ['dipy/dipy'],
            subtitle: 'Diffusion MRI in Python',
            link: 'https://github.com/dipy/dipy',
            description: 'Documentation and tutorials for the diffusion MRI library. Released in DIPY 1.12.0.',
            details: 'Shipped in DIPY 1.12.0.',
        },
        {
            title: 'ChunkHound',
            repos: ['chunkhound/chunkhound'],
            subtitle: 'Local-first codebase search for AI agents',
            link: 'https://github.com/chunkhound/chunkhound',
            description: 'A storage fix in the DuckDB backend, a clearer error for a packaging trap, and clearer UI.',
            details: 'DuckDB, packaging, UI.',
        },
        {
            title: 'Mesa',
            repos: ['mesa/mesa', 'mesa/mesa-examples', 'mesa/mesa-geo'],
            subtitle: 'Agent-based modeling in Python',
            link: 'https://github.com/mesa/mesa',
            description: 'Fixes in the core library and the examples repo: a Schelling model crash, pickling and deepcopy of models with meta-agents, and warehouse robot behaviour.',
            details: 'Bug fixes.',
        },
        {
            title: 'mpmath',
            repos: ['mpmath/mpmath'],
            subtitle: 'Arbitrary-precision arithmetic in Python',
            link: 'https://github.com/mpmath/mpmath',
            description: 'Correctness fixes in numeric edge cases: zeta zeros, poles of psi, reflected floor division and invalid complex strings.',
            details: 'Numerics.',
        },
        {
            title: 'PySPEDAS',
            repos: ['spedas/pyspedas'],
            subtitle: 'Space physics data analysis',
            link: 'https://github.com/spedas/pyspedas',
            description: 'Fixes to data cleaning: deflag with several flags and integer data, and NaN handling in smoothing.',
            details: 'Data cleaning.',
        },
        {
            title: 'Stingray',
            repos: ['StingraySoftware/stingray', 'StingraySoftware/HENDRICS'],
            subtitle: 'Time-series analysis for X-ray astronomy',
            link: 'https://github.com/StingraySoftware/stingray',
            description: 'Indexing and slicing fixes in Stingray, plus two I/O fixes in its HENDRICS command-line tools.',
            details: 'Indexing, I/O.',
        },
        {
            title: 'pvlib',
            repos: ['pvlib/pvlib-python'],
            subtitle: 'Solar energy modelling in Python',
            link: 'https://github.com/pvlib/pvlib-python',
            description: 'NaN and integer handling fixes in the clear-sky and shading models.',
            details: 'Bug fixes.',
        },
        {
            title: 'PlasmaPy',
            repos: ['PlasmaPy/PlasmaPy'],
            subtitle: 'Plasma physics in Python',
            link: 'https://github.com/PlasmaPy/PlasmaPy',
            description: 'A numerically stable kappa distribution normalisation and a copy fix for ParticleList.',
            details: 'Numerics.',
        },
        {
            title: 'Cantera',
            repos: ['Cantera/cantera'],
            subtitle: 'Chemical kinetics and thermodynamics',
            link: 'https://github.com/Cantera/cantera',
            description: 'Made the ck2yaml mechanism converter handle an empty THERMO section.',
            details: 'Parser fix.',
        },
        {
            title: 'Particle',
            repos: ['scikit-hep/particle'],
            subtitle: 'Particle physics data in Python',
            link: 'https://github.com/scikit-hep/particle',
            description: 'Corrected the antiparticle flag for two resonances.',
            details: 'Data fix.',
        },
        {
            title: 'mendeleev',
            repos: ['lmmentel/mendeleev'],
            subtitle: 'Periodic table data in Python',
            link: 'https://github.com/lmmentel/mendeleev',
            description: 'interpolate_property now returns a plain float, and the ionic radii error message names the radius it was given.',
            details: 'Bug fixes.',
        },
        {
            title: 'Accord Project',
            repos: ['accordproject/template-playground'],
            subtitle: 'Smart legal contract templates',
            link: 'https://github.com/accordproject/template-playground',
            description: 'Clearer, more accurate error states in the Template Playground editor.',
            details: 'Developer experience.',
        },
        {
            title: 'FURY-GL',
            repos: ['fury-gl/fury'],
            subtitle: 'Scientific 3D visualization',
            link: 'https://github.com/fury-gl/fury',
            description: 'OpenGL rendering components, a fix for a Windows documentation build crash, and RST warning cleanup.',
            details: 'OpenGL, docs.'
        }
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

{
    const byRepo = {}
    for (const p of synced.prs) (byRepo[p.repo.toLowerCase()] ??= []).push(p)
    const claimed = new Set()
    const prsOf = (repos) => repos.flatMap((r) => { claimed.add(r.toLowerCase()); return byRepo[r.toLowerCase()] ?? [] })
        .sort((a, b) => (a.status === b.status ? 0 : a.status === 'merged' ? -1 : 1))
    const cards = resumeData.openSource.map((o) => ({ ...o, prs: prsOf(o.repos) }))
    const rest = Object.entries(byRepo).filter(([r]) => !claimed.has(r)).map(([, prs]) => prs)
    const auto = rest.filter((prs) => prs.some((p) => p.status === 'merged')).map((prs) => {
        const repo = prs[0].repo
        return { title: repo.split('/')[1], subtitle: synced.repos[repo] || repo, link: `https://github.com/${repo}`, repos: [repo], description: '', prs }
    })
    resumeData.openSource = [...cards, ...auto]
    resumeData.openSourceInReview = rest.filter((prs) => prs.every((p) => p.status === 'open')).flat()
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

