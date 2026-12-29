import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { VideoDemoProvider } from "@/components/VideoDemoProvider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const ProjectsArchive = lazy(() => import("./pages/ProjectsArchive"));
const SiyaanayCaseStudy = lazy(() => import("./pages/SiyaanayCaseStudy"));
const ProjectCaseStudy = lazy(() => import("./pages/ProjectCaseStudy"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <VideoDemoProvider>
        <BrowserRouter>
          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/projects" element={<ProjectsArchive />} />
              <Route path="/projects/siyaanay" element={<SiyaanayCaseStudy />} />
              <Route path="/projects/:projectId" element={<ProjectCaseStudy />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </VideoDemoProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
