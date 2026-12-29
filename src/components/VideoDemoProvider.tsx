import { ReactNode, useCallback, useEffect, useMemo, useState } from "react";
import { demoProjects, Project, toneStyles } from "@/data/projects";
import { VideoDemoContext } from "@/lib/video-demo-context";
import { Film, Play, X } from "lucide-react";

type VideoDemoProviderProps = {
  children: ReactNode;
};

export const VideoDemoProvider = ({ children }: VideoDemoProviderProps) => {
  const [activeDemoId, setActiveDemoId] = useState<string | null>(null);
  const [loadedIds, setLoadedIds] = useState<Record<string, boolean>>({});
  const [inspectHandler, setInspectHandler] = useState<((project: Project) => void) | null>(null);

  const isOpen = activeDemoId !== null;

  const activeProject = useMemo(
    () => demoProjects.find((p) => p.id === activeDemoId) ?? demoProjects[0],
    [activeDemoId]
  );

  const openVideoDemo = useCallback(
    (projectId: string, onInspectDetails?: (project: Project) => void) => {
      setActiveDemoId(projectId);
      setInspectHandler(() => onInspectDetails ?? null);
    },
    []
  );

  const closeVideoDemo = useCallback(() => {
    setActiveDemoId(null);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeVideoDemo();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, closeVideoDemo]);

  const markLoaded = (id: string) => {
    setLoadedIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  return (
    <VideoDemoContext.Provider value={{ openVideoDemo, closeVideoDemo, loadedIds }}>
      {children}

      {/* Persistent preloaded Loom video player host — mounted eagerly so switching/opening is instant */}
      <div
        aria-hidden={!isOpen}
        onClick={closeVideoDemo}
        role={isOpen ? "dialog" : undefined}
        aria-modal={isOpen ? true : undefined}
        aria-labelledby={isOpen ? "video-demo-modal-title" : undefined}
        className={`fixed inset-0 flex items-center justify-center p-4 transition-opacity duration-150 ${
          isOpen
            ? "z-50 bg-[#2a261e]/55 backdrop-blur-sm opacity-100 pointer-events-auto"
            : "-z-10 opacity-0 pointer-events-none"
        }`}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl rounded-2xl border border-[#ccd5ae] bg-[#fefae0] p-4 sm:p-6 shadow-2xl"
        >
          {/* Header */}
          <div className="mb-4 flex items-start justify-between gap-4 pr-10">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-11 w-11 flex-none items-center justify-center rounded-xl border ${
                  toneStyles[activeProject.tone].iconBg
                }`}
              >
                <activeProject.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8d5b2d]">
                  <Film className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{activeProject.category} · Video Demo</span>
                </p>
                <h3
                  id="video-demo-modal-title"
                  className="font-display text-lg sm:text-2xl font-bold text-[#2a261e]"
                >
                  {activeProject.title}
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={closeVideoDemo}
              aria-label="Close video demo"
              tabIndex={isOpen ? 0 : -1}
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-lg border border-[#ccd5ae] bg-[#faedcd] text-[#4d4739] hover:text-[#2a261e] hover:border-[#d4a373] transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Preloaded Loom Player Stack */}
          <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-[#ccd5ae] bg-[#faedcd]">
            {!loadedIds[activeProject.id] && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 bg-[#faedcd] text-xs font-medium text-[#706856]">
                <span className="h-5 w-5 rounded-full border-2 border-[#ccd5ae] border-t-[#8d5b2d] animate-spin" />
                <span>Preparing Loom video...</span>
              </div>
            )}

            {demoProjects.map((demo) => {
              const isCurrent = demo.id === activeProject.id;
              return (
                <iframe
                  key={demo.id}
                  src={demo.videoUrl}
                  loading="eager"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  onLoad={() => markLoaded(demo.id)}
                  title={`${demo.title} Video Demo`}
                  tabIndex={isOpen && isCurrent ? 0 : -1}
                  className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-100 ${
                    isCurrent
                      ? "opacity-100 z-10 pointer-events-auto"
                      : "opacity-0 z-0 pointer-events-none"
                  }`}
                />
              );
            })}
          </div>

          {/* Instant Demo Switcher Footer */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {demoProjects.map((demo, index) => {
                const selected = demo.id === activeProject.id;
                return (
                  <button
                    key={demo.id}
                    type="button"
                    tabIndex={isOpen ? 0 : -1}
                    onClick={() => setActiveDemoId(demo.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                      selected
                        ? "border-[#8d5b2d] bg-[#d4a373] text-[#221d15]"
                        : "border-[#ccd5ae] bg-[#faedcd]/80 text-[#4d4739] hover:border-[#d4a373] hover:text-[#2a261e]"
                    }`}
                  >
                    <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                    <span>Demo {index + 1}</span>
                  </button>
                );
              })}
            </div>

            {inspectHandler && (
              <button
                type="button"
                tabIndex={isOpen ? 0 : -1}
                onClick={() => {
                  const target = activeProject;
                  closeVideoDemo();
                  inspectHandler(target);
                }}
                className="text-xs font-semibold text-[#8d5b2d] hover:text-[#2a261e] underline underline-offset-2"
              >
                Read full case study
              </button>
            )}
          </div>
        </div>
      </div>
    </VideoDemoContext.Provider>
  );
};
