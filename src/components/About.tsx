import { Reveal2D } from "@/components/Reveal2D";
import { Award, Bot, BrainCircuit, Database, GraduationCap, Sparkles, Workflow } from "lucide-react";

const skills = [
  {
    icon: Workflow,
    title: "Automation & Low-Code",
    description: "n8n, Zapier, Botpress, Voiceflow, GoHighLevel, Vapi, Retell, CRM & API workflows",
    tone: "bg-[#ccd5ae] text-[#2a261e] border-[#b7c391]",
  },
  {
    icon: Bot,
    title: "Agents & Conversational AI",
    description: "Multi-agent systems, stateful flows, LLM fine-tuning, prompt-injection & guardrail testing",
    tone: "bg-[#d4a373]/30 text-[#7d5027] border-[#d4a373]",
  },
  {
    icon: Database,
    title: "APIs, RAG & Pipelines",
    description: "LangChain, LangGraph, RAG, Qdrant, Pinecone, FastAPI, Model Context Protocol (MCP)",
    tone: "bg-[#faedcd] text-[#4d4739] border-[#d8caa8]",
  },
  {
    icon: BrainCircuit,
    title: "Deep Learning & Vision",
    description: "YOLOv8/v11x, Mask R-CNN, ConvNeXt, EfficientNet, ResNet-50, Docker, Hugging Face",
    tone: "bg-[#ccd5ae] text-[#2a261e] border-[#b7c391]",
  },
];

const education = {
  institution: "Foundation University of Science & Technology",
  degree: "Bachelor of Computer Science",
  period: "2021 – 2025",
};

const certifications = [
  "AI for Beginners",
  "Data Science & Analytics",
  "Prompt Engineering",
  "Building and Evaluating Advanced RAG",
  "Agentic Knowledge Graph Construction",
  "Introduction to MCP Servers",
];

const About = () => {
  return (
    <section className="relative overflow-hidden bg-[#e9edc9]/75 border-y border-[#ccd5ae] py-20 sm:py-24">
      <div className="container mx-auto px-6 relative">
        <div className="mx-auto max-w-6xl">
          {/* Header Section */}
          <Reveal2D className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#8d5b2d]">
                <Sparkles className="h-3.5 w-3.5 text-[#9e6c3c]" aria-hidden="true" />
                <span>About Me</span>
              </p>
              <h2 className="font-display text-4xl font-bold tracking-tight text-[#2a261e] sm:text-5xl [text-wrap:balance]">
                AI systems for the web,{" "}
                <span className="text-[#8d5b2d]">from workflow to interface</span>
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-[#4d4739] sm:text-lg">
                Building practical AI and automation products that connect LLMs, CRMs, data, and
                web interfaces into dependable systems.
              </p>
            </div>

            {/* Clean Typographic Stats */}
            <div className="grid grid-cols-3 gap-4 border border-[#ccd5ae] rounded-xl bg-[#fefae0]/95 px-5 py-3.5 shrink-0 shadow-sm">
              <div className="text-center">
                <p className="font-display text-2xl font-bold text-[#5e6840] tabular-nums">20+</p>
                <p className="text-xs text-[#706856]">AI Systems</p>
              </div>
              <div className="border-x border-[#d8caa8] px-4 text-center">
                <p className="font-display text-2xl font-bold text-[#8d5b2d] tabular-nums">50+</p>
                <p className="text-xs text-[#706856]">Integrations</p>
              </div>
              <div className="text-center">
                <p className="font-display text-2xl font-bold text-[#2a261e] tabular-nums">15+</p>
                <p className="text-xs text-[#706856]">Models Live</p>
              </div>
            </div>
          </Reveal2D>

          {/* Main Content Grid */}
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            {/* Left Column - Narrative Bio */}
            <Reveal2D direction="left" className="space-y-5">
              <div className="rounded-2xl border border-[#ccd5ae] bg-[#fefae0]/95 p-6 sm:p-8 shadow-sm">
                <div className="mb-4">
                  <h3 className="font-display text-xl font-bold text-[#2a261e]">
                    Haris Nasir Khan
                  </h3>
                  <p className="text-sm font-semibold text-[#8d5b2d]">
                    Software Developer (AI &amp; Automation)
                  </p>
                </div>
                <p className="text-base leading-relaxed text-[#4d4739]">
                  I build production-focused LLM applications, CRM workflows, conversational bots,
                  RAG assistants, and computer vision services—taking solutions from experimentation
                  through API integration, deployment, and reliability testing.
                </p>
                <p className="mt-4 border-t border-[#d8caa8] pt-4 text-sm leading-relaxed text-[#4d4739]">
                  Recent work spans subscription-aware Botpress support bots, social-listening lead
                  monitoring and outreach automation, AI funnel-builder matchmaking, HR policy RAG,
                  LangGraph recruitment agents, and automated media pipelines.
                </p>
              </div>

              <div className="rounded-2xl border border-[#d8caa8] bg-[#faedcd]/95 p-6 shadow-sm">
                <p className="text-xs font-semibold text-[#8d5b2d] mb-2">Working Style</p>
                <p className="text-sm leading-relaxed text-[#4d4739]">
                  I treat AI projects as product systems: map the business process, connect the
                  right data sources, design deterministic guardrails and prompt-injection checks,
                  and deliver clean outputs inside real web or CRM workflows.
                </p>
              </div>
            </Reveal2D>

            {/* Right Column - Skills Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {skills.map((skill, index) => (
                <Reveal2D key={skill.title} delayMs={index * 70} direction="scale">
                  <div className="group flex h-full flex-col rounded-xl border border-[#ccd5ae] bg-[#fefae0]/95 p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#d4a373]">
                    <div
                      className={`mb-4 flex h-10 w-10 items-center justify-center rounded-lg border ${skill.tone} transition-transform duration-200 group-hover:scale-105`}
                    >
                      <skill.icon className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <h3 className="font-display mb-1.5 text-base font-bold text-[#2a261e]">
                      {skill.title}
                    </h3>

                    <p className="text-xs leading-relaxed text-[#4d4739]">
                      {skill.description}
                    </p>
                  </div>
                </Reveal2D>
              ))}
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="mt-8 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <Reveal2D delayMs={100}>
              <div className="h-full rounded-2xl border border-[#ccd5ae] bg-[#fefae0]/95 p-6 sm:p-7 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#d4a373]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#b7c391] bg-[#ccd5ae] text-[#2a261e]">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#5e6840]">Education</p>
                    <h3 className="font-display text-lg font-bold text-[#2a261e]">
                      {education.degree}
                    </h3>
                  </div>
                </div>
                <p className="text-sm font-medium text-[#4d4739]">{education.institution}</p>
                <p className="mt-1 font-mono text-xs text-[#706856] tabular-nums">
                  {education.period}
                </p>
              </div>
            </Reveal2D>

            <Reveal2D delayMs={160}>
              <div className="h-full rounded-2xl border border-[#d8caa8] bg-[#faedcd]/95 p-6 sm:p-7 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#d4a373]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#d4a373] bg-[#d4a373]/30 text-[#7d5027]">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#8d5b2d]">Certifications</p>
                    <h3 className="font-display text-lg font-bold text-[#2a261e]">
                      Specialized AI &amp; RAG Training
                    </h3>
                  </div>
                </div>
                <div className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
                  {certifications.map((cert) => (
                    <div key={cert} className="flex items-baseline gap-2 text-sm text-[#4d4739]">
                      <span className="text-[#8d5b2d] font-bold" aria-hidden="true">
                        ·
                      </span>
                      <span>{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal2D>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;