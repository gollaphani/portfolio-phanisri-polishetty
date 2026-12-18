export interface SystemProject {
  id: string;
  index: string;
  title: string;
  category: string;
  role: string;
  stack: string[];
  summary: string;
  architectureNote: string;
  highlights: string[];
  pipelineSteps: {
    stage: string;
    detail: string;
  }[];
  liveUrl?: string;
}

export interface ClientWork {
  id: string;
  index: string;
  title: string;
  domain: string;
  stack: string;
  description: string;
  liveUrl?: string;
  kind: 'client' | 'academic';
  diagramType: 'ecommerce' | 'realestate' | 'agency' | 'salon' | 'ios' | 'cnn';
}

export interface SkillGroup {
  id: string;
  category: 'genai' | 'frontend' | 'backend' | 'ml';
  label: string;
  items: string[];
}

export const PROFILE = {
  name: 'Polishetty Phani Sri',
  shortName: 'Phani Sri',
  role: 'Full Stack AI Engineer',
  specialty: 'GenAI, RAG & AI Agents',
  location: 'Bengaluru, Karnataka 562106',
  email: 'phanisrigolla@gmail.com',
  mobile: '+91 8247339055',
  linkedin: 'https://www.linkedin.com/in/polishetty-phani-sri-463950301/',
  summary:
    'Full Stack AI Engineer with nearly 2 years of hands-on experience shipping 10+ production web applications and end-to-end LLM systems—from Next.js interfaces and Python REST APIs to FAISS semantic retrieval, multi-channel AI agents, and Dockerized Google Cloud Run deployments.',
};

export const HERO_METRICS = [
  {
    value: '10+',
    label: 'Production Web Apps',
    context: 'Shipped end-to-end across SaaS, coaching & commerce',
  },
  {
    value: '1 Week',
    label: 'Prototype Velocity',
    context: 'Requirements to client-ready deployed demos',
  },
  {
    value: '6 Channels',
    label: 'Unified RAG Inbox',
    context: 'Web, WhatsApp, IG, Messenger, Telegram & Email',
  },
  {
    value: '83.1%',
    label: 'B.Tech CSE Score',
    context: 'Alliance University, Bengaluru · Class of 2025',
  },
];

export const EXPERIENCE = [
  {
    role: 'Software Development Associate',
    company: 'IM Solutions',
    companyUrl: 'https://imsolutions-dev.vercel.app/',
    period: 'March 2025 – Present',
    location: 'Bengaluru, India',
    overview:
      'Leading full-stack web architecture and generative AI engineering across client products, internal platforms, and multi-channel conversational automation.',
    deliverables: [
      'Designed, built, and deployed 10+ full-stack web applications using Next.js, React.js, Python, and Firebase—owning responsive UI, REST APIs, authentication, deployment, and client handover.',
      'Engineered LLM-powered conversational AI using OpenAI APIs, LangChain, and Retrieval-Augmented Generation (RAG) to ground answers in client documents and live websites.',
      'Built semantic search pipelines using vector embeddings and FAISS to retrieve domain context by meaning rather than brittle keyword matching.',
      'Developed AI agents and n8n workflows automating lead capture, lead scoring, and appointment booking, exposed via RESTful APIs for enterprise applications.',
      'Architected an Enterprise Learning Management Platform using Next.js and Cloudinary for structured course delivery and media management.',
      'Built operational dashboards to monitor chatbot performance, AI workflow runs, and conversion metrics, turning client requirements into working demos within a week.',
    ],
  },
];

export const FLAGSHIP_SYSTEMS: SystemProject[] = [
  {
    id: 'rag-chatbot-platform',
    index: '01',
    title: 'AI Business Knowledge Chatbot Platform',
    category: 'RAG Pipelines · Multi-Channel AI Agents',
    role: 'Full Stack & AI Architecture',
    stack: ['Python', 'OpenAI APIs', 'LangChain', 'FAISS', 'Docker', 'Google Cloud Run', 'Razorpay'],
    summary:
      'Multi-channel conversational AI platform that ingests business documents and websites into a FAISS vector store, responds in the visitor’s native language, and seamlessly hands over complex threads to human operators with AI-generated summaries.',
    architectureNote:
      'Containerized Python inference backend on serverless Google Cloud Run with webhook ingestion across 6 messaging channels, RBAC, and server-verified Razorpay billing.',
    highlights: [
      'Multilingual RAG responses grounded in ingested PDFs, docs, and crawled site content via LangChain & FAISS.',
      'Unified team inbox connecting Website chat, WhatsApp, Messenger, Instagram, Telegram, and Email webhooks.',
      'Human handover protocol generating concise AI conversation summaries before agent takeover.',
      'Razorpay subscription billing with server-side HMAC signature verification, duplicate-payment protection, and automated PDF invoices.',
      'Secured with Email OTP, Google Sign-In, and granular role-based access control (RBAC).',
    ],
    pipelineSteps: [
      {
        stage: '01. Ingestion & Chunking',
        detail: 'Document parsers and web crawlers normalize client knowledge bases into overlapping semantic chunks.',
      },
      {
        stage: '02. FAISS Vector Retrieval',
        detail: 'OpenAI embeddings indexed in FAISS execute low-latency similarity search per visitor query.',
      },
      {
        stage: '03. Agent & Webhook Router',
        detail: 'LangChain orchestration routes replies across WhatsApp, IG, Messenger, Telegram, Email, and Web widgets.',
      },
      {
        stage: '04. Cloud Run & Billing',
        detail: 'Docker container scales on GCP Cloud Run alongside Razorpay signature verification and PDF invoice generation.',
      },
    ],
  },
  {
    id: 'the-human-os',
    index: '02',
    title: 'The Human OS',
    category: 'Full Stack Coaching & Cohort Platform',
    role: 'Lead Frontend & Firebase Integration',
    stack: ['Next.js', 'React.js', 'Firebase', 'Cloudinary'],
    summary:
      'End-to-end coaching and cohort learning platform featuring a dedicated learner portal, administrative control center, dynamic application flows, and configurable 1:1 and cohort programme tracks.',
    architectureNote:
      'Next.js App Router frontend backed by Firestore real-time state, Cloudinary asset pipelines, and role-gated learner resource modules.',
    highlights: [
      'Built custom learner portal with gated curriculum modules, document uploads, and programme progression.',
      'Engineered admin dashboard supporting 1:1 mentorship and cohort programme configurations.',
      'Integrated Cloudinary for resilient high-resolution media and document delivery across responsive layouts.',
    ],
    pipelineSteps: [
      {
        stage: '01. Programme Engine',
        detail: 'Configurable schema supporting both 1:1 executive coaching and structured multi-week cohorts.',
      },
      {
        stage: '02. Learner Portal',
        detail: 'Authenticated workspace for resource downloads, submission uploads, and session tracking.',
      },
      {
        stage: '03. Admin Operations',
        detail: 'Centralized applicant review queue, cohort assignment, and content publishing controls.',
      },
    ],
    liveUrl: 'https://tag-mango-olive.vercel.app/',
  },
  {
    id: 'redlyn',
    index: '03',
    title: 'Redlyn',
    category: 'Collaborative Project & Visual QA Platform',
    role: 'Full Stack Developer',
    stack: ['Next.js', 'Firebase Auth', 'Firestore', 'EmailJS'],
    summary:
      'Agency project management and client review workspace enabling teams to track deliverables, compare website screenshots side by side, collect structured client feedback, and dispatch automated status notifications.',
    architectureNote:
      'Real-time Firestore task state paired with Firebase Authentication, audit activity logs, and event-driven EmailJS triggers.',
    highlights: [
      'Interactive website screenshot comparison workflow for rapid design QA and client sign-off.',
      'Role-based admin dashboard with team management, task assignment, and chronological activity logs.',
      'Automated EmailJS notification pipelines triggered on review comments and task state transitions.',
    ],
    pipelineSteps: [
      {
        stage: '01. Visual Diff & Review',
        detail: 'Side-by-side website screenshot inspection paired with pinned client feedback threads.',
      },
      {
        stage: '02. Task & Team Graph',
        detail: 'Real-time Firestore task boards with assignee permissions and immutable audit activity logs.',
      },
      {
        stage: '03. Automated Dispatch',
        detail: 'Client-side and webhook-ready EmailJS notification routing for stakeholder approvals.',
      },
    ],
    liveUrl: 'https://redlyn-d.vercel.app/',
  },
];

export const CLIENT_AND_ACADEMIC_WORKS: ClientWork[] = [
  {
    id: 'muliya',
    index: '04',
    title: 'Muliya Jewellery',
    domain: 'E-Commerce & Admin Panel',
    stack: 'Next.js · REST APIs · Admin CMS · Vercel',
    description:
      'Responsive luxury jewellery storefront paired with a custom inventory and catalog administration panel, full API integration, and production deployment.',
    liveUrl: 'https://muliya-jet.vercel.app/',
    kind: 'client',
    diagramType: 'ecommerce',
  },
  {
    id: 'heart-of-harmony',
    index: '05',
    title: 'Heart of Harmony',
    domain: 'Real Estate & NRI Portal',
    stack: 'Next.js · Responsive UI · International Forms',
    description:
      'Architectural real estate showcase tailored for domestic and NRI buyers, featuring property breakdowns and international country-code lead capture.',
    liveUrl: 'https://heartofharmony.vercel.app/',
    kind: 'client',
    diagramType: 'realestate',
  },
  {
    id: 'im-solutions-corp',
    index: '06',
    title: 'IM Solutions Corporate',
    domain: 'Digital Agency Flagship',
    stack: 'Next.js · Kinetic Animations · 3D Cards',
    description:
      'Corporate agency web presence engineered with interactive scroll sections, 3D-perspective service cards, and fluid responsive grid architecture.',
    liveUrl: 'https://imsolutions-dev.vercel.app/',
    kind: 'client',
    diagramType: 'agency',
  },
  {
    id: 'velvet-chair',
    index: '07',
    title: 'Velvet Chair',
    domain: 'Boutique Salon Experience',
    stack: 'Next.js · Custom Editorial Layouts',
    description:
      'Service-focused salon web platform combining editorial typography, structured treatment menus, and responsive appointment-ready presentation.',
    liveUrl: 'https://velvetchair-1.vercel.app/',
    kind: 'client',
    diagramType: 'salon',
  },
  {
    id: 'guru-chatra',
    index: '08',
    title: 'Guru-Chatra',
    domain: 'iOS College Portal & Biometric Attendance',
    stack: 'Swift · iOS · Face Recognition',
    description:
      'Native iOS academic portal supporting course management, study material uploads, and face-recognition attendance verification for students and faculty.',
    kind: 'academic',
    diagramType: 'ios',
  },
  {
    id: 'brain-tumor-cnn',
    index: '09',
    title: 'Brain Tumor Detection',
    domain: 'Deep Learning Medical Imaging',
    stack: 'Python · TensorFlow · Keras · CNN · VGG16',
    description:
      'Convolutional neural network and VGG16 transfer-learning classification pipeline trained to detect tumor signatures across MRI and CT scans.',
    kind: 'academic',
    diagramType: 'cnn',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'genai-rag',
    category: 'genai',
    label: 'Generative AI, RAG & Agents',
    items: [
      'OpenAI APIs',
      'LangChain',
      'RAG Pipelines',
      'Vector Embeddings',
      'FAISS',
      'Semantic Search',
      'AI Agents',
      'n8n Workflows',
      'Prompt Engineering',
      'Multilingual Chatbots',
    ],
  },
  {
    id: 'frontend-mobile',
    category: 'frontend',
    label: 'Frontend & Mobile Engineering',
    items: [
      'Next.js',
      'React.js',
      'JavaScript (ES6+)',
      'TypeScript',
      'HTML5 & CSS3',
      'Responsive UI',
      'Swift (iOS)',
    ],
  },
  {
    id: 'backend-cloud',
    category: 'backend',
    label: 'Backend, Databases & Cloud',
    items: [
      'Python',
      'REST APIs',
      'Webhooks',
      'Firebase Firestore',
      'Firebase Auth & Google OAuth',
      'RBAC',
      'MongoDB',
      'MySQL',
      'Google Cloud Run (GCP)',
      'Docker',
      'Vercel',
      'Cloudinary',
      'Razorpay',
      'EmailJS',
    ],
  },
  {
    id: 'ml-data',
    category: 'ml',
    label: 'Machine Learning & Data',
    items: [
      'TensorFlow',
      'Keras',
      'CNN & VGG16',
      'Scikit-learn',
      'Random Forest · SVM · KNN · PCA',
      'Pandas & NumPy',
      'Matplotlib',
      'Tableau',
      'Git & OOP',
    ],
  },
];

export const EDUCATION = [
  {
    institution: 'Alliance University',
    location: 'Bengaluru, India',
    degree: 'B.Tech. in Computer Science and Engineering',
    score: 'GPA: 83.1%',
    period: 'July 2025',
  },
  {
    institution: 'Sri Chaitanya Junior College',
    location: 'Andhra Pradesh, India',
    degree: 'Class 12 – State Board',
    score: 'GPA: 95%',
    period: 'May 2021',
  },
  {
    institution: 'Nagarjuna High School',
    location: 'Andhra Pradesh, India',
    degree: 'Class 10 – State Board',
    score: 'GPA: 95%',
    period: 'April 2019',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Generative AI with Large Language Models',
    issuer: 'Specialization Certification',
  },
];

export const LANGUAGES = ['English', 'Telugu'];
