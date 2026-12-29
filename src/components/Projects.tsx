import { Button } from "@/components/ui/button";
import { Reveal2D } from "@/components/Reveal2D";
import ProjectDetailModal from "@/components/ProjectDetailModal";
import { demoProjects, Project, projects, toneStyles } from "@/data/projects";
import { siyaanayOverview, siyaanaySocials } from "@/data/siyaanay";
import { useVideoDemo } from "@/lib/video-demo-context";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Clapperboard,
  Film,
  FolderKanban,
  Play,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { openVideoDemo } = useVideoDemo();

  const featuredProject = projects[0];
  const moreCount = Math.max(0, projects.length - 1 - demoProjects.length);

  return (
    <section className="relative overflow-hidden bg-transparent py-20 sm:py-24">
      <div className="container mx-auto px-6 relative">
        <div className="mx-auto max-w-6xl">
          {/* Header Section */}
          <Reveal2D className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#8d5b2d]">
                <Sparkles className="h-3.5 w-3.5 text-[#9e6c3c]" aria-hidden="true" />
                <span>Featured Projects &amp; Video Demos</span>
              </p>
              <h2 className="font-display text-4xl font-bold tracking-tight text-[#2a261e] sm:text-5xl [text-wrap:balance]">
                Selected <span className="text-[#9e6c3c]">AI Work</span>
              </h2>
              <p className="mt-3 max-w-xl text-base leading-7 text-[#4d4739] sm:text-lg">
                Watch live Loom video demos of production AI workflows, or explore all {projects.length}{" "}
                systems on the dedicated Projects page.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button
                asChild
                size="lg"
                className="h-11 rounded-xl bg-[#d4a373] text-[#221d15] hover:bg-[#c6915f] font-semibold px-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                <Link to="/projects">
                  <FolderKanban className="mr-2 h-4 w-4" aria-hidden="true" />
                  More Projects ({projects.length})
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </Reveal2D>

          {/* Compact Balanced Grid: 1 Featured Card + 2x2 Video Demo Cards */}
          <div className="grid gap-6 lg:grid-cols-[1.05fr_1.95fr] items-stretch">
            {/* Left: Featured Production SaaS Card */}
            <Reveal2D direction="left" className="h-full">
              <article className="group relative flex h-full flex-col rounded-2xl border border-[#ccd5ae] bg-[#faedcd]/95 p-6 sm:p-7 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#d4a373]">
                <div className="mb-4 flex items-start justify-between gap-4">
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

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <Button
                      asChild
                      size="sm"
                      className="h-9 rounded-lg bg-[#d4a373] px-3.5 text-xs font-semibold text-[#221d15] hover:bg-[#c6915f] whitespace-nowrap shrink-0"
                    >
                      <Link to={`/projects/${featuredProject.id}`}>
                        Read Case Study
                        <ChevronRight className="ml-1 h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </Button>

                    {featuredProject.links?.map((link) => (
                      <Button
                        key={link.href}
                        asChild
                        variant="outline"
                        size="sm"
                        className="h-9 rounded-lg border-[#ccd5ae] bg-[#fefae0] px-3.5 text-xs font-semibold text-[#2a261e] hover:border-[#d4a373] hover:bg-[#e9edc9] whitespace-nowrap shrink-0"
                      >
                        <a href={link.href} target="_blank" rel="noopener noreferrer">
                          {link.label}
                          <link.icon className="ml-1.5 h-3.5 w-3.5 text-[#8d5b2d]" aria-hidden="true" />
                        </a>
                      </Button>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal2D>

            {/* Right: 2x2 Video Demo Project Cards */}
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
              {demoProjects.map((project, index) => {
                const tone = toneStyles[project.tone];
                return (
                  <Reveal2D
                    key={project.id}
                    delayMs={index * 55}
                    direction="scale"
                    className="h-full"
                  >
                    <article
                      onClick={() => setSelectedProject(project)}
                      className="group relative flex h-full cursor-pointer flex-col rounded-2xl border border-[#ccd5ae] bg-[#faedcd]/90 p-5 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#d4a373] hover:bg-[#faedcd]"
                    >
                      {/* Top Header */}
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`flex h-9 w-9 flex-none items-center justify-center rounded-lg border ${tone.iconBg} transition-transform duration-200 group-hover:scale-105`}
                          >
                            <project.icon className="h-4 w-4" aria-hidden="true" />
                          </div>
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#b7c391] bg-[#e9edc9] px-2.5 py-0.5 text-[10px] font-bold text-[#5e6840]">
                            <Film className="h-3 w-3" aria-hidden="true" />
                            Video Demo
                          </span>
                        </div>
                        <span className="font-mono text-[11px] font-semibold text-[#706856] tabular-nums">
                          {project.metric}
                        </span>
                      </div>

                      <p className="text-[11px] font-semibold text-[#8d5b2d] mb-0.5">
                        {project.category}
                      </p>
                      <h3 className="font-display text-base font-bold text-[#2a261e] mb-1.5 leading-snug group-hover:text-[#8d5b2d] transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-xs leading-relaxed text-[#4d4739] line-clamp-2 mb-3">
                        {project.summary}
                      </p>

                      {/* Visual Video Demo Highlights Strip */}
                      {project.videoHighlights && (
                        <div className="mb-3.5 rounded-xl border border-[#d8caa8] bg-[#fefae0]/85 px-3 py-2">
                          <p className="font-mono text-[10px] font-medium text-[#4d4739] truncate">
                            {project.videoHighlights.join(" · ")}
                          </p>
                        </div>
                      )}

                      {/* Prominent Show Video Demo + Read Case Study Buttons */}
                      <div
                        className="mt-auto flex items-center justify-between gap-2 border-t border-[#d8caa8] pt-3.5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Button
                          type="button"
                          size="sm"
                          onClick={() => openVideoDemo(project.id, setSelectedProject)}
                          className="h-9 flex-1 rounded-xl bg-[#d4a373] px-3 text-xs font-semibold text-[#221d15] shadow-xs hover:bg-[#c6915f] transition-all whitespace-nowrap"
                        >
                          <Play className="mr-1.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
                          Video Demo
                        </Button>

                        <Button
                          asChild
                          variant="outline"
                          size="sm"
                          className="h-9 flex-1 rounded-xl border-[#ccd5ae] bg-[#fefae0] px-3 text-xs font-semibold text-[#2a261e] hover:border-[#d4a373] hover:bg-[#e9edc9] transition-colors whitespace-nowrap"
                        >
                          <Link to={`/projects/${project.id}`}>
                            Read Case Study
                            <ChevronRight className="ml-1 h-3.5 w-3.5 text-[#8d5b2d]" aria-hidden="true" />
                          </Link>
                        </Button>
                      </div>
                    </article>
                  </Reveal2D>
                );
              })}
            </div>
          </div>

          {/* SIYAANAY Card — styled cleanly like the other project cards with a small logo */}
          <Reveal2D delayMs={90} className="mt-6">
            <article className="group rounded-2xl border border-[#ccd5ae] bg-[#faedcd]/90 p-5 sm:p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#d4a373] hover:bg-[#faedcd]">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-start gap-3.5 min-w-0">
                  <Link
                    to="/projects/siyaanay"
                    className="block h-12 w-12 flex-none overflow-hidden rounded-xl border border-[#d4a373] bg-[#1a1816] shadow-xs transition-transform duration-200 group-hover:scale-105"
                  >
                    <img
                      src={siyaanayOverview.logoSrc}
                      alt="Siyaanay logo"
                      className="h-full w-full object-cover"
                    />
                  </Link>

                  <div className="min-w-0">
                    <div className="mb-1 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#b7c391] bg-[#e9edc9] px-2 py-0.5 text-[10px] font-bold text-[#5e6840]">
                        <Clapperboard className="h-3 w-3 text-[#8d5b2d]" aria-hidden="true" />
                        Generative AI Media
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[#706856]">
                        6-Stage AI Pipeline
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-[#2a261e] group-hover:text-[#8d5b2d] transition-colors">
                      <Link to="/projects/siyaanay">
                        SIYAANAY – End-to-End AI Content Production
                      </Link>
                    </h3>

                    <p className="mt-1 text-xs leading-relaxed text-[#4d4739] max-w-2xl">
                      {siyaanayOverview.tagline}
                    </p>

                    <p className="mt-2 font-mono text-[11px] text-[#706856] truncate">
                      Google Flow · ElevenLabs · Google AI Music · 3D Characters · Video Editing
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0 lg:justify-end">
                  <div className="flex items-center gap-1.5">
                    {siyaanaySocials.map((social) => (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 items-center gap-1 rounded-xl border border-[#ccd5ae] bg-[#fefae0]/90 px-2.5 text-xs font-semibold text-[#4d4739] hover:border-[#d4a373] hover:text-[#2a261e] transition-colors"
                      >
                        {social.name}
                        <ArrowUpRight className="h-3 w-3 text-[#8d5b2d]" aria-hidden="true" />
                      </a>
                    ))}
                  </div>

                  <Button
                    asChild
                    size="sm"
                    className="h-9 rounded-xl bg-[#d4a373] px-4 text-xs font-semibold text-[#221d15] shadow-xs hover:bg-[#c6915f]"
                  >
                    <Link to="/projects/siyaanay">
                      Read Case Study
                      <ChevronRight className="ml-1 h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </div>
            </article>
          </Reveal2D>

          {/* Compact CTA Bar to View More Projects on Dedicated Page */}
          <Reveal2D delayMs={120} className="mt-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-[#ccd5ae] bg-[#e9edc9]/80 px-6 py-4 shadow-xs">
              <div>
                <p className="font-display text-base font-bold text-[#2a261e]">
                  +{moreCount} more AI &amp; automation systems available
                </p>
                <p className="text-xs sm:text-sm text-[#4d4739]">
                  Explore HR Policy RAG, LangGraph Hiring Agents, Automotive Computer Vision,
                  Social Lead Monitoring, FastAPI ML, and n8n packs on a dedicated page.
                </p>
              </div>
              <Button
                asChild
                variant="outline"
                className="h-10 rounded-xl border-[#8d5b2d]/40 bg-[#fefae0] px-5 text-xs sm:text-sm font-semibold text-[#2a261e] hover:border-[#8d5b2d] hover:bg-[#faedcd] whitespace-nowrap shrink-0"
              >
                <Link to="/projects">
                  Show More Projects
                  <ArrowRight className="ml-2 h-4 w-4 text-[#8d5b2d]" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </Reveal2D>
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default Projects;
