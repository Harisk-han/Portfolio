import Navigation from "@/components/Navigation";
import AmbientCanvas2D from "@/components/AmbientCanvas2D";
import { Reveal2D, ScrollProgress2D } from "@/components/Reveal2D";
import { Button } from "@/components/ui/button";
import {
  productionOutcomes,
  productionStages,
  showcaseSlots,
  siyaanayCharacters,
  siyaanayOverview,
  siyaanayShortsSlots,
  siyaanaySocials,
  siyaanayVideoSlots,
  SocialChannel,
} from "@/data/siyaanay";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Film,
  Image as ImageIcon,
  Layers3,
  Play,
  Sparkles,
  Tv,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const stageTone = {
  tea: "bg-[#ccd5ae] text-[#2a261e] border-[#b7c391]",
  bronze: "bg-[#d4a373]/30 text-[#7d5027] border-[#d4a373]",
  beige: "bg-[#e9edc9] text-[#4d4739] border-[#ccd5ae]",
};

const SocialPlatformIcon = ({ name }: { name: SocialChannel["name"] }) => {
  switch (name) {
    case "YouTube":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
          <path d="M23.5 6.2a3.01 3.01 0 0 0-2.12-2.13C19.5 3.56 12 3.56 12 3.56s-7.5 0-9.38.51A3.01 3.01 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3.01 3.01 0 0 0 2.12 2.13c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.01 3.01 0 0 0 2.12-2.13A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.24 3.6-6.24 3.6Z" />
        </svg>
      );
    case "TikTok":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07Z" />
        </svg>
      );
    case "Instagram":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
          <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5Zm9.5 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
        </svg>
      );
    case "Facebook":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
          <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
        </svg>
      );
  }
};

const SiyaanayCaseStudy = () => {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [videoTab, setVideoTab] = useState<"episodes" | "shorts">("episodes");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  const activeStage = productionStages[activeStageIndex];
  const ActiveStageIcon = activeStage.icon;

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="relative min-h-screen bg-[#fefae0] text-[#2a261e]">
      <ScrollProgress2D />
      <AmbientCanvas2D />

      <div className="relative z-10">
        <Navigation />

        {/* 1. Hero & Project Introduction */}
        <section className="pt-28 pb-16 sm:pb-20">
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
                    <Link to="/projects">All Projects</Link>
                  </Button>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#b7c391] bg-[#e9edc9] px-3 py-1 text-xs font-semibold text-[#5e6840]">
                  <Clapperboard className="h-3.5 w-3.5 text-[#8d5b2d]" aria-hidden="true" />
                  Featured Creative AI Production
                </span>
              </div>

              <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center rounded-2xl border border-[#ccd5ae] bg-[#faedcd]/90 p-6 sm:p-8 lg:p-10 shadow-sm">
                {/* Left Overview */}
                <div>
                  <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#8d5b2d]">
                    <Sparkles className="h-3.5 w-3.5 text-[#9e6c3c]" aria-hidden="true" />
                    <span>{siyaanayOverview.subtitle}</span>
                  </p>

                  <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#2a261e] mb-4">
                    {siyaanayOverview.title}
                  </h1>

                  <p className="text-base sm:text-lg font-medium text-[#2a261e] leading-relaxed mb-4">
                    {siyaanayOverview.tagline}
                  </p>

                  <p className="text-sm sm:text-base text-[#4d4739] leading-relaxed mb-6">
                    {siyaanayOverview.summary}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-7">
                    {siyaanayOverview.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-[#ccd5ae] bg-[#fefae0] px-2.5 py-1 font-mono text-xs font-medium text-[#4d4739]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Button
                      type="button"
                      onClick={() => scrollToSection("siyaanay-workflow")}
                      className="h-10 rounded-xl bg-[#d4a373] px-4 text-sm font-semibold text-[#221d15] hover:bg-[#c6915f]"
                    >
                      Explore AI Workflow
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => scrollToSection("watch-siyaanay")}
                      className="h-10 rounded-xl border-[#ccd5ae] bg-[#fefae0] px-4 text-sm font-semibold text-[#2a261e] hover:bg-[#e9edc9]"
                    >
                      <Play className="mr-1.5 h-3.5 w-3.5 text-[#8d5b2d] fill-current" aria-hidden="true" />
                      Watch in Action
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => scrollToSection("explore-siyaanay")}
                      className="h-10 rounded-xl px-3.5 text-sm font-semibold text-[#5e6840] hover:bg-[#e9edc9] hover:text-[#2a261e]"
                    >
                      Social Channels
                    </Button>
                  </div>
                </div>

                {/* Right: Official Siyaanay Logo & Production Scope */}
                <div className="space-y-4">
                  <div className="overflow-hidden rounded-2xl border border-[#d8caa8] bg-[#1a1816] shadow-md">
                    <img
                      src={siyaanayOverview.logoSrc}
                      alt="Siyaanay official neon logo featuring Malik and Chaudhary"
                      className="w-full aspect-video object-cover"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {productionOutcomes.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-xl border border-[#ccd5ae] bg-[#fefae0]/95 p-3.5 shadow-xs"
                      >
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#8d5b2d]">
                          {item.label}
                        </p>
                        <p className="mt-1 font-display text-sm sm:text-base font-bold text-[#2a261e]">
                          {item.value}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-snug text-[#706856]">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Interactive 6-Stage AI Production Workflow */}
        <section
          id="siyaanay-workflow"
          className="border-y border-[#ccd5ae] bg-[#e9edc9]/75 py-16 sm:py-20"
        >
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-6xl">
              <Reveal2D className="mb-10 max-w-3xl">
                <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#8d5b2d]">
                  <Layers3 className="h-3.5 w-3.5 text-[#9e6c3c]" aria-hidden="true" />
                  <span>Complete AI Production Workflow</span>
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#2a261e]">
                  End-to-end 6-stage creative pipeline
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#4d4739] leading-relaxed">
                  Select any stage below to inspect how concept writing, 3D character consistency,
                  Google Flow animation, ElevenLabs voices, Google AI music, editing, and social
                  distribution fit together.
                </p>
              </Reveal2D>

              {/* Stage Selector Stepper */}
              <div
                className="mb-6 grid gap-2.5 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6"
                role="tablist"
                aria-label="Siyaanay 6-stage production pipeline"
              >
                {productionStages.map((stage, idx) => {
                  const isActive = idx === activeStageIndex;
                  const StageIcon = stage.icon;
                  return (
                    <button
                      key={stage.id}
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
                      <div className="mb-2 flex w-full items-center justify-between">
                        <span className="font-mono text-[11px] font-bold text-[#8d5b2d]">
                          STAGE {stage.step}
                        </span>
                        <StageIcon
                          className={`h-4 w-4 ${isActive ? "text-[#8d5b2d]" : "text-[#5e6840]"}`}
                          aria-hidden="true"
                        />
                      </div>
                      <span className="font-display text-xs sm:text-sm font-bold text-[#2a261e] leading-snug">
                        {stage.shortTitle}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Stage Detail Panel */}
              <div className="rounded-2xl border border-[#ccd5ae] bg-[#fefae0]/95 p-6 sm:p-8 shadow-sm">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                  <div className="max-w-2xl">
                    <div className="mb-4 flex items-center gap-3.5">
                      <div
                        className={`flex h-12 w-12 flex-none items-center justify-center rounded-xl border ${
                          stageTone[activeStage.tone]
                        }`}
                      >
                        <ActiveStageIcon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-mono text-xs font-semibold text-[#8d5b2d]">
                          Stage {activeStage.step} of 06
                        </p>
                        <h3 className="font-display text-2xl font-bold text-[#2a261e]">
                          {activeStage.title}
                        </h3>
                      </div>
                    </div>

                    <ul className="space-y-3 mt-5">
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

                  {/* Right Side: Tools & Stage Controls */}
                  <div className="flex flex-col justify-between gap-5 rounded-xl border border-[#d8caa8] bg-[#faedcd]/85 p-5 lg:w-80 shrink-0">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#8d5b2d] mb-3">
                        Stage Focus &amp; Stack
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
                        disabled={activeStageIndex === productionStages.length - 1}
                        onClick={() =>
                          setActiveStageIndex((i) =>
                            Math.min(productionStages.length - 1, i + 1)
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

        {/* 3. Characters & Production Showcase */}
        <section className="py-16 sm:py-20">
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-6xl">
              <Reveal2D className="mb-10 max-w-3xl">
                <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#8d5b2d]">
                  <Users className="h-3.5 w-3.5 text-[#9e6c3c]" aria-hidden="true" />
                  <span>Project Showcase</span>
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#2a261e]">
                  Characters, visuals &amp; production assets
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#4d4739] leading-relaxed">
                  Featuring the official Siyaanay logo alongside clearly labeled asset slots for
                  Malik and Chaudhary character renders, animation clips, OSTs, and thumbnails.
                </p>
              </Reveal2D>

              {/* Malik & Chaudhary Character Previews */}
              <div className="mb-8 grid gap-6 md:grid-cols-2">
                {siyaanayCharacters.map((char, idx) => (
                  <Reveal2D key={char.name} delayMs={idx * 70}>
                    <div className="flex flex-col sm:flex-row gap-5 rounded-2xl border border-[#ccd5ae] bg-[#faedcd]/90 p-5 sm:p-6 shadow-sm">
                      <div className="flex aspect-square sm:w-36 flex-none flex-col items-center justify-center rounded-xl border border-dashed border-[#8d5b2d]/55 bg-[#fefae0]/90 p-3 text-center">
                        <ImageIcon className="h-7 w-7 text-[#8d5b2d] mb-2" aria-hidden="true" />
                        <span className="font-display text-xs font-bold text-[#2a261e]">
                          {char.name} Preview
                        </span>
                        <span className="mt-1 font-mono text-[10px] text-[#706856] break-all">
                          {char.placeholderPath}
                        </span>
                      </div>

                      <div className="flex flex-col justify-center">
                        <p className="font-mono text-[11px] font-semibold text-[#8d5b2d]">
                          {char.role}
                        </p>
                        <h3 className="mt-0.5 font-display text-2xl font-bold text-[#2a261e]">
                          {char.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#4d4739]">
                          {char.description}
                        </p>
                      </div>
                    </div>
                  </Reveal2D>
                ))}
              </div>

              {/* Visual Showcase Grid */}
              <div className="grid gap-6 md:grid-cols-2">
                {showcaseSlots.map((slot, idx) => (
                  <Reveal2D key={slot.id} delayMs={idx * 60}>
                    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#ccd5ae] bg-[#fefae0]/95 shadow-sm">
                      {slot.imageSrc ? (
                        <div className={`${slot.aspectClass} w-full overflow-hidden bg-[#1a1816]`}>
                          <img
                            src={slot.imageSrc}
                            alt={slot.title}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      ) : (
                        <div
                          className={`${slot.aspectClass} flex w-full flex-col items-center justify-center border-b border-dashed border-[#d8caa8] bg-[#faedcd]/65 p-6 text-center`}
                        >
                          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-[#ccd5ae] bg-[#fefae0] text-[#8d5b2d]">
                            <Film className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <p className="font-display text-sm font-bold text-[#2a261e]">
                            {slot.placeholderLabel}
                          </p>
                          <p className="mt-1 font-mono text-[11px] text-[#706856] max-w-sm">
                            {slot.replaceHint}
                          </p>
                        </div>
                      )}

                      <div className="p-5 sm:p-6">
                        <p className="text-xs font-semibold text-[#8d5b2d] mb-1">
                          {slot.category}
                        </p>
                        <h3 className="font-display text-lg font-bold text-[#2a261e] mb-1.5">
                          {slot.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#4d4739]">
                          {slot.description}
                        </p>
                      </div>
                    </article>
                  </Reveal2D>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Watch Siyaanay in Action */}
        <section
          id="watch-siyaanay"
          className="border-y border-[#ccd5ae] bg-[#e9edc9]/75 py-16 sm:py-20"
        >
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-6xl">
              <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-2xl">
                  <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#8d5b2d]">
                    <Tv className="h-3.5 w-3.5 text-[#9e6c3c]" aria-hidden="true" />
                    <span>Watch Siyaanay in Action</span>
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#2a261e]">
                    YouTube episodes &amp; selected Shorts
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-[#4d4739]">
                    Dedicated video and Shorts slots ready for YouTube embeds, with direct links to
                    the live Siyaanay channel.
                  </p>
                </div>

                {/* Format Switcher */}
                <div
                  className="inline-flex items-center gap-1 rounded-xl border border-[#ccd5ae] bg-[#faedcd]/90 p-1 shrink-0"
                  role="tablist"
                  aria-label="Siyaanay video format switcher"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={videoTab === "episodes"}
                    onClick={() => setVideoTab("episodes")}
                    className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
                      videoTab === "episodes"
                        ? "bg-[#d4a373] text-[#221d15] shadow-sm"
                        : "text-[#4d4739] hover:text-[#2a261e]"
                    }`}
                  >
                    YouTube Episodes ({siyaanayVideoSlots.length})
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={videoTab === "shorts"}
                    onClick={() => setVideoTab("shorts")}
                    className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
                      videoTab === "shorts"
                        ? "bg-[#d4a373] text-[#221d15] shadow-sm"
                        : "text-[#4d4739] hover:text-[#2a261e]"
                    }`}
                  >
                    Selected Shorts ({siyaanayShortsSlots.length})
                  </button>
                </div>
              </div>

              {videoTab === "episodes" ? (
                <div className="grid gap-6 md:grid-cols-2">
                  {siyaanayVideoSlots.map((slot) => (
                    <div
                      key={slot.id}
                      className="flex flex-col overflow-hidden rounded-2xl border border-[#ccd5ae] bg-[#fefae0]/95 shadow-sm"
                    >
                      {slot.youtubeId ? (
                        <div className="relative aspect-video w-full bg-[#1a1816]">
                          <iframe
                            src={`https://www.youtube.com/embed/${slot.youtubeId}`}
                            title={slot.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="absolute inset-0 h-full w-full border-0"
                          />
                        </div>
                      ) : (
                        <div className="flex aspect-video w-full flex-col items-center justify-center border-b border-dashed border-[#d8caa8] bg-[#faedcd]/70 p-6 text-center">
                          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#d4a373] text-[#221d15]">
                            <Play className="h-5 w-5 fill-current" aria-hidden="true" />
                          </div>
                          <p className="font-display text-base font-bold text-[#2a261e]">
                            YouTube Episode Embed Slot
                          </p>
                          <p className="mt-1 font-mono text-[11px] text-[#706856] max-w-xs">
                            Set `youtubeId` in src/data/siyaanay.ts to embed this video inline
                          </p>
                          <Button
                            asChild
                            size="sm"
                            className="mt-4 h-9 rounded-xl bg-[#d4a373] px-4 text-xs font-semibold text-[#221d15] hover:bg-[#c6915f]"
                          >
                            <a href={slot.fallbackUrl} target="_blank" rel="noopener noreferrer">
                              Watch on YouTube (@siyaanay)
                              <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          </Button>
                        </div>
                      )}
                      <div className="p-5">
                        <h3 className="font-display text-lg font-bold text-[#2a261e]">
                          {slot.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-[#4d4739] leading-relaxed">
                          {slot.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {siyaanayShortsSlots.map((slot) => (
                    <div
                      key={slot.id}
                      className="flex flex-col overflow-hidden rounded-2xl border border-[#ccd5ae] bg-[#fefae0]/95 shadow-sm"
                    >
                      {slot.youtubeId ? (
                        <div className="relative aspect-[9/16] max-h-[460px] w-full bg-[#1a1816]">
                          <iframe
                            src={`https://www.youtube.com/embed/${slot.youtubeId}`}
                            title={slot.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="absolute inset-0 h-full w-full border-0"
                          />
                        </div>
                      ) : (
                        <div className="flex aspect-[9/14] w-full flex-col items-center justify-center border-b border-dashed border-[#d8caa8] bg-[#faedcd]/70 p-6 text-center">
                          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#d4a373] text-[#221d15]">
                            <Play className="h-5 w-5 fill-current" aria-hidden="true" />
                          </div>
                          <p className="font-display text-base font-bold text-[#2a261e]">
                            YouTube Shorts Embed Slot
                          </p>
                          <p className="mt-1 font-mono text-[11px] text-[#706856]">
                            Set `youtubeId` in src/data/siyaanay.ts
                          </p>
                          <Button
                            asChild
                            size="sm"
                            className="mt-4 h-9 rounded-xl bg-[#d4a373] px-4 text-xs font-semibold text-[#221d15] hover:bg-[#c6915f]"
                          >
                            <a href={slot.fallbackUrl} target="_blank" rel="noopener noreferrer">
                              Open Shorts on YouTube
                              <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          </Button>
                        </div>
                      )}
                      <div className="p-5">
                        <h3 className="font-display text-base font-bold text-[#2a261e]">
                          {slot.title}
                        </h3>
                        <p className="mt-1 text-xs text-[#4d4739] leading-relaxed">
                          {slot.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 5. Explore Siyaanay Official Social Media Links */}
        <section id="explore-siyaanay" className="py-16 sm:py-20">
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-6xl">
              <Reveal2D className="mb-8 text-center max-w-2xl mx-auto">
                <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#8d5b2d]">
                  <Sparkles className="h-3.5 w-3.5 text-[#9e6c3c]" aria-hidden="true" />
                  <span>Explore Siyaanay</span>
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#2a261e]">
                  Official social channels
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#4d4739]">
                  Follow Malik and Chaudhary across YouTube, TikTok, Instagram, and Facebook for
                  full episodes, Shorts, and creative updates.
                </p>
              </Reveal2D>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {siyaanaySocials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col rounded-2xl border border-[#ccd5ae] bg-[#faedcd]/90 p-5 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#d4a373] hover:bg-[#faedcd]"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#b7c391] bg-[#ccd5ae] text-[#2a261e] transition-transform duration-200 group-hover:scale-105">
                        <SocialPlatformIcon name={social.name} />
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#706856] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#8d5b2d]"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="font-display text-lg font-bold text-[#2a261e] group-hover:text-[#8d5b2d] transition-colors">
                      {social.name}
                    </h3>
                    <p className="font-mono text-xs font-medium text-[#5e6840] mt-0.5">
                      {social.handle}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#4d4739]">
                      {social.description}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default SiyaanayCaseStudy;
