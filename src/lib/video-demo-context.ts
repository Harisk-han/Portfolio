import { createContext, useContext } from "react";
import { Project } from "@/data/projects";

export type VideoDemoContextValue = {
  openVideoDemo: (projectId: string, onInspectDetails?: (project: Project) => void) => void;
  closeVideoDemo: () => void;
  loadedIds: Record<string, boolean>;
};

export const VideoDemoContext = createContext<VideoDemoContextValue | null>(null);

export const useVideoDemo = () => {
  const ctx = useContext(VideoDemoContext);
  if (!ctx) {
    throw new Error("useVideoDemo must be used within a VideoDemoProvider");
  }
  return ctx;
};
