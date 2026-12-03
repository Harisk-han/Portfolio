import { Button } from "@/components/ui/button";
import { Reveal2D } from "@/components/Reveal2D";
import {
  ArrowUpRight,
  Bot,
  BrainCircuit,
  ChevronRight,
  Github,
  Layers3,
  LucideIcon,
  Play,
  Sparkles,
  TrendingUp,
  Workflow,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";

type FilterGroup = "all" | "automation" | "agents" | "vision";

type Project = {
  title: string;
  category: string;
  filterGroup: Exclude<FilterGroup, "all">;
  role: string;
  summary: string;
  result: string;
  technologies: string[];
  icon: LucideIcon;
  tone: "tea" | "bronze" | "beige";
  metric: string;
  highlighted?: boolean;
  videoUrl?: string;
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

const projects: Project[] = [
  {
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
    metric: "Leads",
    videoUrl:
      "https://www.loom.com/embed/9d6953bbabce47f28ffd922e64fd4cbd?hide_owner=true&hide_share=true&hide_title=true&hideEmbedTopBar=true",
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

const filters: { id: FilterGroup; label: string }[] = [
  { id: "all", label: "All Systems" },
  { id: "automation", label: "Automation" },
  { id: "agents", label: "Agents & RAG" },
  { id: "vision", label: "Vision & ML" },
];

const toneStyles = {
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

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState<FilterGroup>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const featuredProject = projects[0];
  const filteredCompact = projects
    .slice(1)
    .filter((p) => (activeFilter === "all" ? true : p.filterGroup === activeFilter));

  const openModal = (project: Project) => {
    setSelectedProject(project);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = "unset";
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedProject) {
        closeModal();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [selectedProject]);

  return (
    <section className="relative overflow-hidden bg-transparent py-20 sm:py-24">
      <div className="container mx-auto px-6 relative">
        <div className="mx-auto max-w-6xl">
          {/* Header Section */}
          <Reveal2D className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#8d5b2d]">
                <Sparkles className="h-3.5 w-3.5 text-[#9e6c3c]" aria-hidden="true" />
                <span>Featured Projects</span>
              </p>
              <h2 className="font-display text-4xl font-bold tracking-tight text-[#2a261e] sm:text-5xl [text-wrap:balance]">
                Selected <span className="text-[#9e6c3c]">AI Work</span>
              </h2>
              <p className="mt-3 max-w-xl text-base leading-7 text-[#4d4739] sm:text-lg">
                Production AI workflows, conversational agents, RAG assistants, and computer vision models.
              </p>
            </div>

            {/* Clean Typographic Stats */}
            <div className="grid grid-cols-3 gap-4 border border-[#ccd5ae] rounded-xl bg-[#faedcd]/90 px-5 py-3.5 shrink-0 shadow-sm">
              <div className="text-center">
                <p className="font-display text-2xl font-bold text-[#2a261e] tabular-nums">11</p>
                <p className="text-xs text-[#706856]">Projects</p>
              </div>
              <div className="border-x border-[#d8caa8] px-4 text-center">
                <p className="font-display text-2xl font-bold text-[#8d5b2d] tabular-nums">04</p>
                <p className="text-xs text-[#706856]">Domains</p>
              </div>
              <div className="text-center">
                <p className="font-display text-2xl font-bold text-[#5e6840]">AI</p>
                <p className="text-xs text-[#706856]">Core</p>
              </div>
            </div>
          </Reveal2D>

          {/* Interactive Filter Controls */}
          <Reveal2D delayMs={80} className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#ccd5ae] bg-[#faedcd]/90 p-1"
              role="tablist"
              aria-label="Filter projects by domain"
            >
              {filters.map((filter) => {
                const active = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0 ${
                      active
                        ? "bg-[#d4a373] text-[#221d15] shadow-sm"
                        : "text-[#4d4739] hover:text-[#2a261e] hover:bg-[#e9edc9]"
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
            <p className="text-xs font-medium text-[#706856] tabular-nums">
              Showing {filteredCompact.length + (activeFilter === "all" || activeFilter === "agents" ? 1 : 0)} systems
            </p>
          </Reveal2D>

          <div className="grid gap-6 lg:grid-cols-[1.1fr_1.9fr] items-start">
            {/* Featured Project Card */}
            {(activeFilter === "all" || activeFilter === "agents") && (
              <Reveal2D direction="left" className="h-full">
                <article className="group relative flex h-full flex-col rounded-2xl border border-[#ccd5ae] bg-[#faedcd]/95 p-7 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#d4a373]">
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-12 w-12 flex-none items-center justify-center rounded-xl border border-[#b7c391] bg-[#ccd5ae] text-[#2a261e] transition-transform duration-200 group-hover:scale-105">
                        <featuredProject.icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#8d5b2d]">
                          Featured · {featuredProject.category}
                        </p>
                        <h3 className="mt-0.5 font-display text-2xl font-bold text-[#2a261e]">
                          {featuredProject.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-[#4d4739] mb-5">
                    {featuredProject.summary}
                  </p>

                  <div className="space-y-3 mb-6 border-t border-[#d8caa8] pt-5">
                    {featuredProject.details?.challenge && (
                      <div>
                        <p className="text-xs font-semibold text-[#8d5b2d] mb-1">Challenge</p>
                        <p className="text-xs leading-relaxed text-[#4d4739]">
                          {featuredProject.details.challenge}
                        </p>
                      </div>
                    )}
                    {featuredProject.details?.approach && (
                      <div>
                        <p className="text-xs font-semibold text-[#5e6840] mb-1">Approach</p>
                        <p className="text-xs leading-relaxed text-[#4d4739]">
                          {featuredProject.details.approach}
                        </p>
                      </div>
                    )}
                    {featuredProject.details?.impact && (
                      <div>
                        <p className="text-xs font-semibold text-[#2a261e] mb-1">Impact</p>
                        <p className="text-xs leading-relaxed text-[#4d4739]">
                          {featuredProject.details.impact}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-auto space-y-4">
                    <p className="text-xs font-medium text-[#706856]">
                      {featuredProject.technologies.join(" · ")}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        onClick={() => openModal(featuredProject)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#8d5b2d] hover:text-[#2a261e] transition-colors"
                      >
                        Case study details
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>

                      {featuredProject.links?.map((link) => (
                        <Button
                          key={link.href}
                          asChild
                          size="sm"
                          className="h-9 rounded-lg bg-[#d4a373] px-3.5 text-xs font-semibold text-[#221d15] hover:bg-[#c6915f] whitespace-nowrap shrink-0"
                        >
                          <a href={link.href} target="_blank" rel="noopener noreferrer">
                            {link.label}
                            <link.icon className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </Button>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal2D>
            )}

            {/* Compact Projects Grid */}
            <div
              className={`grid gap-4 grid-cols-1 sm:grid-cols-2 ${
                activeFilter === "all" || activeFilter === "agents" ? "" : "lg:col-span-2 lg:grid-cols-3"
              }`}
            >
              {filteredCompact.map((project, index) => {
                const tone = toneStyles[project.tone];
                return (
                  <Reveal2D key={project.title} delayMs={Math.min(index * 45, 220)} direction="scale">
                    <article
                      onClick={() => openModal(project)}
                      className="group relative flex h-full min-h-[13.5rem] cursor-pointer flex-col rounded-xl border border-[#ccd5ae] bg-[#faedcd]/85 p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#d4a373] hover:bg-[#faedcd]"
                    >
                      <div className="mb-3.5 flex items-center justify-between gap-3">
                        <div
                          className={`flex h-9 w-9 flex-none items-center justify-center rounded-lg border ${tone.iconBg} transition-transform duration-200 group-hover:scale-105`}
                        >
                          <project.icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <span className="text-xs font-medium text-[#706856] tabular-nums">
                          {project.category} · {project.metric}
                        </span>
                      </div>

                      <h3 className="font-display text-base font-bold text-[#2a261e] mb-1.5 leading-snug group-hover:text-[#8d5b2d] transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-xs leading-relaxed text-[#4d4739] line-clamp-2 mb-4">
                        {project.summary}
                      </p>

                      <div className="mt-auto space-y-3">
                        <p className="text-[11px] font-medium text-[#706856] truncate">
                          {project.technologies.join(" · ")}
                        </p>

                        <div className="flex items-center justify-between border-t border-[#d8caa8] pt-3">
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#4d4739] group-hover:text-[#8d5b2d] transition-colors">
                            Details
                            <ChevronRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                          </span>

                          <div
                            className="flex items-center gap-3"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {project.videoUrl && (
                              <button
                                onClick={() => openModal(project)}
                                className="inline-flex items-center gap-1 text-xs font-semibold text-[#8d5b2d] hover:text-[#2a261e] transition-colors"
                              >
                                <Play className="h-3 w-3" />
                                Demo
                              </button>
                            )}

                            {project.links?.map((link) => (
                              <a
                                key={link.href}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-semibold text-[#5e6840] hover:text-[#2a261e] transition-colors"
                              >
                                {link.label}
                                <link.icon className="h-3 w-3" aria-hidden="true" />
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>
                    </article>
                  </Reveal2D>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2a261e]/45 backdrop-blur-sm animate-fade-in"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#ccd5ae] bg-[#fefae0] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 sm:p-8">
              <button
                onClick={closeModal}
                aria-label="Close project details"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-lg border border-[#ccd5ae] bg-[#faedcd] text-[#4d4739] hover:text-[#2a261e] hover:border-[#d4a373] transition-colors"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-start gap-4 mb-5 pr-10">
                <div
                  className={`flex h-12 w-12 flex-none items-center justify-center rounded-xl border ${
                    toneStyles[selectedProject.tone].iconBg
                  }`}
                >
                  <selectedProject.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#8d5b2d]">
                    {selectedProject.category} · {selectedProject.role}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-1 font-display text-2xl font-bold text-[#2a261e]"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#4d4739] mb-6">
                {selectedProject.summary}
              </p>

              {selectedProject.videoUrl && (
                <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-[#ccd5ae] mb-6 bg-[#faedcd]">
                  <iframe
                    src={selectedProject.videoUrl}
                    frameBorder="0"
                    allowFullScreen
                    className="absolute top-0 left-0 w-full h-full"
                    title={`${selectedProject.title} Demo`}
                  />
                </div>
              )}

              {selectedProject.details && (
                <div className="space-y-3 mb-6">
                  {selectedProject.details.challenge && (
                    <div className="rounded-xl border border-[#d8caa8] bg-[#faedcd]/80 p-4">
                      <h4 className="text-xs font-semibold text-[#8d5b2d] mb-1">Challenge</h4>
                      <p className="text-sm text-[#4d4739]">{selectedProject.details.challenge}</p>
                    </div>
                  )}
                  {selectedProject.details.approach && (
                    <div className="rounded-xl border border-[#ccd5ae] bg-[#e9edc9]/70 p-4">
                      <h4 className="text-xs font-semibold text-[#5e6840] mb-1">Approach</h4>
                      <p className="text-sm text-[#4d4739]">{selectedProject.details.approach}</p>
                    </div>
                  )}
                  {selectedProject.details.impact && (
                    <div className="rounded-xl border border-[#d8caa8] bg-[#faedcd]/80 p-4">
                      <h4 className="text-xs font-semibold text-[#2a261e] mb-1">Impact</h4>
                      <p className="text-sm text-[#4d4739]">{selectedProject.details.impact}</p>
                    </div>
                  )}
                </div>
              )}

              <div className="mb-6">
                <h4 className="text-xs font-semibold text-[#706856] mb-2">Technologies</h4>
                <p className="text-sm font-medium text-[#2a261e]">
                  {selectedProject.technologies.join(" · ")}
                </p>
              </div>

              <div className="mb-6 rounded-xl border border-[#ccd5ae] bg-[#e9edc9] p-4">
                <h4 className="text-xs font-semibold text-[#5e6840] mb-1">Outcome</h4>
                <p className="text-sm text-[#2a261e]">{selectedProject.result}</p>
              </div>

              {selectedProject.links?.length ? (
                <div className="flex flex-wrap gap-3">
                  {selectedProject.links.map((link) => (
                    <Button
                      key={link.href}
                      asChild
                      size="sm"
                      className="h-10 rounded-lg bg-[#d4a373] px-4 text-sm font-semibold text-[#221d15] hover:bg-[#c6915f]"
                    >
                      <a href={link.href} target="_blank" rel="noopener noreferrer">
                        {link.label}
                        <link.icon className="ml-1.5 h-4 w-4" aria-hidden="true" />
                      </a>
                    </Button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;