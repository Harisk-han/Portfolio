import SectionHeader from "@/components/SectionHeader";
import { Reveal2D } from "@/components/Reveal2D";
import { BriefcaseBusiness, Building2, CheckCircle2 } from "lucide-react";

const experience = [
  {
    role: "Software Developer (AI & Automation)",
    company: "A4 Technologies",
    period: "Nov 2026 – Present",
    summary:
      "Designing and implementing AI automation, CRM workflows, and agentic AI systems—including conversational bots, backend integrations, and generative media pipelines.",
    highlights: [
      "Integrating AI solutions with APIs, CRM platforms, and backend systems for automated data processing and workflow orchestration",
      "Building AI-generated video, image, and content pipelines alongside conversational bots",
      "Testing AI agents and chatbots for reliability, edge cases, and secure behavior",
    ],
    isCurrent: true,
  },
  {
    role: "AI Automation Engineer & Client Solutions (Contract · Remote)",
    company: "BitzSol",
    period: "Jul 2026 – Present",
    summary:
      "Partnering with Business Development in client meetings to translate operational pain points into scoped AI chatbot, agent, and workflow automation solutions.",
    highlights: [
      "Collaborating with Business Development to understand client workflows and pinpoint high-ROI automation opportunities",
      "Scoping client requirements and defining the right automation architecture, tools, and integrations pre-kickoff",
      "Serving as technical point of contact during sales conversations to answer technical questions and build client trust",
    ],
    isCurrent: true,
  },
  {
    role: "AI & Automation Engineer (Full-time · On-site)",
    company: "BitzSol",
    period: "Dec 2025 – Jul 2026",
    summary:
      "Developed end-to-end AI chatbots and autonomous agents with conversation design, backend integrations, and workflow orchestration.",
    highlights: [
      "Built end-to-end chatbots and autonomous workflow systems across conversational AI and automation platforms",
      "Executed prompt injection testing and edge-case validation for secure, reliable AI behavior",
      "Applied context management, conditional logic, stateful conversations, and AI-driven decision workflows",
    ],
    isCurrent: false,
  },
  {
    role: "AI Engineer Intern",
    company: "Cortech Sols",
    period: "Jul – Oct 2025",
    summary:
      "Developed, tested, and fine-tuned AI models for NLP and Computer Vision applications while supporting dataset preparation and production integration.",
    highlights: [
      "Developed, tested, and fine-tuned NLP and Computer Vision models, optimizing performance and accuracy",
      "Collected, cleaned, and annotated datasets to ensure high-quality inputs for model training",
      "Supported end-to-end AI workflows including RAG policy chatbots, hiring agents, and production deployment",
    ],
    isCurrent: false,
  },
  {
    role: "Artificial Intelligence Intern",
    company: "Digital Empowerment Network",
    period: "Jul – Sep 2024",
    summary:
      "Learned foundational AI and ML workflows with Python, data preprocessing, and experiments using core machine learning libraries.",
    highlights: [
      "Practiced model workflows with Python, Pandas, NumPy, TensorFlow, and Scikit-learn through experiments",
      "Assisted in data collection, organization, and preprocessing for AI projects",
      "Built foundational experience across applied machine learning tasks",
    ],
    isCurrent: false,
  },
];

const Experience = () => {
  return (
    <section className="relative overflow-hidden bg-transparent py-20 sm:py-24">
      <div className="container mx-auto px-6 relative">
        <div className="mx-auto max-w-6xl">
          <Reveal2D className="mb-14">
            <SectionHeader
              eyebrow="Experience"
              title="Work experience in AI automation and applied ML"
              description="Delivering production AI systems that connect web interfaces, CRMs, APIs, and workflow orchestration."
              icon={BriefcaseBusiness}
            />
          </Reveal2D>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical Timeline Hairline */}
            <div
              aria-hidden="true"
              className="absolute left-4 md:left-7 top-4 bottom-4 hidden w-px bg-gradient-to-b from-[#d4a373] via-[#ccd5ae] to-[#d4a373]/60 md:block"
            />

            <div className="space-y-6">
              {experience.map((item, index) => (
                <Reveal2D key={`${item.company}-${item.role}`} delayMs={index * 70}>
                  <article className="group relative">
                    {/* Timeline Node */}
                    <div
                      aria-hidden="true"
                      className="absolute left-4 md:left-7 top-7 -translate-x-1/2 hidden md:flex items-center justify-center z-10"
                    >
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-full border transition-transform duration-200 group-hover:scale-110 ${
                          item.isCurrent
                            ? "border-[#b58250] bg-[#d4a373] text-[#221d15]"
                            : "border-[#ccd5ae] bg-[#e9edc9] text-[#4d4739]"
                        }`}
                      >
                        <BriefcaseBusiness className="h-4 w-4" />
                      </div>
                    </div>

                    {/* Card */}
                    <div className="ml-0 md:ml-16">
                      <div className="rounded-2xl border border-[#ccd5ae] bg-[#faedcd]/85 p-6 sm:p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#d4a373] hover:bg-[#faedcd]">
                        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
                          {/* Left Column */}
                          <div>
                            <p className="mb-2 font-mono text-xs text-[#706856] tabular-nums">
                              {item.period}
                              {item.isCurrent && (
                                <span className="ml-2 font-sans font-semibold text-[#8d5b2d]">
                                  · Current
                                </span>
                              )}
                            </p>

                            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#2a261e] mb-1.5">
                              {item.role}
                            </h3>

                            <div className="flex items-center gap-2 mb-4 text-sm font-semibold text-[#8d5b2d]">
                              <Building2 className="h-4 w-4" aria-hidden="true" />
                              <span>{item.company}</span>
                            </div>

                            <p className="text-sm leading-relaxed text-[#4d4739]">
                              {item.summary}
                            </p>
                          </div>

                          {/* Right Column */}
                          <div className="lg:border-l lg:border-[#d8caa8] lg:pl-6">
                            <h4 className="text-xs font-semibold text-[#706856] mb-3.5">
                              Key Achievements
                            </h4>
                            <ul className="space-y-2.5">
                              {item.highlights.map((highlight) => (
                                <li
                                  key={highlight}
                                  className="flex gap-2.5 text-sm leading-6 text-[#4d4739]"
                                >
                                  <CheckCircle2
                                    className="mt-1 h-4 w-4 flex-none text-[#5e6840]"
                                    aria-hidden="true"
                                  />
                                  <span>{highlight}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal2D>
              ))}
            </div>
          </div>

          {/* Summary Row */}
          <Reveal2D delayMs={120} className="mt-12 grid grid-cols-3 gap-4">
            {[
              { value: "2+", label: "Years Experience", color: "text-[#8d5b2d]" },
              { value: "4", label: "Companies", color: "text-[#5e6840]" },
              { value: "11+", label: "AI Projects", color: "text-[#2a261e]" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-[#ccd5ae] bg-[#e9edc9]/80 p-5 text-center shadow-sm transition-colors hover:border-[#d4a373]"
              >
                <p className={`font-display text-3xl font-bold tabular-nums ${stat.color}`}>
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-medium text-[#706856]">{stat.label}</p>
              </div>
            ))}
          </Reveal2D>
        </div>
      </div>
    </section>
  );
};

export default Experience;