import Navigation from "@/components/Navigation";
import AmbientCanvas2D from "@/components/AmbientCanvas2D";
import { Reveal2D, ScrollProgress2D } from "@/components/Reveal2D";
import { Button } from "@/components/ui/button";
import { projectCaseStudies } from "@/data/projectCaseStudies";
import { projects, toneStyles } from "@/data/projects";
import { useVideoDemo } from "@/lib/video-demo-context";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers3,
  Play,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const ProjectCaseStudy = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const { openVideoDemo } = useVideoDemo();
  const [activeStageIndex, setActiveStageIndex] = useState(0);

  const projectIndex = projects.findIndex((p) => p.id === projectId);
  const project = projectIndex >= 0 ? projects[projectIndex] : undefined;
  const study = project ? projectCaseStudies[project.id] : undefined;

  useEffect(() => {
    setActiveStageIndex(0);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [projectId]);

  if (!project || !study) {
    return (
      <main className="relative min-h-screen bg-[#fefae0] text-[#2a261e]">
        <AmbientCanvas2D />
        <div className="relative z-10">
          <Navigation />
          <div className="container mx-auto px-6 pt-36 pb-24 text-center max-w-xl">
            <h1 className="font-display text-3xl font-bold text-[#2a261e] mb-3">
              Case Study Not Found
            </h1>
            <p className="text-sm text-[#4d4739] mb-6">
              The requested project case study does not exist or may have moved.
            </p>
            <Button
              asChild
              className="h-10 rounded-xl bg-[#d4a373] px-5 text-sm font-semibold text-[#221d15] hover:bg-[#c6915f]"
            >
              <Link to="/projects">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Browse All Projects
              </Link>
            </Button>
          </div>
        </div>
      </main>
    );
  }

  const tone = toneStyles[project.tone];
  const ProjectIcon = project.icon;
  const activeStage = study.stages[activeStageIndex] ?? study.stages[0];

  const prevProject =
    projectIndex > 0 ? projects[projectIndex - 1] : projects[projects.length - 1];
  const nextProject =
    projectIndex < projects.length - 1 ? projects[projectIndex + 1] : projects[0];

  const getProjectRoute = (p: (typeof projects)[number]) =>
    p.caseStudyHref ?? `/projects/${p.id}`;

  return (
    <main className="relative min-h-screen bg-[#fefae0] text-[#2a261e]">
      <ScrollProgress2D />
      <AmbientCanvas2D />

      <div className="relative z-10">
        <Navigation />

        {/* 1. Hero & Case Study Overview */}
        <section className="pt-28 pb-14 sm:pb-16">
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-6xl">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="h-9 rounded-xl border-[#ccd5ae] bg-[#e9edc9]/90 text-[#2a261e] hover:bg-[#ccd5ae]"
                  >
                    <Link to="/#projects">
                      <ArrowLeft className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                      Back to Portfolio
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="ghost"
                    size="sm"
                    className="h-9 rounded-xl text-[#4d4739] hover:bg-[#faedcd] hover:text-[#2a261e]"
                  >
                    <Link to="/projects">All Projects ({projects.length})</Link>
                  </Button>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#b7c391] bg-[#e9edc9] px-3 py-1 text-xs font-semibold text-[#5e6840]">
                  {project.category} · {project.metric}
                </span>
              </div>

              <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center rounded-2xl border border-[#ccd5ae] bg-[#faedcd]/90 p-6 sm:p-8 lg:p-10 shadow-sm">
                <div>
                  <div className="mb-4 flex items-center gap-3.5">
                    <div
                      className={`flex h-12 w-12 flex-none items-center justify-center rounded-xl border ${tone.iconBg}`}
                    >
                      <ProjectIcon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#8d5b2d]">
                        {project.role}
                      </p>
                      <p className="font-mono text-[11px] text-[#706856]">
                        Case Study · {project.category}
                      </p>
                    </div>
                  </div>

                  <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#2a261e] mb-4">
                    {project.title}
                  </h1>

                  <p className="text-base sm:text-lg font-medium text-[#2a261e] leading-relaxed mb-3">
                    {study.tagline}
                  </p>

                  <p className="text-sm sm:text-base text-[#4d4739] leading-relaxed mb-6">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-7">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#ccd5ae] bg-[#fefae0] px-2.5 py-1 font-mono text-xs font-medium text-[#4d4739]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {project.videoUrl && (
                      <Button
                        type="button"
                        onClick={() => openVideoDemo(project.id)}
                        className="h-10 rounded-xl bg-[#d4a373] px-4 text-sm font-semibold text-[#221d15] hover:bg-[#c6915f]"
                      >
                        <Play className="mr-2 h-4 w-4 fill-current" aria-hidden="true" />
                        Show Video Demo
                      </Button>
                    )}

                    {project.links?.map((link) => (
                      <Button
                        key={link.href}
                        asChild
                        variant={project.videoUrl ? "outline" : "default"}
                        className={
                          project.videoUrl
                            ? "h-10 rounded-xl border-[#ccd5ae] bg-[#fefae0] px-4 text-sm font-semibold text-[#2a261e] hover:bg-[#e9edc9]"
                            : "h-10 rounded-xl bg-[#d4a373] px-4 text-sm font-semibold text-[#221d15] hover:bg-[#c6915f]"
                        }
                      >
                        <a href={link.href} target="_blank" rel="noopener noreferrer">
                          {link.label}
                          <link.icon className="ml-1.5 h-4 w-4" aria-hidden="true" />
                        </a>
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Highlights Grid */}
                <div className="grid grid-cols-2 gap-3.5">
                  {study.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-[#ccd5ae] bg-[#fefae0]/95 p-4 shadow-xs"
                    >
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#8d5b2d]">
                        {item.label}
                      </p>
                      <p className="mt-1.5 font-display text-lg font-bold text-[#2a261e]">
                        {item.value}
                      </p>
                      <p className="mt-1 text-xs leading-snug text-[#4d4739]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Interactive Workflow & Architecture Stepper */}
        <section className="border-y border-[#ccd5ae] bg-[#e9edc9]/75 py-14 sm:py-16">
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-6xl">
              <Reveal2D className="mb-8 max-w-3xl">
                <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#8d5b2d]">
                  <Layers3 className="h-3.5 w-3.5 text-[#9e6c3c]" aria-hidden="true" />
                  <span>System Architecture &amp; Workflow</span>
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#2a261e]">
                  Step-by-step execution pipeline
                </h2>
              </Reveal2D>

              {/* Stage Selector */}
              <div
                className="mb-6 grid gap-2.5 grid-cols-2 sm:grid-cols-4"
                role="tablist"
                aria-label="System pipeline stages"
              >
                {study.stages.map((stage, idx) => {
                  const isActive = idx === activeStageIndex;
                  return (
                    <button
                      key={stage.step}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveStageIndex(idx)}
                      className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-all duration-150 ${
                        isActive
                          ? "border-[#8d5b2d] bg-[#fefae0] shadow-sm ring-1 ring-[#d4a373]"
                          : "border-[#ccd5ae] bg-[#faedcd]/70 hover:border-[#d4a373] hover:bg-[#fefae0]/85"
                      }`}
                    >
                      <span className="font-mono text-[11px] font-bold text-[#8d5b2d] mb-1">
                        STAGE {stage.step}
                      </span>
                      <span className="font-display text-sm font-bold text-[#2a261e] leading-snug">
                        {stage.shortTitle}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Stage Details */}
              <div className="rounded-2xl border border-[#ccd5ae] bg-[#fefae0]/95 p-6 sm:p-8 shadow-sm">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                  <div className="max-w-2xl">
                    <p className="font-mono text-xs font-semibold text-[#8d5b2d] mb-1">
                      Stage {activeStage.step} of 0{study.stages.length}
                    </p>
                    <h3 className="font-display text-2xl font-bold text-[#2a261e] mb-4">
                      {activeStage.title}
                    </h3>
                    <ul className="space-y-3">
                      {activeStage.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm sm:text-base text-[#4d4739]"
                        >
                          <CheckCircle2
                            className="mt-1 h-4 w-4 flex-none text-[#5e6840]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col justify-between gap-5 rounded-xl border border-[#d8caa8] bg-[#faedcd]/85 p-5 lg:w-80 shrink-0">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#8d5b2d] mb-3">
                        Tools &amp; Components
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {activeStage.tools.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-lg border border-[#ccd5ae] bg-[#fefae0] px-2.5 py-1 font-mono text-xs font-medium text-[#2a261e]"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 border-t border-[#d8caa8] pt-4">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={activeStageIndex === 0}
                        onClick={() => setActiveStageIndex((i) => Math.max(0, i - 1))}
                        className="h-9 rounded-lg border-[#ccd5ae] bg-[#fefae0] text-xs font-semibold text-[#2a261e]"
                      >
                        <ChevronLeft className="mr-1 h-3.5 w-3.5" />
                        Previous
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        disabled={activeStageIndex === study.stages.length - 1}
                        onClick={() =>
                          setActiveStageIndex((i) =>
                            Math.min(study.stages.length - 1, i + 1)
                          )
                        }
                        className="h-9 rounded-lg bg-[#d4a373] text-xs font-semibold text-[#221d15] hover:bg-[#c6915f]"
                      >
                        Next Stage
                        <ChevronRight className="ml-1 h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Challenge, Approach, Impact & Engineering Decisions */}
        <section className="py-14 sm:py-16">
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-6xl space-y-6">
              <div className="grid gap-6 md:grid-cols-3">
                {project.details?.challenge && (
                  <div className="rounded-2xl border border-[#d8caa8] bg-[#faedcd]/85 p-6 shadow-xs">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#8d5b2d] mb-2">
                      Challenge
                    </p>
                    <p className="text-sm leading-relaxed text-[#4d4739]">
                      {project.details.challenge}
                    </p>
                  </div>
                )}

                {project.details?.approach && (
                  <div className="rounded-2xl border border-[#ccd5ae] bg-[#e9edc9]/75 p-6 shadow-xs">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5e6840] mb-2">
                      Approach
                    </p>
                    <p className="text-sm leading-relaxed text-[#4d4739]">
                      {project.details.approach}
                    </p>
                  </div>
                )}

                {(project.details?.impact || project.result) && (
                  <div className="rounded-2xl border border-[#d4a373]/70 bg-[#faedcd]/90 p-6 shadow-xs">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#2a261e] mb-2">
                      Impact &amp; Outcome
                    </p>
                    <p className="text-sm leading-relaxed text-[#2a261e]">
                      {project.details?.impact || project.result}
                    </p>
                  </div>
                )}
              </div>

              {/* Engineering Decisions */}
              <div className="rounded-2xl border border-[#ccd5ae] bg-[#fefae0]/95 p-6 sm:p-7 shadow-xs">
                <div className="flex items-center gap-2 mb-4">
                  <ShieldCheck className="h-4 w-4 text-[#8d5b2d]" aria-hidden="true" />
                  <h2 className="font-display text-lg font-bold text-[#2a261e]">
                    Key Engineering Decisions
                  </h2>
                </div>
                <ul className="grid gap-3 md:grid-cols-2">
                  {study.engineeringDecisions.map((decision) => (
                    <li
                      key={decision}
                      className="flex items-start gap-2.5 rounded-xl border border-[#d8caa8] bg-[#faedcd]/55 p-3.5 text-sm text-[#4d4739]"
                    >
                      <Sparkles
                        className="mt-0.5 h-4 w-4 flex-none text-[#8d5b2d]"
                        aria-hidden="true"
                      />
                      <span>{decision}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Prev / Next Case Study Navigation */}
              <div className="grid gap-4 sm:grid-cols-2 pt-2">
                <Link
                  to={getProjectRoute(prevProject)}
                  className="group flex items-center gap-3 rounded-2xl border border-[#ccd5ae] bg-[#faedcd]/80 p-5 transition-all hover:border-[#d4a373] hover:bg-[#faedcd]"
                >
                  <ArrowLeft className="h-4 w-4 text-[#8d5b2d] transition-transform group-hover:-translate-x-0.5" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-[#706856]">
                      Previous Case Study
                    </p>
                    <p className="font-display text-sm sm:text-base font-bold text-[#2a261e] truncate">
                      {prevProject.title}
                    </p>
                  </div>
                </Link>

                <Link
                  to={getProjectRoute(nextProject)}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-[#ccd5ae] bg-[#faedcd]/80 p-5 text-right transition-all hover:border-[#d4a373] hover:bg-[#faedcd]"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-semibold text-[#706856]">
                      Next Case Study
                    </p>
                    <p className="font-display text-sm sm:text-base font-bold text-[#2a261e] truncate">
                      {nextProject.title}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#8d5b2d] transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default ProjectCaseStudy;
