import Navigation from "@/components/Navigation";
import AmbientCanvas2D from "@/components/AmbientCanvas2D";
import ProjectDetailModal from "@/components/ProjectDetailModal";
import { Button } from "@/components/ui/button";
import {
  demoProjects,
  FilterGroup,
  filters,
  Project,
  projects,
  toneStyles,
} from "@/data/projects";
import { useVideoDemo } from "@/lib/video-demo-context";
import { ArrowLeft, ArrowRight, ChevronRight, Film, Play, Sparkles } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const ProjectsArchive = () => {
  const [activeFilter, setActiveFilter] = useState<FilterGroup>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { openVideoDemo } = useVideoDemo();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return projects;
    if (activeFilter === "demos") return demoProjects;
    return projects.filter((p) => p.filterGroup === activeFilter);
  }, [activeFilter]);

  return (
    <main className="relative min-h-screen bg-[#fefae0] text-[#2a261e]">
      <AmbientCanvas2D />
      <div className="relative z-10">
        <Navigation />

        <div className="container mx-auto px-6 pt-28 pb-20">
          <div className="mx-auto max-w-6xl">
            {/* Top Header */}
            <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="mb-4 h-9 rounded-xl border-[#ccd5ae] bg-[#e9edc9]/90 text-[#2a261e] hover:bg-[#ccd5ae]"
                >
                  <Link to="/">
                    <ArrowLeft className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                    Back to Portfolio
                  </Link>
                </Button>

                <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#8d5b2d]">
                  <Sparkles className="h-3.5 w-3.5 text-[#9e6c3c]" aria-hidden="true" />
                  <span>All Projects &amp; Video Demos</span>
                </p>
                <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#2a261e]">
                  More AI &amp; Automation <span className="text-[#9e6c3c]">Projects</span>
                </h1>
              </div>

              <div className="grid grid-cols-3 gap-4 border border-[#ccd5ae] rounded-xl bg-[#faedcd]/90 px-5 py-3 shrink-0 shadow-sm">
                <div className="text-center">
                  <p className="font-display text-2xl font-bold text-[#2a261e] tabular-nums">
                    {projects.length}
                  </p>
                  <p className="text-xs text-[#706856]">Projects</p>
                </div>
                <div className="border-x border-[#d8caa8] px-4 text-center">
                  <p className="font-display text-2xl font-bold text-[#8d5b2d] tabular-nums">
                    {demoProjects.length}
                  </p>
                  <p className="text-xs text-[#706856]">Video Demos</p>
                </div>
                <div className="text-center">
                  <p className="font-display text-2xl font-bold text-[#5e6840]">04</p>
                  <p className="text-xs text-[#706856]">Domains</p>
                </div>
              </div>
            </div>

            {/* Domain Filter Bar */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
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
                Showing {filteredProjects.length} systems
              </p>
            </div>

            {/* Full Projects Grid */}
            <div className="grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => {
                const tone = toneStyles[project.tone];
                const hasDemo = Boolean(project.videoUrl);

                return (
                  <article
                    key={project.id}
                    onClick={() => {
                      if (project.caseStudyHref) {
                        navigate(project.caseStudyHref);
                      } else {
                        setSelectedProject(project);
                      }
                    }}
                    className="group relative flex h-full cursor-pointer flex-col rounded-2xl border border-[#ccd5ae] bg-[#faedcd]/85 p-5 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#d4a373] hover:bg-[#faedcd]"
                  >
                    <div className="mb-3.5 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        {project.imageSrc ? (
                          <img
                            src={project.imageSrc}
                            alt={`${project.title} logo`}
                            className="h-9 w-9 flex-none rounded-lg border border-[#d4a373] bg-[#1a1816] object-cover transition-transform duration-200 group-hover:scale-105"
                          />
                        ) : (
                          <div
                            className={`flex h-9 w-9 flex-none items-center justify-center rounded-lg border ${tone.iconBg}`}
                          >
                            <project.icon className="h-4 w-4" aria-hidden="true" />
                          </div>
                        )}
                        {hasDemo && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#b7c391] bg-[#e9edc9] px-2.5 py-0.5 text-[10px] font-bold text-[#5e6840]">
                            <Film className="h-3 w-3" aria-hidden="true" />
                            Video Demo
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-medium text-[#706856] tabular-nums">
                        {project.category} · {project.metric}
                      </span>
                    </div>

                    <h2 className="font-display text-lg font-bold text-[#2a261e] mb-1.5 leading-snug group-hover:text-[#8d5b2d] transition-colors">
                      {project.title}
                    </h2>

                    <p className="text-xs leading-relaxed text-[#4d4739] line-clamp-3 mb-4">
                      {project.summary}
                    </p>

                    <div className="mt-auto space-y-3">
                      <p className="text-[11px] font-medium text-[#706856] truncate">
                        {project.technologies.join(" · ")}
                      </p>

                      {hasDemo ? (
                        <div
                          className="flex items-center justify-between gap-2 border-t border-[#d8caa8] pt-3.5"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Button
                            type="button"
                            size="sm"
                            onClick={() => openVideoDemo(project.id, setSelectedProject)}
                            className="h-9 flex-1 rounded-xl bg-[#d4a373] px-3 text-xs font-semibold text-[#221d15] shadow-xs hover:bg-[#c6915f] whitespace-nowrap"
                          >
                            <Play className="mr-1.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
                            Video Demo
                          </Button>
                          <Button
                            asChild
                            variant="outline"
                            size="sm"
                            className="h-9 flex-1 rounded-xl border-[#ccd5ae] bg-[#fefae0] px-3 text-xs font-semibold text-[#2a261e] hover:border-[#d4a373] hover:bg-[#e9edc9] whitespace-nowrap"
                          >
                            <Link to={`/projects/${project.id}`}>
                              Read Case Study
                              <ChevronRight className="ml-1 h-3.5 w-3.5 text-[#8d5b2d]" aria-hidden="true" />
                            </Link>
                          </Button>
                        </div>
                      ) : (
                        <div
                          className="flex items-center justify-between gap-2 border-t border-[#d8caa8] pt-3.5"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Button
                            asChild
                            size="sm"
                            className="h-9 flex-1 rounded-xl bg-[#d4a373] px-3.5 text-xs font-semibold text-[#221d15] shadow-xs hover:bg-[#c6915f] whitespace-nowrap"
                          >
                            <Link to={project.caseStudyHref ?? `/projects/${project.id}`}>
                              Read Case Study
                              <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          </Button>
                          {project.links?.map((link) => (
                            <a
                              key={link.href}
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex h-9 items-center gap-1 rounded-xl border border-[#ccd5ae] bg-[#fefae0] px-3 text-xs font-semibold text-[#5e6840] hover:border-[#d4a373] hover:text-[#2a261e] transition-colors shrink-0"
                            >
                              {link.label}
                              <link.icon className="h-3 w-3" aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </main>
  );
};

export default ProjectsArchive;
