export const SITE = {
  name: 'Aniruddha Karajgi',
  handle: 'Polaris000',
  role: 'Senior Data Scientist',
  company: 'Tesla',
  location: 'Fremont, California',
  email: 'akarajgi0@gmail.com',
  url: 'https://polaris000.github.io',
  tagline: 'Statistical modeling, applied machine learning, and writing on the mathematics behind both.',
  description:
    'Aniruddha Karajgi — Senior Data Scientist at Tesla. M.S. in Computer Science from NYU. Applied machine learning, decision sciences, statistical modeling, and technical writing.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/Polaris000' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/polaris000' },
    { label: 'Towards Data Science', href: 'https://towardsdatascience.com/author/polaris000/' },
    { label: 'Medium', href: 'https://polaris000.medium.com/' },
    { label: 'X / Twitter', href: 'https://twitter.com/polaris000_soc' },
    { label: 'Instagram', href: 'https://instagram.com/polaris000_soc' },
  ],
};

export interface ExperienceItem {
  org: string;
  role: string;
  period: string;
  location: string;
  summary?: string;
  highlights?: string[];
  areas?: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    org: 'Tesla',
    role: 'Senior Data Scientist',
    period: 'May 2024 — Present',
    location: 'Fremont, CA',
    // Intentionally left blank per Aniruddha — ready to iterate on when ready.
  },
  {
    org: 'Tekion Corp',
    role: 'Data Scientist II → I → Intern',
    period: 'Jan 2021 — Jul 2023',
    location: 'Bengaluru, India',
    summary:
      'Progressed from intern to Data Scientist II across 2.5+ years building production NLP, computer vision, and recommendation systems for automotive retail.',
    highlights: [
      'Built sequence models recommending optimal dealership customer outreach channel, timing, and frequency (0.76 accuracy) and improved lead conversion predictors from 0.79 to 0.87 AUC-Recall@k with feature explainability.',
      'Deployed LLM-based conversation summarization for customer support workflows and prototyped a YOLO vehicle damage detector (AP0.5 = 0.72) designed for live dealership CCTV.',
      'Architected context-aware conversational agents using transformers and Conditional Random Fields for intent classification and entity extraction, driving measurable revenue growth.',
      'Built a multi-label service description classifier (Random Forests with threshold tuning) that tripled recall, F1, and coverage (~0.25 → ~0.75) at 0.88 precision; filed a patent on textual training data generation for service recommendations.',
    ],
    areas: ['Recommender Systems', 'NLP', 'Computer Vision', 'LLMs'],
  },
  {
    org: 'Samsung Research',
    role: 'Machine Learning Research Intern',
    period: 'May 2020 — Jul 2020',
    location: 'Bengaluru, India',
    summary:
      'Real-time anomaly detection and root-cause attribution across Radio Access Network (RAN) telemetry.',
    highlights: [
      'Replaced static per-unit statistical baselines with a dynamic clustering-based anomaly detector (DBSCAN), achieving >0.90 scores on critical network KPIs.',
      'Modeled inter-KPI correlations to attribute critical metric anomalies back to underlying raw network signals.',
    ],
    areas: ['Anomaly Detection', 'Time Series'],
  },
  {
    org: 'CHAOSS · Google Summer of Code',
    role: 'Mentor (2020) & Student Developer (2019)',
    period: '2019 — 2020',
    location: 'Open Source (Remote)',
    summary:
      'Contributed open-source analytics reference implementations and later mentored a GSoC developer under the Linux Foundation CHAOSS project.',
    highlights: [
      'GSoC \'20 Mentor: Guided project scope and technical design for open-source community health Quality Models built on GitHub, Git, and mailing-list telemetry.',
      'GSoC \'19 Developer (4% acceptance rate): Built reference metric implementations and analysis pipelines over Perceval data.',
    ],
    areas: ['Open Source', 'Data Analysis', 'Python'],
  },
  {
    org: 'BITS Pilani · Deep Learning Lab',
    role: 'Undergraduate Researcher',
    period: 'Aug 2019 — Mar 2022',
    location: 'Pilani, India',
    summary:
      'Medical radiology classification on the Stanford MURA dataset with Dr. Amit Dua and Dr. Murari Mandal.',
    highlights: [
      'Benchmarked CNN and attention architectures against Stanford baselines; introduced self-attention for a +5.6% lift in macro-precision and explored DenseNet + Hierarchical Attention Networks in PyTorch.',
    ],
    areas: ['Computer Vision', 'Medical Imaging', 'PyTorch'],
  },
];

export const EDUCATION = [
  {
    school: 'New York University',
    degree: 'M.S. in Computer Science',
    focus: 'Applied Machine Learning',
    period: '2023 — 2024',
  },
  {
    school: 'BITS Pilani',
    degree: 'B.E. in Computer Science',
    focus: 'Minor in Data Science',
    period: '2017 — 2021',
  },
];

export const PATENT = {
  title: 'Generating training data for machine learning model for providing recommendations for services',
  context: 'Filed during applied NLP & recommender systems work at Tekion Corp.',
};

export interface ProjectItem {
  name: string;
  year: string;
  domain: string;
  tagline: string;
  description: string;
  metric: string;
  repoUrl: string;
  featured?: boolean;
  recipes?: { name: string; detail: string }[];
}

export const PROJECTS: ProjectItem[] = [
  {
    name: 'NanoVLM',
    year: '2026',
    domain: 'Multimodal · Vision-Language',
    tagline: 'The smallest possible vision-language model, built up in 5 architectural steps and 4 task steps.',
    description:
      'In the spirit of micrograd and nanoGPT — a self-contained PyTorch codebase that builds a vision-language model from a flat linear patch projection all the way to multi-task OCR, chain-of-thought arithmetic, and bounding-box grounding on synthetic 32×64 equation images. Trains in minutes on CPU/MPS with reproducible experiment recipes and latency logging.',
    metric: '96% multi-task accuracy (READ / SOLVE / LOCATE) in ~5 min on CPU/MPS',
    repoUrl: 'https://github.com/Polaris000/NanoVLM',
    featured: true,
    recipes: [
      { name: 'baseline', detail: 'Linear patch projection + joint causal attention over [vision | text]' },
      { name: 'convstem', detail: '2-layer convolutional stem introducing 2D spatial inductive bias' },
      { name: 'pixel_unshuffle', detail: 'Token compression (128 → 32 visual tokens) + Prefix-LM attention' },
      { name: 'instruction', detail: 'Multi-task instruction tuning (READ: OCR and SOLVE: arithmetic)' },
      { name: 'chain_of_thought', detail: 'Emits explicit scratchpad reasoning (7+5=12) before final answer' },
      { name: 'grounded', detail: 'Adds LOCATE: <char> predicting [x1, y1, x2, y2] bounding boxes' },
    ],
  },
  {
    name: 'Dots & Boxes Q-Learning',
    year: '2025',
    domain: 'Reinforcement Learning',
    tagline: 'Empirical dynamics of tabular Q-Learning agents across 500,000 games.',
    description:
      'A systematic experimental study evaluating how learning rate, discount factor, and exploration schedule govern policy convergence for Q-Learning agents competing against random and deterministic baselines on a 9-dot board.',
    metric: '500k simulated games per agent pairing across α, γ, ε sweeps',
    repoUrl: 'https://github.com/Polaris000/DotsNBoxesQLearning',
  },
  {
    name: 'MiniResnet',
    year: '2024',
    domain: 'Efficient Deep Learning',
    tagline: 'Sub-5M parameter residual architectures engineered for edge-scale CIFAR-10 inference.',
    description:
      'Explores architectural compression, channel reduction, AutoAugment, cosine warmup schedules, and pooling choices to cut ResNet-18 parameter count by more than half while pushing accuracy steadily upward across controlled ablations.',
    metric: '83.2% custom test accuracy with <5M parameters (<50% of ResNet-18)',
    repoUrl: 'https://github.com/Polaris000/MiniResnet',
  },
  {
    name: 'UrbanHealthOpt',
    year: '2023',
    domain: 'Spatial Optimization · Big Data',
    tagline: 'Data-driven healthcare facility placement across New York City.',
    description:
      'Integrates TIGER/Line shapefiles, American Community Survey demographics, and NYS health facility records to formulate a spatial optimization objective identifying underserved neighborhoods for new clinical capacity.',
    metric: 'NYU Graduate Big Data · Multi-source geospatial pipeline over NYC',
    repoUrl: 'https://github.com/Polaris000/UrbanHealthOpt',
  },
  {
    name: 'Earthquake Forecasting',
    year: '2024',
    domain: 'Probabilistic Modeling',
    tagline: 'Inter-event time modeling for seismic activity in the Himalayan belt.',
    description:
      'De-clusters decades of regional seismic catalogs and compares Gamma, Weibull, Exponential, and Lognormal renewal models fitted via Maximum Likelihood Estimation vs. Method of Moments under AIC and Kolmogorov–Smirnov goodness-of-fit tests.',
    metric: 'MLE outperformed MoM; Gamma (α=0.89, θ=635.3) & Exponential top fits',
    repoUrl: 'https://github.com/Polaris000/EarthquakeForecasting',
  },
];

export const READING_SHELVES = [
  {
    shelf: 'Fantasy & Fiction',
    description: 'Long-form worldbuilding and mystery — a habit going back to age eight and nearly a thousand books.',
    books: [
      {
        title: 'The Way of Kings',
        author: 'Brandon Sanderson',
        note: 'Epic fantasy at its most architecturally ambitious.',
      },
      {
        title: 'The Name of the Wind',
        author: 'Patrick Rothfuss',
        note: 'Prose rhythm and unreliable storytelling.',
      },
      {
        title: 'The Murder of Roger Ackroyd',
        author: 'Agatha Christie',
        note: 'Classic puzzle-box plotting.',
      },
    ],
  },
  {
    shelf: 'Probability & Science',
    description: 'Books that sharpen statistical intuition and how models meet messy reality.',
    books: [
      {
        title: 'Statistical Rethinking',
        author: 'Richard McElreath',
        note: 'Bayesian modeling and causal graphs taught the way they should be.',
      },
      {
        title: 'The Book of Why',
        author: 'Judea Pearl & Dana Mackenzie',
        note: 'Causal inference from counterfactuals up.',
      },
      {
        title: 'All of Statistics',
        author: 'Larry Wasserman',
        note: 'Concise reference bridging probability and inference.',
      },
    ],
  },
  {
    shelf: 'Craft & Systems',
    description: 'Thinking clearly about engineering, design, and writing.',
    books: [
      {
        title: 'The Visual Display of Quantitative Information',
        author: 'Edward Tufte',
        note: 'Clarity, density, and eliminating chartjunk.',
      },
      {
        title: 'Designing Data-Intensive Applications',
        author: 'Martin Kleppmann',
        note: 'Foundational systems thinking for real-world data pipelines.',
      },
    ],
  },
];
