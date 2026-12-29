export type CaseStudyStage = {
  step: string;
  title: string;
  shortTitle: string;
  tools: string[];
  deliverables: string[];
};

export type ProjectCaseStudyData = {
  id: string;
  tagline: string;
  highlights: { label: string; value: string; detail: string }[];
  stages: CaseStudyStage[];
  engineeringDecisions: string[];
};

export const projectCaseStudies: Record<string, ProjectCaseStudyData> = {
  "ai-customer-support-chatbot": {
    tagline:
      "Production SaaS customer support agents connected to live Supabase subscription tables for personalized, tier-gated answers.",
    highlights: [
      {
        label: "Deployments",
        value: "3 Live SaaS Apps",
        detail: "Pocket Pinky, AI for Homebuilders & Al Lumen Care",
      },
      {
        label: "Support Automation",
        value: "80%+ Volume",
        detail: "Automated first-line customer success inquiries",
      },
      {
        label: "Architecture",
        value: "Botpress + n8n",
        detail: "Stateful flows backed by Supabase account lookup",
      },
      {
        label: "Access Control",
        value: "Tier Gating",
        detail: "Verified premium status before unlocking gated tools",
      },
    ],
    stages: [
      {
        step: "01",
        title: "Webchat Capture & Session Context",
        shortTitle: "Session Capture",
        tools: ["Botpress", "Webchat", "JavaScript"],
        deliverables: [
          "Embedded custom webchat inside live SaaS dashboards and marketing sites.",
          "Passed authenticated user identifiers and session metadata safely into Botpress.",
          "Captured intent early to route billing, account, and product-usage questions.",
        ],
      },
      {
        step: "02",
        title: "n8n Webhook & Supabase Account Lookup",
        shortTitle: "Supabase Lookup",
        tools: ["n8n", "Supabase", "REST Webhooks"],
        deliverables: [
          "Triggered n8n webhook pipelines from Botpress autonomous nodes.",
          "Queried Supabase user records to verify active plan, subscription tier, and entitlements.",
          "Returned structured user context back to the conversation state in real time.",
        ],
      },
      {
        step: "03",
        title: "Stateful Routing & Tier Gating",
        shortTitle: "Tier Gating",
        tools: ["Botpress Flows", "OpenAI", "Conditional Logic"],
        deliverables: [
          "Enforced conditional branching between free-tier guidance and premium member workflows.",
          "Applied prompt guardrails and fallback checks so account answers stayed accurate.",
          "Triggered escalation paths with full conversation context for edge-case tickets.",
        ],
      },
      {
        step: "04",
        title: "Multi-Product SaaS Rollout",
        shortTitle: "SaaS Rollout",
        tools: ["Pocket Pinky", "AI Homebuilder", "Al Lumen Care"],
        deliverables: [
          "Deployed across Pocket Pinky, AI for Homebuilders, and Al Lumen Care.",
          "Automated 80%+ of first-line customer support inquiries with instant responses.",
          "Delivered consistent, account-aware support without manual agent lookup.",
        ],
      },
    ],
    engineeringDecisions: [
      "Separated subscription verification into an n8n + Supabase lookup layer instead of trusting client-side claims.",
      "Used deterministic stateful nodes around tier checks while letting OpenAI handle natural-language explanations.",
      "Structured reusable webhook contracts so the same support architecture deployed cleanly across three SaaS products.",
    ],
  },
  "keke-course-social-newsletter-ai": {
    tagline:
      "End-to-end daily AI video and newsletter pipeline automating scripting, voiceover, avatar rendering, editing assets, and multi-platform scheduling.",
    highlights: [
      {
        label: "Output Format",
        value: "30–90s Daily Video",
        detail: "Automated promo reels + synchronized newsletter updates",
      },
      {
        label: "Time Saved",
        value: "15+ hrs / week",
        detail: "Eliminated repetitive manual content & scheduling tasks",
      },
      {
        label: "Voice & Avatar",
        value: "ElevenLabs + HeyGen",
        detail: "Natural AI narration paired with consistent presenter video",
      },
      {
        label: "Distribution",
        value: "Metricool Sync",
        detail: "Automated scheduling across social channels & email",
      },
    ],
    stages: [
      {
        step: "01",
        title: "Topic Queue & Script Generation",
        shortTitle: "Script Queue",
        tools: ["Google Sheets", "n8n"],
        deliverables: [
          "Managed daily promo topics, angles, and publishing status inside Google Sheets.",
          "Generated structured 30–90 second video scripts and newsletter copy automatically.",
          "Formatted hook, body, and call-to-action segments for short-form retention.",
        ],
      },
      {
        step: "02",
        title: "ElevenLabs Voice & HeyGen Avatar Synthesis",
        shortTitle: "Voice & Avatar",
        tools: ["ElevenLabs", "HeyGen", "n8n"],
        deliverables: [
          "Converted approved scripts into expressive AI voiceovers via ElevenLabs API.",
          "Triggered HeyGen avatar video generation synchronized with the generated voice track.",
          "Polled render completion via n8n workflows without manual downloads.",
        ],
      },
      {
        step: "03",
        title: "Visual B-Roll, Captions & Thumbnails",
        shortTitle: "Visual Assembly",
        tools: ["ShutterStock", "Captions", "Thumbnails"],
        deliverables: [
          "Fetched matching ShutterStock visual assets to pair with narration segments.",
          "Generated clean captions and thumbnail creatives ready for social feeds.",
          "Packaged both vertical video promos and newsletter-ready summaries.",
        ],
      },
      {
        step: "04",
        title: "Multi-Platform Scheduling & Newsletter Delivery",
        shortTitle: "Auto Publishing",
        tools: ["Metricool", "Google Sheets", "Email"],
        deliverables: [
          "Pushed finished videos and captions into Metricool for scheduled multi-platform posting.",
          "Triggered daily newsletter distribution alongside social video releases.",
          "Logged published URLs and status back to Google Sheets for tracking.",
        ],
      },
    ],
    engineeringDecisions: [
      "Used Google Sheets as an accessible editorial control plane so non-technical operators can queue or pause topics anytime.",
      "Automated asynchronous API polling between ElevenLabs and HeyGen inside n8n to handle render wait times reliably.",
      "Unified social video and newsletter copy generation from one source record so messaging stayed consistent daily.",
    ],
  },
  "brightsmile-dental-ai-receptionist": {
    tagline:
      "24/7 conversational voice receptionist built for dental clinics to automate patient intake, appointment scheduling, and emergency triage.",
    highlights: [
      {
        label: "Availability",
        value: "24/7 Voice Desk",
        detail: "Instant call response without front-desk hold queues",
      },
      {
        label: "Safety Logic",
        value: "Emergency Triage",
        detail: "Detects urgent dental keywords to prioritize care",
      },
      {
        label: "Booking Flow",
        value: "Automated Intake",
        detail: "Collects patient details and submits structured bookings",
      },
      {
        label: "Core Stack",
        value: "Voice AI + NLP",
        detail: "Conversational framework with clinic API integration",
      },
    ],
    stages: [
      {
        step: "01",
        title: "Inbound Patient Greeting & Intent Detection",
        shortTitle: "Call Greeting",
        tools: ["Voice Agent Framework", "NLP"],
        deliverables: [
          "Answered patient calls immediately with natural conversational pacing.",
          "Identified whether callers needed routine cleanings, service info, or urgent care.",
          "Handled common clinic FAQs such as hours, procedures, and preparation steps.",
        ],
      },
      {
        step: "02",
        title: "Dental Emergency Keyword Triage",
        shortTitle: "Emergency Triage",
        tools: ["Prompt Engineering", "NLP Guardrails"],
        deliverables: [
          "Scanned live utterances for urgent symptoms such as severe pain, swelling, or trauma.",
          "Bypassed standard intake loops to prioritize urgent dental scheduling.",
          "Flagged emergency requests clearly for immediate clinic staff attention.",
        ],
      },
      {
        step: "03",
        title: "Structured Patient Intake & Slot Collection",
        shortTitle: "Patient Intake",
        tools: ["Conversational AI", "Validation"],
        deliverables: [
          "Collected patient name, contact details, preferred time window, and visit reason.",
          "Confirmed spoken details back to the caller to avoid scheduling errors.",
          "Maintained multi-turn context across clarifications and date changes.",
        ],
      },
      {
        step: "04",
        title: "Clinic API Booking Submission",
        shortTitle: "Booking Sync",
        tools: ["API Integration", "Webhooks"],
        deliverables: [
          "Submitted validated appointment records directly to clinic staff workflows.",
          "Eliminated missed calls after hours and reduced administrative phone workload.",
          "Delivered structured call summaries for fast front-desk follow-up.",
        ],
      },
    ],
    engineeringDecisions: [
      "Designed explicit confirmation prompts for names, dates, and phone numbers to keep voice-to-text transcription reliable.",
      "Prioritized emergency-keyword detection early in the conversation graph so urgent cases are never delayed.",
      "Kept voice responses concise and natural to minimize conversational latency over phone audio.",
    ],
  },
  "ai-funnel-builder-matchmaking": {
    tagline:
      "Stateful conversational qualification flow that turns incomplete business inquiries into accurate funnel-builder recommendations.",
    highlights: [
      {
        label: "Qualification Accuracy",
        value: "85% Improvement",
        detail: "Reduced mismatched funnel-builder recommendations",
      },
      {
        label: "State Management",
        value: "n8n Data Store",
        detail: "Remembers partial answers across follow-up turns",
      },
      {
        label: "Decision Engine",
        value: "OpenAI Matching",
        detail: "Maps budget, tech skill, and goals to ideal tools",
      },
      {
        label: "CRM Sync",
        value: "Google Sheets",
        detail: "Logs qualified leads with matched recommendations",
      },
    ],
    stages: [
      {
        step: "01",
        title: "Webhook Lead Ingestion",
        shortTitle: "Lead Intake",
        tools: ["Webhooks", "n8n"],
        deliverables: [
          "Captured incoming lead submissions containing partial or unstructured requirements.",
          "Normalized initial business goals, budget signals, and funnel needs.",
          "Initialized a persistent session record inside n8n Data Store.",
        ],
      },
      {
        step: "02",
        title: "Stateful Follow-Up Questioning",
        shortTitle: "Stateful Memory",
        tools: ["n8n Data Store", "OpenAI"],
        deliverables: [
          "Detected missing qualification criteria before attempting a recommendation.",
          "Asked targeted follow-up questions without repeating already-answered fields.",
          "Tracked conversation state deterministically across multiple user replies.",
        ],
      },
      {
        step: "03",
        title: "Funnel Builder Scoring & Matchmaking",
        shortTitle: "AI Matching",
        tools: ["OpenAI", "Decision Logic"],
        deliverables: [
          "Evaluated business size, integration needs, and complexity against platform strengths.",
          "Generated tailored funnel-builder recommendations with clear reasoning.",
          "Improved lead qualification accuracy by 85% over unguided static forms.",
        ],
      },
      {
        step: "04",
        title: "Structured Output & Sheet Sync",
        shortTitle: "Lead Output",
        tools: ["Google Sheets", "Webhooks"],
        deliverables: [
          "Saved complete requirement profiles and matched recommendations to Google Sheets.",
          "Returned clean, actionable next steps directly to the user.",
          "Equipped sales teams with pre-qualified context prior to discovery calls.",
        ],
      },
    ],
    engineeringDecisions: [
      "Used n8n Data Store to persist field-level completion state so leads never had to restart when providing partial answers.",
      "Combined rule-based criteria checks with OpenAI reasoning to avoid off-target tool recommendations.",
      "Exported structured recommendation rationales into Google Sheets for transparent sales handoff.",
    ],
  },
  "ai-video-generation-newsletter": {
    tagline:
      "Automated sports analytics-to-video pipeline converting football match statistics into personalized newsletter video recaps.",
    highlights: [
      {
        label: "Domain",
        value: "Sports Newsletter AI",
        detail: "Automated football analysis & highlight recap videos",
      },
      {
        label: "Pipeline",
        value: "Stats → Script → Video",
        detail: "Triggered automatically from incoming match data",
      },
      {
        label: "Scripting",
        value: "OpenAI + Python",
        detail: "Transforms raw numbers into engaging commentary",
      },
      {
        label: "Delivery",
        value: "Newsletter Ready",
        detail: "Personalized video highlights & insights for subscribers",
      },
    ],
    stages: [
      {
        step: "01",
        title: "Match Statistics Ingestion",
        shortTitle: "Stats Ingest",
        tools: ["n8n", "Python"],
        deliverables: [
          "Ingested structured football match metrics, scores, and player performance data.",
          "Cleaned and formatted key statistical highlights with Python processing.",
          "Triggered downstream script generation automatically after match completion.",
        ],
      },
      {
        step: "02",
        title: "AI Commentary & Script Synthesis",
        shortTitle: "Script Synthesis",
        tools: ["OpenAI", "n8n"],
        deliverables: [
          "Converted raw match stats into concise, high-energy narrative scripts via OpenAI.",
          "Generated complementary written newsletter blurbs alongside the video script.",
          "Maintained consistent editorial tone across rapid sports news cycles.",
        ],
      },
      {
        step: "03",
        title: "Automated Video Rendering",
        shortTitle: "Video Render",
        tools: ["Python", "n8n", "Loom"],
        deliverables: [
          "Triggered automated video rendering from the finalized script and match visuals.",
          "Eliminated manual timeline editing bottlenecks between match end and send time.",
          "Produced shareable video recaps ready for newsletter embedding.",
        ],
      },
      {
        step: "04",
        title: "Subscriber Newsletter Dispatch",
        shortTitle: "Newsletter Send",
        tools: ["n8n", "Email Distribution"],
        deliverables: [
          "Delivered personalized video highlights and analytical takeaways to subscribers.",
          "Kept publishing speed aligned with fast-moving football news cycles.",
          "Drove stronger subscriber engagement and click-through behavior.",
        ],
      },
    ],
    engineeringDecisions: [
      "Pre-processed raw match statistics with Python before prompting OpenAI so every cited score and stat remained accurate.",
      "Automated both video and companion text summaries in one workflow so newsletter issues shipped faster.",
    ],
  },
  "ai-lead-monitoring-outreach": {
    tagline:
      "Social-listening automation tracking Reddit RSS and X (Twitter) to surface high-intent Amazon seller pain points and draft personalized outreach.",
    highlights: [
      {
        label: "Sources",
        value: "Reddit RSS + X",
        detail: "Continuous monitoring across Amazon seller discussions",
      },
      {
        label: "Qualification",
        value: "Google Gemini",
        detail: "Detects seller pain points and scores lead intent",
      },
      {
        label: "Extraction",
        value: "n8n + Apify",
        detail: "Filters noisy threads into high-signal prospects",
      },
      {
        label: "Pipeline Sync",
        value: "Google Sheets",
        detail: "Stores lead score, context, and tailored outreach drafts",
      },
    ],
    stages: [
      {
        step: "01",
        title: "Multi-Source Social Feed Ingestion",
        shortTitle: "Feed Ingest",
        tools: ["Reddit RSS", "X (Twitter)", "Apify"],
        deliverables: [
          "Polled targeted Amazon seller subreddits via RSS alongside Apify X (Twitter) scrapers.",
          "Captured fresh posts discussing listing, PPC, inventory, or account challenges.",
          "Deduplicated incoming threads inside n8n before AI processing.",
        ],
      },
      {
        step: "02",
        title: "Intent & Keyword Signal Filtering",
        shortTitle: "Signal Filter",
        tools: ["n8n", "Filtering Rules"],
        deliverables: [
          "Filtered out promotional spam and low-relevance chatter prior to LLM scoring.",
          "Isolated posts containing genuine operational questions or consulting pain points.",
          "Preserved original thread URLs and author context for outreach reference.",
        ],
      },
      {
        step: "03",
        title: "Gemini Pain-Point Analysis & Outreach Drafting",
        shortTitle: "Gemini Scoring",
        tools: ["Google Gemini", "Prompt Engineering"],
        deliverables: [
          "Classified lead quality and extracted the exact seller pain point using Gemini.",
          "Drafted personalized, context-aware outreach tailored to the seller's specific issue.",
          "Avoided generic cold templates by referencing real problem context.",
        ],
      },
      {
        step: "04",
        title: "Structured CRM Sheet Storage",
        shortTitle: "Sheets CRM",
        tools: ["Google Sheets", "n8n"],
        deliverables: [
          "Appended qualified leads, pain-point summaries, source links, and outreach copy to Sheets.",
          "Delivered a ready-to-review prospecting pipeline for Amazon consulting services.",
        ],
      },
    ],
    engineeringDecisions: [
      "Applied deterministic keyword/dedupe filtering before calling Gemini to minimize noise and token overhead.",
      "Generated human-reviewable outreach drafts inside Google Sheets rather than blind auto-DMing so quality stayed high.",
    ],
  },
  "company-policy-rag-chatbot": {
    tagline:
      "Internal HR knowledge assistant built with LangGraph and Qdrant to answer employee policy questions accurately from company documents.",
    highlights: [
      {
        label: "HR Deflection",
        value: "70–80% Est.",
        detail: "Reduced repetitive HR policy lookup workload",
      },
      {
        label: "Vector Store",
        value: "Qdrant",
        detail: "Semantic retrieval over embedded HR policy documents",
      },
      {
        label: "Orchestration",
        value: "LangGraph",
        detail: "Structured retrieval-augmented reasoning graph",
      },
      {
        label: "Availability",
        value: "24/7 Self-Serve",
        detail: "Instant answers across internal company policies",
      },
    ],
    stages: [
      {
        step: "01",
        title: "Policy Document Ingestion & Chunking",
        shortTitle: "Doc Chunking",
        tools: ["Python", "Document Loaders"],
        deliverables: [
          "Collected and cleaned internal HR handbooks, leave policies, and compliance docs.",
          "Split documents into semantically coherent chunks preserving section metadata.",
        ],
      },
      {
        step: "02",
        title: "Qdrant Vector Indexing",
        shortTitle: "Qdrant Indexing",
        tools: ["Qdrant", "Embeddings"],
        deliverables: [
          "Generated vector embeddings for policy chunks and indexed them in Qdrant.",
          "Configured semantic similarity retrieval to surface exact policy clauses quickly.",
        ],
      },
      {
        step: "03",
        title: "LangGraph RAG Retrieval & Synthesis",
        shortTitle: "LangGraph RAG",
        tools: ["LangGraph", "RAG", "Python"],
        deliverables: [
          "Built a LangGraph workflow orchestrating query routing, Qdrant lookup, and answer synthesis.",
          "Grounded responses strictly in retrieved HR policy excerpts to avoid hallucinations.",
        ],
      },
      {
        step: "04",
        title: "Employee Self-Service Deployment",
        shortTitle: "HR Support",
        tools: ["Python", "HR Assistant"],
        deliverables: [
          "Delivered instant 24/7 answers to routine employee HR policy queries.",
          "Reduced repetitive HR support workload by an estimated 70–80%.",
        ],
      },
    ],
    engineeringDecisions: [
      "Used Qdrant metadata alongside semantic chunks so answers stayed anchored to actual policy clauses.",
      "Modeled retrieval and verification steps in LangGraph for predictable, maintainable RAG execution.",
    ],
  },
  "jd-generator-resume-screening": {
    tagline:
      "Multi-agent LangGraph recruitment pipeline automating job description authoring, batch resume screening, semantic matching, and candidate ranking.",
    highlights: [
      {
        label: "Batch Throughput",
        value: "50–100 Resumes",
        detail: "Screened high-volume CV batches in minutes",
      },
      {
        label: "Match Accuracy",
        value: "90%+ Precision",
        detail: "Consistent evaluation against structured JD criteria",
      },
      {
        label: "Agent Framework",
        value: "LangGraph",
        detail: "Coordinated JD generation, parsing, and ranking nodes",
      },
      {
        label: "Semantic Engine",
        value: "Qdrant + LLMs",
        detail: "Vector similarity paired with structured rubric scoring",
      },
    ],
    stages: [
      {
        step: "01",
        title: "Automated Job Description Generation",
        shortTitle: "JD Authoring",
        tools: ["LangGraph", "LLMs"],
        deliverables: [
          "Generated clear, role-aligned job descriptions from hiring manager requirements.",
          "Extracted structured must-have skills, experience levels, and evaluation criteria.",
        ],
      },
      {
        step: "02",
        title: "Batch Resume Parsing & Embedding",
        shortTitle: "Batch Parsing",
        tools: ["Python", "Qdrant"],
        deliverables: [
          "Ingested batches of 50–100 candidate resumes into structured text profiles.",
          "Embedded candidate experience and stored vectors in Qdrant for semantic comparison.",
        ],
      },
      {
        step: "03",
        title: "Multi-Agent Evaluation & Scoring",
        shortTitle: "Agent Scoring",
        tools: ["LangGraph", "LLMs"],
        deliverables: [
          "Evaluated each candidate systematically against the generated JD rubric.",
          "Minimized manual screening inconsistency across high-volume applicant pools.",
        ],
      },
      {
        step: "04",
        title: "Ranked Shortlist & Structured Output",
        shortTitle: "Candidate Ranking",
        tools: ["Python", "Structured JSON"],
        deliverables: [
          "Produced ranked candidate shortlists with clear match rationales.",
          "Processed 50–100 resumes in minutes with 90%+ qualification accuracy.",
        ],
      },
    ],
    engineeringDecisions: [
      "Paired Qdrant semantic retrieval with structured LLM rubric evaluation so candidates weren't filtered out solely by exact keyword mismatch.",
      "Separated JD creation and candidate evaluation into distinct LangGraph nodes for clean auditability.",
    ],
  },
  "motorcut-automotive-cv": {
    tagline:
      "Multi-model computer vision pipeline for automated vehicle inspection—combining plate detection, segmentation, and 4-view orientation classification.",
    highlights: [
      {
        label: "Detection Accuracy",
        value: "95%+ Accuracy",
        detail: "Validated across diverse lighting & vehicle angles",
      },
      {
        label: "Detection & Seg",
        value: "YOLOv8/11x + Mask R-CNN",
        detail: "Precise number plate localization and segmentation",
      },
      {
        label: "Orientation Classes",
        value: "Front / Rear / L / R",
        detail: "4-angle vehicle view classification pipeline",
      },
      {
        label: "Backbones Tested",
        value: "ConvNeXt / EfficientNet",
        detail: "Benchmarked alongside ResNet-50 for production fit",
      },
    ],
    stages: [
      {
        step: "01",
        title: "Multi-Condition Dataset Curation",
        shortTitle: "Dataset Prep",
        tools: ["Vehicle Imagery", "Annotations"],
        deliverables: [
          "Prepared automotive inspection datasets spanning varied lighting, angles, and vehicle types.",
          "Annotated plate boundaries and front/rear/left/right orientation labels.",
        ],
      },
      {
        step: "02",
        title: "Number Plate Detection & Segmentation",
        shortTitle: "Plate Seg",
        tools: ["YOLOv8", "YOLOv11x", "Mask R-CNN"],
        deliverables: [
          "Trained YOLOv8 and YOLOv11x detectors for fast number plate localization.",
          "Applied Mask R-CNN for pixel-accurate number plate segmentation masks.",
        ],
      },
      {
        step: "03",
        title: "4-View Orientation Classification",
        shortTitle: "View Classifier",
        tools: ["ConvNeXt-Base", "EfficientNet", "ResNet-50"],
        deliverables: [
          "Trained and benchmarked ConvNeXt-Base, EfficientNet, and ResNet-50 backbones.",
          "Classified vehicle imagery reliably into front, rear, left, and right perspectives.",
        ],
      },
      {
        step: "04",
        title: "Cross-Condition Evaluation",
        shortTitle: "Inspection QA",
        tools: ["Validation Suite", "Computer Vision"],
        deliverables: [
          "Achieved 95%+ detection accuracy across challenging lighting and camera variations.",
          "Improved consistency and automation across automotive inspection workflows.",
        ],
      },
    ],
    engineeringDecisions: [
      "Benchmarked multiple classifier architectures (ConvNeXt-Base, EfficientNet, ResNet-50) rather than committing blindly to one backbone.",
      "Separated plate detection/segmentation from orientation classification so each stage could be tuned independently.",
    ],
  },
  "ml-as-a-service-api": {
    tagline:
      "FastAPI microservice wrapping machine learning inference into documented REST endpoints for repeatable testing and frontend integration.",
    highlights: [
      {
        label: "Framework",
        value: "FastAPI + Python",
        detail: "Typed request/response schemas with OpenAPI docs",
      },
      {
        label: "Goal",
        value: "Repeatable Inference",
        detail: "Clean REST interface decoupled from model notebooks",
      },
      {
        label: "Usability",
        value: "Frontend Ready",
        detail: "Easy integration and testing for web interfaces",
      },
      {
        label: "Source",
        value: "Open on GitHub",
        detail: "Complete API service implementation available",
      },
    ],
    stages: [
      {
        step: "01",
        title: "Model Workflow Packaging",
        shortTitle: "Model Packaging",
        tools: ["Python", "ML"],
        deliverables: [
          "Extracted inference logic from standalone ML experiments into reusable Python modules.",
          "Standardized preprocessing and prediction interfaces for consistent outputs.",
        ],
      },
      {
        step: "02",
        title: "FastAPI Endpoint & Schema Design",
        shortTitle: "FastAPI Design",
        tools: ["FastAPI", "API Design"],
        deliverables: [
          "Wrapped ML predictions in RESTful FastAPI endpoints with explicit input validation.",
          "Added structured error handling and auto-generated interactive API docs.",
        ],
      },
      {
        step: "03",
        title: "Web Integration & Repeatable Testing",
        shortTitle: "Web Integration",
        tools: ["REST API", "GitHub"],
        deliverables: [
          "Enabled frontend apps and testers to call inference endpoints reliably.",
          "Simplified local testing, reuse, and deployment readiness.",
        ],
      },
    ],
    engineeringDecisions: [
      "Chose FastAPI for automatic request validation and built-in Swagger UI so frontend developers could test endpoints immediately.",
      "Decoupled model loading from HTTP routing to keep inference paths clean and maintainable.",
    ],
  },
  "automation-workflows-pack": {
    tagline:
      "Collection of reusable n8n, Zapier, and Node.js automation workflows built to eliminate repetitive cross-app manual work.",
    highlights: [
      {
        label: "Platforms",
        value: "n8n & Zapier",
        detail: "Visual orchestration paired with custom Node.js logic",
      },
      {
        label: "Focus",
        value: "Process Automation",
        detail: "Streamlining repetitive operational tasks",
      },
      {
        label: "Extensibility",
        value: "Node.js Scripts",
        detail: "Custom data transforms beyond standard low-code blocks",
      },
      {
        label: "Repository",
        value: "Open on GitHub",
        detail: "Publicly inspectable workflow patterns",
      },
    ],
    stages: [
      {
        step: "01",
        title: "Event & Webhook Trigger Setup",
        shortTitle: "Triggers",
        tools: ["n8n", "Zapier"],
        deliverables: [
          "Configured scheduled and webhook triggers across business applications.",
          "Standardized incoming event payloads for reliable downstream routing.",
        ],
      },
      {
        step: "02",
        title: "Custom Node.js Data Transformations",
        shortTitle: "Node Transforms",
        tools: ["Node.js", "n8n"],
        deliverables: [
          "Implemented Node.js helper functions for formatting, filtering, and mapping records.",
          "Handled edge cases cleanly where built-in no-code nodes were insufficient.",
        ],
      },
      {
        step: "03",
        title: "Multi-Service Sync & Delivery",
        shortTitle: "Service Sync",
        tools: ["n8n", "Zapier", "APIs"],
        deliverables: [
          "Connected multiple external services into cohesive, automated pipelines.",
          "Reduced manual copy-paste effort and improved day-to-day operational speed.",
        ],
      },
    ],
    engineeringDecisions: [
      "Combined low-code triggers (n8n/Zapier) with Node.js code steps wherever complex payload normalization was needed.",
      "Documented and published reusable workflow templates on GitHub for quick adaptation.",
    ],
  },
};
