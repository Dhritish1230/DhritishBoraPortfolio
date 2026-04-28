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
    { label: "LinkedIn", href: "https://linkedin.com/" },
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
  ],
  Databases: ["Microsoft SQL Server", "MongoDB", "Dapper", "MySQL"],
  Tools: ["Git", "GitHub", "REST APIs", "AWS", "Power BI", "Tableau", "Excel"],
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
