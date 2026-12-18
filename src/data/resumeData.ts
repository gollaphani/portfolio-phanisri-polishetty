// Resume content, taken from "Polishetty Phanisri- new-17-12-2026.pdf".
// Edit here to update both the on-site resume and the downloadable PDF.

export const RESUME = {
  name: 'Polishetty Phani Sri',
  title: 'Software Developer',
  focus: 'Full Stack & AI',
  photo: '/assets/phani-photo.png',
  contact: {
    email: 'phanisrigolla@gmail.com',
    phone: '+91 8247339055',
    location: 'Bengaluru, Karnataka 562106',
    linkedin: 'https://www.linkedin.com/in/polishetty-phani-sri-463950301/',
    linkedinLabel: 'in/polishetty-phani-sri',
  },
  summary:
    'Full Stack & AI Developer with nearly 2 years of hands-on experience building and deploying web platforms and LLM-powered applications end to end. Skilled in Next.js, React.js, Python, Firebase, REST APIs, authentication, admin dashboards and payment integrations. Experienced in developing AI solutions using OpenAI APIs, LangChain, RAG and n8n, with projects across coaching, e-commerce, real estate and business services.',
  highlights: [
    { value: '~2 yrs', label: 'Full stack & AI' },
    { value: '7', label: 'Shipped products' },
    { value: '6', label: 'Chat channels unified' },
  ],
  experience: [
    {
      role: 'Software Development Associate',
      company: 'IM Solutions',
      companyUrl: 'https://imsolutions-dev.vercel.app/',
      period: 'March 2025 – Present',
      location: 'Bengaluru',
      bullets: [
        'Develop full-stack web applications using Next.js, React.js, Python and Firebase, from responsive UI to REST APIs, authentication and deployment.',
        'Designed and developed LLM chatbot solutions using OpenAI APIs, LangChain and Retrieval-Augmented Generation (RAG).',
        'Built semantic search systems using vector embeddings and FAISS for intelligent information retrieval.',
        'Developed an Enterprise Learning Management Platform using Next.js and Cloudinary for course management, content delivery and learning.',
        'Engineered AI agents and n8n workflows, and built RESTful APIs to bring AI capabilities into enterprise applications.',
        'Created dashboards to monitor chatbot performance, AI workflows and operational metrics.',
      ],
    },
  ],
  projects: [
    {
      name: 'AI Business Knowledge Chatbot Platform',
      kind: 'Full Stack',
      stack: ['Python', 'JavaScript', 'OpenAI', 'Docker', 'Google Cloud Run', 'Razorpay'],
      bullets: [
        "Built the Python backend and web dashboard for an AI chatbot that answers from business documents and websites, replies in the visitor's language and hands over to a human agent with a conversation summary.",
        'Integrated website chat, WhatsApp, Messenger, Instagram, Telegram and email through webhooks and APIs into a unified team inbox.',
        'Implemented Razorpay billing with server-side signature verification, duplicate-payment protection and automated PDF invoices.',
        'Automated lead capture, lead scoring and appointment booking; secured access with email OTP, Google sign-in and role-based permissions.',
      ],
    },
    {
      name: 'The Human OS',
      kind: 'Full Stack Coaching Platform',
      stack: ['Next.js', 'React.js', 'Firebase', 'Cloudinary'],
      url: 'https://tag-mango-olive.vercel.app/',
      bullets: [
        'Developed a premium coaching platform with a learner portal, admin dashboard, application forms and 1:1 and cohort programme configurations.',
        'Built document upload, learner resource and content management features with responsive programme pages.',
      ],
    },
    {
      name: 'PinPoint',
      kind: 'Full Stack',
      stack: ['Next.js', 'Firebase', 'EmailJS'],
      bullets: [
        'Developed a platform where teams manage projects, collect client feedback, compare website screenshots and assign tasks.',
        'Implemented Firebase authentication, admin dashboard, team management and activity logs, with automated EmailJS notifications.',
      ],
    },
  ],
  clientProjects: [
    {
      name: 'Muliya',
      kind: 'Jewellery E-commerce & Admin Panel',
      url: 'https://muliya-jet.vercel.app/',
      text: 'Built responsive Next.js product UI, admin panel features, API integration and deployment.',
    },
    {
      name: 'Heart of Harmony',
      kind: 'Real Estate Website',
      url: 'https://heartofharmony.vercel.app/',
      text: 'Built property and NRI-focused pages and contact forms with international country codes.',
    },
    {
      name: 'IM Solutions',
      kind: 'Corporate Website',
      url: 'https://imsolutions-dev.vercel.app/',
      text: 'Built Next.js sections with interactive animations, 3D-style cards and responsive layouts.',
    },
    {
      name: 'Velvet Chair',
      kind: 'Salon Website',
      url: 'https://velvetchair-1.vercel.app/',
      text: 'Developed a responsive Next.js website with service-focused sections and custom layouts.',
    },
  ],
  academic: [
    {
      name: 'Guru-Chatra',
      kind: 'iOS App · Swift',
      text: 'iOS college portal app with course management, material uploads and face-recognition attendance for students and teachers.',
    },
    {
      name: 'Brain Tumor Detection',
      kind: 'Deep Learning',
      text: 'CNN/VGG-based image classification model for tumor detection on MRI and CT images.',
    },
    {
      name: 'Customer Care Chatbot & Dodge Block',
      kind: 'Unity',
      text: 'An automated support interface and a 2D dodge-and-survive game.',
    },
  ],
  skills: [
    { group: 'AI & Automation', items: ['OpenAI APIs', 'LangChain', 'RAG Pipelines', 'FAISS', 'Prompt Engineering', 'LLM Chatbots', 'AI Agents', 'n8n'] },
    { group: 'Frontend', items: ['JavaScript', 'React.js', 'Next.js', 'Swift', 'Responsive UI'] },
    { group: 'Backend', items: ['Python', 'REST APIs', 'Webhooks', 'Firebase Auth'] },
    { group: 'Databases', items: ['Firebase', 'MongoDB', 'MySQL'] },
    { group: 'Cloud & Integrations', items: ['Google Cloud Run', 'Docker', 'Vercel', 'Cloudinary', 'Razorpay', 'EmailJS'] },
    { group: 'Machine Learning', items: ['Scikit-learn', 'Regression', 'Logistic Regression', 'Classification', 'Random Forest', 'SVM', 'KNN', 'PCA'] },
    { group: 'Deep Learning', items: ['TensorFlow', 'Keras', 'CNN', 'VGG16', 'Image Classification'] },
    { group: 'Data & Tools', items: ['Pandas', 'NumPy', 'Matplotlib', 'Tableau', 'Git', 'OOP'] },
  ],
  education: [
    { school: 'Alliance University', detail: 'B.Tech. Computer Science & Engineering', score: '83.1%', date: 'July 2025', place: 'Bengaluru' },
    { school: 'Sri Chaitanya Junior College', detail: 'Class 12 – State Board', score: '95%', date: 'May 2021', place: 'Andhra Pradesh' },
    { school: 'Nagarjuna High School', detail: 'Class 10 – State Board', score: '95%', date: 'April 2019', place: 'Andhra Pradesh' },
  ],
  certifications: ['Generative AI with Large Language Models'],
  languages: ['English', 'Telugu'],
};
