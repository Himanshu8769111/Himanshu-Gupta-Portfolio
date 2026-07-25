import { Project, SkillCategory, ExperienceItem, Certification, StatItem, WorkingOnItem } from '../types';
import heroPortraitImg from '../assets/images/himanshu_hero_portrait_1784959325828.jpeg';

export const PERSONAL_INFO = {
  name: "Himanshu Gupta",
  handle: "@Himanshu8769111",
  roles: [
    "AI Developer",
    "Full Stack Developer",
    "Google Technologies Enthusiast",
    "Hackathon Builder"
  ],
  bio: "I am a Computer Science Engineering student passionate about Artificial Intelligence, Full Stack Development, Cloud Technologies, and solving real-world problems through innovative software solutions. I enjoy building impactful applications, participating in hackathons, and continuously learning modern technologies.",
  aboutExtended: "Hello! I'm Himanshu Gupta, a Computer Science Engineering student at UIT RGPV, Shivpuri with a strong interest in Artificial Intelligence, Machine Learning, Full Stack Development, and Cloud Computing.\n\nI enjoy transforming ideas into real-world applications that solve meaningful problems. From AI-powered healthcare solutions to environmental sustainability platforms and satellite image processing, I love building projects that combine innovation with practical impact.\n\nBesides development, I actively participate in hackathons, coding competitions, technical events, and community programs where I collaborate with teams to create scalable solutions under challenging timelines.\n\nI'm always eager to learn new technologies, contribute to open-source projects, and connect with fellow developers.",
  quickInfo: {
    name: "Himanshu Gupta",
    location: "Khandwa, Madhya Pradesh, India",
    college: "University Institute of Technology (UIT), RGPV Shivpuri",
    degree: "Bachelor of Technology (Computer Science Engineering)",
    email: "himanshu8769111@gmail.com",
    linkedin: "https://www.linkedin.com/in/himanshu-gupta-415485312",
    github: "https://github.com/Himanshu8769111",
    interests: [
      "Artificial Intelligence",
      "Full Stack Development",
      "Cloud Computing",
      "Machine Learning",
      "Google Technologies",
      "UI/UX",
      "Open Source"
    ]
  },
  heroImage: heroPortraitImg,
  quote: "Building intelligent solutions that create real-world impact through technology."
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    icon: "Code2",
    skills: [
      { name: "C++", level: 90, description: "Data structures & competitive programming" },
      { name: "Java", level: 85, description: "Object Oriented Design & Enterprise logic" },
      { name: "Python", level: 92, description: "AI / ML scripting & data processing" },
      { name: "JavaScript", level: 90, description: "Modern ES6+ frontend and backend engineering" },
      { name: "HTML5 / CSS3", level: 95, description: "Semantic markup & modern web layouts" }
    ]
  },
  {
    title: "Frontend Development",
    icon: "Layout",
    skills: [
      { name: "React.js", level: 92, description: "Hooks, Context, WebGL integration & component design" },
      { name: "Next.js", level: 85, description: "SSR, App Router & fullstack React apps" },
      { name: "Tailwind CSS", level: 95, description: "Utility-first responsive design & custom animations" },
      { name: "Bootstrap", level: 85, description: "Rapid UI prototyping" },
      { name: "Framer Motion", level: 88, description: "Complex physics animations & fluid UI transitions" }
    ]
  },
  {
    title: "Backend & Database",
    icon: "Database",
    skills: [
      { name: "Node.js", level: 88, description: "Event-driven asynchronous web servers" },
      { name: "Express.js", level: 90, description: "RESTful API routes & middleware development" },
      { name: "Firebase", level: 92, description: "Firestore, Authentication, Hosting & Realtime DB" },
      { name: "MongoDB", level: 85, description: "Document-oriented database design & aggregation" },
      { name: "MySQL", level: 82, description: "Relational database modeling & complex SQL queries" }
    ]
  },
  {
    title: "AI & Machine Learning",
    icon: "Brain",
    skills: [
      { name: "Google Gemini API", level: 95, description: "Multimodal LLM integration, function calling & prompt tuning" },
      { name: "TensorFlow", level: 80, description: "Neural network training & Computer Vision basics" },
      { name: "Prompt Engineering", level: 95, description: "Context optimization, system instructions & structured JSON output" },
      { name: "Machine Learning Basics", level: 85, description: "Supervised & Unsupervised learning models" }
    ]
  },
  {
    title: "Cloud & Tools",
    icon: "Cloud",
    skills: [
      { name: "Git & GitHub", level: 92, description: "Version control, branching strategies & open-source PRs" },
      { name: "Google AI Studio", level: 95, description: "Rapid AI model prototyping & applet configuration" },
      { name: "Vercel", level: 90, description: "Automated CI/CD deployments & edge functions" },
      { name: "VS Code", level: 95, description: "Custom extensions, debugging & productivity setup" },
      { name: "Figma & Canva", level: 85, description: "Wireframing, vector UI design & visual assets" }
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "public-healthcare-assistant",
    title: "AI-Powered Public Healthcare Assistant",
    subtitle: "AI healthcare platform for symptom analysis, recommendations & emergency support",
    description: "An AI healthcare platform designed to assist users by providing symptom analysis, nearby healthcare recommendations, emergency assistance, and AI-powered health guidance.",
    fullDescription: "This comprehensive platform combines Google's Gemini API with real-time geolocation services and Firebase data sync to assist users during medical queries. Features include conversational symptom triage, emergency contact triggers, localized health guidance, and interactive symptom visualizers.",
    techStack: ["React", "Firebase", "Gemini API", "Tailwind CSS"],
    features: [
      "AI Symptom Analysis & Triage Assistant",
      "Localized Nearby Healthcare & Emergency Hospital Locator",
      "Emergency Assistance One-Tap Notification System",
      "AI-Powered Personal Health Insights & Medication Guidance"
    ],
    category: "AI / ML",
    githubUrl: "https://github.com/Himanshu8769111",
    featured: true,
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1200",
    metrics: [
      { label: "Symptom Accuracy", value: "94%" },
      { label: "Response Time", value: "<1.2s" }
    ]
  },
  {
    id: "carbon-footprint-platform",
    title: "Carbon Footprint Awareness Platform",
    subtitle: "Interactive environmental calculator & personalized sustainability recommendations",
    description: "An interactive platform that helps users calculate and reduce their carbon footprint through personalized insights and sustainability recommendations.",
    fullDescription: "Built to inspire eco-friendly daily habits, this platform evaluates user transport, energy consumption, dietary choices, and waste production to deliver a visual carbon footprint breakdown with step-by-step reduction challenges.",
    techStack: ["React", "Firebase", "JavaScript", "Tailwind CSS"],
    features: [
      "Dynamic Multi-Category Carbon Calculator",
      "Environmental Tips & Daily Sustainability Tracker",
      "Interactive Dashboard with Progress Charts",
      "Awareness Campaign & Community Impact Leaderboard"
    ],
    category: "Full Stack",
    githubUrl: "https://github.com/Himanshu8769111",
    featured: true,
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1200",
    metrics: [
      { label: "Avg CO2 Tracked", value: "2.4 Tons" },
      { label: "User Goal Rate", value: "88%" }
    ]
  },
  {
    id: "satellite-cloud-removal",
    title: "Generative AI Cloud Removal for Satellite Images",
    subtitle: "Research-oriented Generative AI for LISS-IV satellite imagery reconstruction",
    description: "A research-oriented project that uses Generative AI to reconstruct cloud-covered LISS-IV satellite imagery for better agricultural and environmental analysis.",
    fullDescription: "In satellite remote sensing, dense cloud coverage degrades spatial analysis. This project utilizes Generative Adversarial Networks (GANs) and Deep Learning pipelines to reconstruct missing ground details under cloud shadows, enabling accurate land-use classification.",
    techStack: ["Python", "AI Models", "Image Processing", "TensorFlow"],
    features: [
      "Generative Adversarial Network (GAN) Cloud Removal",
      "LISS-IV High Resolution Satellite Image Reconstruction",
      "Agricultural Crop Health & Vegetation Index Analysis",
      "Environmental Change & Deforestation Tracking"
    ],
    category: "Cloud & Research",
    githubUrl: "https://github.com/Himanshu8769111",
    featured: true,
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200",
    metrics: [
      { label: "Image PSNR", value: "32.4 dB" },
      { label: "Cloud Inpainting", value: "98.2%" }
    ]
  },
  {
    id: "al-rihla-smart-stadium",
    title: "Al Rihla Smart Stadium Platform",
    subtitle: "AI-powered smart stadium platform enhancing sports fan experiences & crowd analytics",
    description: "An AI-powered smart stadium platform enhancing the sports experience with intelligent features, analytics, and interactive services.",
    fullDescription: "Combines crowd heatmaps, seat navigation, smart food queue prediction, and live match computer vision statistics into a unified digital stadium ecosystem.",
    techStack: ["React", "Node.js", "AI Analytics", "Tailwind CSS"],
    features: [
      "Intelligent Seat Navigation & AR Wayfinding",
      "Crowd Density Heatmaps & Safety Monitoring",
      "Smart Food & Beverage Queue Time Predictor",
      "Interactive Fan Engagement & Live Player Stats"
    ],
    category: "AI / ML",
    githubUrl: "https://github.com/Himanshu8769111",
    featured: true,
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=1200",
    metrics: [
      { label: "Queue Savings", value: "40%" },
      { label: "Fan Rating", value: "4.9/5" }
    ]
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-hackathons",
    role: "National Hackathon Participant & Prototype Developer",
    organization: "Various National Technical Competitions & Google Dev Hackathons",
    period: "2025 - Present",
    type: "Competitive Prototyping",
    description: "Worked collaboratively with cross-functional developer teams to design, develop, and present innovative AI solutions under strict deadlines.",
    focusedOn: [
      "Rapid Prototyping",
      "Team Collaboration",
      "Problem Solving",
      "UI/UX Design",
      "AI Integration"
    ],
    highlights: [
      "Engineered functional AI MVPs within 24 to 48-hour timeframes",
      "Integrated Gemini API and Cloud services for automated problem solving",
      "Delivered convincing live product pitches to industry judge panels",
      "Promoted collaborative Git workflows and agile task distribution"
    ]
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "cert-gcp-skills",
    title: "Google Cloud Skills Boost Practitioner",
    issuer: "Google Cloud",
    date: "2024",
    category: "Cloud Computing",
    badgeColor: "from-blue-500 to-cyan-400"
  },
  {
    id: "cert-google-ai",
    title: "Google AI & Generative AI Fundamentals",
    issuer: "Google AI",
    date: "2024",
    category: "Artificial Intelligence",
    badgeColor: "from-emerald-400 to-teal-500"
  },
  {
    id: "cert-coursera-fullstack",
    title: "Full Stack Web Development Certification",
    issuer: "Coursera",
    date: "2023",
    category: "Web Development",
    badgeColor: "from-purple-500 to-indigo-500"
  },
  {
    id: "cert-udemy-ai",
    title: "Mastering Machine Learning & Prompt Engineering",
    issuer: "Udemy",
    date: "2023",
    category: "Machine Learning",
    badgeColor: "from-amber-400 to-orange-500"
  },
  {
    id: "cert-hackathon-national",
    title: "National Level Hackathon Achievement Certificate",
    issuer: "Top Engineering Tech Fests",
    date: "2024",
    category: "Innovation",
    badgeColor: "from-pink-500 to-rose-500"
  }
];

export const STATS: StatItem[] = [
  { label: "Projects Completed", value: "10+", sublabel: "Full stack & AI applications", iconName: "FolderGit2" },
  { label: "Hackathons", value: "5+", sublabel: "National level coding sprints", iconName: "Trophy" },
  { label: "Technologies", value: "20+", sublabel: "Languages, frameworks & tools", iconName: "Cpu" },
  { label: "Hours of Coding", value: "1000+", sublabel: "Dedicated building & problem solving", iconName: "Code" },
  { label: "GitHub Repositories", value: "15+", sublabel: "Open source & personal builds", iconName: "GitBranch" },
  { label: "Learning Every Day", value: "∞", sublabel: "Curious tech enthusiast mindset", iconName: "Zap" }
];

export const WORKING_ON: WorkingOnItem[] = [
  { title: "Advanced AI Applications", description: "Building agentic systems with Gemini function calling and multimodal reasoning.", icon: "Bot", status: "Active" },
  { title: "Full Stack Web Development", description: "Mastering serverless Next.js, WebGL graphics, and scalable architecture.", icon: "Globe", status: "In Progress" },
  { title: "Cloud Computing", description: "Deploying containerized microservices on Google Cloud Platform.", icon: "Cloud", status: "Exploring" },
  { title: "Open Source Contributions", description: "Contributing to developer tooling and community web projects.", icon: "GitPullRequest", status: "Active" },
  { title: "Competitive Programming", description: "Solving algorithmic challenges in C++ for optimal efficiency.", icon: "Terminal", status: "Daily" },
  { title: "Modern UI/UX Development", description: "Crafting Awwwards-quality web experiences with smooth animations.", icon: "Sparkles", status: "Ongoing" }
];
