import { Button } from "@/components/ui/button";
import HeroBackdrop from "@/components/HeroBackdrop";
import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";

const marqueeItems = [
  "AI & Automation Engineering",
  "Agentic Workflows",
  "RAG Knowledge Systems",
  "CRM & API Integrations",
  "Conversational Bots",
  "Computer Vision",
];

const Hero = () => {

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-transparent pt-24">
      {/* Layered 2D Organic & Architectural Hero Background */}
      <HeroBackdrop />

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex items-center w-full max-w-6xl mx-auto px-6 py-12 lg:py-16">
        <div className="w-full max-w-2xl">
          <div className="flex flex-col items-start">
            <p className="animate-fade-in mb-5 text-sm font-medium text-[#6c754d] tracking-wide">
              Rawalpindi · Available for AI &amp; Automation roles
            </p>

            <h1 className="animate-fade-in font-display text-5xl sm:text-6xl lg:text-[4rem] font-bold text-[#2a261e] tracking-tight leading-[1.06] mb-4 [text-wrap:balance]">
              Haris Nasir{" "}
              <span className="text-[#9e6c3c]">Khan</span>
            </h1>

            <p
              className="animate-fade-in text-lg sm:text-xl lg:text-2xl text-[#4d4739] font-normal tracking-tight"
              style={{ animationDelay: "100ms" }}
            >
              AI &amp; Automation Engineer{" "}
              <span className="mx-1.5 text-[#b3a588]" aria-hidden="true">
                ·
              </span>
              <span className="text-[#8d5b2d] font-semibold">AI Specialist</span>
            </p>

            {/* Summary Card */}
            <div
              className="animate-fade-in max-w-xl mt-7 rounded-2xl border border-[#ccd5ae] bg-[#faedcd]/95 backdrop-blur-sm p-6 shadow-sm"
              style={{ animationDelay: "180ms" }}
            >
              <p className="text-base sm:text-[1.05rem] text-[#4d4739] leading-relaxed">
                Designing and deploying production AI solutions powered by{" "}
                <span className="text-[#2a261e] font-semibold">agentic systems</span>,{" "}
                <span className="text-[#5e6840] font-semibold">RAG pipelines</span>,{" "}
                <span className="text-[#8d5b2d] font-semibold">CRM &amp; workflow automation</span>, and{" "}
                <span className="text-[#2a261e] font-semibold">computer vision</span>.
              </p>
            </div>

            {/* Action Buttons */}
            <div
              className="flex flex-wrap items-center gap-3 mt-8 animate-fade-in"
              style={{ animationDelay: "260ms" }}
            >
              <Button
                onClick={scrollToContact}
                size="lg"
                className="h-11 rounded-xl bg-[#d4a373] text-[#221d15] hover:bg-[#c6915f] font-semibold px-5 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 shadow-sm"
              >
                <Mail className="w-4 h-4 mr-2" />
                Get in Touch
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-11 rounded-xl border-[#ccd5ae] bg-[#e9edc9]/90 text-[#2a261e] hover:bg-[#ccd5ae] hover:text-[#2a261e] font-medium px-5 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <a
                  href="/assets/aistudio/CV_Haris_Khan_Updated_e861367f.pdf"
                  download="Haris_Nasir_Khan_CV.pdf"
                >
                  <Download className="w-4 h-4 mr-2 text-[#8d5b2d]" />
                  Download CV
                </a>
              </Button>

              <Button
                asChild
                variant="ghost"
                size="lg"
                className="h-11 rounded-xl text-[#4d4739] hover:text-[#2a261e] hover:bg-[#e9edc9] transition-colors px-3.5 whitespace-nowrap shrink-0"
              >
                <a
                  href="https://github.com/Harisk-han"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="w-4 h-4 mr-2" />
                  GitHub
                </a>
              </Button>

              <Button
                asChild
                variant="ghost"
                size="lg"
                className="h-11 rounded-xl text-[#4d4739] hover:text-[#2a261e] hover:bg-[#e9edc9] transition-colors px-3.5 whitespace-nowrap shrink-0"
              >
                <a
                  href="https://www.linkedin.com/in/hariskhan164"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="w-4 h-4 mr-2" />
                  LinkedIn
                </a>
              </Button>
            </div>

            {/* Scroll Cue */}
            <div className="animate-fade-in mt-10" style={{ animationDelay: "340ms" }}>
              <button
                onClick={scrollToProjects}
                className="group inline-flex items-center gap-2.5 text-sm font-medium text-[#706856] hover:text-[#8d5b2d] transition-colors duration-200"
              >
                <span>View selected work</span>
                <ArrowDown className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-1" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle 2D Marquee Section Divider */}
      <div className="relative z-10 border-y border-[#ccd5ae] bg-[#e9edc9]/75 py-3 overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-8 text-xs font-medium tracking-wide text-[#4d4739] whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
              <span>{item}</span>
              <span aria-hidden="true" className="text-[#9e6c3c]">
                ·
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;