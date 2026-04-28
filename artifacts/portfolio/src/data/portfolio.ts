export const profile = {
  name: "Dhritish Bora",
  role: "Data Analyst & ML Engineer",
  location: "Bengaluru, India",
  email: "dhritishbora.career@gmail.com",
  phone: "+91 87210 66170",
  tagline:
    "I build machine-learning systems that turn millions of records into measurable business outcomes.",
  intro:
    "Data Analyst with experience building machine-learning models on 7M+ records to drive customer conversion and campaign efficiency. Proven ability to deliver 4.5× uplift in targeting performance, automate large-scale analytics, and translate data into actionable business insight.",
  socials: [
    { label: "Email", href: "mailto:dhritishbora.career@gmail.com" },
    { label: "GitHub", href: "https://github.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/dhritish-bora-5480252b3" },
  ],
};

export const services = [
  {
    n: "01",
    title: "Predictive Modeling",
    body: "Propensity, churn and conversion models on millions of records — owned end-to-end from EDA to deployment.",
  },
  {
    n: "02",
    title: "NLP & Text Analytics",
    body: "Sentiment, intent and segmentation pipelines using spaCy, TF-IDF and transformer-based classifiers.",
  },
  {
    n: "03",
    title: "Analytics Engineering",
    body: "Feature pipelines, decile frameworks and ranked outreach systems that scale operations and agent productivity.",
  },
  {
    n: "04",
    title: "Dashboards & Insight",
    body: "Power BI, Plotly and Tableau dashboards that reduce manual reporting effort by 30–60%.",
  },
];

export type Project = {
  slug: string;
  title: string;
  client: string;
  year: string;
  category: string;
  summary: string;
  cover: string;
  metrics: { value: string; label: string }[];
  problem: string;
  approach: string[];
  outcome: string[];
  stack: string[];
};

export const projects: Project[] = [
  {
    slug: "commodity-price-forecasting-agent",
    title: "Commodity Price Forecasting Agent",
    client: "Independent Research",
    year: "2026",
    category: "Time Series · Deep Learning · Power BI",
    summary:
      "Multi-model silver price forecasting engine combining LSTM, ARIMA/SARIMA, Prophet and XGBoost across 25+ years of OHLCV data — wired into Power BI dashboards with advanced DAX for portfolio monitoring and trade-signal generation.",
    cover: "07",
    metrics: [
      { value: "25Y+", label: "OHLCV history" },
      { value: "4-Model", label: "Ensemble" },
      { value: "Live", label: "Trade signals" },
    ],
    problem:
      "Traders relying on single-model forecasts faced regime-shift blind spots and inconsistent silver price signals across volatility cycles spanning two decades of market data.",
    approach: [
      "Engineered an ensemble forecasting pipeline blending LSTM deep nets, ARIMA / SARIMA, Facebook Prophet, and XGBoost over 25+ years of silver OHLCV data.",
      "Built backtesting harness that scored each model across regimes (trending, ranging, crisis) and weighted contributions dynamically.",
      "Designed Power BI dashboards using advanced DAX measures for portfolio P&L, drawdown, and live signal monitoring.",
      "Codified trade-signal logic: confidence-weighted directional calls with risk-sized position sizing.",
    ],
    outcome: [
      "Robust multi-model ensemble outperforming any single forecaster across 25-year backtest.",
      "Real-time Power BI cockpit for portfolio P&L, signals, and drawdown.",
      "Reusable forecasting framework portable to other commodities.",
    ],
    stack: ["Python", "LSTM", "ARIMA / SARIMA", "Prophet", "XGBoost", "Power BI", "Advanced DAX"],
  },
  {
    slug: "forex-trading-signal-ai-agent",
    title: "Forex Trading Signal AI Agent",
    client: "Independent Research",
    year: "2026",
    category: "Reinforcement Learning · Quant · Power BI",
    summary:
      "Reinforcement-learning agent that generates live forex signals across multiple currency pairs, paired with Power BI dashboards (advanced DAX) for real-time signal monitoring, risk management and performance attribution.",
    cover: "08",
    metrics: [
      { value: "RL Agent", label: "Self-improving" },
      { value: "Multi-Pair", label: "FX coverage" },
      { value: "Real-time", label: "Attribution" },
    ],
    problem:
      "Forex strategies built on static rules degrade fast as volatility and regime change — manual tuning could not keep up with multiple currency pairs operating concurrently.",
    approach: [
      "Designed a reinforcement-learning environment over historical forex tick + bar data with reward shaping for risk-adjusted returns.",
      "Trained agents per currency pair using policy-gradient methods, then ensembled across pairs.",
      "Wrapped the policy in a signal API feeding execution + monitoring layers.",
      "Built Power BI dashboards (advanced DAX) for signal flow, drawdown, exposure and per-pair attribution in real time.",
    ],
    outcome: [
      "Adaptive RL agent generating multi-pair forex signals with risk-aware sizing.",
      "Real-time Power BI command center for monitoring, risk and attribution.",
      "Framework hot-swappable between symbols and timeframes.",
    ],
    stack: ["Python", "Reinforcement Learning", "PyTorch", "Forex Quant", "Power BI", "Advanced DAX"],
  },
  {
    slug: "convexity-sensitivity-ai-agent",
    title: "Convexity Sensitivity AI Agent",
    client: "Fixed-Income Research",
    year: "2026",
    category: "Quant Risk · Monte Carlo · ML",
    summary:
      "Bond-portfolio duration and convexity engine that stress-tests sensitivity under shifting market conditions using Monte Carlo simulation and ML — implemented across Python, R and Power BI with advanced DAX.",
    cover: "09",
    metrics: [
      { value: "Monte Carlo", label: "Stress engine" },
      { value: "XGBoost + NN", label: "Risk models" },
      { value: "Py · R · BI", label: "Polyglot stack" },
    ],
    problem:
      "Fixed-income desks needed a unified view of duration and convexity sensitivities under thousands of plausible rate paths — existing spreadsheets could not keep up with the scenario fan-out.",
    approach: [
      "Built Monte Carlo engine generating thousands of yield-curve paths to stress duration and convexity.",
      "Trained XGBoost and neural-network models to predict convexity sensitivity from portfolio + macro features.",
      "Implemented analytics in Python and R, with shared outputs piped into Power BI dashboards using advanced DAX.",
      "Delivered scenario explorer for portfolio managers to interrogate base / mild / severe regimes.",
    ],
    outcome: [
      "Unified convexity / duration cockpit across thousands of simulated paths.",
      "ML-augmented sensitivity prediction faster than full revaluation.",
      "Cross-language workflow (Python + R + Power BI) auditable end-to-end.",
    ],
    stack: ["Python", "R", "Monte Carlo Simulation", "XGBoost", "Neural Networks", "Power BI", "Advanced DAX"],
  },
  {
    slug: "securitisation-risk-assessment",
    title: "Securitisation Risk Assessment System",
    client: "Financial Services Client",
    year: "2026",
    category: "Risk Analytics · Power BI · Financial Modeling",
    summary:
      "Securitisation Risk Assessment Platform built using Power BI and advanced DAX expressions to model IFRS 9 Expected Credit Loss (ECL), tranche waterfalls, and stress testing across multi-asset portfolios including auto loans, mortgages, and structured credit.",
    cover: "05",
    metrics: [
      { value: "IFRS 9", label: "Compliance Framework" },
      { value: "3-Stage", label: "ECL Modeling" },
      { value: "Multi-Asset", label: "Portfolio Coverage" },
    ],
    problem:
      "Financial institutions needed a comprehensive platform to assess securitisation risk across multiple asset classes while maintaining IFRS 9 compliance and providing real-time investor reporting.",
    approach: [
      "Developed production-grade platform for structured credit portfolio analysis across auto loans, mortgages, and credit instruments.",
      "Implemented IFRS 9 ECL modeling with Stage 1, Stage 2, and Stage 3 provisioning for dynamic risk evaluation.",
      "Created advanced DAX expressions for portfolio risk metrics, delinquency trends, and tranche-level cash flow waterfalls.",
      "Built stress testing frameworks simulating base, mild, and severe market conditions including 2008 Subprime Crisis and COVID-19 scenarios.",
      "Designed interactive Power BI dashboards for real-time risk monitoring and investor reporting.",
    ],
    outcome: [
      "Comprehensive risk assessment platform covering multiple asset classes with IFRS 9 compliance.",
      "Real-time portfolio monitoring with tranche protection metrics and liquidity coverage analysis.",
      "Enhanced investor reporting with interactive dashboards and regulatory compliance including Basel III metrics.",
      "Improved risk management capabilities through stress testing and scenario analysis.",
    ],
    stack: ["Power BI", "DAX", "Microsoft Analysis Services", "Excel / Power Pivot", "Monte Carlo Simulation", "Financial Risk Modeling", "IFRS 9 Framework", "Data Visualization"],
  },
  {
    slug: "bond-portfolio-risk-api",
    title: "Bond Portfolio Risk Analysis API",
    client: "Investment Management Firm",
    year: "2026",
    category: "Financial APIs · Machine Learning · Risk Modeling",
    summary:
      "Designed and developed a Bond Portfolio Risk Analysis API to evaluate fixed income portfolio risk using quantitative financial modeling and machine learning techniques.",
    cover: "06",
    metrics: [
      { value: "VaR/CVaR", label: "Risk Metrics" },
      { value: "ML Models", label: "Risk Prediction" },
      { value: "REST API", label: "Architecture" },
    ],
    problem:
      "Investment managers needed a sophisticated API to analyze bond portfolio risk, calculate value-at-risk metrics, and predict risk exposure under various market scenarios.",
    approach: [
      "Designed and implemented REST API using Python and FastAPI for bond portfolio risk analysis.",
      "Developed Monte Carlo simulations to estimate Value-at-Risk (VaR) and Conditional Value-at-Risk (CVaR) under multiple yield curve stress scenarios.",
      "Implemented portfolio sensitivity analysis using duration and convexity-based pricing models.",
      "Integrated machine learning models including Random Forest, XGBoost, and Neural Networks for risk prediction.",
      "Applied Nelson-Siegel and Svensson yield curve modeling techniques for forward rate scenario generation.",
    ],
    outcome: [
      "Comprehensive bond portfolio risk analysis API with VaR, CVaR, and sensitivity metrics.",
      "Advanced risk prediction capabilities using multiple machine learning models.",
      "Robust stress testing framework with various yield curve scenarios.",
      "Real-time risk assessment capabilities for investment decision support.",
    ],
    stack: ["Python", "FastAPI", "Monte Carlo Simulation", "Machine Learning", "Random Forest", "XGBoost", "Neural Networks", "Financial Mathematics", "Yield Curve Modeling", "REST APIs"],
  },
  {
    slug: "loan-conversion-model",
    title: "Loan Conversion Propensity Model",
    client: "Ubona Technologies",
    year: "2026",
    category: "Predictive Modeling",
    summary:
      "Propensity model on 633K+ users and 8.4M+ call records that lifted campaign conversion efficiency up to 4.56×.",
    cover: "01",
    metrics: [
      { value: "4.56×", label: "Campaign uplift" },
      { value: "8.4M+", label: "Call records" },
      { value: "0.84", label: "Model AUC" },
    ],
    problem:
      "Outbound loan campaigns were spraying budget across a 633K user base with no prioritization, producing low ROI and wasted agent capacity.",
    approach: [
      "Deep EDA across 8.4M call records to surface behavioural and engagement drivers.",
      "Engineered high-impact features — answer rate, call frequency, duration windows.",
      "Trained gradient-boosted and tree-ensemble propensity models (AUC 0.84 / 0.81).",
      "Built decile-based ranking framework feeding the dialer queue.",
    ],
    outcome: [
      "Up to 4.56× lift in conversion efficiency on prioritized deciles.",
      "Significant reduction in ineffective outreach and dialer minutes.",
      "Higher agent productivity through ranked, intent-aware queues.",
    ],
    stack: ["Python", "Pandas", "Scikit-learn", "XGBoost", "SQL", "Power BI"],
  },
  {
    slug: "loan-prediction-engagement",
    title: "Loan Prediction & Engagement Automation",
    client: "Ubona Technologies",
    year: "2025",
    category: "ML · NLP · Dashboards",
    summary:
      "Replaced rule-based eligibility with ML models and built an NLP intent classifier driving targeted engagement.",
    cover: "02",
    metrics: [
      { value: "+15–20%", label: "Eligibility accuracy" },
      { value: "+20%", label: "Segmentation accuracy" },
      { value: "30–40%", label: "Manual effort cut" },
    ],
    problem:
      "Static rule-based eligibility and manual reporting were limiting marketing speed and segmentation quality.",
    approach: [
      "Migrated rules to Random Forest and XGBoost eligibility models.",
      "Built NLP sentiment + intent classifier for inbound conversations.",
      "Shipped Power BI and Plotly dashboards for real-time campaign and risk tracking.",
    ],
    outcome: [
      "15–20% gain in eligibility prediction accuracy.",
      "~20% improvement in customer segmentation accuracy.",
      "Identified 4–6 high-value segments for targeted campaigns.",
    ],
    stack: ["Python", "Random Forest", "XGBoost", "spaCy", "Power BI", "Plotly"],
  },
  {
    slug: "amazon-reviews-nlp",
    title: "Amazon Reviews — Sentiment NLP Pipeline",
    client: "Department of IT, MAHE",
    year: "2025",
    category: "NLP Research",
    summary:
      "Scalable NLP pipeline analyzing 568K+ product reviews with 97.5% sentiment classification accuracy.",
    cover: "03",
    metrics: [
      { value: "568K+", label: "Reviews processed" },
      { value: "97.5%", label: "Accuracy" },
      { value: "60%", label: "Manual effort cut" },
    ],
    problem:
      "Manual review analysis at this scale was infeasible; baseline classifiers under-performed on noisy product text.",
    approach: [
      "Built ingestion + cleaning pipeline for 568K+ reviews.",
      "Engineered TF-IDF features and spaCy linguistic signals.",
      "Trained Logistic Regression baseline tuned for class balance.",
    ],
    outcome: [
      "97.5% accuracy — a 15% improvement over baseline.",
      "~60% reduction in manual analysis effort.",
      "Enabled near real-time product feedback loops.",
    ],
    stack: ["Python", "spaCy", "TF-IDF", "Scikit-learn", "Pandas"],
  },
  {
    slug: "iot-solar-insecticidal-lamp",
    title: "IoT Solar Insecticidal Lamp",
    client: "IIT Guwahati — NERER Lab",
    year: "2024",
    category: "IoT Research",
    summary:
      "Solar-powered, sensor-driven pest control prototype reducing dependency on chemical methods.",
    cover: "04",
    metrics: [
      { value: "100%", label: "Solar powered" },
      { value: "0", label: "Chemicals" },
      { value: "Field", label: "Tested prototype" },
    ],
    problem:
      "Conventional pest control relies heavily on chemical pesticides with environmental and cost trade-offs.",
    approach: [
      "Designed sensor + solar architecture for autonomous operation.",
      "Integrated IoT telemetry for remote monitoring.",
      "Evaluated prototype reliability in real-world conditions.",
    ],
    outcome: [
      "Functional, energy-efficient field prototype.",
      "Reduced reliance on chemical pest control.",
      "Foundation for scaled deployment studies.",
    ],
    stack: ["IoT", "Embedded", "Sensors", "Solar"],
  },
];

export const experience = [
  {
    role: "Product & Market Analyst Intern",
    org: "Ubona Technologies, Bengaluru",
    period: "Jan 2026 — Present",
    bullets: [
      "Designed propensity model on 633K+ users / 8.4M+ call records — up to 4.56× campaign uplift.",
      "Engineered behavioural features (answer rate, frequency, duration); AUC 0.84 / 0.81.",
      "Built decile ranking frameworks for dialer prioritization.",
    ],
  },
  {
    role: "Product & Market Analyst Intern",
    org: "Ubona Technologies, Bengaluru",
    period: "Jun 2025 — Aug 2025",
    bullets: [
      "Replaced rule-based eligibility with Random Forest / XGBoost — +15–20% accuracy.",
      "Built NLP sentiment + intent classifier (+20% segmentation accuracy).",
      "Shipped Power BI / Plotly dashboards — 30–40% manual effort reduction.",
    ],
  },
  {
    role: "Research Intern",
    org: "Department of IT, MAHE Bengaluru",
    period: "Feb 2025 — Mar 2025",
    bullets: [
      "Sentiment NLP pipeline on 568K+ Amazon reviews.",
      "97.5% classification accuracy (+15% over baseline).",
      "Reduced manual analysis ~60% via TF-IDF + spaCy + LR.",
    ],
  },
  {
    role: "Research Intern",
    org: "NERER Lab, IIT Guwahati",
    period: "Jun 2024 — Jul 2024",
    bullets: [
      "Designed IoT solar-powered insecticidal lamp prototype.",
      "Integrated sensors + solar for autonomous operation.",
      "Evaluated reliability for real-world deployment.",
    ],
  },
];

export const skills = {
  Languages: ["Python", "C", "Java", "JavaScript", "SQL", "HTML", "CSS"],
  "Frameworks & Libraries": [
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "spaCy",
    "TextBlob",
    "React",
    "Node.js",
    ".NET Core",
    "FastAPI",
    "Random Forest",
    "XGBoost",
    "Neural Networks",
  ],
  Databases: ["Microsoft SQL Server", "MongoDB", "Dapper", "MySQL", "Microsoft Analysis Services"],
  Tools: ["Git", "GitHub", "REST APIs", "AWS", "Power BI", "Tableau", "Excel", "Power Pivot"],
  "Financial & Risk": [
    "DAX",
    "Monte Carlo Simulation",
    "Financial Risk Modeling",
    "IFRS 9 Framework",
    "Financial Mathematics",
    "Yield Curve Modeling",
    "Value-at-Risk (VaR)",
    "Conditional Value-at-Risk (CVaR)",
    "Duration & Convexity",
    "Stress Testing",
    "Data Visualization",
  ],
};

export const certifications = [
  "Machine Learning Professional (CMLP) — Machine Learning Training, Kolkata",
  "Advanced Excel Certification — ExcelR",
  "AWS Cloud Technical Essentials — Amazon Web Services",
  "Programming for Everybody (Python) — University of Michigan",
  "Structured Query Language (SQL) — University of Colorado Boulder",
  "Introduction to MongoDB — MongoDB Inc.",
];

export const education = [
  {
    school: "Manipal Academy of Higher Education, Bengaluru",
    program: "B.Tech, Information Technology",
    period: "Jun 2022 — Present",
  },
  {
    school: "Sarala Birla Gyan Jyoti, Guwahati",
    program: "Class XI–XII, Science",
    period: "Mar 2020 — Mar 2022",
  },
];
