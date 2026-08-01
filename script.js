document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // 1. INTERACTIVE PARTICLE CANVAS BACKGROUND
    // ==========================================================================
    const canvas = document.getElementById('particleCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        const particles = [];
        const particleCount = Math.min(Math.floor(width / 22), 65);
        let mouse = { x: null, y: null, radius: 140 };

        window.addEventListener('mousemove', (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.45;
                this.vy = (Math.random() - 0.5) * 0.45;
                this.radius = Math.random() * 1.8 + 1;
                this.color = Math.random() > 0.5 ? 'rgba(16, 185, 129, 0.4)' : 'rgba(99, 102, 241, 0.35)';
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.fill();
            }
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        const animateParticles = () => {
            ctx.clearRect(0, 0, width, height);

            particles.forEach((p, idx) => {
                p.update();
                p.draw();

                // Draw distance lines between nearby particles
                for (let j = idx + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p.x - p2.x;
                    const dy = p.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 110) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `rgba(99, 102, 241, ${0.12 * (1 - dist / 110)})`;
                        ctx.lineWidth = 0.6;
                        ctx.stroke();
                    }
                }

                // Distance line to cursor
                if (mouse.x && mouse.y) {
                    const mdx = p.x - mouse.x;
                    const mdy = p.y - mouse.y;
                    const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
                    if (mdist < mouse.radius) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(mouse.x, mouse.y);
                        ctx.strokeStyle = `rgba(16, 185, 129, ${0.3 * (1 - mdist / mouse.radius)})`;
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    }
                }
            });

            requestAnimationFrame(animateParticles);
        };

        animateParticles();
    }

    // ==========================================================================
    // 2. 3D TILT MICRO-INTERACTIONS ON CARDS
    // ==========================================================================
    const tiltCards = document.querySelectorAll('.tilt-card');
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -6;
            const rotateY = ((x - centerX) / centerX) * 6;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        });
    });

    // ==========================================================================
    // 3. ANIMATED NUMBER COUNTERS & SVG PROGRESS RINGS
    // ==========================================================================
    let countersTriggered = false;
    let ringsTriggered = false;

    const animateCounters = () => {
        document.querySelectorAll('.counter').forEach(el => {
            const target = parseInt(el.getAttribute('data-target'));
            let count = 0;
            const step = Math.ceil(target / 40);
            const timer = setInterval(() => {
                count += step;
                if (count >= target) {
                    el.innerText = target;
                    clearInterval(timer);
                } else {
                    el.innerText = count;
                }
            }, 35);
        });

        document.querySelectorAll('.counter-float').forEach(el => {
            const target = parseFloat(el.getAttribute('data-target'));
            let count = 0;
            const timer = setInterval(() => {
                count += 2.4;
                if (count >= target) {
                    el.innerText = target.toFixed(1);
                    clearInterval(timer);
                } else {
                    el.innerText = count.toFixed(1);
                }
            }, 30);
        });
    };

    const animateRings = () => {
        document.querySelectorAll('.ring-fill').forEach(ring => {
            const percent = parseFloat(ring.getAttribute('data-percent'));
            const circumference = 314.159;
            const offset = circumference - (circumference * percent) / 100;
            ring.style.strokeDashoffset = offset;
        });
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (!countersTriggered && entry.target.classList.contains('hero-stats-bento')) {
                    countersTriggered = true;
                    animateCounters();
                }
                if (!ringsTriggered && entry.target.classList.contains('metrics-visualizer-grid')) {
                    ringsTriggered = true;
                    animateRings();
                }
            }
        });
    }, { threshold: 0.2 });

    const statsGrid = document.querySelector('.hero-stats-bento');
    const metricsGrid = document.querySelector('.metrics-visualizer-grid');
    if (statsGrid) statsObserver.observe(statsGrid);
    if (metricsGrid) statsObserver.observe(metricsGrid);

    // ==========================================================================
    // 4. LIVE AI AGENT PROMPT PLAYGROUND SIMULATOR
    // ==========================================================================
    const promptPresets = {
        sankalp: {
            input: `{
  "agent_target": "Sankalp Microloan Scout",
  "applicant_id": "APPL-9824",
  "input_sources": ["UPI_Flows", "Mandi_Receipts", "Utility_Bills"],
  "simulation_params": {
    "transaction_count": 18,
    "avg_monthly_inflow": 42000,
    "consent_token": "VERIFIED_VALID"
  }
}`,
            logs: [
                "[00.02s] Dispatched payload to Multi-Agent Orchestrator (FastAPI).",
                "[00.18s] Step 1: Normalizing 45-day UPI transaction frequency...",
                "[00.42s] Step 2: Gemini 2.5 Pro Prompt Evaluation: Alternative Credit Score = 742.",
                "[00.85s] Step 3: Monte Carlo Risk Engine: Default probability < 1.4%.",
                "[01.12s] Step 4: Compliance Guardrail: Verified RBI lending caps.",
                "[01.35s] Step 5: WebSockets output packet generated:",
                `{\n  "status": "APPROVED",\n  "credit_score": 742,\n  "recommended_loan_ceiling": 35000,\n  "risk_tier": "TIER_1_LOW_RISK"\n}`
            ]
        },
        copilot: {
            input: `{
  "agent_target": "AI Financial Copilot",
  "ticker": "AAPL",
  "features": ["OHLCV_30D", "FinBERT_News_Feed"],
  "models": ["XGBoost_Predictor", "FAISS_Vector_Store"]
}`,
            logs: [
                "[00.04s] Fetched 1,000 OHLCV bars + 15 financial RSS news headlines.",
                "[00.22s] XGBoost Technical Indicator Model: 5-Day forecast = +3.25%.",
                "[00.58s] Monte Carlo VaR Simulation: 95% Daily VaR = -1.82%. Sharpe Ratio = 2.14.",
                "[00.95s] FAISS Vector Store: Retrieved 3 SEC 10-K quarterly disclosure vectors.",
                "[01.20s] Generated Natural Language Synthesis:",
                `{\n  "signal": "BULLISH",\n  "target_price": 242.50,\n  "var_95": "-1.82%",\n  "sentiment_score": 0.88\n}`
            ]
        },
        sentimo: {
            input: `{
  "agent_target": "Sentimo Face Mesh Engine",
  "stream_source": "Webcam_60FPS_Input",
  "landmarks_count": 468,
  "inference_target": "Micro_Expression_Valence"
}`,
            logs: [
                "[00.01s] Ingested 60 FPS video frame tensor.",
                "[00.08s] MediaPipe 3D Landmark Extractor: Tracked 468 spatial node coordinates.",
                "[00.18s] PyTorch Classifier: Micro-expression valence = Focus / Concentration.",
                "[00.25s] Inference complete in 24ms:",
                `{\n  "latency_ms": 24,\n  "expression": "Focused",\n  "drowsiness_metric": 0.04,\n  "confidence": 0.96\n}`
            ]
        },
        firmcrypt: {
            input: `{
  "agent_target": "FirmCrypt Firmware Auditor",
  "firmware_binary": "banking_gateway_v4.bin",
  "entropy_scan": true,
  "cipher_audit": ["DES", "MD5", "Hardcoded_RSA_Keys"]
}`,
            logs: [
                "[00.03s] Disassembling firmware binary region (0x0004000 - 0x00A0000)...",
                "[00.35s] Entropy analysis completed: Unencrypted region detected at offset 0x12F0.",
                "[00.78s] Signature Matcher: 1 Weak Cipher found (Legacy DES Key Constant).",
                "[01.10s] Audit Report Generated:",
                `{\n  "cvss_score": 7.5,\n  "vulnerability": "Hardcoded Legacy DES Key",\n  "recommendation": "Migrate to AES-256-GCM"\n}`
            ]
        }
    };

    let activePresetKey = 'sankalp';
    const playgroundInput = document.getElementById('playgroundInput');
    const playgroundOutput = document.getElementById('playgroundOutput');
    const runPlaygroundBtn = document.getElementById('runPlaygroundBtn');
    const playgroundStatus = document.getElementById('playgroundStatus');
    const presetBtns = document.querySelectorAll('.prompt-preset-btn');

    const loadPreset = (key) => {
        activePresetKey = key;
        const preset = promptPresets[key];
        if (playgroundInput) playgroundInput.value = preset.input;
        if (playgroundOutput) {
            playgroundOutput.innerHTML = '<div class="log-line text-muted">Click "Run Agent Workflow" to execute live simulation.</div>';
        }
        if (playgroundStatus) {
            playgroundStatus.innerText = 'IDLE';
            playgroundStatus.style.background = 'rgba(16, 185, 129, 0.15)';
            playgroundStatus.style.color = '#10b981';
        }

        presetBtns.forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-preset') === key);
        });
    };

    if (playgroundInput) loadPreset('sankalp');

    presetBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const key = btn.getAttribute('data-preset');
            loadPreset(key);
        });
    });

    if (runPlaygroundBtn) {
        runPlaygroundBtn.addEventListener('click', () => {
            const preset = promptPresets[activePresetKey];
            if (!preset || !playgroundOutput) return;

            if (playgroundStatus) {
                playgroundStatus.innerText = 'EXECUTING...';
                playgroundStatus.style.background = 'rgba(99, 102, 241, 0.2)';
                playgroundStatus.style.color = '#818cf8';
            }

            playgroundOutput.innerHTML = '';
            let lineIdx = 0;

            const printNextLog = () => {
                if (lineIdx < preset.logs.length) {
                    const line = document.createElement('div');
                    line.className = 'log-line';
                    line.innerText = preset.logs[lineIdx];
                    playgroundOutput.appendChild(line);
                    playgroundOutput.scrollTop = playgroundOutput.scrollHeight;
                    lineIdx++;
                    setTimeout(printNextLog, 300);
                } else {
                    if (playgroundStatus) {
                        playgroundStatus.innerText = 'SUCCESS';
                        playgroundStatus.style.background = 'rgba(16, 185, 129, 0.2)';
                        playgroundStatus.style.color = '#10b981';
                    }
                }
            };

            printNextLog();
        });
    }

    // ==========================================================================
    // 5. FAQ ACCORDION HANDLERS
    // ==========================================================================
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const btn = item.querySelector('.faq-question');
        if (btn) {
            btn.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                faqItems.forEach(i => i.classList.remove('active'));
                if (!isActive) item.classList.add('active');
            });
        }
    });

    // ==========================================================================
    // 6. PROJECTS DATA & MODAL DRAWER LOGIC
    // ==========================================================================
    const projectsData = [
        {
            id: 'sankalp',
            title: 'Sankalp — Agentic AI Credit Scout',
            subtitle: 'Autonomous Multi-Agent Microloan Underwriting for Rural India',
            category: 'agentic',
            categoryName: 'Agentic AI & LLMs',
            icon: 'fa-robot',
            tags: ['Python', 'FastAPI', 'Gemini 2.5', 'Claude 3.5', 'SQLite', 'WebSockets', 'React'],
            summary: 'Identifies creditworthy individuals invisible to traditional bureaus by orchestrating a 5-agent pipeline parsing Mandi crop inflows, UPI frequencies, and utility bills.',
            architecture: `Synthetic Transaction Stream (UPI, Mandi, Utility, Recharge)
   │
   ├── 1. Data Aggregation Agent (Normalizes 45-day metrics via SQLite math)
   ├── 2. Scoring Agent (Gemini 2.5 / Claude 3.5 prompt pipeline + fallback)
   ├── 3. Risk Agent (Determines loan ceiling, risk tier & justification)
   ├── 4. Compliance Agent (Deterministic regulatory & consent validation)
   └── 5. Bank Mitra Agent (Formats repayment package & pushes over WebSockets)
   │
   └── Admin Dashboard & Live Bank Mitra Phone Mockup`,
            features: [
                'Multi-Agent Pipeline with Gemini 2.5 and Claude 3.5 LLM engines.',
                'Real-time WebSocket event streaming simulating live Mandi & mobile activity.',
                'Deterministic compliance engine evaluating regulatory consent and lending caps.',
                'Full audit trail database capturing every rule trigger and score justification.'
            ]
        },
        {
            id: 'copilot',
            title: 'AI Financial Copilot',
            subtitle: 'Investment & Risk Analysis Platform with Financial RAG Engine',
            category: 'agentic',
            categoryName: 'Agentic AI & LLMs',
            icon: 'fa-chart-pie',
            tags: ['FastAPI', 'XGBoost', 'FinBERT', 'FAISS Vector Store', 'yfinance', 'Docker', 'React'],
            summary: 'Full-stack platform ingesting market feeds, financial statements, and RSS news to compute VaR, Monte Carlo simulations, and RAG copilot Q&A.',
            architecture: `Financial News & Stock Feeds (Yahoo Finance + Alpha Vantage)
   │
   ├── XGBoost Predictor Engine (SMA, EMA, RSI, MACD, Bollinger Bands)
   ├── Risk Engine (Parametric/Historical VaR, Sharpe, Monte Carlo GBM)
   ├── News Sentiment Pipeline (FinBERT Transformer model)
   └── FAISS Vector Store + Sentence-Transformers RAG Copilot
   │
   └── FastAPI REST API → React + Recharts Dashboard`,
            features: [
                'XGBoost price prediction pipeline trained on technical indicator features.',
                'Risk intelligence computing Value at Risk (VaR), Sharpe, and Monte Carlo GBM.',
                'FinBERT sentiment analysis running on live financial RSS headlines.',
                'FAISS vector database enabling natural language RAG Q&A over company disclosures.'
            ]
        },
        {
            id: 'yatra',
            title: 'YatraAI — Smart Travel Assistant',
            subtitle: 'Agentic IRCTC Assistant with OpenAI Function Calling',
            category: 'agentic',
            categoryName: 'Agentic AI & LLMs',
            icon: 'fa-train',
            tags: ['Python', 'FastAPI', 'OpenAI Functions', 'SQLite', 'HTML5/CSS3', 'JS'],
            summary: 'Production AI train travel agent capable of searching trains, checking schedules, querying live seat availability, and checking PNR status dynamically.',
            architecture: `User Natural Language Query ("Find train from Delhi to Mumbai tomorrow")
   │
   ├── OpenAI LLM + Function Calling Dispatcher
   ├── Mock Train API Wrapper (Simulating IRCTC / RapidAPI endpoints)
   ├── SQLite Chat & Session Database
   └── FastAPI Backend Server → Glassmorphic Responsive Chat Interface`,
            features: [
                'Structured OpenAI function-calling for reliable API invocation.',
                'Dynamic seat availability & PNR status checker.',
                'Persistent session state and chat history storage in SQLite.',
                'Clean glassmorphic chat interface with instant response streaming.'
            ]
        },
        {
            id: 'actionops',
            title: 'ActionOps',
            subtitle: 'Autonomous Multi-Agent Workflow Engine & Automation Pipeline',
            category: 'agentic',
            categoryName: 'Agentic AI & LLMs',
            icon: 'fa-network-wired',
            tags: ['Python', 'Agentic Triggers', 'Multi-Agent', 'SQLite', 'Webhooks'],
            summary: 'Event-driven agentic framework that monitors webhook triggers, executes chained action steps, and handles automated fault recovery.',
            architecture: `External Trigger (Webhook / Event Stream)
   │
   ├── Workflow Router & Dependency Resolver
   ├── Multi-Agent Execution Nodes (Task decomposition & LLM action dispatch)
   ├── State SQLite Database & Action Logs
   └── Webhook Response & Output Dispatcher`,
            features: [
                'Autonomous multi-agent task execution and chaining.',
                'Persistent action database tracking execution status and state transitions.',
                'Custom trigger integrations for external API webhooks.',
                'Error handling and fallback execution routines.'
            ]
        },
        {
            id: 'odyssey',
            title: 'Project Odyssey — Quant Strategy Engine',
            subtitle: 'High-Frequency Algorithmic Strategy & Risk Simulator',
            category: 'quant',
            categoryName: 'Quant & FinTech',
            icon: 'fa-chart-line',
            tags: ['Python', 'Pandas', 'NumPy', 'Technical Analysis', 'Backtesting'],
            summary: 'Quantitative strategy engine incorporating 28 technical indicators, automated order routing simulation, and historical backtesting.',
            architecture: `Historical & Real-Time Price Stream (OHLCV Bars)
   │
   ├── 28-Indicator Feature Matrix Generator (EMA, MACD, Stochastic, ATR)
   ├── Quantitative Signal Dispatcher & Execution Simulator
   └── Strategy Metrics Engine (CAGR, Max Drawdown, Sharpe, Win Rate)`,
            features: [
                'Vectorized backtesting engine processing multi-year tick datasets.',
                'Risk parameters incorporating trailing stop-loss and ATR position sizing.',
                'Strategy performance reporting visualising equity curves.',
                'Extensible indicator plugin system.'
            ]
        },
        {
            id: 'sentimo',
            title: 'Sentimo — Real-Time Affective Computer Vision',
            subtitle: 'Facial Landmark Tracking & Micro-Expression Detection',
            category: 'vision_security',
            categoryName: 'Vision & Security',
            icon: 'fa-eye',
            tags: ['Python', 'MediaPipe', 'PyTorch', 'OpenCV', 'FastAPI'],
            summary: 'Real-time computer vision system using 468 facial mesh landmarks to detect micro-expressions, fatigue levels, and emotional valence.',
            architecture: `Webcam / Video Input Frame Stream
   │
   ├── MediaPipe Face Mesh Landmark Detector (468 3D Coordinates)
   ├── Spatial Geometry & Distance Feature Extractor
   ├── PyTorch Micro-Expression Classifier
   └── Real-time Overlay Rendering Engine`,
            features: [
                'Sub-30ms inference pipeline processing 60 FPS live video streams.',
                '3D spatial landmark geometry calculation detecting eye-blink rate and drowsiness.',
                'Robust performance across variable lighting conditions.',
                'Lightweight API layer exporting emotion classification streams.'
            ]
        },
        {
            id: 'firmcrypt',
            title: 'FirmCrypt — Banking Firmware Cryptographic Auditor',
            subtitle: 'Static Analysis & Cipher Vulnerability Engine',
            category: 'vision_security',
            categoryName: 'Vision & Security',
            icon: 'fa-shield-virus',
            tags: ['Python', 'Assembly', 'Cipher Audit', 'Static Analysis', 'Security'],
            summary: 'Automated security analysis engine for inspecting embedded banking firmware, detecting weak cryptographic implementations, hardcoded keys, and cipher flaws.',
            architecture: `Banking Firmware Binary File (.bin / .hex)
   │
   ├── Entropy Analysis & Disassembly Subsystem
   ├── Cryptographic Key & Constant Pattern Matcher
   ├── Vulnerability Classification Engine (Weak Ciphers, Hardcoded Credentials)
   └── Structured Security Audit Report Generator`,
            features: [
                'Entropy analysis to locate encrypted vs unencrypted firmware regions.',
                'Automated signature detection for legacy ciphers (DES, MD5, hardcoded RSA keys).',
                'Static binary analysis resolving embedded string tables and constant pools.',
                'Comprehensive audit reports mapping CVSS risk scores.'
            ]
        },
        {
            id: 'myschemesathi',
            title: 'MySchemeSathi',
            subtitle: 'Government Welfare AI Matchmaker & Citizen Portal',
            category: 'fullstack_ml',
            categoryName: 'Full-Stack & ML',
            icon: 'fa-hands-holding-child',
            tags: ['Python', 'Streamlit', 'NLP', 'Rule Engine', 'FastAPI'],
            summary: 'Citizen assistance platform that evaluates demographic attributes to match Indian citizens with eligible government welfare schemes and provides step-by-step guidance.',
            architecture: `Citizen Demographic Profile Input
   │
   ├── Criteria Rule Engine & Natural Language Query Matcher
   ├── Government Welfare Database (State & Central Schemes)
   └── Personalized Eligibility Output & Application Guide`,
            features: [
                'Rule-based matching engine filtering 500+ government welfare schemes.',
                'Multilingual NLP query interface for natural language scheme search.',
                'Instant document requirement checklist generator.',
                'Accessible UI designed for semi-urban and rural users.'
            ]
        },
        {
            id: 'moneytalks',
            title: 'Money Talks Suite',
            subtitle: 'Enterprise E-Commerce & Analytics Dashboard System',
            category: 'fullstack_ml',
            categoryName: 'Full-Stack & ML',
            icon: 'fa-store',
            tags: ['HTML5', 'CSS3', 'JavaScript', 'CMS Dashboard', 'Analytics'],
            summary: 'Full-scale e-commerce and store management platform featuring complete storefront pages, order tracking, admin analytics, inventory management, and CMS interfaces.',
            architecture: `Customer Storefront (Shop, Cart, Product Detail, Checkout, Tracking)
   │
   └── Admin Management Console
       ├── Inventory & Product CMS
       ├── Analytics & Order Processing
       └── Customer Relationship Management`,
            features: [
                'Over 30 custom interface pages including admin CMS and live order tracking.',
                'Comprehensive product catalog with multi-variant inventory management.',
                'Interactive analytical charts visualizing sales performance and customer metrics.',
                'Fully responsive mobile-first commerce workflow.'
            ]
        },
        {
            id: 'back2campus',
            title: 'Back2Campus',
            subtitle: 'Alumni Network & Community Interaction Platform',
            category: 'fullstack_ml',
            categoryName: 'Full-Stack & ML',
            icon: 'fa-user-graduate',
            tags: ['React Native', 'Node.js', 'WebSockets', 'Full Stack'],
            summary: 'Mobile-first alumni association platform designed to foster community connections, mentorship matching, and professional networking.',
            architecture: `Mobile Client App (React Native)
   │
   ├── Node.js API Gateway
   ├── WebSocket Messaging Engine (Real-time alumni chat)
   └── Alumni Database & Mentorship Directory`,
            features: [
                'Alumni search and directory filtering by graduation year and domain.',
                'Real-time direct messaging and community event boards.',
                'Mentorship application and status tracking workflow.',
                'Cross-platform mobile support.'
            ]
        },
        {
            id: 'moviecon',
            title: 'Moviecon',
            subtitle: 'Intelligent Movie Recommender System',
            category: 'fullstack_ml',
            categoryName: 'Full-Stack & ML',
            icon: 'fa-film',
            tags: ['Python', 'Scikit-learn', 'Collaborative Filtering', 'ML'],
            summary: 'Recommendation engine utilizing collaborative filtering algorithms and matrix factorization to predict user ratings and suggest relevant content.',
            architecture: `User Ratings Matrix
   │
   ├── Matrix Factorization (SVD) & Cosine Similarity Calculator
   ├── Content-based Genre Feature Encoder
   └── Top-N Personalized Movie Recommendation Generator`,
            features: [
                'Hybrid recommendation engine combining collaborative and content-based filtering.',
                'Sparse matrix factorization for fast item similarity querying.',
                'Interactive interface showcasing personalized recommendations.',
                'Model evaluation framework computing RMSE and Precision@K.'
            ]
        }
    ];

    const projectsContainer = document.getElementById('projectsContainer');
    const filterButtons = document.querySelectorAll('.filter-btn');

    const renderProjects = (filter = 'all') => {
        if (!projectsContainer) return;
        projectsContainer.innerHTML = '';

        const filtered = filter === 'all'
            ? projectsData
            : projectsData.filter(p => p.category === filter);

        filtered.forEach((p) => {
            const card = document.createElement('div');
            card.className = 'project-card tilt-card';
            card.setAttribute('data-id', p.id);

            card.innerHTML = `
                <div class="project-card-header">
                    <span class="project-category-badge">${p.categoryName}</span>
                    <div class="project-icon"><i class="fas ${p.icon}"></i></div>
                </div>
                <h3>${p.title}</h3>
                <p class="project-subtitle">${p.subtitle}</p>
                <p class="project-summary">${p.summary}</p>
                <div class="project-tags">
                    ${p.tags.map(t => `<span class="tag-pill">${t}</span>`).join('')}
                </div>
            `;

            // Apply 3D Tilt handler to dynamically created cards
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = ((y - centerY) / centerY) * -6;
                const rotateY = ((x - centerX) / centerX) * 6;
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
            });

            card.addEventListener('click', () => openProjectModal(p.id));
            projectsContainer.appendChild(card);
        });
    };

    renderProjects();

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            renderProjects(filter);
        });
    });

    // Modal Drawer logic
    const modalOverlay = document.getElementById('projectModal');
    const modalClose = document.getElementById('modalClose');
    const modalTitle = document.getElementById('modalTitle');
    const modalSubtitle = document.getElementById('modalSubtitle');
    const modalCategory = document.getElementById('modalCategory');
    const modalArchitecture = document.getElementById('modalArchitecture');
    const modalFeatures = document.getElementById('modalFeatures');
    const modalTags = document.getElementById('modalTags');

    const openProjectModal = (projId) => {
        const project = projectsData.find(p => p.id === projId);
        if (!project || !modalOverlay) return;

        modalTitle.textContent = project.title;
        modalSubtitle.textContent = project.subtitle;
        modalCategory.textContent = project.categoryName;
        modalArchitecture.textContent = project.architecture;

        modalFeatures.innerHTML = project.features
            .map(f => `<li>${f}</li>`)
            .join('');

        modalTags.innerHTML = project.tags
            .map(t => `<span class="tag-pill">${t}</span>`)
            .join('');

        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        if (modalOverlay) {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    };

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeModal();
        });
    }
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // Copy Email Toast
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    const toast = document.getElementById('toast');

    if (copyEmailBtn && toast) {
        copyEmailBtn.addEventListener('click', () => {
            const emailText = document.getElementById('emailText')?.innerText || 'atharv.engineer@domain.com';
            navigator.clipboard.writeText(emailText).then(() => {
                toast.classList.add('active');
                setTimeout(() => toast.classList.remove('active'), 3000);
            });
        });
    }

    // Scroll reveal observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // Active Navigation Link on Scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // Mobile Navigation Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinksUl = document.querySelector('.nav-links');
    if (mobileToggle && navLinksUl) {
        mobileToggle.addEventListener('click', () => {
            navLinksUl.classList.toggle('active');
        });
    }
});
