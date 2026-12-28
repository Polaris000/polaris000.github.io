export const SITE = {
  name: 'Aniruddha Karajgi',
  shortName: 'Ani',
  handle: 'Polaris000',
  role: 'Senior Data Scientist',
  company: 'Tesla',
  location: 'Fremont, California',
  email: 'akarajgi0@gmail.com',
  url: 'https://polaris000.github.io',
  version: 'v15.1.0',
  description:
    'Aniruddha (Ani) Karajgi (Polaris000) — Senior Data Scientist at Tesla (M.S. CS, NYU). Pretraining, SFT, statistical modeling, causal inference, US Patent 11,397,973, and 500k+ views across ~50 technical articles.',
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
    summary: 'Joined as Data Scientist; promoted to Senior Data Scientist within 6 months.',
  },
  {
    org: 'Tekion Corp',
    role: 'Data Scientist II',
    period: 'Jan 2021 — Jul 2023',
    location: 'Bengaluru, India',
    summary:
      'Grew from intern to Data Scientist II over 2.5+ years shipping production NLP, computer vision, and recommendation systems across automotive retail.',
    highlights: [
      'Owned customer-outreach optimization with sequence models predicting channel, timing, and frequency (0.76 accuracy), and lifted dealership lead-conversion ranking from 0.79 to 0.87 AUC-Recall@k with feature explainability.',
      'Cut customer-support review overhead using LLM conversation summarization, and built a real-time YOLO vehicle-damage detector (AP0.5 = 0.72) targeted for live dealership service-lane CCTV.',
      'Architected production conversational agents (transformers + CRFs for intent and entity extraction with out-of-scope handling) that automated dealership and customer workflows and drove direct ML revenue growth.',
      'Tripled recall, F1, and coverage (~0.25 → ~0.75 at 0.88 precision) for multi-label vehicle service classification via threshold-tuned Random Forests — work granted as US Patent 11,397,973.',
    ],
    areas: ['Recommender Systems', 'NLP', 'Computer Vision', 'LLMs'],
  },
  {
    org: 'Samsung Research',
    role: 'Machine Learning Research Intern',
    period: 'May 2020 — Jul 2020',
    location: 'Bengaluru, India',
    summary:
      'Real-time anomaly detection and root-cause attribution across Radio Access Network (RAN) telemetry for network operators.',
    highlights: [
      'Replaced static per-unit statistical baselines with a dynamic clustering-based detector (DBSCAN) requiring far less operational overhead, scoring >0.90 on critical network KPIs.',
      'Modeled inter-KPI correlations to trace high-level network anomalies back to accountable raw signals.',
    ],
    areas: ['Anomaly Detection', 'Time Series'],
  },
  {
    org: 'CHAOSS · Google Summer of Code',
    role: 'Mentor (2020) & Student Developer (2019)',
    period: '2019 — 2020',
    location: 'Open Source (Remote)',
    summary:
      'Built open-source analytics reference implementations and later mentored a GSoC developer under the Linux Foundation CHAOSS project.',
    highlights: [
      "GSoC '20 Mentor: Scoped and guided open-source community health Quality Models built over GitHub, Git, and mailing-list telemetry.",
      "GSoC '19 Developer (4% acceptance rate): Authored reference metric implementations and analysis pipelines over Perceval data.",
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
      'Benchmarked CNN and attention architectures against Stanford baselines; introduced self-attention for a +5.6% gain in macro-precision and explored DenseNet + Hierarchical Attention Networks in PyTorch.',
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
  number: 'US 11,397,973 B1',
  status: 'Granted Jul 2022',
  title: 'Generating training data for machine learning model for providing recommendations for services',
  summary:
    'Automatically classifies unstructured historical service records into canonical service categories to generate labeled training data at scale — powering likelihood-based service recommendations.',
  url: 'https://patents.google.com/patent/US11397973B1/en',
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
    year: '2020',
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
    metric: 'Multi-source geospatial pipeline over NYC',
    repoUrl: 'https://github.com/Polaris000/UrbanHealthOpt',
  },
  {
    name: 'Earthquake Forecasting',
    year: '2020',
    domain: 'Probabilistic Modeling',
    tagline: 'Inter-event time modeling for seismic activity in the Himalayan belt.',
    description:
      'De-clusters decades of regional seismic catalogs and compares Gamma, Weibull, Exponential, and Lognormal renewal models fitted via Maximum Likelihood Estimation vs. Method of Moments under AIC and Kolmogorov–Smirnov goodness-of-fit tests.',
    metric: 'MLE outperformed MoM; Gamma (α=0.89, θ=635.3) & Exponential top fits',
    repoUrl: 'https://github.com/Polaris000/EarthquakeForecasting',
  },
];

export interface GalleryItem {
  src: string;
  alt: string;
  medium: 'Digital Painting' | 'Photography';
  caption: string;
  wide?: boolean;
}

export const GALLERY: GalleryItem[] = [
  {
    src: '/images/gallery/gnarled-tree-sketch.png',
    alt: 'Monochrome digital painting of a gnarled tree painted on iPad Pro with Sketchbook',
    medium: 'Digital Painting',
    caption: 'iPad Pro · Sketchbook',
    wide: true,
  },
  {
    src: '/images/gallery/water-droplets.jpg',
    alt: 'Monochrome macro photograph of water droplets on a wet surface',
    medium: 'Photography',
    caption: 'Macro · Monochrome',
  },
  {
    src: '/images/gallery/leaf-paving.jpg',
    alt: 'Monochrome photograph of a fallen leaf on dark paving tiles',
    medium: 'Photography',
    caption: 'Street · Monochrome',
  },
  {
    src: '/images/gallery/fabric-weave.jpg',
    alt: 'Monochrome close-up photograph of woven textile geometry',
    medium: 'Photography',
    caption: 'Texture Study',
  },
  {
    src: '/images/gallery/patterned-textile.jpg',
    alt: 'Monochrome macro photograph of patterned dark fabric',
    medium: 'Photography',
    caption: 'Pattern Study',
  },
];

export interface ReadingShelf {
  shelf: string;
  books: {
    title: string;
    author: string;
    note: string;
  }[];
}

export const READING_SHELVES: ReadingShelf[] = [
  {
    shelf: 'Fantasy & Sci-Fi',
    books: [
      {
        title: 'The Name of the Wind',
        author: 'Patrick Rothfuss',
        note: 'A retired legend narrates his own myth — and how he ruined the world.',
      },
      {
        title: 'Eragon (The Inheritance Cycle)',
        author: 'Christopher Paolini',
        note: 'Classic dragon-rider epic built around a strict language-based magic system.',
      },
      {
        title: 'Red Rising',
        author: 'Pierce Brown',
        note: 'Color-caste Martian dystopia blending Roman military history with brutal political warfare.',
      },
      {
        title: 'The Fifth Season',
        author: 'N.K. Jemisin',
        note: 'Second-person geological apocalypse built on ruthless structural and sociopolitical logic.',
      },
      {
        title: 'The Way of Kings',
        author: 'Brandon Sanderson',
        note: 'Sprawling storm-swept epic driven by broken oaths, war politics, and intricate worldbuilding.',
      },
    ],
  },
  {
    shelf: 'Non-Fiction & Reflections',
    books: [
      {
        title: 'The Secret Letters of the Monk Who Sold His Ferrari',
        author: 'Robin Sharma',
        note: 'Epistolary parable tracing a cross-continent search for purpose and deliberate living.',
      },
      {
        title: 'The Alchemist',
        author: 'Paulo Coelho',
        note: 'Sparse desert fable about risk, intuition, and following an uncertain calling.',
      },
      {
        title: 'The Anarchy',
        author: 'William Dalrymple',
        note: 'Archival history of how a single joint-stock corporation conquered Mughal India.',
      },
      {
        title: 'Who We Are and How We Got Here',
        author: 'David Reich',
        note: 'Dense paleogenomics rewriting ancient human migration from DNA evidence.',
      },
      {
        title: 'The Practicing Stoic',
        author: 'Ward Farnsworth',
        note: 'Curated Stoic philosophy on judgment, adversity, and detachment — minus modern fluff.',
      },
    ],
  },
  {
    shelf: 'Technical & Math',
    books: [
      {
        title: 'Statistical Rethinking',
        author: 'Richard McElreath',
        note: 'Bayesian modeling and causal inference built from generative models, skipping cookbook tests.',
      },
      {
        title: 'Deep Learning',
        author: 'Ian Goodfellow, Yoshua Bengio & Aaron Courville',
        note: 'Graduate-level mathematical foundation of neural networks, optimization, and representation learning.',
      },
      {
        title: 'Artificial Intelligence: A Modern Approach',
        author: 'Stuart Russell & Peter Norvig',
        note: 'Encyclopedic reference spanning search, logic, probabilistic reasoning, and machine learning.',
      },
      {
        title: 'Fooled by Randomness',
        author: 'Nassim Nicholas Taleb',
        note: 'Probability, fat tails, and survivorship bias — why markets reward luck disguised as skill.',
      },
      {
        title: 'The Pragmatic Programmer',
        author: 'Andy Hunt & Dave Thomas',
        note: 'Enduring software engineering craft focused on orthogonality, debugging, and judgment.',
      },
    ],
  },
];

