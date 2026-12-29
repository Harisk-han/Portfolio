import { Button } from "@/components/ui/button";
import { Project, toneStyles } from "@/data/projects";
import { useVideoDemo } from "@/lib/video-demo-context";
import { ArrowRight, Play, X } from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router-dom";

type ProjectDetailModalProps = {
  project: Project | null;
  onClose: () => void;
};

const ProjectDetailModal = ({ project, onClose }: ProjectDetailModalProps) => {
  const { openVideoDemo } = useVideoDemo();

  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2a261e]/45 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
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
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-lg border border-[#ccd5ae] bg-[#faedcd] text-[#4d4739] hover:text-[#2a261e] hover:border-[#d4a373] transition-colors"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="flex items-start gap-4 mb-5 pr-10">
            <div
              className={`flex h-12 w-12 flex-none items-center justify-center rounded-xl border ${
                toneStyles[project.tone].iconBg
              }`}
            >
              <project.icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#8d5b2d]">
                {project.category} · {project.role}
              </p>
              <h3
                id="project-modal-title"
                className="mt-1 font-display text-2xl font-bold text-[#2a261e]"
              >
                {project.title}
              </h3>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-[#4d4739] mb-5">
            {project.summary}
          </p>

          {project.videoUrl && (
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#d4a373] bg-[#faedcd]/90 p-4">
              <div>
                <p className="text-xs font-bold text-[#8d5b2d]">
                  {project.videoLabel || "Video Demo Ready"}
                </p>
                {project.videoHighlights && (
                  <p className="text-xs text-[#4d4739] mt-0.5">
                    {project.videoHighlights.join(" · ")}
                  </p>
                )}
              </div>
              <Button
                type="button"
                onClick={() => {
                  onClose();
                  openVideoDemo(project.id);
                }}
                className="h-10 rounded-xl bg-[#d4a373] px-4 text-sm font-semibold text-[#221d15] hover:bg-[#c6915f]"
              >
                <Play className="mr-2 h-4 w-4 fill-current" aria-hidden="true" />
                Show Video Demo
              </Button>
            </div>
          )}

          {project.details && (
            <div className="space-y-3 mb-6">
              {project.details.challenge && (
                <div className="rounded-xl border border-[#d8caa8] bg-[#faedcd]/80 p-4">
                  <h4 className="text-xs font-semibold text-[#8d5b2d] mb-1">Challenge</h4>
                  <p className="text-sm text-[#4d4739]">{project.details.challenge}</p>
                </div>
              )}
              {project.details.approach && (
                <div className="rounded-xl border border-[#ccd5ae] bg-[#e9edc9]/70 p-4">
                  <h4 className="text-xs font-semibold text-[#5e6840] mb-1">Approach</h4>
                  <p className="text-sm text-[#4d4739]">{project.details.approach}</p>
                </div>
              )}
              {project.details.impact && (
                <div className="rounded-xl border border-[#d8caa8] bg-[#faedcd]/80 p-4">
                  <h4 className="text-xs font-semibold text-[#2a261e] mb-1">Impact</h4>
                  <p className="text-sm text-[#4d4739]">{project.details.impact}</p>
                </div>
              )}
            </div>
          )}

          <div className="mb-6">
            <h4 className="text-xs font-semibold text-[#706856] mb-2">Technologies</h4>
            <p className="text-sm font-medium text-[#2a261e]">
              {project.technologies.join(" · ")}
            </p>
          </div>

          <div className="mb-6 rounded-xl border border-[#ccd5ae] bg-[#e9edc9] p-4">
            <h4 className="text-xs font-semibold text-[#5e6840] mb-1">Outcome</h4>
            <p className="text-sm text-[#2a261e]">{project.result}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              asChild
              size="sm"
              className="h-10 rounded-lg bg-[#d4a373] px-4 text-sm font-semibold text-[#221d15] hover:bg-[#c6915f]"
            >
              <Link
                to={project.caseStudyHref ?? `/projects/${project.id}`}
                onClick={onClose}
              >
                Read Full Case Study
                <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>

            {project.links?.map((link) => (
              <Button
                key={link.href}
                asChild
                variant="outline"
                size="sm"
                className="h-10 rounded-lg border-[#ccd5ae] bg-[#faedcd]/80 px-4 text-sm font-semibold text-[#2a261e] hover:bg-[#e9edc9]"
              >
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                  <link.icon className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailModal;
