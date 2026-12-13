(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const easeIO = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const VH = () => window.innerHeight;

  let rnd = 7;
  const R = () => ((rnd = (rnd * 16807) % 2147483647) / 2147483647);

  // =========================================================================
  // 1. ALL 22 PROJECTS DATA (ATHARV SHEWALE)
  // =========================================================================

  const flagshipIds = ['sankalp', 'odyssey', 'copilot', 'sentimo', 'website_builder'];

  const projectsData = [
    {
      id: 'sankalp', code: 'S1', title: 'Sankalp — Credit Scout',
      subtitle: '5-Agent Microloan Underwriting for Rural India',
      category: 'agentic', categoryName: 'Agentic AI & LLMs', metric: '98.4% precision',
      tags: ['Python', 'FastAPI', 'Gemini 2.5', 'Claude 3.5', 'Pydantic', 'SQLite', 'WebSockets', 'React'],
      github: 'https://github.com/atharv-shewale/Sankalp',
      summary: 'Identifies creditworthy individuals invisible to traditional bureaus by orchestrating 5 autonomous agents over Mandi crop inflows, UPI frequencies, and utility payments—enforcing deterministic lending caps before any approval is emitted.',
      architecture: `Transaction Stream (UPI, Mandi, Utility)
  ├── 1. Data Aggregation Agent (45-day SQLite cashflow math)
  ├── 2. Scoring Agent (Gemini 2.5 + Claude 3.5 fallback < 1.8s)
  ├── 3. Risk Agent (Loan ceiling & risk tier justification)
  ├── 4. Compliance Agent (Deterministic cap & consent gate)
  └── 5. Bank Mitra Agent (WebSocket live stream to dashboard)`,
      features: [
        'Dual-LLM fallback router switching automatically to Claude 3.5 on latency > 1.8s or Pydantic schema mismatch.',
        'Deterministic compliance validator clamping loan proposals to verified 45-day cashflow limits.',
        'Real-time WebSocket stream pushing underwriting verdicts and audit trails.'
      ]
    },
    {
      id: 'odyssey', code: 'S2', title: 'Project Odyssey',
      subtitle: 'Systematic Forex Trading & 16–28 Indicator Backtester',
      category: 'quant', categoryName: 'Quant & FinTech', metric: '28 indicators',
      tags: ['Python', 'Pandas', 'NumPy', 'OHLCV Backtesting', 'ATR Sizing', 'Risk Modelling'],
      github: 'https://github.com/atharv-shewale',
      summary: 'Rule-based algorithmic forex engine combining 16 to 28 technical indicators (RSI, MACD, EMA, ATR, Stochastic) with trend regime filters, automated ATR stop-losses, and slippage-modeled historical backtesting.',
      architecture: `OHLCV Tick Stream
  ├── Indicator Feature Matrix (RSI, MACD, EMA, ATR, Stochastic)
  ├── Regime & Volatility Filter
  ├── Execution Simulator (0.02% spread slippage + fees)
  └── Equity Curve & Sharpe / Drawdown Telemetry`,
      features: [
        'Vectorized OHLCV backtesting eliminating lookahead bias across market regimes.',
        'Dynamic ATR-calibrated stop-loss and risk-reward position sizing.',
        'Extensible indicator registry for rapid strategy evaluation.'
      ]
    },
    {
      id: 'copilot', code: 'S3', title: 'AI Financial Copilot',
      subtitle: 'Quantitative Market Risk Engine & FAISS Financial RAG',
      category: 'agentic', secondaryCategory: 'quant', categoryName: 'Agentic & Quant', metric: '< 10ms FAISS',
      tags: ['FastAPI', 'XGBoost', 'FinBERT', 'FAISS', 'Sentence-Transformers', 'yfinance', 'Docker', 'React'],
      github: 'https://github.com/atharv-shewale',
      summary: 'Full-stack investment and risk intelligence platform combining XGBoost indicator prediction, FinBERT RSS headline sentiment, Monte Carlo GBM Value at Risk, and a sub-10ms FAISS RAG copilot.',
      architecture: `Yahoo Finance + Financial Disclosures + RSS News
  ├── XGBoost Predictor (SMA, EMA, RSI, MACD, Bollinger)
  ├── Risk Engine (Parametric VaR, Sharpe, Monte Carlo GBM)
  ├── FinBERT Sentiment Classifier
  └── FAISS IndexFlatIP RAG → FastAPI → React + Recharts`,
      features: [
        'Sub-10ms inner-product retrieval via FAISS IndexFlatIP with 15% sentence-overlap chunking.',
        'Monte Carlo Geometric Brownian Motion VaR and Sharpe simulation routines.',
        'Live FinBERT sentiment scoring over financial news feeds.'
      ]
    },
    {
      id: 'sentimo', code: 'S4', title: 'Sentimo & MindTrace AI+',
      subtitle: 'Sub-30ms 468-Landmark Facial Vision & Affective Platform',
      category: 'vision_security', secondaryCategory: 'agentic', categoryName: 'Vision & Edge AI', metric: '< 30ms @ 60 FPS',
      tags: ['Python', 'MediaPipe', 'PyTorch', 'OpenCV', 'FastAPI', 'Redis', 'MongoDB', 'WebSockets'],
      github: 'https://github.com/atharv-shewale/Sentimo',
      summary: 'Real-time affective intelligence stack pairing Sentimo’s 468-point 3D MediaPipe facial mesh micro-expression classifier with MindTrace AI+’s async FastAPI, Redis pub/sub, and MongoDB telemetry backend.',
      architecture: `60 FPS Video Feed
  ├── MediaPipe C++ Face Mesh (468 3D Landmarks on CPU)
  ├── Geometric Distance & Blink Kinematics Extractor
  ├── PyTorch Micro-Expression Classifier (< 30ms)
  └── FastAPI WebSockets + Redis Pub/Sub → MongoDB`,
      features: [
        'Extracts normalized 3D geometric tensors on CPU without streaming raw video frames.',
        'Redis pub/sub broker decoupling real-time inference from dashboard WebSockets.',
        'Containerized Docker + Uvicorn deployment with Pydantic schema checks.'
      ]
    },
    {
      id: 'website_builder', code: 'S5', title: 'WebGen & CodeSentinel',
      subtitle: 'Autonomous Multi-Agent Web Architect & AST Security Gate',
      category: 'agentic', secondaryCategory: 'vision_security', categoryName: 'Agentic & Security', metric: 'AST verified',
      tags: ['Python', 'Multi-Agent', 'AST Analysis', 'LLMs', 'OWASP CI', 'SARIF'],
      github: 'https://github.com/atharv-shewale/Website-Builder',
      summary: 'Pairs Mini-JARVIS autonomous multi-agent website generation with CodeSentinel’s Python Abstract Syntax Tree (AST) static vulnerability auditor for deterministic structural and security guarantees.',
      architecture: `Natural Language Prompt / PR Commit
  ├── Planner & Wireframe Agents (Deterministic DOM/Grid)
  ├── Content & Code Assembly Agents
  └── CodeSentinel AST Parser → OWASP Rules → SARIF Gate`,
      features: [
        'Separates LLM planning/copywriting from deterministic DOM and AST validation.',
        'Detects SQLi, SSRF, eval(), weak crypto, and hardcoded secrets at AST level.',
        'Outputs SARIF reports for automated CI/CD pull-request gating.'
      ]
    },
    {
      id: 'satellite_dl', code: 'S6', title: 'Multi-Sensor Satellite Classifier',
      subtitle: 'Cross-Sensor Transfer Learning (CNN-Transformer Fusion)',
      category: 'vision_security', categoryName: 'Vision & Security', metric: 'Sentinel-2 / Landsat',
      tags: ['Python', 'PyTorch', 'CNN-Transformer', 'Geospatial', 'Sentinel-2', 'Landsat'],
      github: 'https://github.com/atharv-shewale/Land-Cover-Classification-in-Multi-Source-Satellite-Imagery',
      summary: 'Deep learning pipeline mitigating cross-sensor domain shift between Sentinel-2 and Landsat imagery via hybrid CNN-Transformer fusion and self-supervised representations.',
      architecture: `Multi-Spectral Bands → GDAL/Rasterio Calibration → Hybrid CNN + Spatial Transformer → Domain Adaptation → Segmentation Map`,
      features: ['Fuses local CNN textures with global Transformer spatial context.', 'Trained across NIR, SWIR, and Red-Edge spectral bands.']
    },
    {
      id: 'upsc_revision', code: 'S7', title: 'ReviseUPSC — RAG Engine',
      subtitle: 'Curriculum Retrieval, MCQ Synthesis & Spaced Repetition',
      category: 'agentic', categoryName: 'Agentic AI & LLMs', metric: 'Cross-Encoder RAG',
      tags: ['Python', 'RAG', 'FAISS', 'LangChain', 'NLP', 'Streamlit'],
      github: 'https://github.com/atharv-shewale/UPSC-Revision-Engine',
      summary: 'Digests standard textbooks, current affairs, and PYQs into grounded revision summaries, distractor-validated MCQs, and adaptive flashcards.',
      architecture: `PDF & PYQ Corpus → Semantic Chunking → FAISS + Cross-Encoder Re-Ranker → MCQ & Flashcard Generator`,
      features: ['Cross-encoder re-ranking for syllabus precision.', 'Links generated MCQs back to historical PYQ precedents.']
    },
    {
      id: 'bis_standards', code: 'S8', title: 'BIS Standards Engine',
      subtitle: 'Semantic Industrial Compliance & Standard Discovery',
      category: 'agentic', categoryName: 'Agentic AI & LLMs', metric: 'Dense Vector Search',
      tags: ['Python', 'RAG', 'Sentence-Transformers', 'FAISS', 'NLP'],
      github: 'https://github.com/atharv-shewale/BIS-Standards-Recommendation-Engine',
      summary: 'Maps industrial product specifications to applicable Bureau of Indian Standards (BIS) codes using dense embeddings and automated lab-test checklists.',
      architecture: `Product Spec → Attribute Extraction → Sentence-Transformers → FAISS BIS Index → Compliance Matrix`,
      features: ['Sub-second lookup across thousands of BIS standards.', 'Generates mandatory lab-testing checklists for MSMEs.']
    },
    {
      id: 'langchain_workflow', code: 'S9', title: 'LangChain ReAct Orchestrator',
      subtitle: 'Multi-Step Tool Dispatching & Conversational Memory',
      category: 'agentic', categoryName: 'Agentic AI & LLMs', metric: 'Hackathon Winner',
      tags: ['Python', 'LangChain', 'ReAct', 'Tool Calling', 'Memory'],
      github: 'https://github.com/atharv-shewale/Agentic-Workflow-Using-LangChain',
      summary: 'ReAct agent loop orchestrating search, math, and SQL tools with persistent memory compression and self-correction reflection nodes.',
      architecture: `Objective → ReAct Planner → Tool Dispatcher → Reflection Node → Final Action`,
      features: ['Self-correction loop verifying intermediate tool outputs.', 'Compressed memory buffer minimizing multi-turn tokens.']
    },
    {
      id: 'mindtrace', code: 'S10', title: 'MindTrace AI+ Backend',
      subtitle: 'Distributed Affective Telemetry Gateway',
      category: 'vision_security', categoryName: 'Vision & Security', metric: 'Redis + WebSockets',
      tags: ['FastAPI', 'MongoDB', 'Redis', 'WebSockets', 'Docker', 'Uvicorn'],
      github: 'https://github.com/atharv-shewale/MindTrace-AI-',
      summary: 'Async FastAPI backend ingesting real-time emotion telemetry over WebSockets, routing via Redis pub/sub, and persisting sessions in MongoDB.',
      architecture: `Telemetry Packets → FastAPI WS Gateway → Redis Pub/Sub → Emotion Service → MongoDB`,
      features: ['Dockerized multi-worker Uvicorn setup.', 'Strict Pydantic validation on sensory payloads.']
    },
    {
      id: 'codesentinel', code: 'S11', title: 'CodeSentinel AST Auditor',
      subtitle: 'Static Python Vulnerability & Secret Scanner',
      category: 'vision_security', categoryName: 'Vision & Security', metric: 'OWASP + SARIF',
      tags: ['Python', 'AST', 'OWASP', 'SARIF', 'CI/CD'],
      github: 'https://github.com/atharv-shewale/CodeSentinel',
      summary: 'Parses Python Abstract Syntax Trees to flag SQLi, SSRF, unsafe eval/deserialization, weak crypto, and hardcoded secrets.',
      architecture: `PR Diff → Python AST Parser → Security Rule Engine → Crypto Auditor → SARIF CI Gate`,
      features: ['AST call-pattern inspection surpassing regex scanners.', 'Machine-readable SARIF output for CI gates.']
    },
    {
      id: 'firmcrypt', code: 'S12', title: 'FirmCrypt Firmware Auditor',
      subtitle: 'Embedded Banking Binary & Cipher Flaw Analyzer',
      category: 'vision_security', categoryName: 'Vision & Security', metric: 'Entropy + CVSS',
      tags: ['Python', 'Assembly', 'Static Analysis', 'Entropy', 'Security'],
      github: 'https://github.com/atharv-shewale/CodeSentinel',
      summary: 'Inspects banking firmware binaries (.bin/.hex) for unencrypted entropy regions, legacy DES/MD5 primitives, and hardcoded key constants.',
      architecture: `Firmware Binary → Disassembly & Entropy Scan → Cipher Signature Matcher → CVSS Report`,
      features: ['Sliding-window Shannon entropy profiling.', 'CVSS risk scoring for legacy cryptographic constants.']
    },
    {
      id: 'flowguard', code: 'S13', title: 'Flowguard AI',
      subtitle: 'Unsupervised Workflow & Latency Anomaly Guardian',
      category: 'vision_security', categoryName: 'Vision & Security', metric: 'Isolation Forest',
      tags: ['Python', 'Isolation Forest', 'Time-Series', 'FastAPI'],
      github: 'https://github.com/atharv-shewale/Flowguard-AI',
      summary: 'Monitors microservice trace streams with Isolation Forests to detect throughput bottlenecks and SLA latency spikes early.',
      architecture: `Log Traces → Rolling Aggregator → Isolation Forest Scorer → SLA Alert & DLQ Handler`,
      features: ['Early-warning SLA drift detection.', 'Maps anomalies directly to offending pipeline stages.']
    },
    {
      id: 'skin_analyzer', code: 'S14', title: 'Skin Analyzer — CNN',
      subtitle: 'Deep Learning Dermatological Condition Classifier',
      category: 'vision_security', categoryName: 'Vision & Security', metric: 'CNN Deep Learning',
      tags: ['Python', 'CNN', 'Deep Learning', 'OpenCV', 'Classification'],
      github: 'https://github.com/atharv-shewale',
      summary: 'Convolutional Neural Network classifier distinguishing pigmentation, acne, and allergic skin conditions with normalized image preprocessing.',
      architecture: `Skin Image → Color/Contrast Normalization → CNN Backbone → Softmax Condition Classifier`,
      features: ['Multi-class classification across pigmentation, acne, and allergies.', 'Automated illumination and crop normalization.']
    },
    {
      id: 'mediapipe', code: 'S15', title: 'MediaPipe Spatial Gesture Lab',
      subtitle: '3D Hand Kinematics & Pose Tracking Suite',
      category: 'vision_security', categoryName: 'Vision & Security', metric: '45+ FPS CPU',
      tags: ['Python', 'MediaPipe', 'OpenCV', '3D Kinematics'],
      github: 'https://github.com/atharv-shewale/mediapipe',
      summary: 'Real-time 21-point 3D hand landmark and pose kinematics suite running at 45+ FPS on CPU for gesture-driven interfaces.',
      architecture: `Camera Stream → MediaPipe Multi-Task Graph → Joint Angle Math → Gesture Controller`,
      features: ['Zero-GPU CPU execution above 45 FPS.', 'Pinch and finger-flexion spatial triggers.']
    },
    {
      id: 'image_processing', code: 'S16', title: 'VisionCore — Spatial & FFT',
      subtitle: 'Classical, Fourier Spectral & Morphological Vision Suite',
      category: 'vision_security', categoryName: 'Vision & Security', metric: 'OpenCV + FFT',
      tags: ['Python', 'OpenCV', 'NumPy', 'FFT', 'Morphology'],
      github: 'https://github.com/atharv-shewale/Image-Processing',
      summary: 'Implements 2D convolution kernels, Fast Fourier Transform bandpass filtering, morphological operators, and Otsu contour segmentation.',
      architecture: `Raw Image → Spatial/FFT Filtering → Morphological Ops → Contour Feature Extractor`,
      features: ['FFT spectral filtering for periodic noise suppression.', 'Adaptive local thresholding under uneven lighting.']
    },
    {
      id: 'back_to_campus', code: 'S17', title: 'Back To Campus',
      subtitle: 'MERN Alumni Network, Donations & Resource Platform',
      category: 'fullstack_ml', categoryName: 'Full-Stack & ML', metric: 'MERN Stack',
      tags: ['MongoDB', 'Express.js', 'React', 'Node.js', 'REST API'],
      github: 'https://github.com/atharv-shewale',
      summary: 'Full-stack MERN web application providing REST APIs for alumni directories, donation workflows, and campus resource sharing.',
      architecture: `React Client → Express.js REST API → Auth & Donation Controllers → MongoDB`,
      features: ['End-to-end RESTful alumni and donation APIs.', 'Responsive React interface.']
    },
    {
      id: 'moviecon', code: 'S18', title: 'Moviecon — Recommender',
      subtitle: 'Cosine Similarity & SVD Matrix Factorization',
      category: 'fullstack_ml', categoryName: 'Full-Stack & ML', metric: 'Streamlit UI',
      tags: ['Python', 'Scikit-learn', 'Cosine Similarity', 'SVD', 'Streamlit'],
      github: 'https://github.com/atharv-shewale/Project',
      summary: 'Hybrid movie recommender combining cosine similarity and SVD collaborative filtering deployed with an interactive Streamlit interface.',
      architecture: `Ratings Matrix → SVD + Cosine Similarity → Top-N Recommendations → Streamlit UI`,
      features: ['Evaluated with RMSE and Precision@K.', 'Deployed live via Streamlit.']
    },
    {
      id: 'yatra', code: 'S19', title: 'YatraAI — IRCTC Rail Agent',
      subtitle: 'Conversational Rail Search with Function Calling',
      category: 'fullstack_ml', categoryName: 'Full-Stack & ML', metric: 'OpenAI Functions',
      tags: ['JavaScript', 'Python', 'FastAPI', 'OpenAI Functions', 'SQLite'],
      github: 'https://github.com/atharv-shewale/Travel-Management-IRSTC-',
      summary: 'AI train travel assistant querying schedules, seat availability, and PNR status via structured function calling and SQLite session storage.',
      architecture: `Query → Function Calling Dispatcher → Train/PNR Wrapper → SQLite History`,
      features: ['Structured tool-calling for deterministic PNR queries.', 'Persistent SQLite conversation state.']
    },
    {
      id: 'automation_tools', code: 'S20', title: 'AutoCert Dispatch Engine',
      subtitle: 'Batch Vector Certificate Renderer & SMTP Mailer',
      category: 'fullstack_ml', categoryName: 'Full-Stack & ML', metric: '500+ Batch Scale',
      tags: ['Node.js', 'JavaScript', 'Nodemailer', 'Canvas API'],
      github: 'https://github.com/atharv-shewale/Automation-Tools',
      summary: 'Renders 500+ customized QR-verified certificates and dispatches them via rate-limited Nodemailer SMTP queues for campus events.',
      architecture: `CSV Roster → Canvas/PDF Renderer → Rate-Limited SMTP → Delivery Audit Log`,
      features: ['Cryptographic QR code embedding.', 'Rate-limited backoff and bounce tracking.']
    },
    {
      id: 'myschemesathi', code: 'S21', title: 'MySchemeSathi',
      subtitle: 'Government Welfare AI Matchmaker & Citizen Portal',
      category: 'fullstack_ml', categoryName: 'Full-Stack & ML', metric: '500+ Schemes',
      tags: ['Python', 'Streamlit', 'NLP', 'FastAPI'],
      github: 'https://github.com/atharv-shewale',
      summary: 'Matches Indian citizens to eligible central and state government welfare schemes using demographic rules and multilingual NLP search.',
      architecture: `Citizen Profile → Eligibility Filter + NLP Search → Document Checklist`,
      features: ['Filters 500+ welfare schemes.', 'Generates instant document requirement checklists.']
    },
    {
      id: 'moneytalks', code: 'S22', title: 'Money Talks & Nexus Core',
      subtitle: '30-Page Commerce Suite & Modular TypeScript Core',
      category: 'fullstack_ml', categoryName: 'Full-Stack & ML', metric: 'TypeScript + CMS',
      tags: ['TypeScript', 'HTML5', 'CSS3', 'JavaScript', 'Commerce CMS'],
      github: 'https://github.com/atharv-shewale/Money',
      summary: '30+ page storefront, order-tracking, and admin CMS paired with Nexus, a strongly-typed modular TypeScript state store and API client.',
      architecture: `Customer Storefront + Admin CMS / Typed TypeScript State Bus`,
      features: ['30+ custom commerce & analytics screens.', 'Strongly-typed TS utility modules.']
    }
  ];

  // =========================================================================
  // 2. THREE.JS STUDIO-LIT 3D OBJECTS TURNTABLES (FALLBACK INCLUDED)
  // =========================================================================

  const SPRITES = { beanie: [], hand: [], toggle: [], lock: [] };

  function build3DSprites() {
    const N = 72;
    const size = 240;

    if (window.THREE) {
      try {
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
        renderer.setSize(size, size);
        renderer.setPixelRatio(1);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
        camera.position.set(0, 0.4, 4.4);
        camera.lookAt(0, 0, 0);

        const ambient = new THREE.AmbientLight(0xffffff, 0.72);
        const key = new THREE.DirectionalLight(0xffffff, 1.35);
        key.position.set(3, 4, 4);
        const rim = new THREE.DirectionalLight(0x88a2ff, 0.75);
        rim.position.set(-4, 2, -2);
        const fill = new THREE.DirectionalLight(0xffe8d6, 0.45);
        fill.position.set(0, -3, 2);
        scene.add(ambient, key, rim, fill);

        const bakeMesh = (group, count, animFn) => {
          scene.add(group);
          const frames = [];
          for (let i = 0; i < count; i++) {
            const t = i / count;
            animFn(group, t);
            renderer.render(scene, camera);
            const cv = document.createElement('canvas');
            cv.width = size;
            cv.height = size;
            cv.getContext('2d').drawImage(renderer.domElement, 0, 0);
            frames.push(cv);
          }
          scene.remove(group);
          return frames;
        };

        // --- A. 3D KNITTED BEANIE ---
        const beanieGrp = new THREE.Group();
        const domeMat = new THREE.MeshStandardMaterial({ color: 0x1b1d24, roughness: 0.78, metalness: 0.08 });
        const cuffMat = new THREE.MeshStandardMaterial({ color: 0x111217, roughness: 0.85, metalness: 0.05 });
        const patchMat = new THREE.MeshStandardMaterial({ color: 0x1f3dff, roughness: 0.35, metalness: 0.15 });

        const pts = [];
        for (let i = 0; i <= 18; i++) {
          const t = i / 18;
          const r = Math.sin(t * Math.PI * 0.52) * 0.96;
          const y = Math.cos(t * Math.PI * 0.52) * 0.92 - 0.12;
          pts.push(new THREE.Vector2(r, y));
        }
        const domeGeo = new THREE.LatheGeometry(pts, 36);
        const pos = domeGeo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i), z = pos.getZ(i);
          const ang = Math.atan2(z, x);
          const rib = 1 + Math.sin(ang * 22) * 0.028;
          pos.setX(i, x * rib);
          pos.setZ(i, z * rib);
        }
        domeGeo.computeVertexNormals();
        const dome = new THREE.Mesh(domeGeo, domeMat);

        const cuffGeo = new THREE.TorusGeometry(0.95, 0.22, 18, 42);
        const cuff = new THREE.Mesh(cuffGeo, cuffMat);
        cuff.rotation.x = Math.PI / 2;
        cuff.position.y = -0.22;
        cuff.scale.set(1, 1, 1.35);

        const pom = new THREE.Mesh(new THREE.SphereGeometry(0.22, 18, 16), cuffMat);
        pom.position.y = 0.85;

        const patch = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.2, 0.06), patchMat);
        patch.position.set(0, -0.22, 1.15);

        beanieGrp.add(dome, cuff, pom, patch);
        beanieGrp.rotation.x = 0.22;
        SPRITES.beanie = bakeMesh(beanieGrp, N, (g, t) => {
          g.rotation.y = t * Math.PI * 2;
        });

        // --- B. 3D TOGGLE SWITCH ---
        const togGrp = new THREE.Group();
        const baseMat = new THREE.MeshStandardMaterial({ color: 0xe6e7ef, roughness: 0.25, metalness: 0.1 });
        const knobMat = new THREE.MeshStandardMaterial({ color: 0x1f3dff, roughness: 0.2, metalness: 0.2 });
        const pill = new THREE.Mesh(new THREE.CapsuleGeometry(0.45, 0.9, 14, 24), baseMat);
        pill.rotation.z = Math.PI / 2;
        const knob = new THREE.Mesh(new THREE.SphereGeometry(0.38, 24, 24), knobMat);
        knob.position.z = 0.28;
        togGrp.add(pill, knob);
        togGrp.rotation.set(0.25, -0.25, 0);
        SPRITES.toggle = bakeMesh(togGrp, 48, (g, t) => {
          const s = (Math.sin(t * Math.PI * 2 - Math.PI / 2) + 1) * 0.5;
          knob.position.x = -0.44 + s * 0.88;
          g.rotation.y = -0.22 + Math.sin(t * Math.PI * 2) * 0.14;
        });

        // --- C. 3D METALLIC PADLOCK ---
        const lockGrp = new THREE.Group();
        const bodyMat = new THREE.MeshStandardMaterial({ color: 0x1d202b, roughness: 0.28, metalness: 0.72 });
        const shackleMat = new THREE.MeshStandardMaterial({ color: 0xd8dce6, roughness: 0.18, metalness: 0.88 });
        const body = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.95, 0.48), bodyMat);
        body.position.y = -0.25;
        const shackle = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.095, 16, 32, Math.PI), shackleMat);
        shackle.position.y = 0.24;
        const keyhole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.52, 16), new THREE.MeshStandardMaterial({ color: 0x1f3dff, emissive: 0x1f3dff, emissiveIntensity: 0.4 }));
        keyhole.rotation.x = Math.PI / 2;
        keyhole.position.y = -0.24;
        lockGrp.add(body, shackle, keyhole);
        lockGrp.rotation.x = 0.18;
        SPRITES.lock = bakeMesh(lockGrp, N, (g, t) => {
          g.rotation.y = Math.sin(t * Math.PI * 2) * 0.45;
        });

        // --- D. 3D WAVING HAND ---
        const handGrp = new THREE.Group();
        const skinMat = new THREE.MeshStandardMaterial({ color: 0xf7c99b, roughness: 0.45, metalness: 0.05 });
        const palm = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.78, 0.24), skinMat);
        handGrp.add(palm);
        [-0.26, -0.09, 0.09, 0.26].forEach((x, idx) => {
          const h = idx === 1 || idx === 2 ? 0.62 : 0.52;
          const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, h, 8, 14), skinMat);
          f.position.set(x, 0.55, 0);
          handGrp.add(f);
        });
        const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.42, 8, 14), skinMat);
        thumb.position.set(-0.46, 0.05, 0.04);
        thumb.rotation.z = 0.65;
        handGrp.add(thumb);
        SPRITES.hand = bakeMesh(handGrp, 48, (g, t) => {
          g.rotation.z = Math.sin(t * Math.PI * 2) * 0.28;
          g.rotation.y = Math.cos(t * Math.PI * 2) * 0.25;
        });

        renderer.dispose();
        return;
      } catch (e) {
        // Fall back to procedural 2D shading if WebGL is unavailable
      }
    }

    // Crisp Canvas2D fallback generator
    const makeFallback = (drawFn, count) => {
      const frames = [];
      for (let i = 0; i < count; i++) {
        const cv = document.createElement('canvas');
        cv.width = size;
        cv.height = size;
        drawFn(cv.getContext('2d'), i / count, size);
        frames.push(cv);
      }
      return frames;
    };
    SPRITES.beanie = makeFallback((c, t, s) => {
      c.save(); c.translate(s / 2, s / 2 + 12);
      const rx = 68 * (0.92 + Math.abs(Math.sin(t * Math.PI * 2)) * 0.08);
      const g = c.createRadialGradient(-20, -30, 8, 0, 0, 80);
      g.addColorStop(0, '#3a3d4a'); g.addColorStop(1, '#111217');
      c.fillStyle = g;
      c.beginPath(); c.arc(0, 0, rx, Math.PI, 0); c.lineTo(rx, 24); c.lineTo(-rx, 24); c.closePath(); c.fill();
      c.fillStyle = '#0a0b0e'; c.beginPath(); c.roundRect(-rx - 4, 14, (rx + 4) * 2, 28, 14); c.fill();
      c.fillStyle = '#1f3dff'; c.fillRect(Math.sin(t * Math.PI * 2) * 34 - 12, 20, 24, 14);
      c.restore();
    }, 48);
    SPRITES.toggle = makeFallback((c, t, s) => {
      const p = (Math.sin(t * Math.PI * 2 - Math.PI / 2) + 1) * 0.5;
      c.fillStyle = '#e5e7ef'; c.beginPath(); c.roundRect(36, 78, 168, 84, 42); c.fill();
      c.fillStyle = '#1f3dff'; c.beginPath(); c.arc(78 + p * 84, 120, 32, 0, Math.PI * 2); c.fill();
    }, 36);
    SPRITES.lock = makeFallback((c, t, s) => {
      c.save(); c.translate(s / 2, s / 2 + 12);
      c.strokeStyle = '#d1d5db'; c.lineWidth = 14; c.beginPath(); c.arc(0, -34, 34, Math.PI, 0); c.stroke();
      c.fillStyle = '#1d202b'; c.beginPath(); c.roundRect(-52, -32, 104, 88, 16); c.fill();
      c.fillStyle = '#1f3dff'; c.beginPath(); c.arc(0, 12, 10, 0, Math.PI * 2); c.fill();
      c.restore();
    }, 36);
    SPRITES.hand = makeFallback((c, t, s) => {
      c.save(); c.translate(s / 2, s / 2); c.rotate(Math.sin(t * Math.PI * 2) * 0.25);
      c.font = '120px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('👋', 0, 0);
      c.restore();
    }, 36);
  }

  function animate3DCanvases() {
    const heroBeanie = $('heroBeanieCv');
    const spinCanvases = [...document.querySelectorAll('canvas[data-obj]')];
    let frameTick = 0;

    const tick = () => {
      frameTick++;
      if (heroBeanie && SPRITES.beanie.length) {
        const ctx = heroBeanie.getContext('2d');
        const img = SPRITES.beanie[Math.floor(frameTick * 0.25) % SPRITES.beanie.length];
        ctx.clearRect(0, 0, heroBeanie.width, heroBeanie.height);
        ctx.drawImage(img, 0, 0, heroBeanie.width, heroBeanie.height);
      }

      spinCanvases.forEach((cv, idx) => {
        const type = cv.dataset.obj;
        const list = SPRITES[type];
        if (!list || !list.length) return;
        const speed = type === 'toggle' || type === 'hand' ? 0.35 : 0.45;
        const fi = Math.floor(frameTick * speed + idx * 9) % list.length;
        const ctx = cv.getContext('2d');
        ctx.clearRect(0, 0, cv.width, cv.height);
        ctx.drawImage(list[fi], 0, 0, cv.width, cv.height);
      });

      if (!reduce) requestAnimationFrame(tick);
    };
    tick();
  }

  // =========================================================================
  // 3. CODE-CHARACTER STIPPLE PORTRAIT (#headCv & #sceneCv FROM HEAD_GRID)
  // =========================================================================

  function initStipplePortrait() {
    const head = $('head');
    const cv = $('headCv');
    const sc = $('sceneCv');
    const imgEl = $('headImg');
    if (!head || !cv || !sc) return;

    const ctx = cv.getContext('2d');
    const sctx = sc.getContext('2d');
    const CODE = '{}<>/;=+*#01()[]$&'.split('');

    let W = 0, H = 0, dpr = 1, points = [], morph = 0;
    let pointer = { x: -9999, y: -9999, on: false };

    const buildFromGrid = () => {
      W = head.offsetWidth;
      H = head.offsetHeight;
      if (!W || !H) return;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = sc.width = Math.round(W * dpr);
      cv.height = sc.height = Math.round(H * dpr);

      const grid = window.HEAD_GRID;
      if (!grid || !grid.data || !grid.data.length) return;

      const { cols, rows, data } = grid;
      const cellX = W / cols;
      const cellY = H / rows;
      points = [];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const val = data[r * cols + c];
          if (!val) continue;
          const darkness = val / 255;
          if (darkness < 0.08 && Math.random() > 0.28) continue;

          // Higher density & crispness around eyes/face band (rows 36%..46%)
          const inEyeBand = r / rows > 0.35 && r / rows < 0.46 && c / cols > 0.30 && c / cols < 0.68;
          const hx = (c + 0.5 + (Math.random() - 0.5) * 0.25) * cellX;
          const hy = (r + 0.5 + (Math.random() - 0.5) * 0.25) * cellY;
          const ang = Math.random() * Math.PI * 2;
          const dist = reduce ? 0 : 28 + Math.random() * 140;

          points.push({
            hx, hy,
            x: hx + Math.cos(ang) * dist,
            y: hy + Math.sin(ang) * dist - 18,
            ch: CODE[Math.floor(Math.random() * CODE.length)],
            sz: Math.max(4.4, cellX * (inEyeBand ? 0.92 : 0.78 + darkness * 0.62)),
            alpha: clamp(0.32 + darkness * 0.68, 0.25, 0.96),
            heat: 0
          });
        }
      }
    };

    const drawPortrait = () => {
      if (!W || !points.length) {
        if (!reduce) requestAnimationFrame(drawPortrait);
        return;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      sctx.clearRect(0, 0, W, H);

      if (imgEl) {
        imgEl.style.opacity = (morph * 0.92).toFixed(3);
      }

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      sctx.textAlign = 'center';
      sctx.textBaseline = 'middle';

      const codeFade = 1 - morph * 0.65;

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        p.x += (p.hx - p.x) * 0.14;
        p.y += (p.hy - p.y) * 0.14;

        if (pointer.on) {
          const d = Math.hypot(p.hx - pointer.x, p.hy - pointer.y);
          if (d < 56) p.heat = Math.min(1, p.heat + (1 - d / 56) * 0.35);
        }
        p.heat *= 0.92;

        const isBlue = p.heat > 0.14;
        const fontStr = `600 ${p.sz.toFixed(1)}px "JetBrains Mono", monospace`;
        const col = isBlue ? '#1f3dff' : '#141414';
        const al = p.alpha * codeFade;

        ctx.globalAlpha = al;
        ctx.font = fontStr;
        ctx.fillStyle = col;
        ctx.fillText(p.ch, p.x, p.y);

        sctx.globalAlpha = al;
        sctx.font = fontStr;
        sctx.fillStyle = col;
        sctx.fillText(p.ch, p.x, p.y);
      }
      ctx.globalAlpha = 1;
      sctx.globalAlpha = 1;

      if (!reduce) requestAnimationFrame(drawPortrait);
    };

    head.addEventListener('pointermove', (e) => {
      const r = head.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.on = true;
    });
    head.addEventListener('pointerleave', () => { pointer.on = false; });

    window.headMorph = (m) => { morph = clamp(m); };
    window.headPtrOff = () => { pointer.on = false; };

    buildFromGrid();
    drawPortrait();
    window.addEventListener('resize', buildFromGrid);
  }

  // =========================================================================
  // 4. HERO GLYPHS, PARALLAX, BEANIE KNOCK & SCROLL LOOP
  // =========================================================================

  function initHero() {
    const GLYPHS = {
      ai: ['Gemini 2.5', 'Claude 3.5', 'FAISS', 'RAG', 'Pydantic', 'LangChain', 'Agent'],
      quant: ['ATR', 'VaR 99%', 'OHLCV', 'Sharpe', 'EMA', 'Monte Carlo', '98.4%'],
      code: ['{ }', '</>', 'git push', '=>', 'FastAPI', 'PyTorch', 'AST', '< 30ms']
    };
    const allGlyphs = Object.entries(GLYPHS).flatMap(([k, arr]) => arr.map(t => [k, t])).sort(() => R() - 0.5);
    const glyphs = $('glyphs');
    const layers = !glyphs ? [] : [0, 1, 2].map(d => {
      const l = document.createElement('div');
      l.className = 'gl';
      l.dataset.d = d;
      glyphs.appendChild(l);
      return l;
    });

    if (glyphs) {
      allGlyphs.forEach(([kind, t], n) => {
        const a = (-25 + 230 * ((n * 0.618034) % 1)) * Math.PI / 180;
        const d = n % 3;
        const dist = 0.8 + R() * 0.34;
        const s = document.createElement('span');
        s.textContent = t;
        if (t.length < 4 && /[{}=<>]/.test(t)) s.className = 'sh';
        s.style.cssText = `--x:${(Math.cos(a) * 44 * dist).toFixed(1)}vw;--y:${(Math.sin(a) * 40 * dist).toFixed(1)}vh;--r:${(R() * 24 - 12).toFixed(1)}deg;--t:${(10 + R() * 5).toFixed(1)}s`;
        layers[d].appendChild(s);
      });
    }

    // Split words reveal
    document.querySelectorAll('.split').forEach(h => {
      let i = 0;
      const walk = (node) => [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(tok => {
            if (!tok) return;
            if (/^\s+$/.test(tok)) frag.append(tok);
            else {
              const sp = document.createElement('span');
              sp.className = 'w';
              sp.style.setProperty('--i', i++);
              sp.textContent = tok;
              frag.append(sp);
            }
          });
          n.replaceWith(frag);
        } else if (n.tagName !== 'CANVAS') walk(n);
      });
      walk(h);
    });

    // Beanie 3-Move Interactive Click Animation (Tip, Backflip, 3D Spin)
    const bnHit = $('bnHit');
    const hatCv = $('heroBeanieCv');
    const er = $('eraser')?.firstElementChild;
    if (bnHit && hatCv) {
      const MOVES = [
        {
          d: 1400,
          k: [
            { transform: 'translateX(-50%)' },
            { transform: 'translateX(-50%) translateY(-16%) rotate(-16deg)', offset: 0.24, easing: 'ease-out' },
            { transform: 'translateX(-50%) translateY(-18%) rotate(-19deg)', offset: 0.58 },
            { transform: 'translateX(-50%) translateY(2%) scale(1.06, 0.92)', offset: 0.78 },
            { transform: 'translateX(-50%) translateY(-2%) scale(0.98, 1.03)', offset: 0.88 },
            { transform: 'translateX(-50%)' }
          ]
        },
        {
          d: 1650,
          k: [
            { transform: 'translateX(-50%)' },
            { transform: 'translateX(-50%) translateY(3%) scale(1.07, 0.89)', offset: 0.08 },
            { transform: 'translateX(-50%) translateY(-48%) rotate(-195deg)', offset: 0.42 },
            { transform: 'translateX(-50%) translateY(0) rotate(-360deg)', offset: 0.68 },
            { transform: 'translateX(-50%) translateY(2%) rotate(-360deg) scale(1.08, 0.90)', offset: 0.76 },
            { transform: 'translateX(-50%) rotate(-365deg)', offset: 0.86 },
            { transform: 'translateX(-50%) rotate(-360deg)' }
          ]
        },
        {
          d: 1150,
          k: [
            { transform: 'translateX(-50%) perspective(900px) rotateY(0deg)' },
            { transform: 'translateX(-50%) perspective(900px) translateY(-14%) rotateY(180deg)', offset: 0.42 },
            { transform: 'translateX(-50%) perspective(900px) translateY(0) rotateY(360deg)', offset: 0.78 },
            { transform: 'translateX(-50%) perspective(900px) translateY(2%) rotateY(360deg) scale(1.05, 0.94)', offset: 0.88 },
            { transform: 'translateX(-50%) perspective(900px) rotateY(360deg)' }
          ]
        }
      ];
      let moveIdx = 0, busy = false;
      bnHit.addEventListener('click', () => {
        if (busy || reduce) return;
        busy = true;
        const m = MOVES[moveIdx++ % MOVES.length];
        window.headPtrOff && window.headPtrOff();
        const anim = hatCv.animate(m.k, { duration: m.d, easing: 'ease-in-out' });
        if (er) {
          er.animate([{ opacity: 1 }, { opacity: 0, offset: 0.1 }, { opacity: 0, offset: 0.65 }, { opacity: 1 }], { duration: m.d });
        }
        anim.onfinish = () => { busy = false; };
      });
    }

    // Hi speech bubble cycling quips + email copy
    const heroHi = $('heroHi');
    const hiT = $('hiT');
    const hiCity = $('hiCity');
    if (heroHi && hiT && hiCity) {
      const EMAIL_ADDR = 'atharvshewale19@gmail.com';
      const STEPS = [
        ['Yes, I center divs.', 'both axes'],
        ['98.4% precision.', 'with guardrails'],
        ['The beanie stays on.', 'non-negotiable'],
        ['Ship it.', 'then benchmark'],
        ['468 facial landmarks.', '< 30ms @ 60fps'],
        ['OK, you can stop 😅', ''],
        ['Fine. Let\'s talk →', 'click to copy my email'],
        ['Email copied ✓', EMAIL_ADDR],
        ['Hi, I\'m Atharv', 'Kolhapur, India']
      ];
      const MAIL_IDX = STEPS.findIndex(x => x[1] === EMAIL_ADDR);
      let stepI = -1, cityT = 0;

      const advanceHi = () => {
        stepI = (stepI + 1) % STEPS.length;
        const [txt, sub] = STEPS[stepI];
        if (stepI === MAIL_IDX && navigator.clipboard) {
          navigator.clipboard.writeText(EMAIL_ADDR).catch(() => {});
        }
        heroHi.classList.toggle('mail', stepI === MAIL_IDX);
        hiT.textContent = txt;
        hiT.classList.remove('swap');
        void hiT.offsetWidth;
        hiT.classList.add('swap');
        if (!reduce) {
          heroHi.animate([{ scale: 1 }, { scale: 0.9, offset: 0.25 }, { scale: 1.08, offset: 0.6 }, { scale: 1 }], { duration: 460, easing: 'ease-out' });
        }
        hiCity.textContent = sub;
        hiCity.classList.toggle('on', !!sub);
        clearTimeout(cityT);
        if (sub) cityT = setTimeout(() => hiCity.classList.remove('on'), 2600);
      };
      heroHi.addEventListener('click', advanceHi);
      heroHi.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); advanceHi(); }
      });
    }

    // Hero scroll & mouse parallax loop
    let mx = 0, my = 0, gx = 0, gy = 0, cur = 0;
    window.addEventListener('pointermove', (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });

    const hero = document.querySelector('.hero');
    const stage = $('stage');
    const scene = $('scene');

    const renderHero = (p) => {
      if (!stage) return;
      const H = stage.offsetHeight;
      const b = easeIO(seg(p, 0.03, 0.4));
      const bT = `translate(${0.05 * H * b}px,${-0.62 * H * b}px) rotate(${-11 * b}deg) scale(${1 + 0.05 * b})`;
      const bn = $('beanie');
      if (bn) {
        bn.style.transform = bT;
        bn.style.opacity = 1 - seg(p, 0.32, 0.42);
      }
      if ($('eraser')) $('eraser').style.transform = bT;

      const g = easeIO(seg(p, 0.12, 0.44));
      const gx2 = -0.02 * H * g, gy2 = -0.78 * H * g, gr = 9 * g, gs = 1 + 0.14 * g;
      const gl = $('glasses');
      if (gl) {
        gl.style.transform = `translate(${gx2}px,${gy2}px) rotate(${gr}deg) scale(${gs})`;
        gl.style.opacity = 1 - seg(p, 0.36, 0.44);
      }
      if (scene) {
        scene.style.transform = `scale(${1 / gs}) rotate(${-gr}deg) translate(${-gx2}px,${-gy2}px)`;
      }

      const hd = easeIO(seg(p, 0.52, 0.92));
      const ht = `translate(0px,${-0.24 * H * hd}px) scale(${1 - 0.08 * hd})`;
      if ($('head')) {
        $('head').style.transform = ht;
        $('head').style.opacity = 1 - seg(p, 0.64, 0.92);
        $('head').style.filter = `blur(${seg(p, 0.66, 0.92) * 6}px)`;
      }
      if ($('sceneHead')) $('sceneHead').style.transform = ht;
      if (window.headMorph) window.headMorph(easeIO(seg(p, 0.01, 0.34)));

      const hh = seg(p, 0.005, 0.08);
      ['heroHi', 'heroHand'].forEach(id => {
        const el = $(id);
        if (el) {
          el.style.opacity = 1 - hh;
          el.style.translate = `0 ${-24 * hh}px`;
        }
      });

      const a = seg(p, 0.02, 0.16);
      const ca = document.querySelector('.copy-a');
      if (ca) {
        ca.style.opacity = 1 - a;
        ca.style.transform = `translateY(${-40 * a}px)`;
        ca.style.filter = `blur(${a * 8}px)`;
      }
      const cb = seg(p, 0.38, 0.48) * (1 - seg(p, 0.66, 0.80));
      const cB = document.querySelector('.copy-b');
      if (cB) {
        cB.style.opacity = cb;
        cB.style.transform = `translateY(${30 * (1 - seg(p, 0.38, 0.50))}px)`;
      }
      if ($('hint')) $('hint').style.opacity = 1 - seg(p, 0, 0.05);
    };

    const loop = () => {
      if (hero) {
        const r = hero.getBoundingClientRect();
        const target = clamp(-r.top / (r.height - VH()));
        cur = reduce ? target : cur + (target - cur) * 0.2;
        if (Math.abs(target - cur) < 5e-4) cur = target;
        if (r.bottom > 0) {
          renderHero(cur);
          gx += (mx - gx) * 0.05;
          gy += (my - gy) * 0.05;
          layers.forEach((l, d) => {
            const k = (d + 1) * 10;
            l.style.transform = `translate3d(${-gx * k * 1.4}px,${-gy * k - cur * VH() * 0.16 * (d + 1)}px,0)`;
          });
          if (glyphs) {
            const f = 1 - clamp(cur / 0.06);
            glyphs.style.opacity = f.toFixed(3);
          }
        }
      }
      requestAnimationFrame(loop);
    };
    loop();
  }

  // =========================================================================
  // 5. NAVIGATION, COPY EMAIL, BIO SCRUB & BACKGROUND COLOR TRANSITIONS
  // =========================================================================

  function initNavAndBio() {
    const nav = $('nav');
    const hl = $('hl');
    const links = [...document.querySelectorAll('.links a')];
    let anchorY = window.scrollY;
    let hidden = false;
    let hoverLink = null;

    const placeHL = (a) => {
      links.forEach(l => l.classList.toggle('lit', l === a));
      if (!a || !hl) {
        if (hl) hl.style.opacity = 0;
        return;
      }
      hl.style.opacity = 1;
      hl.style.left = a.offsetLeft + 'px';
      hl.style.width = a.offsetWidth + 'px';
    };

    links.forEach(a => a.addEventListener('pointerenter', () => { hoverLink = a; placeHL(a); }));
    if ($('links')) {
      $('links').addEventListener('pointerleave', () => {
        hoverLink = null;
        placeHL(links.find(l => l.classList.contains('on')));
      });
    }

    const navTick = () => {
      const y = window.scrollY;
      if (y < 80) { hidden = false; anchorY = y; }
      else if (!hidden && y - anchorY > 70) { hidden = true; anchorY = y; }
      else if (hidden && anchorY - y > 24) { hidden = false; anchorY = y; }
      else if ((hidden && y > anchorY) || (!hidden && y < anchorY)) anchorY = y;
      if (nav) nav.classList.toggle('away', hidden && !document.body.classList.contains('lock'));

      let on = null;
      for (const a of links) {
        const s = $(a.getAttribute('href').slice(1));
        if (s && s.getBoundingClientRect().top < VH() * 0.45) on = a;
      }
      if (window.scrollY < VH() * 1.2) on = null;
      links.forEach(a => a.classList.toggle('on', a === on));
      if (!hoverLink) placeHL(on);
    };
    window.addEventListener('scroll', navTick, { passive: true });
    navTick();

    // Copy email buttons
    const copyMail = async (btn, target) => {
      const addr = btn.dataset.email || btn.dataset.copy || 'atharvshewale19@gmail.com';
      try { await navigator.clipboard.writeText(addr); } catch {}
      btn.classList.add('ok');
      const prev = target.textContent;
      target.textContent = '✓';
      setTimeout(() => {
        btn.classList.remove('ok');
        target.textContent = prev;
      }, 1500);
    };
    if ($('mail')) $('mail').onclick = () => copyMail($('mail'), $('mail').querySelector('b'));
    document.querySelectorAll('[data-copy]').forEach(b => b.onclick = () => copyMail(b, b));

    // Dynamic section background color shift (#ffffff -> #eef0ff -> #ffffff)
    const secs = [...document.querySelectorAll('[data-bg]')];
    const heroTop = document.querySelector('.hero');
    const setBg = () => {
      let c = '#ffffff';
      const mid = VH() * 0.5;
      if (heroTop && heroTop.getBoundingClientRect().bottom < mid) {
        secs.forEach(s => {
          if (s.getBoundingClientRect().top < mid) c = s.dataset.bg;
        });
      }
      if (document.body.dataset.bg !== c) {
        document.body.dataset.bg = c;
        document.body.style.backgroundColor = c;
      }
    };
    window.addEventListener('scroll', setBg, { passive: true });
    setBg();

    // Reveal animations (.split & .rise)
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    }), { threshold: 0.14 });
    document.querySelectorAll('.split, .rise').forEach(el => io.observe(el));

    // Bio scrub
    const bio = $('bio');
    const about = $('about');
    if (bio && about) {
      const lines = [...bio.querySelectorAll('.ln:not(.lead)')];
      bio.classList.add('scrub');
      const updBio = () => {
        const r = about.getBoundingClientRect();
        const prog = clamp((-r.top + VH() * 0.25) / Math.max(1, r.height * 0.55));
        lines.forEach((l, i) => {
          if (prog >= i * 0.22) l.classList.add('lit');
        });
      };
      window.addEventListener('scroll', updBio, { passive: true });
      updBio();

      bio.querySelectorAll('[data-case]').forEach(ch => {
        ch.addEventListener('click', () => openCase(ch.dataset.case));
      });
    }
  }

  // =========================================================================
  // 6. PINNED 5-STEP PROCESS SECTION (#what)
  // =========================================================================

  function initCraftProcess() {
    const track = $('craftTrack');
    const scrWf = $('scrWf');
    const fin = $('fin');
    const notesWrap = $('notes');
    const linksSvg = $('linksSvg');
    const prCard = $('pr');
    const scan = $('scan');
    const fbadge = $('fbadge');
    const cap = $('cap');
    if (!track) return;

    if (scrWf) {
      scrWf.innerHTML = `<div class="wf-grid">
        <div class="wf-box"><div class="wf-line short"></div><div class="wf-line"></div><div class="wf-line"></div><div class="wf-line short"></div></div>
        <div class="wf-box"><div class="wf-line"></div><div class="wf-line short"></div><div class="wf-line"></div></div>
      </div>`;
    }
    if (fin) {
      fin.innerHTML = `<div class="fin-grid">
        <div class="fin-card">
          <div><h4>Sankalp · Underwriting Engine</h4><div class="fin-num">₹50,000</div></div>
          <span class="fin-pill">✓ Compliance Verified · 98.4%</span>
          <div class="fin-rows">
            <div><span>45-day UPI inflow</span><b>₹68,400</b></div>
            <div><span>Fallback SLA</span><b>Claude 3.5 · 0.6s</b></div>
          </div>
        </div>
        <div class="fin-card">
          <h4>5-Agent State</h4>
          <div class="fin-rows">
            <div><span>01 Aggregator</span><b>OK</b></div>
            <div><span>02 Scorer</span><b>Tier-B</b></div>
            <div><span>03 Risk Cap</span><b>Clamped</b></div>
            <div><span>04 Audit Log</span><b>SQLite ✓</b></div>
          </div>
        </div>
      </div>`;
    }

    const NOTES = [
      ['UPI Stream', '45-day cashflow & mandi inflows ingested.', 4, 24, -3],
      ['Gemini 2.5', 'Parses context & proposes credit tier.', 72, 22, 2],
      ['Claude 3.5', 'Auto-fallback if latency crosses 1.8s.', 3, 56, 2],
      ['Compliance', 'Deterministic code clamps cap to 75%.', 74, 58, -2]
    ];
    if (notesWrap) {
      notesWrap.innerHTML = NOTES.map(([title, text, lx, ty, nr]) =>
        `<div class="note-card" style="left:${lx}%;top:${ty}%;--nr:${nr}deg"><b>${title}</b>${text}</div>`
      ).join('');
    }

    const noteEls = notesWrap ? [...notesWrap.children] : [];
    const stepEls = [...document.querySelectorAll('#steps .si')];
    const barEls = [...document.querySelectorAll('#steps .bar')];
    const captions = [
      '01 · Ingesting 45-day rural UPI & mandi receipts.',
      '02 · Dual-LLM reasoning proposes structured JSON.',
      '03 · Scanning & enforcing deterministic Pydantic bounds.',
      '04 · Shipping verified PR #482 over WebSockets.',
      '05 · Measuring precision: 98.4% across credit audits.'
    ];

    const drawWires = () => {
      if (!linksSvg || !noteEls.length || !$('frame')) return;
      const fr = $('frame').getBoundingClientRect();
      const pr = track.querySelector('.craft-pin').getBoundingClientRect();
      linksSvg.innerHTML = '';
      noteEls.forEach((n, idx) => {
        if (!n.classList.contains('on')) return;
        const nr = n.getBoundingClientRect();
        const x1 = (nr.left < fr.left ? nr.right : nr.left) - pr.left;
        const y1 = nr.top + nr.height / 2 - pr.top;
        const x2 = (nr.left < fr.left ? fr.left + 30 : fr.right - 30) - pr.left;
        const y2 = fr.top + fr.height * (0.3 + idx * 0.14) - pr.top;
        const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        p.setAttribute('d', `M${x1},${y1} C${(x1 + x2) / 2},${y1} ${(x1 + x2) / 2},${y2} ${x2},${y2}`);
        p.setAttribute('fill', 'none');
        p.setAttribute('stroke', 'rgba(31,61,255,0.32)');
        p.setAttribute('stroke-width', '1.5');
        p.setAttribute('stroke-dasharray', '4 4');
        linksSvg.appendChild(p);
      });
    };

    const tickCraft = () => {
      const r = track.getBoundingClientRect();
      const P = clamp(-r.top / Math.max(1, r.height - VH()));
      const stepIdx = Math.min(4, Math.floor(P * 5));

      stepEls.forEach((s, i) => s.classList.toggle('on', i <= stepIdx));
      barEls.forEach((b, i) => b.classList.toggle('on', i < stepIdx));

      const wipe = seg(P, 0.28, 0.62);
      if ($('frame')) $('frame').style.setProperty('--wipe', wipe.toFixed(3));
      if (scan) scan.style.opacity = wipe > 0 && wipe < 1 ? '1' : '0';
      if (fbadge) fbadge.textContent = wipe > 0.7 ? 'LIVE SYSTEM' : 'WIREFRAME';

      noteEls.forEach((n, i) => n.classList.toggle('on', P > 0.12 + i * 0.1));
      if (prCard) prCard.classList.toggle('on', P > 0.68);
      if (cap) cap.textContent = captions[stepIdx] || '';
      drawWires();
    };

    stepEls.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        const y = track.offsetTop + (i / 4.5) * (track.offsetHeight - VH());
        window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
      });
    });

    window.addEventListener('scroll', tickCraft, { passive: true });
    window.addEventListener('resize', drawWires);
    tickCraft();
  }

  // =========================================================================
  // 7. RELIABILITY CURVE CHART (#growth)
  // =========================================================================

  function initGrowthChart() {
    const jr = $('jr');
    const svg = $('jrSvg');
    if (!jr || !svg) return;

    const FIX = [98, 96, 95, 98.4, 98.2, 98.4];
    const LEAK = [98, 86, 44, 34, 28, 24];
    const NS = 'http://www.w3.org/2000/svg';

    const el = (t, a) => {
      const e = document.createElementNS(NS, t);
      for (const k in a) e.setAttribute(k, a[k]);
      svg.appendChild(e);
      return e;
    };

    const smooth = (P) => P.map((p, i) => {
      if (!i) return `M${p[0]},${p[1]}`;
      const p0 = P[i - 2] || P[i - 1], p1 = P[i - 1], p3 = P[i + 1] || p;
      const c1 = [p1[0] + (p[0] - p0[0]) / 6, p1[1] + (p[1] - p0[1]) / 6];
      const c2 = [p[0] - (p3[0] - p1[0]) / 6, p[1] - (p3[1] - p1[1]) / 6];
      return `C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p[0]},${p[1]}`;
    }).join('');

    const draw = () => {
      [...svg.querySelectorAll(':not(defs):not(defs *)')].forEach(n => n.remove());
      const W = svg.clientWidth, H = svg.clientHeight;
      if (!W || !H) return;
      const lis = [...jr.querySelectorAll('.jrny li')];
      const x0 = jr.getBoundingClientRect().left;
      const xs = lis.map(li => li.getBoundingClientRect().left - x0 + 14);
      const y = (v) => 12 + (1 - v / 100) * (H - 24);
      const F = FIX.map((v, i) => [xs[i], y(v)]).concat([[W, y(98.4)]]);
      const L = LEAK.map((v, i) => [xs[i], y(v)]).concat([[W, y(22)]]);

      el('path', { d: `${smooth(F)}L${W},${H}L${xs[0]},${H}Z`, class: 'area' });
      el('path', { d: smooth(L), class: 'leaky' });
      el('path', { d: smooth(F), class: 'fixed' });
      F.slice(0, 6).forEach(([x, yy]) => el('circle', { cx: x, cy: yy, r: 5.5, class: 'dot' }));

      const t1 = el('text', { x: W - 4, y: y(98.4) - 10, 'text-anchor': 'end', class: 'tag b' });
      t1.textContent = 'guardrailed';
      const t2 = el('text', { x: W - 4, y: y(22) - 10, 'text-anchor': 'end', class: 'tag g' });
      t2.textContent = 'unchecked LLM';

      const cx = (xs[1] + xs[2]) / 2, cy = y((LEAK[1] + LEAK[2]) / 2);
      const tg = $('jrLeak');
      if (tg) {
        const tx = Math.max(8, cx - 54 - tg.offsetWidth);
        const ty = cy + 14;
        tg.style.left = tx + 'px';
        tg.style.top = ty + 'px';
        el('path', { d: `M${tx + tg.offsetWidth + 4},${ty + 14} C${tx + tg.offsetWidth + 24},${ty + 14} ${cx - 16},${cy + 8} ${cx - 6},${cy + 3}`, class: 'lk-line' });
        el('circle', { cx, cy, r: 10, class: 'lk-ping' });
        el('circle', { cx, cy, r: 5, class: 'lk' });
      }
    };

    draw();
    window.addEventListener('resize', draw);
  }

  // =========================================================================
  // 8. AI BENTO INTERACTIVE CARDS (MOBILE APP, PR CYCLER, MAGNETIC FIELD)
  // =========================================================================

  function initAIBento() {
    // 01: Interactive Mobile Liquid Glass UI
    const mob = $('aiMob');
    if (mob) {
      const feed = mob.querySelector('.am-feed');
      const savedGrid = mob.querySelector('.am-sg');
      const cnt = mob.querySelector('.am-cnt');
      const empty = mob.querySelector('.am-empty');
      const badge = mob.querySelector('.am-badge');
      const segCtrl = mob.querySelector('.am-seg');
      const tabs = mob.querySelectorAll('.am-tabs button');
      const stMob = mob.querySelector('.st-mob');

      const cardsData = [
        { id: 'sankalp', name: 'Sankalp Credit', meta: '5-Agent · 98.4%' },
        { id: 'odyssey', name: 'Project Odyssey', meta: '28 Indicators · FX' },
        { id: 'copilot', name: 'Financial Copilot', meta: 'FAISS RAG · VaR' },
        { id: 'sentimo', name: 'Sentimo Mesh', meta: '468pts · < 30ms' }
      ];
      const saved = new Set();

      const renderSaved = () => {
        if (cnt) cnt.textContent = saved.size ? `${saved.size} saved` : 'Nothing saved yet';
        if (empty) empty.style.display = saved.size ? 'none' : 'block';
        if (badge) {
          badge.textContent = saved.size;
          badge.classList.toggle('on', saved.size > 0);
        }
        if (savedGrid) {
          savedGrid.innerHTML = [...saved].map(id => {
            const c = cardsData.find(x => x.id === id);
            return `<div class="am-card"><b>♥ ${c.name}</b><span>${c.meta}</span></div>`;
          }).join('');
        }
      };

      if (feed) {
        feed.innerHTML = cardsData.map(c =>
          `<div class="am-card" data-id="${c.id}"><b>${c.name}</b><span>${c.meta} · double-tap</span></div>`
        ).join('');
        feed.addEventListener('dblclick', (e) => {
          const card = e.target.closest('.am-card');
          if (!card) return;
          if (saved.has(card.dataset.id)) saved.delete(card.dataset.id);
          else saved.add(card.dataset.id);
          renderSaved();
        });
      }

      if (segCtrl) {
        segCtrl.querySelectorAll('button').forEach((b, i) => {
          b.addEventListener('click', () => { segCtrl.dataset.i = String(i); });
        });
      }
      tabs.forEach((b, i) => {
        b.addEventListener('click', () => {
          stMob.classList.toggle('saved-tab', i === 1);
        });
      });
    }

    // 03: Frame-to-PR auto cycler
    const ship = $('aiShip');
    if (ship) {
      const stages = [...ship.querySelectorAll('.ap-sc')];
      const pills = [...ship.querySelectorAll('.ap-steps span')];
      const ttl = $('apTtl');
      const titles = ['Sankalp — pipeline', 'underwrite.py', 'terminal — pytest', 'PR #482 · merged'];
      let idx = 0;

      const showStage = (n) => {
        idx = n % stages.length;
        stages.forEach((s, i) => s.classList.toggle('on', i === idx));
        pills.forEach((p, i) => {
          p.className = i === idx ? 'on pla b' : '';
        });
        if (ttl) ttl.textContent = titles[idx];
      };
      pills.forEach((p, i) => p.addEventListener('click', () => showStage(i)));
      setInterval(() => showStage(idx + 1), 2600);
    }

    // 04: Interactive Magnetic Field & Hold-to-Ship
    const feel = $('aiFeel');
    if (feel) {
      const cv = feel.querySelector('.ah-cv');
      const btn = feel.querySelector('.ah-btn');
      const ctx = cv.getContext('2d');
      let W = 0, H = 0, mx = -999, my = -999, holding = false, prog = 0, burst = 0;

      const resize = () => {
        const r = cv.parentElement.getBoundingClientRect();
        W = cv.width = r.width;
        H = cv.height = r.height;
      };
      resize();
      window.addEventListener('resize', resize);

      cv.parentElement.addEventListener('pointermove', (e) => {
        const r = cv.getBoundingClientRect();
        mx = e.clientX - r.left;
        my = e.clientY - r.top;
      });
      cv.parentElement.addEventListener('pointerleave', () => { mx = -999; my = -999; });

      btn.addEventListener('pointerdown', () => { holding = true; btn.classList.remove('done'); });
      window.addEventListener('pointerup', () => { holding = false; });

      const drawField = () => {
        if (holding) {
          prog = Math.min(1, prog + 0.025);
          if (prog === 1 && !btn.classList.contains('done')) {
            btn.classList.add('done');
            burst = 1;
          }
        } else {
          prog = Math.max(0, prog - 0.04);
        }
        btn.style.setProperty('--p', prog.toFixed(3));
        burst *= 0.93;

        ctx.clearRect(0, 0, W, H);
        const step = 28;
        for (let y = 18; y < H; y += step) {
          for (let x = 18; x < W; x += step) {
            const dx = mx - x, dy = my - y;
            const d = Math.hypot(dx, dy);
            const ang = mx > 0 ? Math.atan2(dy, dx) : 0;
            const len = 8 + (mx > 0 && d < 120 ? (1 - d / 120) * 8 : 0) + burst * 10;
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(ang);
            ctx.beginPath();
            ctx.moveTo(-len * 0.5, 0);
            ctx.lineTo(len * 0.5, 0);
            ctx.strokeStyle = d < 110 || burst > 0.2 ? 'rgba(31,61,255,0.45)' : 'rgba(20,20,20,0.14)';
            ctx.lineWidth = 1.6;
            ctx.stroke();
            ctx.restore();
          }
        }
        if (!reduce) requestAnimationFrame(drawField);
      };
      drawField();
    }
  }

  // =========================================================================
  // 9. SELECTED WORK, SPOTLIGHT, VAULT (22 SYSTEMS) & CASE STUDY DRAWER
  // =========================================================================

  const scrim = $('scrim');
  const drawer = $('drawer');

  function openCase(id) {
    const p = projectsData.find(x => x.id === id);
    if (!p || !drawer) return;
    $('csCrumb').textContent = `${p.code} · ${p.categoryName}`;
    $('cs').innerHTML = `
      <h2>${p.title}</h2>
      <p class="cs-lead">${p.subtitle}</p>
      <div class="cs-sec"><h4>Problem &amp; Context</h4><p>${p.summary}</p></div>
      <div class="cs-sec"><h4>Architecture in Principle</h4><pre class="cs-pre">${p.architecture}</pre></div>
      <div class="cs-sec"><h4>Key Engineering Decisions</h4><ul class="cs-list">${p.features.map(f => `<li>${f}</li>`).join('')}</ul></div>
      <div class="cs-sec"><h4>Technology Stack</h4><div class="cs-tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div></div>
      <div><a class="btn" href="${p.github}" target="_blank" rel="noopener">View GitHub Repository ↗</a></div>
    `;
    scrim.classList.add('on');
    drawer.classList.add('on');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lock');
  }

  function closeCase() {
    if (!drawer) return;
    scrim.classList.remove('on');
    drawer.classList.remove('on');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lock');
  }

  function initWorkVault() {
    if ($('csClose')) $('csClose').onclick = closeCase;
    if (scrim) scrim.onclick = closeCase;
    window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeCase(); });

    // Security lock button
    const secBtn = $('runSecurityBtn');
    const wlMsg = $('wlMsg');
    if (secBtn && wlMsg) {
      secBtn.addEventListener('click', () => {
        wlMsg.textContent = 'CodeSentinel AST scan: 22 systems verified · 0 critical flaws · SARIF clean ✓';
      });
    }

    // Spotlight Sankalp toggle
    const wbTop = $('wbTop');
    const wbCard = wbTop?.closest('.wb-card');
    if (wbTop && wbCard) {
      wbTop.addEventListener('click', () => {
        const open = wbCard.classList.toggle('open');
        wbTop.setAttribute('aria-expanded', String(open));
      });
    }

    const grid = $('vaultGrid');
    const filterBtns = [...document.querySelectorAll('.vault-filters .vf')];

    const renderVault = (filter = 'all') => {
      if (!grid) return;
      const list = filter === 'all'
        ? projectsData
        : projectsData.filter(p => p.category === filter || p.secondaryCategory === filter);

      grid.innerHTML = list.map(p => `
        <article class="v-card ${flagshipIds.includes(p.id) ? 'flagship' : ''}" data-open-study="${p.id}" tabindex="0" role="button" aria-label="Inspect ${p.title}">
          <div class="v-top"><span>${p.code} · ${p.categoryName}</span><span>${p.metric}</span></div>
          <h3>${p.title}</h3>
          <p class="v-sub">${p.subtitle}</p>
          <div class="v-tags">${p.tags.slice(0, 4).map(t => `<span>${t}</span>`).join('')}</div>
        </article>
      `).join('');
    };

    renderVault('all');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => { b.classList.remove('on'); b.setAttribute('aria-selected', 'false'); });
        btn.classList.add('on');
        btn.setAttribute('aria-selected', 'true');
        renderVault(btn.dataset.filter);
      });
    });

    document.addEventListener('click', (e) => {
      const tr = e.target.closest('[data-open-study]');
      if (tr) openCase(tr.dataset.openStudy);
    });
  }

  // =========================================================================
  // 10. KNOLLING PLAYGROUND (#play) — EXACT ORIGINAL DECKERJ IMPLEMENTATION
  // =========================================================================

  function initKnolling() {
    const stage2 = $('knoll');
    const track = $('knollTrack');
    const kset = $('kset');
    const al = $('al');
    const sel = $('sel');
    const anno = $('anno');
    if (!stage2 || !track) return;

    const HULLS = window.KNOLL_HULLS || {};
    const ROWS3 = [
      ['tee-black', 'tee-white', 'jeans'],
      ['sunglasses', 'sneaker', 'airpods'],
      ['coffee', 'matcha', 'buncha'],
      ['guitar', 'beer', 'dumbbell']
    ];
    const ROWS2 = [
      ['tee-black', 'tee-white', 'jeans', 'sunglasses', 'sneaker', 'airpods'],
      ['coffee', 'matcha', 'buncha', 'guitar', 'beer', 'dumbbell']
    ];
    const APPS2 = [
      ['spotify', 'figma', 'claude-code', 'codex', 'cursor', 'expo'],
      ['blender', 'framer', 'linear', 'raycast', 'cmux', 'vercel'],
      ['asana', 'jira', 'wispr', 'perplexity', 'x']
    ];
    const APPS3 = [
      ['spotify', 'figma', 'claude-code', 'codex'],
      ['cursor', 'expo', 'blender', 'framer'],
      ['linear', 'raycast', 'cmux'],
      ['vercel', 'asana', 'jira'],
      ['wispr', 'perplexity', 'x']
    ];
    const APPN = APPS2.flat();
    let MODE = 'items';
    let ROWS = ROWS3;
    const KEEP = { airpods: true, buncha: true, matcha: true, beer: true, coffee: true };
    APPN.forEach(n => { KEEP[n] = true; });

    const SQ = {
      w: 384,
      h: 384,
      hull: [...Array(48).keys()].map(k => {
        const t = (k / 48) * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t);
        return [192 + 192 * Math.sign(c) * Math.pow(Math.abs(c), 0.4), 192 + 192 * Math.sign(s) * Math.pow(Math.abs(s), 0.4)];
      })
    };

    const META = {
      'tee-black': [250, 'Black tee', 'the uniform'],
      'tee-white': [240, 'White tee', 'the other uniform'],
      jeans: [265, 'Black denim', 'cuffed'],
      sneaker: [225, 'On Cloud', '10k steps of thinking'],
      sunglasses: [215, 'Blue lenses', 'yes, those'],
      guitar: [285, 'Strat', 'loud ideas, after hours'],
      dumbbell: [200, 'Dumbbell', 'gym before stand-up'],
      airpods: [190, 'AirPods', 'focus mode: on'],
      buncha: [240, 'Bún chả', 'favorite food, no contest'],
      coffee: [150, 'Coffee', 'morning fuel'],
      matcha: [185, 'Iced matcha', 'afternoon fuel'],
      beer: [175, 'Beer', 'Friday retro'],
      spotify: [150, 'Spotify', 'focus playlists on repeat'],
      blender: [150, 'Blender', 'every 3D thing on this site'],
      figma: [150, 'Figma', 'where it starts'],
      'claude-code': [150, 'Claude Code', 'pair programmer'],
      codex: [150, 'Codex', 'second opinion'],
      cmux: [150, 'cmux', 'home for the terminals'],
      asana: [150, 'Asana', 'what the team is on'],
      jira: [150, 'Jira', 'where tickets live'],
      wispr: [150, 'Wispr Flow', "talk, don't type"],
      x: [150, 'X', 'design timeline'],
      expo: [150, 'Expo', 'one codebase, every phone'],
      linear: [150, 'Linear', 'issues, but fast'],
      raycast: [150, 'Raycast', '⌘ space for everything'],
      cursor: [150, 'Cursor', 'tab, tab, tab'],
      framer: [150, 'Framer', 'sites that ship today'],
      vercel: [150, 'Vercel', 'deploy on push'],
      perplexity: [150, 'Perplexity', 'research rabbit holes']
    };

    const rot2 = (x, y, a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
    const NAMES = [...new Set([...ROWS3.flat(), ...ROWS2.flat()])];

    const items = [...NAMES, ...APPN].map((name, i) => {
      const app = APPN.includes(name);
      const set = app ? 'apps' : 'items';
      const idx = app ? APPN.indexOf(name) : NAMES.indexOf(name);
      const h = app ? SQ : (HULLS[name] || { w: 600, h: 600, hull: [[60, 60], [540, 60], [540, 540], [60, 540]] });
      const P2 = h.hull.map(([x, y]) => [x - h.w / 2, y - h.h / 2]);

      let best = { A: 1e18 };
      for (let k = 0; k < P2.length; k++) {
        const [x1, y1] = P2[k], [x2, y2] = P2[(k + 1) % P2.length];
        let th = Math.atan2(y2 - y1, x2 - x1);
        while (th > Math.PI / 4) th -= Math.PI / 2;
        while (th <= -Math.PI / 4) th += Math.PI / 2;
        const c = Math.cos(th), s = Math.sin(th);
        let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9;
        for (const [x, y] of P2) {
          const u = x * c + y * s, v = -x * s + y * c;
          u0 = Math.min(u0, u); u1 = Math.max(u1, u);
          v0 = Math.min(v0, v); v1 = Math.max(v1, v);
        }
        const A = (u1 - u0) * (v1 - v0);
        if (A < best.A) best = { A, th, bw: u1 - u0, bh: v1 - v0, uc: (u0 + u1) / 2, vc: (v0 + v1) / 2 };
      }

      const el = document.createElement('div');
      el.className = app ? 'k-it off gone' : 'k-it';
      el.innerHTML = `<img loading="lazy" decoding="async" src="assets/${app ? 'apps' : 'moments'}/${name}.webp" alt="${META[name][1]} — ${META[name][2]}" draggable="false">` +
        (name === 'airpods' ? '<span class="tunes" aria-hidden="true">' + ['♪', '♫', '♩', '♬', '♪', '♫'].map((n, k) => `<i style="--k:${k}">${n}</i>`).join('') + '</span>' : '');
      stage2.append(el);

      if (KEEP[name]) {
        let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9;
        for (const [x, y] of P2) {
          u0 = Math.min(u0, x); u1 = Math.max(u1, x);
          v0 = Math.min(v0, y); v1 = Math.max(v1, y);
        }
        best = { th: 0, bw: u1 - u0, bh: v1 - v0, uc: (u0 + u1) / 2, vc: (v0 + v1) / 2 };
      }

      const st = idx * 0.38 / ((app ? APPN.length : NAMES.length) - 1);
      return {
        name, i, set, idx, st, h, P: P2, el,
        size: META[name][0], title: META[name][1], sub: META[name][2],
        rot: -best.th, bw: best.bw, bh: best.bh, rc: rot2(best.uc, best.vc, best.th),
        x: 0, y: 0, a: 0, vx: 0, vy: 0, va: 0, f: 1, drag: null, init: false
      };
    });

    let W = 0, H = 0, K = [], S = [];
    const layout = () => {
      W = stage2.clientWidth;
      H = stage2.clientHeight;
      if (!W || !H) return;
      ROWS = MODE === 'apps' ? (W / H > 1.7 ? APPS2 : APPS3) : (W / H > 1.7 ? ROWS2 : ROWS3);
      const q4 = v => Math.round(v / 4) * 4;
      const sm = W < 600;
      const GAPS = ROWS.map(() => Array(8).fill(sm ? 16 : 32));
      const RG = sm ? 32 : 56;
      const f0 = it => it.size / Math.max(it.h.w, it.h.h);
      const rows = ROWS.map(r => r.map(n => items.find(it => it.name === n)));
      const gsum = ri => GAPS[ri].slice(0, rows[ri].length - 1).reduce((t, g) => t + g, 0);
      const wf = sm ? 0.9 : 0.7;
      const sc = Math.min(
        ...rows.map((r, ri) => (W * wf - gsum(ri)) / r.reduce((t, it) => t + it.bw * f0(it), 0)),
        (H * (sm ? 0.74 : 0.62) - RG * (rows.length - 1)) / rows.reduce((t, r) => t + Math.max(...r.map(it => it.bh * f0(it))), 0),
        1.2
      );

      rows.flat().forEach(it => {
        it.bw4 = Math.max(8, q4(it.bw * f0(it) * sc));
        it.f = it.bw4 / it.bw;
        it.bh4 = q4(it.bh * it.f);
      });

      const rhs = rows.map(r => q4(Math.max(...r.map(it => it.bh4))));
      let y = q4((H - (rhs.reduce((t, v) => t + v, 0) + RG * (rows.length - 1))) / 2 + (sm ? 22 : 6));
      if (anno) anno.innerHTML = '';
      let num = 0;

      rows.forEach((r, ri) => {
        const rh = rhs[ri];
        const rw = r.reduce((t, it) => t + it.bw4, 0) + gsum(ri);
        let x = q4((W - rw) / 2);
        r.forEach((it, k) => {
          const bw = it.bw4, cx = x + bw / 2, cy = y + rh / 2;
          const [ox, oy] = rot2(it.rc[0] * it.f, it.rc[1] * it.f, it.rot);
          K[it.i] = { x: cx - ox, y: cy - oy, a: it.rot };
          if (anno) {
            anno.insertAdjacentHTML('beforeend', `<span class="k-lab" style="left:${cx}px;top:${y + rh + 8}px"><b>${String(++num).padStart(2, '0')}</b>${sm ? '' : ' ' + it.title.toLowerCase()}</span>`);
            const g = GAPS[ri][k];
            if (k < r.length - 1) {
              anno.insertAdjacentHTML('beforeend', `<span class="k-gap" style="left:${x + bw}px;top:${cy}px;width:${g}px"><span>${g}</span></span>`);
            }
          }
          x += bw + (GAPS[ri][k] || 0);
          it.el.style.width = it.h.w * it.f + 'px';
          it.el.style.height = it.h.h * it.f + 'px';
          it.el.style.setProperty('--ts', Math.max(0.45, Math.min(1.1, it.bw4 / 110)).toFixed(2));
        });
        y += rh + RG;
      });

      for (const set of ['items', 'apps']) {
        let rSeed = set === 'apps' ? 29 : 11;
        const Rn = () => (rSeed = (rSeed * 16807) % 2147483647) / 2147483647;
        const grp = items.filter(it => it.set === set);
        const cols = W / H > 1.4 ? 5 : 3;
        const rws = Math.ceil(grp.length / cols);
        const cells = [...Array(cols * rws).keys()].sort(() => Rn() - 0.5);
        grp.forEach((it, n) => {
          const c = cells[n], cx = (c % cols + 0.5) / cols, cy = (Math.floor(c / cols) + 0.5) / rws;
          S[it.i] = {
            x: W * (0.08 + 0.84 * cx) + (Rn() - 0.5) * (W / cols) * 0.45,
            y: H * (0.1 + 0.8 * cy) + (Rn() - 0.5) * (H / rws) * 0.35,
            a: (Rn() - 0.5) * (set === 'apps' ? 0.8 : 1.3)
          };
          if (!it.init) { Object.assign(it, S[it.i]); it.init = true; }
        });
      }
    };
    layout();
    window.addEventListener('resize', layout);

    const inside = (it, px, py) => {
      const [lx, ly] = rot2(px - it.x, py - it.y, -it.a);
      const X = lx / it.f, Y = ly / it.f;
      let c = false;
      for (let i = 0, j = it.P.length - 1; i < it.P.length; j = i++) {
        const [xi, yi] = it.P[i], [xj, yj] = it.P[j];
        if ((yi > Y) !== (yj > Y) && X < ((xj - xi) * (Y - yi)) / (yj - yi) + xi) c = !c;
      }
      return c;
    };

    let z = 10, hover = null, dragging = null, down = null;
    const pick = (px, py) => items
      .filter(it => it.set === MODE)
      .sort((a, b) => (+b.el.style.zIndex || 0) - (+a.el.style.zIndex || 0))
      .find(it => inside(it, px, py));
    const local = e => {
      const r = stage2.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };

    stage2.addEventListener('pointermove', e => {
      const [px, py] = local(e);
      if (dragging) {
        dragging.drag = [px - dragging.drag[2], py - dragging.drag[3], dragging.drag[2], dragging.drag[3]];
        return;
      }
      hover = pick(px, py) || null;
      stage2.classList.toggle('hot', !!hover);
    });
    stage2.addEventListener('pointerleave', () => {
      if (!dragging) { hover = null; stage2.classList.remove('hot'); }
    });
    stage2.addEventListener('pointerdown', e => {
      if (e.target.closest('.al,.kset,.k-lux')) return;
      const [px, py] = local(e), it = pick(px, py);
      if (!it) return;
      e.preventDefault();
      stage2.setPointerCapture(e.pointerId);
      dragging = it; hover = it;
      it.el.style.zIndex = ++z;
      it.el.classList.add('drag');
      stage2.classList.add('grabbing');
      it.drag = [it.x, it.y, px - it.x, py - it.y];
      down = [e.clientX, e.clientY, performance.now()];
    });

    // Click easter eggs + pile + vacuum cleaner
    const ck = c => `<span class="egg-chip" style="--c:${c[0]};--t:${/^#f/i.test(c[0]) ? '#141414' : '#fff'}">`;
    const CUR = c => `<svg viewBox="0 0 12 16" width="18" height="24"><path d="M1 1v12.5l3.4-3.1 2.3 5 2.2-1-2.3-4.9H11z" fill="${c}" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
    const G = (chars, cols, sz = [20, 46]) => ({ chars, cols, sz });
    const C = (txt, col) => ({ txt, col });

    const EGG = {
      spotify: [G(['♪', '♫', '♬', '♩'], ['#1ed760', '#14b24c', '#0b0b0b']), C(['▶ now playing', 'on repeat', 'liked ♥', 'focus mix', 'deep work'], ['#1ed760', '#0b0b0b'])],
      blender: [G(['■', '●', '▲', '◆'], ['#f0761d', '#2f6fd8', '#f5a623']), C(['F12 · render', 'Ctrl Z', 'samples 4096'], ['#f0761d'])],
      figma: [{ cursor: [['you', '#a259ff'], ['design', '#f24e1e'], ['eng', '#1abcfe'], ['PM', '#0acf83'], ['Jan', '#ff7262']] }],
      'claude-code': [G(['✻', '✽', '✶', '✳', '·'], ['#d97757', '#c45f3f', '#e9a184']), C(['Thinking…', 'Clauding…', 'Reticulating…', 'Noodling…', '✻ Done'], ['#d97757'])],
      codex: [C(['{ }', '=>', 'fn()', '+ 42', '− 7', 'diff', 'git push'], ['#0d0d0d']), G(['{', '}', ';', '/'], ['#0d0d0d', '#10a37f'])],
      cmux: [C(['>_', '~/www', '⌘T', 'npm run dev', 'claude'], ['#3b5cff']), G(['❯', '›', '▍'], ['#5cc8ff', '#4a44f0'])],
      asana: [G(['🦄', '🐋', '🐙', '🔥', '🎉'], ['#000'], [30, 60]), G(['✓'], ['#f0507a', '#ff8a6b'])],
      jira: [C(['PROJ-482', 'To do', 'In review', 'Done ✓', 'Blocked', 'Story · 3pt'], ['#0b55d1'])],
      wispr: [C(['so basically', 'um', 'ship it', 'make it pop', 'new line', 'period.'], ['#2a2537']), G(['▍', '▌', '▎'], ['#433b5a', '#8b80b3'])],
      x: [G(['♥', '↻', '♥'], ['#f91880', '#00ba7c', '#0f1419']), C(['1.2K', 'ratio', 'gm', '+ follow'], ['#0f1419'])],
      expo: [C(['iOS', 'Android', 'web', 'expo start', 'OTA ↑'], ['#0d0d12']), G(['▢', '▯'], ['#0d0d12', '#4630eb'], [24, 52])],
      linear: [G(['◔', '◑', '◕', '●', '○'], ['#5e6ad2', '#8f98ff', '#26b5ce']), C(['LIN-128', 'In progress', 'Done', 'Cycle 42'], ['#5e6ad2'])],
      raycast: [C(['⌘ Space', '⌥ ⌘ K', 'Clipboard', 'Snippets', 'Window → left'], ['#e0284f']), G(['★'], ['#ff6363'])],
      cursor: [C(['Tab ⇥', 'Tab ⇥', '⌘ K', 'Accept', 'Tab ⇥'], ['#16181c'])],
      framer: [G(['▶', '◆', '◢'], ['#0a4fe8', '#3b8bff', '#0d0d0d']), C(['Publish', 'Live ●', 'framer.website'], ['#0a4fe8'])],
      vercel: [G(['▲'], ['#000', '#000', '#555'], [18, 52]), C(['● Ready', 'Deployed', 'Preview ↗'], ['#000'])],
      perplexity: [C(['[1]', '[2]', '[3]', 'Sources', 'Follow-up?'], ['#156e78']), G(['?', '✦'], ['#2fa3ae', '#156e78'])],
      'tee-black': [G(['👕'], ['#000'], [30, 58]), C(['the uniform', '× 7', 'size M'], ['#141414'])],
      'tee-white': [G(['👕'], ['#000'], [30, 58]), C(['the other uniform', 'fresh', '× 7'], ['#ffffff', '#141414'])],
      jeans: [G(['👖'], ['#000'], [30, 58]), C(['cuffed', 'black, always', '32 / 32'], ['#141414'])],
      sunglasses: [G(['🕶️', '😎', '☀️'], ['#000'], [30, 58]), C(['blue lenses', 'yes, those'], ['#3b6fd8'])],
      sneaker: [G(['👟', '💨'], ['#000'], [30, 58]), C(['10,000 steps', 'km 5', 'walking meeting'], ['#141414'])],
      airpods: [G(['🎧', '♪', '♫'], ['#8f8f8a', '#141414'], [26, 52]), C(['noise cancelling', 'focus mode: on'], ['#141414'])],
      coffee: [G(['☕', '~'], ['#6f4e37', '#000'], [30, 58]), C(['espresso', 'double', 'refill?'], ['#6f4e37'])],
      matcha: [G(['🍵', '🍃', '🧋'], ['#000'], [30, 58]), C(['iced matcha', 'oat milk', '3 pm'], ['#5f9b3a'])],
      buncha: [G(['🍜', '🥢', '🌿'], ['#000'], [30, 58]), C(['bún chả', 'no contest', 'Hanoi'], ['#b5651d'])],
      guitar: [G(['🎸', '⚡', '♪'], ['#e0282e', '#141414'], [30, 58]), C(['riff', 'turn it up', 'after hours'], ['#e0282e'])],
      beer: [G(['🍺', '🍻', '🫧'], ['#000'], [30, 58]), C(['na zdraví!', 'Friday retro', 'one more'], ['#d89a16'])],
      dumbbell: [G(['💪', '🏋️'], ['#000'], [30, 58]), C(['PR', '+ 5 kg', 'gym before stand-up'], ['#2f3fd1'])]
    };

    const eggs = [];
    let eggRaf = 0, eggLast = 0, layer = null, sucking = false;
    const pile = document.createElement('canvas');
    const pc = pile.getContext('2d');
    pile.className = 'k-pile';
    pile.setAttribute('aria-hidden', 'true');
    stage2.append(pile);

    const lux = document.createElement('button');
    lux.type = 'button';
    lux.className = 'k-lux';
    lux.setAttribute('aria-label', 'Vacuum up the mess');
    lux.innerHTML = '<span class="k-lux-tip">Click to clean up</span><i class="k-lux-ring"></i><img src="assets/obj/lux.webp" width="640" height="324" alt="" draggable="false" loading="lazy" decoding="async">';
    stage2.append(lux);

    const BIN = 6;
    let hmap = [], pW = 0, pH = 0, pDpr = 1;
    const recs = [], sprites = new Map();
    const DISP = '"Bricolage Grotesque",system-ui,"Apple Color Emoji","Segoe UI Emoji",sans-serif';
    const MONO = '"JetBrains Mono",ui-monospace,monospace';
    const CURP = new Path2D('M1 1v12.5l3.4-3.1 2.3 5 2.2-1-2.3-4.9H11z');

    const chip = (x, txt, bg, fg, font, padX, h, rad) => {
      x.font = font;
      const w = x.measureText(txt).width + padX * 2;
      x.fillStyle = bg;
      x.beginPath();
      x.roundRect(-w / 2, -h / 2, w, h, rad);
      x.fill();
      x.shadowColor = 'transparent';
      if (/^#f/i.test(bg)) { x.strokeStyle = 'rgba(0,0,0,.12)'; x.lineWidth = 1; x.stroke(); }
      x.fillStyle = fg;
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.fillText(txt, 0, 1);
    };

    const sprite2 = (d) => {
      const key = [d.k, d.txt, d.col, d.bg, d.size].join('|');
      let c = sprites.get(key);
      if (c) return c;
      const P2 = 12, w = d.w + P2 * 2, h = d.h + P2 * 2;
      c = document.createElement('canvas');
      c.width = Math.ceil(w * pDpr);
      c.height = Math.ceil(h * pDpr);
      c.w = w; c.h = h;
      const x = c.getContext('2d');
      x.scale(pDpr, pDpr);
      x.translate(w / 2, h / 2);
      if (d.k === 'g') {
        x.font = `700 ${d.size}px ${DISP}`;
        x.fillStyle = d.col;
        x.textAlign = 'center';
        x.textBaseline = 'middle';
        x.fillText(d.txt, 0, 0);
      } else if (d.k === 'c') {
        x.shadowColor = 'rgba(0,0,0,.2)'; x.shadowBlur = 8; x.shadowOffsetY = 3;
        chip(x, d.txt, d.bg, /^#f/i.test(d.bg) ? '#141414' : '#fff', `600 13px ${MONO}`, 11, 25, 12.5);
      } else {
        x.save();
        x.translate(-d.w / 2, -d.h / 2);
        x.scale(1.5, 1.5);
        x.fillStyle = d.col; x.strokeStyle = '#fff'; x.lineWidth = 0.8; x.lineJoin = 'round';
        x.fill(CURP); x.stroke(CURP);
        x.restore();
        x.font = `600 12px ${DISP}`;
        const cw = x.measureText(d.txt).width + 16;
        x.translate(-d.w / 2 + 20 + cw / 2, -d.h / 2 + 26);
        chip(x, d.txt, d.col, '#fff', `600 12px ${DISP}`, 8, 20, 6);
      }
      sprites.set(key, c);
      return c;
    };

    const stamp = (q, x = q.lx, y = q.ly, rot = q.rot, sc = 1, al2 = 1) => {
      const c = q.spr;
      pc.setTransform(pDpr * sc, 0, 0, pDpr * sc, x * pDpr, y * pDpr);
      if (rot) pc.rotate(rot);
      pc.globalAlpha = al2;
      pc.drawImage(c, -c.w / 2, -c.h / 2, c.w, c.h);
      pc.globalAlpha = 1;
    };

    const redraw = () => {
      pc.setTransform(1, 0, 0, 1, 0, 0);
      pc.clearRect(0, 0, pile.width, pile.height);
      for (const q of recs) stamp(q);
    };

    const pileSize = () => {
      if (stage2.clientWidth === pW && stage2.clientHeight === pH) return;
      const oW = pW, oH = pH;
      pW = stage2.clientWidth; pH = stage2.clientHeight;
      pDpr = Math.min(2, window.devicePixelRatio || 1);
      pile.width = Math.round(pW * pDpr);
      pile.height = Math.round(pH * pDpr);
      hmap = new Array(Math.ceil(pW / BIN) + 2).fill(0);
      if (oW && recs.length) {
        for (const q of recs) { q.lx *= pW / oW; q.ly = pH - (oH - q.ly); }
        redraw();
      }
    };
    pileSize();
    window.addEventListener('resize', pileSize);

    const hAt = x => (x < 0 || x >= pW ? pH : hmap[Math.floor(x / BIN)]);
    const hIn = x => hmap[Math.max(0, Math.min(hmap.length - 1, Math.floor(x / BIN)))];
    const support = (lx, half) => {
      let m = 0;
      const a = Math.max(0, Math.floor((lx - half) / BIN));
      const b = Math.min(hmap.length - 1, Math.floor((lx + half) / BIN));
      for (let k = a; k <= b; k++) if (hmap[k] > m) m = hmap[k];
      return m;
    };

    const land = (p, lx, rot) => {
      p.el.remove();
      const sup = support(lx, p.w * 0.28);
      const ly = Math.max(p.h * 0.42, pH - sup - p.h * 0.4);
      const q = { spr: sprite2(p.d), lx, ly, rot };
      recs.push(q);
      stamp(q);
      const half = p.w * 0.48, t = Math.tan(rot);
      const a = Math.max(0, Math.floor((lx - half) / BIN));
      const b = Math.min(hmap.length - 1, Math.floor((lx + half) / BIN));
      for (let k = a; k <= b; k++) {
        const dx = k * BIN + BIN / 2 - lx;
        hmap[k] = Math.max(hmap[k], Math.min(pH, pH - ly + p.h * 0.36 - dx * t));
      }
      lux.classList.add('on');
    };

    lux.addEventListener('click', () => {
      if (sucking || (reduce && !recs.length)) return;
      sucking = true;
      lux.classList.add('suck');
      const r = stage2.getBoundingClientRect();
      for (const p of eggs) {
        recs.push({ spr: sprite2(p.d), lx: p.x - r.left, ly: p.y - r.top, rot: (p.r * Math.PI) / 180 });
        p.el.remove();
      }
      eggs.length = 0;
      const lr = lux.getBoundingClientRect();
      const nx = lr.left - r.left + lr.width * 0.04;
      const ny = lr.top - r.top + lr.height * 0.68;
      let maxD = 1;
      for (const q of recs) {
        q.d0 = Math.hypot(q.lx - nx, q.ly - ny);
        if (q.d0 > maxD) maxD = q.d0;
      }
      const T0 = performance.now(), SPAN = 0.9, FLY = 0.5;
      const step = (now) => {
        const t = (now - T0) / 1000;
        pc.setTransform(1, 0, 0, 1, 0, 0);
        pc.clearRect(0, 0, pile.width, pile.height);
        let left = 0;
        for (const q of recs) {
          const k = (t - (q.d0 / maxD) * SPAN) / FLY;
          if (k >= 1) continue;
          left++;
          if (k <= 0) { stamp(q); continue; }
          const e = k * k * k, cx = (q.lx + nx) / 2, cy = Math.min(q.ly, ny) - 60, u = 1 - e;
          stamp(q, u * u * q.lx + 2 * u * e * cx + e * e * nx, u * u * q.ly + 2 * u * e * cy + e * e * ny, q.rot + e * 6, 1 - e * 0.85, 1 - e * e * 0.6);
        }
        if (left) requestAnimationFrame(step);
        else {
          recs.length = 0; hmap.fill(0); redraw(); sucking = false;
          lux.classList.remove('suck');
          setTimeout(() => lux.classList.remove('on'), 350);
        }
      };
      requestAnimationFrame(step);
    });

    let tapped = false;
    try { tapped = localStorage.getItem('jd-tapped') === '1'; } catch {}
    const tap = document.createElement('div');
    tap.className = 'k-tap';
    tap.setAttribute('aria-hidden', 'true');
    tap.innerHTML = '<i></i><i></i><svg viewBox="0 0 12 16"><path d="M1 1v12.5l3.4-3.1 2.3 5 2.2-1-2.3-4.9H11z" fill="#fff" stroke="#141414" stroke-width="1.3" stroke-linejoin="round"/></svg><b>click me</b>';
    stage2.append(tap);
    const TAPON = { items: 'airpods', apps: 'spotify' };

    const eggTick = (now) => {
      const dt = Math.min(0.033, (now - eggLast) / 1000);
      eggLast = now;
      const r = stage2.getBoundingClientRect();
      const live = r.bottom > 0 && r.top < VH();
      for (let i = eggs.length - 1; i >= 0; i--) {
        const p = eggs[i];
        p.t += dt;
        if (p.vy < 0) { p.vy += 300 * p.sp * dt; p.vy *= 0.975; p.vx *= 0.985; }
        else { p.vy += 2600 * p.sp * dt; p.vx *= 0.99; }
        p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt * (p.vy < 0 ? 1 : 0.5);
        if (live && !sucking) {
          const lo = r.left + p.w * 0.5, hi = r.right - p.w * 0.5;
          if (p.y > r.top && (p.x < lo || p.x > hi)) {
            p.x = Math.min(hi, Math.max(lo, p.x));
            p.vx *= -0.4;
          }
          const lx = p.x - r.left, sup = support(lx, p.w * 0.28), floor = r.top + pH - sup;
          if (p.vy > 0 && p.y + p.h * 0.4 >= floor) {
            const hl2 = hAt(lx - p.w * 0.5), hr = hAt(lx + p.w * 0.5), side = hl2 <= hr ? -1 : 1;
            if (sup - Math.min(hl2, hr) > p.h * 0.55 && (p.tp = (p.tp || 0) + 1) < 12) {
              p.y = floor - p.h * 0.4; p.vy = 30 * p.sp; p.vx = side * (130 + Math.random() * 150) * p.sp;
              p.vr = side * (p.d.k === 'g' ? 320 : 140);
            } else {
              const slope = Math.max(-0.45, Math.min(0.45, -Math.atan2(hIn(lx + p.w * 0.5) - hIn(lx - p.w * 0.5), p.w * 1.1)));
              land(p, lx, p.d.k === 'g' ? ((p.r % 360) * Math.PI) / 180 * 0.4 : slope + (Math.random() - 0.5) * 0.12);
              eggs.splice(i, 1);
              continue;
            }
          }
        }
        if (p.t > 9 || p.y > window.innerHeight + 120) {
          p.el.remove(); eggs.splice(i, 1); continue;
        }
        p.el.style.transform = `translate3d(${p.x}px,${p.y}px,0) translate(-50%,-50%) rotate(${p.r}deg) scale(${Math.min(1, p.t * 3)})`;
      }
      eggRaf = eggs.length ? requestAnimationFrame(eggTick) : 0;
    };

    const egg = (it) => {
      if (!tapped) { tapped = true; try { localStorage.setItem('jd-tapped', '1'); } catch {} }
      it.el.classList.remove('boop');
      void it.el.offsetWidth;
      it.el.classList.add('boop');
      if (reduce) return;
      if (!layer) {
        layer = document.createElement('div');
        layer.className = 'egg';
        layer.setAttribute('aria-hidden', 'true');
        document.body.append(layer);
      }
      pileSize();
      const r = stage2.getBoundingClientRect(), ox = r.left + it.x, oy = r.top + it.y;
      const sp = Math.max(window.innerWidth, VH()) / 900;
      const kinds = EGG[it.name] || [];
      const pickK = () => kinds[Math.floor(Math.random() * kinds.length)];
      const rnd2 = a => a[Math.floor(Math.random() * a.length)];
      const born = [];

      for (let n = 0, N = window.innerWidth < 600 ? 12 : 22; n < N; n++) {
        const k = pickK();
        if (!k) break;
        const el = document.createElement('span');
        let rot = 1, d;
        if (k.cursor) {
          const [nm, col] = rnd2(k.cursor);
          d = { k: 'u', txt: nm, col };
          el.innerHTML = CUR(col) + `<span class="egg-chip" style="--c:${col}">${nm}</span>`;
          el.className = 'egg-p egg-cur';
          rot = 0.15;
        } else if (k.chars) {
          d = { k: 'g', txt: rnd2(k.chars), col: rnd2(k.cols), size: Math.round(k.sz[0] + Math.random() * (k.sz[1] - k.sz[0])) };
          el.textContent = d.txt;
          el.className = 'egg-p';
          el.style.color = d.col;
          el.style.fontSize = d.size + 'px';
        } else {
          d = { k: 'c', txt: rnd2(k.txt), bg: rnd2(k.col) };
          el.innerHTML = ck([d.bg]) + d.txt + '</span>';
          el.className = 'egg-p';
          rot = 0.25;
        }
        layer.append(el);
        const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.2;
        const v = (300 + Math.random() * 420) * sp;
        born.push({ el, d, x: ox, y: oy, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 140 * sp, r: (Math.random() - 0.5) * 30, vr: (Math.random() - 0.5) * 160 * rot, t: 0, sp });
      }
      for (const p of born) {
        p.w = p.el.offsetWidth; p.h = p.el.offsetHeight; p.d.w = p.w; p.d.h = p.h;
        eggs.push(p);
      }
      if (!eggRaf) { eggLast = performance.now(); eggRaf = requestAnimationFrame(eggTick); }
    };

    const end = e => {
      if (!dragging) return;
      if (down && e && e.type === 'pointerup' && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 7 && performance.now() - down[2] < 400) {
        egg(dragging);
      }
      dragging.el.classList.remove('drag');
      dragging.va += (Math.random() - 0.5) * 0.06;
      dragging.drag = null;
      dragging = null;
      stage2.classList.remove('grabbing');
    };
    stage2.addEventListener('pointerup', end);
    stage2.addEventListener('pointercancel', end);

    let P = 0;
    if (al) {
      al.onclick = () => {
        const r = track.getBoundingClientRect(), top = r.top + window.scrollY;
        const dest = P < 0.5 ? top + (track.offsetHeight - VH()) * 0.82 : top;
        window.scrollTo({ top: dest, behavior: reduce ? 'auto' : 'smooth' });
      };
    }

    const hideT = {};
    if (kset) {
      kset.addEventListener('click', e => {
        const b = e.target.closest('button');
        if (!b || b.dataset.set === MODE) return;
        MODE = b.dataset.set;
        kset.dataset.on = MODE;
        kset.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        hover = null;
        stage2.classList.remove('hot');
        layout();
        for (const it of items) {
          clearTimeout(hideT[it.i]);
          if (it.set !== MODE) {
            it.el.style.transitionDelay = it.idx * 18 + 'ms';
            it.el.classList.add('off');
            hideT[it.i] = setTimeout(() => it.el.classList.add('gone'), 420 + it.idx * 18);
            continue;
          }
          const e2 = easeIO(seg(P, it.st, 0.62 + it.st)), s0 = S[it.i], k0 = K[it.i] || s0;
          it.x = s0.x + (k0.x - s0.x) * e2;
          it.y = s0.y + (k0.y - s0.y) * e2 - 26;
          it.a = s0.a + (k0.a - s0.a) * e2;
          it.vx = it.vy = it.va = 0;
          it.el.style.transitionDelay = 120 + it.idx * 40 + 'ms';
          it.el.classList.remove('gone');
          void it.el.offsetWidth;
          it.el.classList.remove('off');
          const el = it.el;
          setTimeout(() => { el.style.transitionDelay = ''; }, 1200);
        }
      });
    }

    const selName = sel ? sel.querySelector('.sel-name') : null;
    const selDim = sel ? sel.querySelector('.sel-dim') : null;

    const tick = () => {
      const r = track.getBoundingClientRect();
      if (r.bottom > -100 && r.top < VH() + 100) {
        P = seg(-r.top / Math.max(1, r.height - VH()), 0.06, 0.72);
        stage2.style.setProperty('--p', P.toFixed(3));
        if (al) al.style.setProperty('--p', P.toFixed(3));
        if (anno) anno.style.opacity = seg(P, 0.86, 1).toFixed(3);

        for (const it of items) {
          if (it.set !== MODE && it.el.classList.contains('gone')) continue;
          const e = easeIO(seg(P, it.st, 0.62 + it.st));
          const s0 = S[it.i], k0 = K[it.i] || s0;
          let tx = s0.x + (k0.x - s0.x) * e;
          let ty = s0.y + (k0.y - s0.y) * e;
          let ta = s0.a + (k0.a - s0.a) * e;
          if (it.drag) { tx = it.drag[0]; ty = it.drag[1]; ta = it.a; }
          const kk = it.drag ? 0.35 : 0.085, dd = it.drag ? 0.5 : 0.76;
          it.vx = (it.vx + (tx - it.x) * kk) * dd;
          it.vy = (it.vy + (ty - it.y) * kk) * dd;
          it.va = (it.va + (ta - it.a) * kk) * dd;
          it.x += it.vx; it.y += it.vy; it.a += it.va;
          const w = it.h.w * it.f, h = it.h.h * it.f;
          it.el.style.transform = `translate3d(${it.x - w / 2}px,${it.y - h / 2}px,0) rotate(${it.a}rad)`;
        }

        if (tapped) {
          tap.classList.remove('on');
        } else {
          const itTap = items.find(x => x.name === TAPON[MODE]);
          if (itTap) {
            tap.style.transform = `translate3d(${itTap.x + itTap.h.w * itTap.f * 0.18}px,${itTap.y + itTap.h.h * itTap.f * 0.12}px,0)`;
            tap.classList.toggle('on', !dragging && P > 0.02);
          }
        }

        if (hover && sel && selName && selDim) {
          const it = hover;
          const [ox, oy] = rot2(it.rc[0] * it.f, it.rc[1] * it.f, it.a);
          const bw = it.bw4, bh = it.bh4, ang = it.a - it.rot;
          sel.style.width = bw + 'px';
          sel.style.height = bh + 'px';
          sel.style.transform = `translate(${it.x + ox - bw / 2}px,${it.y + oy - bh / 2}px) rotate(${ang}rad)`;
          selName.textContent = `${it.title} — ${it.sub}  ·  click me`;
          selName.style.transform = `rotate(${-ang}rad)`;
          selDim.textContent = `${Math.round(bw)} × ${Math.round(bh)}`;
          sel.classList.add('on');
        } else if (sel) {
          sel.classList.remove('on');
        }
      }
      requestAnimationFrame(tick);
    };
    tick();
  }

  // =========================================================================
  // 11. FOOTER LIVE CLOCKS & GIANT WORDMARK (#contact)
  // =========================================================================

  function initFooter() {
    const word = $('ftWord');
    if (word) {
      const span = word.querySelector('.ft-l');
      if (span) span.textContent = 'ATHARV';
    }

    const rows = $('tzRows');
    const ov = $('tzOv');
    if (!rows) return;

    const CITIES = [
      ['Kolhapur', 'Asia/Kolkata', '🇮🇳', true],
      ['Singapore', 'Asia/Singapore', '🇸🇬', false],
      ['London', 'Europe/London', '🇬🇧', false],
      ['San Francisco', 'America/Los_Angeles', '🇺🇸', false]
    ];
    const KR = ['-2deg', '1.5deg', '-1deg', '2deg'];
    const fmts = CITIES.map(c => new Intl.DateTimeFormat('en-GB', { timeZone: c[1], hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }));
    const mins = (f, d) => {
      const parts = f.formatToParts(d);
      const get = t => +parts.find(x => x.type === t).value;
      return get('hour') * 60 + get('minute');
    };
    const mood = (m) => m < 420 ? '🌙 asleep' : m < 540 ? '☕ coffee first' : m < 720 ? '💻 shipping code' : m < 780 ? '🍛 lunch' : m < 1080 ? '🎧 deep work' : m < 1320 ? '⚡ evening build' : '🌙 asleep';
    const pc = (v) => (v / 14.4).toFixed(3) + '%';

    rows.innerHTML = CITIES.map((c, i) => `
      <div class="tzc${c[3] ? ' home' : ''}" style="--kr:${KR[i]}">
        ${c[3] ? '<span class="hq">home base</span>' : ''}
        <div class="tzc-h">${c[0]}<span>${c[2]}</span></div>
        <div class="tzc-t">--:--</div>
        <span class="tzc-m"></span>
        <div class="tzc-d"></div>
      </div>
    `).join('');

    const cards = [...rows.children];
    const tzTick = () => {
      const d = new Date();
      const home = mins(fmts[0], d);
      const cover = new Uint8Array(1440);
      const offs = [];
      CITIES.forEach((c, i) => {
        let off = mins(fmts[i], d) - home;
        if (off > 720) off -= 1440;
        if (off < -720) off += 1440;
        offs[i] = off;
        const a = ((540 - off) % 1440 + 1440) % 1440;
        for (let k = 0; k < 540; k++) cover[(a + k) % 1440]++;
      });
      let o0 = -1, o1 = -1;
      for (let k = 0; k < 1440; k++) {
        if (cover[k] >= 3) {
          if (o0 < 0) o0 = k;
          o1 = k + 1;
        }
      }
      CITIES.forEach((c, i) => {
        const m = mins(fmts[i], d);
        cards[i].querySelector('.tzc-t').textContent = fmts[i].format(d);
        cards[i].querySelector('.tzc-m').textContent = mood(m);
        const u = o0 >= 0 ? ((o0 + offs[i]) % 1440 + 1440) % 1440 : -1;
        cards[i].querySelector('.tzc-d').innerHTML =
          `<i style="left:${pc(540)};width:${pc(540)}"></i>` +
          (u >= 0 ? `<u style="left:${pc(u)};width:${pc(Math.min(360, o1 - o0))}"></u>` : '') +
          `<b style="left:${pc(m)}"></b>`;
      });
      if (ov) ov.textContent = '✦ available for AI & Quant engineering roles';
    };
    tzTick();
    setInterval(tzTick, 20000);
  }

  // =========================================================================
  // BOOT
  // =========================================================================

  document.addEventListener('DOMContentLoaded', () => {
    build3DSprites();
    animate3DCanvases();
    initStipplePortrait();
    initHero();
    initNavAndBio();
    initCraftProcess();
    initGrowthChart();
    initAIBento();
    initWorkVault();
    initKnolling();
    initFooter();
  });
})();
