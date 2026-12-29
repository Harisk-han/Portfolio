import {
  Clapperboard,
  Film,
  Image as ImageIcon,
  LucideIcon,
  Music,
  PenTool,
  Scissors,
  Share2,
} from "lucide-react";

export type ProductionStage = {
  step: string;
  id: string;
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  tone: "tea" | "bronze" | "beige";
  tools: string[];
  deliverables: string[];
};

export type SiyaanayCharacter = {
  name: string;
  role: string;
  description: string;
  placeholderPath: string;
};

export type ShowcaseSlot = {
  id: string;
  category: string;
  title: string;
  description: string;
  aspectClass: string;
  imageSrc?: string;
  placeholderLabel: string;
  replaceHint: string;
};

export type VideoEmbedSlot = {
  id: string;
  title: string;
  format: "video" | "short";
  description: string;
  /** Paste a YouTube Video ID (e.g. "dQw4w9WgXcQ") to render the live embedded player */
  youtubeId?: string;
  fallbackUrl: string;
};

export type SocialChannel = {
  name: "YouTube" | "TikTok" | "Instagram" | "Facebook";
  handle: string;
  url: string;
  description: string;
};

export const siyaanayOverview = {
  title: "SIYAANAY",
  subtitle: "End-to-End AI Content Generation & Production",
  logoSrc: "/assets/siyaanay/siyaanay-logo.jpg",
  tagline:
    "Animated comedy talk show featuring Malik and Chaudhary—built around Pakistani village culture, humour, storytelling, and relatable everyday situations.",
  summary:
    "Siyaanay is my AI-powered creative content project demonstrating full-lifecycle production—from initial concept, scriptwriting, and consistent 3D character creation to Google Flow animation, ElevenLabs voice generation, Google AI music production, post-production editing, branding, and multi-platform social publishing.",
  tags: [
    "Google Flow",
    "ElevenLabs",
    "Google AI Music",
    "3D AI Characters",
    "Video Editing",
    "YouTube & Shorts",
    "Social Branding",
  ],
};

export const productionStages: ProductionStage[] = [
  {
    step: "01",
    id: "concept-scriptwriting",
    title: "Concept Development & Scriptwriting",
    shortTitle: "Concept & Scripts",
    icon: PenTool,
    tone: "tea",
    tools: ["Show Direction", "Dialogue Writing", "Storyboarding"],
    deliverables: [
      "Show concepts and creative direction.",
      "Comedy scripts, dialogues and storytelling.",
      "Character personalities and scene planning.",
      "Episode ideas and promotional scripts.",
    ],
  },
  {
    step: "02",
    id: "character-visual-dev",
    title: "AI Character & Visual Development",
    shortTitle: "Characters & Visuals",
    icon: ImageIcon,
    tone: "bronze",
    tools: ["3D Character AI", "Reference Sheets", "Scene Prompts"],
    deliverables: [
      "Consistent 3D animated character creation.",
      "Character reference images and facial consistency.",
      "Environment, background and scene generation.",
      "Thumbnail and promotional artwork design.",
    ],
  },
  {
    step: "03",
    id: "video-animation",
    title: "AI Video & Animation Production",
    shortTitle: "Video & Animation",
    icon: Clapperboard,
    tone: "beige",
    tools: ["Google Flow", "ElevenLabs", "Scene Direction"],
    deliverables: [
      "Google Flow for AI video generation and animation.",
      "Character conversations and scene animation.",
      "Camera angles, expressions and cinematic storytelling.",
      "ElevenLabs for AI voice generation and dialogue production.",
    ],
  },
  {
    step: "04",
    id: "music-audio",
    title: "AI Music & Audio Production",
    shortTitle: "Music & OSTs",
    icon: Music,
    tone: "tea",
    tools: ["Google AI Music", "OST Composition", "Audio Sync"],
    deliverables: [
      "AI-generated original soundtracks (OSTs).",
      "AI background music and sound effects.",
      "Google AI music generation.",
      "Music editing, audio synchronization and final sound production.",
    ],
  },
  {
    step: "05",
    id: "editing-post",
    title: "Video Editing & Post-Production",
    shortTitle: "Editing & Post",
    icon: Scissors,
    tone: "bronze",
    tools: ["Multi-Track Timeline", "SFX Mixing", "Format Mastering"],
    deliverables: [
      "Editing and assembling generated video clips.",
      "Voiceover and music synchronization.",
      "Transitions, sound effects and final polishing.",
      "Exporting content in platform-specific formats.",
    ],
  },
  {
    step: "06",
    id: "branding-social",
    title: "Branding & Social Media Content",
    shortTitle: "Branding & Social",
    icon: Share2,
    tone: "beige",
    tools: ["YouTube Studio", "TikTok", "Instagram & Facebook"],
    deliverables: [
      "YouTube thumbnails and Shorts covers.",
      "Episode titles, descriptions and promotional scripts.",
      "Instagram and Facebook posts.",
      "TikTok and YouTube Shorts content.",
      "Captions, hashtags and publishing creatives.",
    ],
  },
];

export const siyaanayCharacters: SiyaanayCharacter[] = [
  {
    name: "Malik",
    role: "Co-Host · Village Talk Show",
    description:
      "Consistent 3D animated character designed with expressive facial reactions, conversational timing, and distinct ElevenLabs voice personality.",
    placeholderPath: "public/assets/siyaanay/malik-preview.jpg",
  },
  {
    name: "Chaudhary",
    role: "Co-Host · Village Talk Show",
    description:
      "Malik's sharp-witted counterpart, crafted with character reference consistency across scenes, camera angles, and humorous village-culture banter.",
    placeholderPath: "public/assets/siyaanay/chaudhary-preview.jpg",
  },
];

export const showcaseSlots: ShowcaseSlot[] = [
  {
    id: "brand-logo",
    category: "Brand Identity",
    title: "Official Siyaanay Neon Logo & Talk Show Banner",
    description:
      "Primary show artwork featuring Malik & Chaudhary silhouettes with vintage talk-show mic and neon wordmark.",
    aspectClass: "aspect-video",
    imageSrc: "/assets/siyaanay/siyaanay-logo.jpg",
    placeholderLabel: "Official Asset",
    replaceHint: "/assets/siyaanay/siyaanay-logo.jpg",
  },
  {
    id: "animation-sample",
    category: "AI Video & Animation",
    title: "Google Flow Scene & Dialogue Animation Sample",
    description:
      "Placeholder for an exported animated scene still or clip demonstrating camera angles, lip-sync, and ElevenLabs dialogue.",
    aspectClass: "aspect-video",
    placeholderLabel: "Replaceable Asset Slot · Animation Frame",
    replaceHint: "Add scene frame or clip to public/assets/siyaanay/animation-sample.jpg",
  },
  {
    id: "ost-music",
    category: "OST & AI Music Production",
    title: "Original Soundtrack (OST) & Background Score",
    description:
      "Placeholder for Siyaanay's original soundtrack generated with Google AI music tools, synchronized with SFX and voiceover.",
    aspectClass: "aspect-video",
    placeholderLabel: "Replaceable Asset Slot · OST Audio / Cover",
    replaceHint: "Add OST audio file or artwork to public/assets/siyaanay/ost-cover.jpg",
  },
  {
    id: "youtube-thumbnails",
    category: "Thumbnails & Social Creatives",
    title: "YouTube Thumbnails, Shorts Covers & Promo Posts",
    description:
      "Placeholder for published YouTube episode thumbnails, Shorts covers, and cross-platform promotional artwork.",
    aspectClass: "aspect-video",
    placeholderLabel: "Replaceable Asset Slot · Thumbnail Artwork",
    replaceHint: "Add thumbnail collage to public/assets/siyaanay/thumbnail-showcase.jpg",
  },
];

/**
 * To embed actual YouTube episodes or Shorts, set `youtubeId` on any item below
 * (e.g., `youtubeId: "YOUR_VIDEO_ID"`). Leave undefined to show the ready-to-replace slot
 * with a direct link to the official channel.
 */
export const siyaanayVideoSlots: VideoEmbedSlot[] = [
  {
    id: "episode-slot-1",
    title: "Featured Talk Show Episode",
    format: "video",
    description:
      "Full animated talk show episode featuring Malik & Chaudhary—scripted, voiced, animated with Google Flow, and scored with original AI OST.",
    youtubeId: undefined,
    fallbackUrl: "https://www.youtube.com/@siyaanay/videos",
  },
  {
    id: "episode-slot-2",
    title: "Behind-the-Scenes / Episode Highlight",
    format: "video",
    description:
      "Additional full-length episode slot showcasing dialogue timing, multi-angle scene animation, and post-production sound design.",
    youtubeId: undefined,
    fallbackUrl: "https://www.youtube.com/@siyaanay",
  },
];

export const siyaanayShortsSlots: VideoEmbedSlot[] = [
  {
    id: "short-slot-1",
    title: "Selected YouTube Short #1",
    format: "short",
    description: "Vertical 9:16 comedy clip cut for YouTube Shorts, TikTok, and Reels.",
    youtubeId: undefined,
    fallbackUrl: "https://www.youtube.com/@siyaanay/shorts",
  },
  {
    id: "short-slot-2",
    title: "Selected YouTube Short #2",
    format: "short",
    description: "Punchy dialogue moment tailored with captions and promotional hooks.",
    youtubeId: undefined,
    fallbackUrl: "https://www.youtube.com/@siyaanay/shorts",
  },
  {
    id: "short-slot-3",
    title: "Selected YouTube Short #3",
    format: "short",
    description: "Village-culture comedy highlight formatted for short-form discovery.",
    youtubeId: undefined,
    fallbackUrl: "https://www.youtube.com/@siyaanay/shorts",
  },
];

export const siyaanaySocials: SocialChannel[] = [
  {
    name: "YouTube",
    handle: "@siyaanay",
    url: "https://www.youtube.com/@siyaanay",
    description: "Full animated episodes, original OSTs & YouTube Shorts",
  },
  {
    name: "TikTok",
    handle: "@siyaanay",
    url: "https://www.tiktok.com/@siyaanay",
    description: "Short-form comedy clips & character banter",
  },
  {
    name: "Instagram",
    handle: "@siyaanay",
    url: "https://www.instagram.com/siyaanay/",
    description: "Reels, character promos & show announcements",
  },
  {
    name: "Facebook",
    handle: "Siyaanay Official",
    url: "https://www.facebook.com/share/1CR4jABj92/",
    description: "Community posts, video shares & audience engagement",
  },
];

export const productionOutcomes = [
  {
    label: "Format",
    value: "Animated Talk Show",
    detail: "Malik & Chaudhary episodes + vertical Shorts/Reels",
  },
  {
    label: "Production Pipeline",
    value: "6 End-to-End Stages",
    detail: "Concept, 3D visuals, Google Flow, ElevenLabs, AI OST & social publishing",
  },
  {
    label: "Distribution",
    value: "4 Social Channels",
    detail: "Published across YouTube, TikTok, Instagram & Facebook",
  },
  {
    label: "Creative Scope",
    value: "Full Lifecycle Owned",
    detail: "Scriptwriting, AI animation, sound design, editing & branding",
  },
];

export const SiyaanayIcon = Film;
