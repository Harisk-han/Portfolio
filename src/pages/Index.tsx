import { lazy, Suspense, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import AmbientCanvas2D from "@/components/AmbientCanvas2D";
import { ScrollProgress2D } from "@/components/Reveal2D";

// Lazy-load heavy below-the-fold sections to avoid white-screen on initial paint
const Projects = lazy(() => import("@/components/Projects"));
const About = lazy(() => import("@/components/About"));
const Experience = lazy(() => import("@/components/Experience"));
const Contact = lazy(() => import("@/components/Contact"));
const AIAssistant = lazy(() => import("@/components/AIAssistant"));

const SectionSkeleton = () => (
  <div className="w-full py-24 flex items-center justify-center">
    <div className="w-8 h-8 rounded-full border-2 border-[#ccd5ae] border-t-[#d4a373] animate-spin" />
  </div>
);

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace("#", "");
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [location.hash]);

  return (
    <main className="relative min-h-screen bg-[#fefae0] text-[#2a261e]">
      <ScrollProgress2D />
      <AmbientCanvas2D />
      <div className="relative z-10">
        <Navigation />
        <Suspense fallback={null}>
          <AIAssistant />
        </Suspense>
        <section id="hero">
          <Hero />
        </section>
        <Suspense fallback={<SectionSkeleton />}>
          <section id="projects">
            <Projects />
          </section>
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <section id="about">
            <About />
          </section>
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <section id="experience">
            <Experience />
          </section>
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <section id="contact">
            <Contact />
          </section>
        </Suspense>
      </div>
    </main>
  );
};

export default Index;
