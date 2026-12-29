import {
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Github,
  Layers3,
  LucideIcon,
  Sparkles,
  TrendingUp,
  Workflow,
  Zap,
} from "lucide-react";

export type FilterGroup = "all" | "demos" | "automation" | "agents" | "vision";

export type Project = {
  id: string;
  title: string;
  category: string;
  filterGroup: Exclude<FilterGroup, "all" | "demos">;
  role: string;
  summary: string;
  result: string;
  technologies: string[];
  icon: LucideIcon;
  tone: "tea" | "bronze" | "beige";
  metric: string;
  highlighted?: boolean;
  caseStudyHref?: string;
  imageSrc?: string;
  videoUrl?: string;
  videoLabel?: string;
  videoHighlights?: string[];
  details?: {
    challenge?: string;
    approach?: string;
    impact?: string;
  };
  links?: {
    label: string;
    href: string;
    icon: LucideIcon;
  }[];
};

export const projects: Project[] = [
  {
    id: "ai-customer-support-chatbot",
    title: "AI Customer Support Chatbot",
    category: "SaaS AI Integration",
    filterGroup: "agents",
    role: "AI Automation Engineer",
    summary:
      "Subscription-aware support systems integrated into live SaaS products (Pocket Pinky, AI for Homebuilders, and Al Lumen Care) featuring Supabase account lookup, stateful flows, and premium tier gating.",
    result:
      "Fully automated first-line customer success workflows, enabling personalized account answers and gated premium experiences.",
    technologies: ["Botpress", "OpenAI", "n8n", "Supabase", "JavaScript", "Webchat"],
    icon: Bot,
    tone: "tea",
    metric: "SaaS AI",
    highlighted: true,
    details: {
      challenge:
        "Handling support tickets for SaaS platforms requires contextual understanding of the user's subscription state, necessitating integrations with back-end databases to distinguish premium members and resolve account-specific questions securely.",
      approach:
        "Developed custom Botpress and OpenAI agent pipelines integrated via n8n webhooks and Supabase to SaaS user databases. Implemented stateful flows, autonomous nodes, and conditional routing to verify subscriptions and escalate complex issues.",
      impact:
        "Successfully deployed across Pocket Pinky, AI Homebuilder, and Al Lumen Care, automating over 80% of first-line support volume with instant personalized assistance and premium tier routing.",
    },
    links: [
      { label: "Pocket Pinky", href: "https://www.pocketpinky.com/", icon: ArrowUpRight },
      { label: "AI Homebuilder", href: "https://www.aiforhomebuilders.com/", icon: ArrowUpRight },
    ],
  },
  {
    id: "siyaanay",
    title: "SIYAANAY – End-to-End AI Content Production",
    category: "Generative AI Media",
    filterGroup: "automation",
    role: "Creator & AI Producer",
    summary:
      "AI-powered animated comedy talk show featuring Malik and Chaudhary—managing concept writing, 3D character consistency, Google Flow animation, ElevenLabs voices, AI OSTs, editing, and social publishing.",
    result:
      "Built a complete 6-stage generative AI production pipeline published across YouTube, TikTok, Instagram, and Facebook.",
    technologies: ["Google Flow", "ElevenLabs", "Google AI Music", "3D AI Characters", "Video Editing"],
    icon: Sparkles,
    tone: "bronze",
    metric: "6-Stage AI",
    caseStudyHref: "/projects/siyaanay",
    imageSrc: "/assets/siyaanay/siyaanay-logo.jpg",
    details: {
      challenge:
        "Producing a recurring animated comedy talk show requires maintaining 3D character consistency, natural dialogue timing, original music, and multi-platform social branding from scratch.",
      approach:
        "Architected a complete 6-stage AI creative pipeline combining scriptwriting, 3D character sheets, Google Flow animation, ElevenLabs voice synthesis, Google AI music OSTs, post-production editing, and multi-platform creatives.",
      impact:
        "Launched an end-to-end AI entertainment brand (Malik & Chaudhary) across YouTube, TikTok, Instagram, and Facebook.",
    },
    links: [
      { label: "YouTube", href: "https://www.youtube.com/@siyaanay", icon: ArrowUpRight },
    ],
  },
  {
    id: "keke-course-social-newsletter-ai",
    title: "Keke Course Social Media & Newsletter AI",
    category: "AI Video Workflow",
    filterGroup: "automation",
    role: "Workflow Automation Developer",
    summary:
      "Daily 30–90 second promo video and newsletter automation covering voiceover, avatar video, captions, thumbnails, scheduling, and multi-platform publishing.",
    result:
      "Eliminated manual steps across daily video generation, scheduling, and email distribution.",
    technologies: ["n8n", "ElevenLabs", "HeyGen", "ShutterStock", "Metricool", "Google Sheets"],
    icon: Workflow,
    tone: "bronze",
    metric: "Daily",
    videoUrl:
      "https://www.loom.com/embed/78a6819b22d64328819408100ca87e00?hide_owner=true&hide_share=true&hide_title=true&hideEmbedTopBar=true",
    videoLabel: "Workflow Video Demo",
    videoHighlights: ["ElevenLabs Voice", "HeyGen Avatar", "Metricool Publish"],
    details: {
      challenge:
        "Creating daily promotional content and newsletter updates was time-consuming and required coordinating multiple media and publishing tools.",
      approach:
        "Designed an n8n workflow backed by Google Sheets that automates script generation, ElevenLabs voiceover, HeyGen avatar rendering, ShutterStock visuals, captions, thumbnails, and Metricool scheduling.",
      impact:
        "Saved 15+ hours per week in content production while maintaining a consistent daily multi-platform publishing and email distribution schedule.",
    },
  },
  {
    id: "brightsmile-dental-ai-receptionist",
    title: "BrightSmile Dental Clinic AI Receptionist",
    category: "Voice Automation",
    filterGroup: "agents",
    role: "AI Automation Developer",
    summary:
      "Intelligent voice-based virtual assistant designed to automate patient communication, appointment booking, and emergency handling 24/7.",
    result:
      "Automated patient interactions, immediate support, and reduced administrative workload.",
    technologies: ["Conversational AI", "Voice Agent Framework", "NLP", "Prompt Engineering", "API Integration"],
    icon: Bot,
    tone: "beige",
    metric: "Voice AI",
    videoUrl:
      "https://www.loom.com/embed/3109b78ca85b472999ca2ea4199874c5?hide_owner=true&hide_share=true&hide_title=true&hideEmbedTopBar=true",
    videoLabel: "Live Voice AI Demo",
    videoHighlights: ["24/7 Booking", "Emergency Triage", "Patient Intake"],
    details: {
      challenge:
        "Dental clinics face challenges managing high volumes of patient inquiries, appointment requests, and routine questions, leading to long wait times and high administrative workloads.",
      approach:
        "Developed a natural voice-based virtual assistant that handles structured appointment bookings, answers service inquiries, and detects dental emergency keywords to prioritize urgent care.",
      impact:
        "Operates 24/7 to provide instant responses, collects precise patient info, and automates booking submission directly to clinic staff.",
    },
  },
  {
    id: "ai-funnel-builder-matchmaking",
    title: "AI Funnel Builder Matchmaking",
    category: "Lead Qualification",
    filterGroup: "automation",
    role: "Conversation Designer",
    summary:
      "AI workflow that collects business requirements, applies stateful conversation handling, and recommends suitable funnel builders.",
    result:
      "Converted incomplete lead inputs into structured, automated funnel builder recommendations.",
    technologies: ["n8n", "OpenAI", "Webhooks", "Data Store", "Google Sheets"],
    icon: Workflow,
    tone: "tea",
    metric: "85% Match",
    videoUrl:
      "https://www.loom.com/embed/9d6953bbabce47f28ffd922e64fd4cbd?hide_owner=true&hide_share=true&hide_title=true&hideEmbedTopBar=true",
    videoLabel: "Matchmaking Flow Demo",
    videoHighlights: ["Stateful Memory", "Smart Follow-ups", "Auto Match"],
    details: {
      challenge:
        "Incoming leads often provided incomplete information, making it difficult to recommend the right funnel builder.",
      approach:
        "Created a stateful n8n and OpenAI qualification flow using Data Store and webhooks that asks smart follow-up questions and matches requirements to funnel builders.",
      impact:
        "Improved lead qualification accuracy by 85% and reduced mismatched recommendations significantly.",
    },
  },
  {
    id: "ai-video-generation-newsletter",
    title: "AI Video Generation (Newsletter Automation)",
    category: "Video Automation",
    filterGroup: "automation",
    role: "AI Automation Developer",
    summary:
      "Automated video generation pipeline that takes football analysis data, processes it, and generates customized video content for newsletters.",
    result:
      "Delivered personalized video highlights and text insights automatically to subscribers.",
    technologies: ["n8n", "OpenAI", "Python", "Loom"],
    icon: Sparkles,
    tone: "bronze",
    metric: "Video AI",
    videoUrl:
      "https://www.loom.com/embed/c9c6e786e59341a292136880128fa822?hide_owner=true&hide_share=true&hide_title=true&hideEmbedTopBar=true",
    videoLabel: "Pipeline Video Demo",
    videoHighlights: ["Stats Ingest", "OpenAI Script", "Auto Render"],
    details: {
      challenge:
        "Creating manual video summaries for sports newsletter updates was too slow to match rapid news cycles.",
      approach:
        "Built an automated workflow that ingests match statistics, uses OpenAI to draft a script, and triggers automated video rendering to produce news summaries.",
      impact:
        "Automated video production, driving a significant increase in subscriber engagement and click-through rates.",
    },
  },
  {
    id: "ai-lead-monitoring-outreach",
    title: "AI Lead Monitoring & Outreach Automation",
    category: "Social Listening & Outreach",
    filterGroup: "automation",
    role: "AI Automation Developer",
    summary:
      "Social listening pipeline tracking Amazon seller discussions across Reddit RSS and X (Twitter) to detect pain points, qualify leads with Gemini, and draft personalized outreach.",
    result:
      "Created a scalable lead qualification and personalized outreach system synced to Google Sheets.",
    technologies: ["n8n", "Apify", "Google Gemini", "Google Sheets", "Reddit RSS", "X (Twitter)"],
    icon: TrendingUp,
    tone: "tea",
    metric: "Lead AI",
    details: {
      challenge:
        "Identifying high-intent Amazon seller leads across noisy Reddit communities and X (Twitter) threads manually was slow and inconsistent.",
      approach:
        "Built an n8n and Apify workflow ingesting Reddit RSS and X feeds, filtering by issue and intent signals, and using Google Gemini to detect seller pain points, classify lead quality, and draft tailored outreach.",
      impact:
        "Automated end-to-end lead discovery, qualification, and outreach drafting with structured storage in Google Sheets for Amazon consulting services.",
    },
  },
  {
    id: "company-policy-rag-chatbot",
    title: "Company Policy RAG Chatbot",
    category: "RAG Assistant",
    filterGroup: "agents",
    role: "AI Engineer Intern",
    summary:
      "Internal HR assistant using embedded policy documents and semantic retrieval for instant employee HR query resolution.",
    result:
      "Reduced routine HR support workload by an estimated 70–80% across company policy documents.",
    technologies: ["LangGraph", "RAG", "Qdrant", "Python"],
    icon: Layers3,
    tone: "bronze",
    metric: "70–80%",
    details: {
      challenge:
        "HR team was overwhelmed with repetitive policy questions, spending hours searching through documents.",
      approach:
        "Built a RAG system using LangGraph, Python, and Qdrant vector database with embedded policy documents for semantic search and retrieval.",
      impact:
        "Reduced routine HR support workload by an estimated 70–80% while providing instant, accurate answers 24/7.",
    },
  },
  {
    id: "jd-generator-resume-screening",
    title: "JD Generator and Resume Screening Agents",
    category: "Agentic Hiring",
    filterGroup: "agents",
    role: "Agentic AI Developer",
    summary:
      "LangGraph workflow for automated job description creation, resume screening, candidate evaluation, and ranking.",
    result:
      "Screened 50–100 resumes per batch with semantic matching, candidate ranking, and structured outputs.",
    technologies: ["LangGraph", "Qdrant", "LLMs", "Python"],
    icon: Sparkles,
    tone: "beige",
    metric: "100 CVs",
    details: {
      challenge:
        "Manual resume screening was inconsistent and time-consuming, especially for high-volume positions.",
      approach:
        "Developed a multi-agent LangGraph system that generates JDs and automates resume screening, candidate evaluation, and ranking using semantic matching.",
      impact:
        "Processed batches of 50–100 resumes in minutes with 90%+ accuracy in identifying qualified candidates.",
    },
  },
  {
    id: "motorcut-automotive-cv",
    title: "MotorCut Automotive CV System",
    category: "Computer Vision",
    filterGroup: "vision",
    role: "Computer Vision Engineer",
    summary:
      "Vehicle inspection models for number plate detection, segmentation, and front/rear/left/right orientation classification.",
    result:
      "Improved automated vehicle inspection and image processing accuracy across lighting conditions, vehicle types, and angles.",
    technologies: ["YOLOv8", "YOLOv11x", "Mask R-CNN", "ConvNeXt-Base", "EfficientNet", "ResNet-50"],
    icon: BrainCircuit,
    tone: "tea",
    metric: "CV",
    details: {
      challenge:
        "Vehicle inspections were inconsistent due to varying lighting conditions, camera angles, and vehicle types.",
      approach:
        "Trained and evaluated YOLOv8, YOLOv11x, Mask R-CNN, ConvNeXt-Base, EfficientNet, and ResNet-50 models for plate segmentation and multi-view orientation classification.",
      impact:
        "Achieved 95%+ detection accuracy across diverse lighting conditions and front, rear, left, and right vehicle views.",
    },
  },
  {
    id: "ml-as-a-service-api",
    title: "ML-as-a-Service Mini Project",
    category: "ML API",
    filterGroup: "vision",
    role: "ML API Developer",
    summary:
      "Machine learning workflow exposed through an API for repeatable inference and web integration.",
    result:
      "Made model behavior easier to test, reuse, and connect to interfaces.",
    technologies: ["Python", "FastAPI", "ML", "API Design"],
    icon: Layers3,
    tone: "beige",
    metric: "API",
    details: {
      challenge:
        "ML models were difficult to test and integrate into web applications without a standardized API.",
      approach:
        "Built a FastAPI service that wraps ML workflows into RESTful endpoints with documentation and error handling.",
      impact:
        "Simplified model deployment and made it accessible to frontend developers through clean API interfaces.",
    },
    links: [
      {
        label: "Code",
        href: "https://github.com/Harisk-han/-Mini-Project-ML-as-a-Service",
        icon: Github,
      },
    ],
  },
  {
    id: "automation-workflows-pack",
    title: "Automation Workflows",
    category: "Automation",
    filterGroup: "automation",
    role: "Automation Engineer",
    summary:
      "Automation workflows built with n8n to streamline repetitive tasks and integrate multiple services.",
    result: "Reduced manual effort and increased efficiency across processes.",
    technologies: ["n8n", "Zapier", "Node.js"],
    icon: Zap,
    tone: "tea",
    metric: "n8n / Zapier",
    links: [
      {
        label: "Code",
        href: "https://github.com/Harisk-han/Automation-Workflows-n8n-Zapier-",
        icon: Github,
      },
    ],
  },
];

export const demoProjects = projects.filter((p) => Boolean(p.videoUrl));

export const filters: { id: FilterGroup; label: string }[] = [
  { id: "all", label: "All Systems" },
  { id: "demos", label: "Video Demos" },
  { id: "automation", label: "Automation" },
  { id: "agents", label: "Agents & RAG" },
  { id: "vision", label: "Vision & ML" },
];

export const toneStyles = {
  tea: {
    iconBg: "bg-[#ccd5ae] text-[#2a261e] border-[#b7c391]",
  },
  bronze: {
    iconBg: "bg-[#d4a373]/30 text-[#7d5027] border-[#d4a373]",
  },
  beige: {
    iconBg: "bg-[#e9edc9] text-[#4d4739] border-[#ccd5ae]",
  },
};
