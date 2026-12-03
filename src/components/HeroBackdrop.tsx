const HeroBackdrop = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
    >
      {/* 1. Precision engineering coordinate grid */}
      <div
        className="absolute inset-0 opacity-80"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(204, 213, 174, 0.55) 1px, transparent 1px), linear-gradient(to bottom, rgba(204, 213, 174, 0.55) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 88% 82% at 50% 48%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 88% 82% at 50% 48%, black 35%, transparent 100%)",
        }}
      />

      {/* 2. Soft warm ambient washes in Tea Green, Papaya Whip, and Light Bronze */}
      <div className="absolute -top-24 -right-16 h-[540px] w-[540px] rounded-full bg-[#ccd5ae]/60 blur-2xl animate-float-2d-slow" />
      <div className="absolute top-1/3 -left-24 h-[460px] w-[460px] rounded-full bg-[#faedcd]/90 blur-2xl animate-float-2d" />
      <div className="absolute bottom-10 right-1/3 h-[380px] w-[380px] rounded-full bg-[#d4a373]/28 blur-2xl animate-float-2d-slow" />

      {/* 3. Prominent 2D AI & Automation Architecture SVG Composition */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="aiPipelineStroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#d4a373" stopOpacity="0.25" />
            <stop offset="35%" stopColor="#b58250" stopOpacity="0.78" />
            <stop offset="70%" stopColor="#7f8c54" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#d4a373" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="circuitPanel" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#faedcd" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#e9edc9" stopOpacity="0.75" />
          </linearGradient>
        </defs>

        {/* A. TOP-LEFT: Rotating Precision Automation Gear & Circuit Bus */}
        <g className="animate-orbit-slow" style={{ transformOrigin: "128px 132px" }}>
          <circle
            cx="128"
            cy="132"
            r="96"
            fill="#e9edc9"
            fillOpacity="0.65"
            stroke="#ccd5ae"
            strokeWidth="2"
          />
          {/* Gear teeth ring */}
          <circle
            cx="128"
            cy="132"
            r="84"
            fill="none"
            stroke="#b58250"
            strokeOpacity="0.6"
            strokeWidth="10"
            strokeDasharray="10 12"
          />
          <circle
            cx="128"
            cy="132"
            r="56"
            fill="#faedcd"
            fillOpacity="0.85"
            stroke="#8d5b2d"
            strokeOpacity="0.55"
            strokeWidth="1.8"
          />
          <circle
            cx="128"
            cy="132"
            r="24"
            fill="#ccd5ae"
            stroke="#8d5b2d"
            strokeOpacity="0.65"
            strokeWidth="2"
          />
          <circle cx="128" cy="132" r="7" fill="#d4a373" />
        </g>

        {/* Secondary meshing micro-gear */}
        <g className="animate-orbit-reverse" style={{ transformOrigin: "242px 210px" }}>
          <circle
            cx="242"
            cy="210"
            r="40"
            fill="#faedcd"
            fillOpacity="0.82"
            stroke="#ccd5ae"
            strokeWidth="1.6"
          />
          <circle
            cx="242"
            cy="210"
            r="32"
            fill="none"
            stroke="#d4a373"
            strokeOpacity="0.7"
            strokeWidth="7"
            strokeDasharray="6 8"
          />
          <circle cx="242" cy="210" r="11" fill="#ccd5ae" stroke="#8d5b2d" strokeWidth="1.5" />
        </g>

        {/* B. UPPER-RIGHT: Prominent Multi-Layer Neural Network Graph + Active Signal Packets */}
        <g>
          {/* Backdrop circuit plate */}
          <rect
            x="925"
            y="48"
            width="455"
            height="325"
            rx="28"
            fill="url(#circuitPanel)"
            stroke="#ccd5ae"
            strokeWidth="2"
          />
          {/* Corner CV / bounding reticles */}
          <path d="M945,82 L945,66 L961,66" fill="none" stroke="#8d5b2d" strokeOpacity="0.6" strokeWidth="2" />
          <path d="M1344,66 L1360,66 L1360,82" fill="none" stroke="#8d5b2d" strokeOpacity="0.6" strokeWidth="2" />
          <path d="M945,339 L945,355 L961,355" fill="none" stroke="#8d5b2d" strokeOpacity="0.6" strokeWidth="2" />
          <path d="M1344,355 L1360,355 L1360,339" fill="none" stroke="#8d5b2d" strokeOpacity="0.6" strokeWidth="2" />

          {/* Synaptic edges: Input Layer (x=1000) -> Hidden 1 (x=1115) -> Hidden 2 (x=1230) -> Output (x=1325) */}
          {/* Input to Hidden 1 */}
          <path d="M1000,130 L1115,108" stroke="#b58250" strokeOpacity="0.45" strokeWidth="1.6" />
          <path d="M1000,130 L1115,180" stroke="#7f8c54" strokeOpacity="0.45" strokeWidth="1.6" />
          <path d="M1000,130 L1115,252" stroke="#b58250" strokeOpacity="0.35" strokeWidth="1.4" />
          <path d="M1000,210 L1115,108" stroke="#7f8c54" strokeOpacity="0.4" strokeWidth="1.5" />
          <path d="M1000,210 L1115,180" stroke="#b58250" strokeOpacity="0.55" strokeWidth="1.8" />
          <path d="M1000,210 L1115,252" stroke="#7f8c54" strokeOpacity="0.45" strokeWidth="1.5" />
          <path d="M1000,290 L1115,180" stroke="#b58250" strokeOpacity="0.42" strokeWidth="1.5" />
          <path d="M1000,290 L1115,252" stroke="#7f8c54" strokeOpacity="0.52" strokeWidth="1.6" />
          <path d="M1000,290 L1115,318" stroke="#b58250" strokeOpacity="0.45" strokeWidth="1.6" />

          {/* Hidden 1 to Hidden 2 */}
          <path d="M1115,108 L1230,145" stroke="#b58250" strokeOpacity="0.55" strokeWidth="1.8" />
          <path d="M1115,108 L1230,225" stroke="#7f8c54" strokeOpacity="0.4" strokeWidth="1.4" />
          <path d="M1115,180 L1230,145" stroke="#7f8c54" strokeOpacity="0.55" strokeWidth="1.8" />
          <path d="M1115,180 L1230,225" stroke="#b58250" strokeOpacity="0.6" strokeWidth="2" />
          <path d="M1115,252 L1230,225" stroke="#7f8c54" strokeOpacity="0.5" strokeWidth="1.6" />
          <path d="M1115,252 L1230,295" stroke="#b58250" strokeOpacity="0.48" strokeWidth="1.6" />
          <path d="M1115,318 L1230,295" stroke="#7f8c54" strokeOpacity="0.5" strokeWidth="1.6" />

          {/* Hidden 2 to Output */}
          <path d="M1230,145 L1325,175" stroke="#b58250" strokeOpacity="0.62" strokeWidth="1.9" />
          <path d="M1230,225 L1325,175" stroke="#7f8c54" strokeOpacity="0.55" strokeWidth="1.7" />
          <path d="M1230,225 L1325,255" stroke="#b58250" strokeOpacity="0.62" strokeWidth="1.9" />
          <path d="M1230,295 L1325,255" stroke="#7f8c54" strokeOpacity="0.55" strokeWidth="1.7" />

          {/* Animated active signal path overlay */}
          <path
            d="M1000,210 L1115,180 L1230,225 L1325,175"
            fill="none"
            stroke="#8d5b2d"
            strokeWidth="2.4"
            strokeDasharray="10 14"
            className="animate-signal-flow"
          />
          <path
            d="M1000,130 L1115,108 L1230,145 L1325,255"
            fill="none"
            stroke="#6c754d"
            strokeWidth="2"
            strokeDasharray="8 16"
            className="animate-signal-flow"
          />

          {/* Neural Nodes */}
          {[
            { cx: 1000, cy: 130, fill: "#ccd5ae" },
            { cx: 1000, cy: 210, fill: "#d4a373" },
            { cx: 1000, cy: 290, fill: "#ccd5ae" },
            { cx: 1115, cy: 108, fill: "#faedcd" },
            { cx: 1115, cy: 180, fill: "#d4a373" },
            { cx: 1115, cy: 252, fill: "#ccd5ae" },
            { cx: 1115, cy: 318, fill: "#faedcd" },
            { cx: 1230, cy: 145, fill: "#ccd5ae" },
            { cx: 1230, cy: 225, fill: "#d4a373" },
            { cx: 1230, cy: 295, fill: "#faedcd" },
            { cx: 1325, cy: 175, fill: "#d4a373" },
            { cx: 1325, cy: 255, fill: "#ccd5ae" },
          ].map((node, i) => (
            <g key={i}>
              <circle
                cx={node.cx}
                cy={node.cy}
                r="11"
                fill={node.fill}
                stroke="#8d5b2d"
                strokeOpacity="0.65"
                strokeWidth="2"
              />
              <circle cx={node.cx} cy={node.cy} r="3.5" fill="#2a261e" fillOpacity="0.65" />
            </g>
          ))}
        </g>

        {/* C. SWEEPING WORKFLOW AUTOMATION PIPELINE (n8n / LangGraph DAG across mid-canvas) */}
        <g>
          {/* Main pipeline Bezier connectors */}
          <path
            d="M-40,565 C150,565 190,460 365,460 C540,460 600,595 795,595 C990,595 1040,465 1235,465 L1480,465"
            fill="none"
            stroke="url(#aiPipelineStroke)"
            strokeWidth="3.2"
          />
          <path
            d="M-40,565 C150,565 190,460 365,460 C540,460 600,595 795,595 C990,595 1040,465 1235,465 L1480,465"
            fill="none"
            stroke="#8d5b2d"
            strokeOpacity="0.7"
            strokeWidth="2.4"
            strokeDasharray="12 18"
            className="animate-signal-flow"
          />

          {/* Secondary branching webhook path */}
          <path
            d="M365,460 C475,460 515,345 660,345 C815,345 865,465 1030,465"
            fill="none"
            stroke="#ccd5ae"
            strokeWidth="2.5"
          />
          <path
            d="M365,460 C475,460 515,345 660,345 C815,345 865,465 1030,465"
            fill="none"
            stroke="#6c754d"
            strokeOpacity="0.7"
            strokeWidth="2"
            strokeDasharray="8 14"
            className="animate-signal-flow"
          />

          {/* Workflow Node Block 1: Trigger / Webhook */}
          <g className="animate-float-2d" style={{ transformOrigin: "365px 460px" }}>
            <rect
              x="323"
              y="428"
              width="84"
              height="64"
              rx="16"
              fill="#faedcd"
              stroke="#d4a373"
              strokeWidth="2.2"
            />
            {/* Port sockets */}
            <circle cx="323" cy="460" r="5.5" fill="#ccd5ae" stroke="#8d5b2d" strokeWidth="1.6" />
            <circle cx="407" cy="460" r="5.5" fill="#d4a373" stroke="#8d5b2d" strokeWidth="1.6" />
            {/* Lightning / Trigger vector symbol */}
            <path
              d="M369,444 L356,462 L366,462 L361,476 L375,457 L365,457 Z"
              fill="#8d5b2d"
              fillOpacity="0.78"
            />
          </g>

          {/* Workflow Node Block 2: LLM / Agent Router */}
          <g className="animate-float-2d-slow" style={{ transformOrigin: "660px 345px" }}>
            <rect
              x="616"
              y="313"
              width="88"
              height="64"
              rx="16"
              fill="#e9edc9"
              stroke="#9aa872"
              strokeWidth="2.2"
            />
            <circle cx="616" cy="345" r="5.5" fill="#ccd5ae" stroke="#6c754d" strokeWidth="1.6" />
            <circle cx="704" cy="345" r="5.5" fill="#d4a373" stroke="#8d5b2d" strokeWidth="1.6" />
            {/* CPU / Agent Core vector symbol */}
            <rect x="647" y="332" width="26" height="26" rx="6" fill="#ccd5ae" stroke="#5e6840" strokeWidth="1.8" />
            <circle cx="660" cy="345" r="5" fill="#8d5b2d" />
          </g>

          {/* Workflow Node Block 3: Vector DB / RAG Store */}
          <g className="animate-float-2d" style={{ transformOrigin: "795px 595px" }}>
            <rect
              x="750"
              y="562"
              width="90"
              height="66"
              rx="16"
              fill="#faedcd"
              stroke="#d4a373"
              strokeWidth="2.2"
            />
            <circle cx="750" cy="595" r="5.5" fill="#ccd5ae" stroke="#8d5b2d" strokeWidth="1.6" />
            <circle cx="840" cy="595" r="5.5" fill="#d4a373" stroke="#8d5b2d" strokeWidth="1.6" />
            {/* Database cylinders symbol */}
            <ellipse cx="795" cy="583" rx="15" ry="5" fill="#ccd5ae" stroke="#8d5b2d" strokeWidth="1.6" />
            <path d="M780,583 L780,604 C780,607 810,607 810,604 L810,583" fill="none" stroke="#8d5b2d" strokeWidth="1.6" />
            <path d="M780,594 C780,597 810,597 810,594" fill="none" stroke="#8d5b2d" strokeWidth="1.6" />
          </g>

          {/* Workflow Node Block 4: API / CRM Output */}
          <g className="animate-float-2d-slow" style={{ transformOrigin: "1235px 465px" }}>
            <rect
              x="1191"
              y="433"
              width="88"
              height="64"
              rx="16"
              fill="#ccd5ae"
              fillOpacity="0.88"
              stroke="#8d5b2d"
              strokeOpacity="0.7"
              strokeWidth="2.2"
            />
            <circle cx="1191" cy="465" r="5.5" fill="#faedcd" stroke="#8d5b2d" strokeWidth="1.6" />
            <circle cx="1279" cy="465" r="5.5" fill="#d4a373" stroke="#8d5b2d" strokeWidth="1.6" />
            {/* Connected API brackets symbol */}
            <path d="M1224,455 L1214,465 L1224,475" fill="none" stroke="#2a261e" strokeOpacity="0.75" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M1246,455 L1256,465 L1246,475" fill="none" stroke="#2a261e" strokeOpacity="0.75" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="1238" y1="453" x2="1232" y2="477" stroke="#8d5b2d" strokeWidth="2" strokeLinecap="round" />
          </g>
        </g>

        {/* D. LOWER-LEFT: Computer Vision Bounding Reticle & Embedding Matrix */}
        <g className="animate-float-2d-slow" style={{ transformOrigin: "165px 710px" }}>
          <rect
            x="65"
            y="632"
            width="200"
            height="145"
            rx="20"
            fill="#faedcd"
            fillOpacity="0.88"
            stroke="#d4a373"
            strokeWidth="2"
          />
          {/* Corner Detection Brackets */}
          <path d="M84,664 L84,648 L100,648" fill="none" stroke="#8d5b2d" strokeWidth="2.2" />
          <path d="M230,648 L246,648 L246,664" fill="none" stroke="#8d5b2d" strokeWidth="2.2" />
          <path d="M84,745 L84,761 L100,761" fill="none" stroke="#8d5b2d" strokeWidth="2.2" />
          <path d="M230,761 L246,761 L246,745" fill="none" stroke="#8d5b2d" strokeWidth="2.2" />

          {/* 4x3 Vector Embedding Matrix */}
          {[0, 1, 2, 3].map((col) =>
            [0, 1, 2].map((row) => (
              <rect
                key={`${col}-${row}`}
                x={108 + col * 30}
                y={672 + row * 24}
                width="20"
                height="15"
                rx="4"
                fill={(col + row) % 2 === 0 ? "#ccd5ae" : "#d4a373"}
                fillOpacity={(col + row) % 3 === 0 ? 0.85 : 0.45}
                stroke="#8d5b2d"
                strokeOpacity="0.35"
                strokeWidth="1"
              />
            ))
          )}
        </g>

        {/* E. LOWER-RIGHT: Agentic MCP Micro-Chip & Orbiting Nodes */}
        <g className="animate-orbit-slow" style={{ transformOrigin: "1315px 685px" }}>
          <circle
            cx="1315"
            cy="685"
            r="92"
            fill="#e9edc9"
            fillOpacity="0.7"
            stroke="#ccd5ae"
            strokeWidth="2"
          />
          <circle
            cx="1315"
            cy="685"
            r="72"
            fill="none"
            stroke="#d4a373"
            strokeOpacity="0.65"
            strokeWidth="1.8"
            strokeDasharray="8 8"
          />
          <circle cx="1315" cy="593" r="7" fill="#d4a373" stroke="#8d5b2d" strokeWidth="1.5" />
          <circle cx="1407" cy="685" r="6" fill="#ccd5ae" stroke="#8d5b2d" strokeWidth="1.5" />
          <circle cx="1250" cy="750" r="6" fill="#d4a373" />
        </g>
        {/* Static centered microchip inside the lower-right orbital */}
        <g>
          <rect
            x="1287"
            y="657"
            width="56"
            height="56"
            rx="12"
            fill="#faedcd"
            stroke="#8d5b2d"
            strokeWidth="2"
          />
          {/* Chip pins */}
          <line x1="1303" y1="646" x2="1303" y2="657" stroke="#8d5b2d" strokeWidth="2" />
          <line x1="1315" y1="646" x2="1315" y2="657" stroke="#8d5b2d" strokeWidth="2" />
          <line x1="1327" y1="646" x2="1327" y2="657" stroke="#8d5b2d" strokeWidth="2" />
          <line x1="1303" y1="713" x2="1303" y2="724" stroke="#8d5b2d" strokeWidth="2" />
          <line x1="1315" y1="713" x2="1315" y2="724" stroke="#8d5b2d" strokeWidth="2" />
          <line x1="1327" y1="713" x2="1327" y2="724" stroke="#8d5b2d" strokeWidth="2" />
          <rect x="1301" y="671" width="28" height="28" rx="6" fill="#ccd5ae" stroke="#5e6840" strokeWidth="1.5" />
          <circle cx="1315" cy="685" r="5" fill="#8d5b2d" />
        </g>

        {/* F. UPPER-CENTER: Flowing Circuit Bus Traces */}
        <path
          d="M270,132 L460,132 L515,185 L780,185 L845,130 L925,130"
          fill="none"
          stroke="#ccd5ae"
          strokeWidth="2.4"
        />
        <path
          d="M270,132 L460,132 L515,185 L780,185 L845,130 L925,130"
          fill="none"
          stroke="#d4a373"
          strokeOpacity="0.85"
          strokeWidth="2"
          strokeDasharray="10 18"
          className="animate-signal-flow"
        />
        <circle cx="460" cy="132" r="5" fill="#faedcd" stroke="#8d5b2d" strokeWidth="1.8" />
        <circle cx="780" cy="185" r="5" fill="#ccd5ae" stroke="#5e6840" strokeWidth="1.8" />
      </svg>

      {/* 4. Bottom Stepped Circuit & Parallel Data-Bus Horizon */}
      <svg
        viewBox="0 0 1440 150"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-28 sm:h-36 w-full"
      >
        <path
          d="M0,96 L320,96 L370,64 L760,64 L815,96 L1120,96 L1170,58 L1440,58 L1440,150 L0,150 Z"
          fill="#faedcd"
          fillOpacity="0.88"
        />
        <path
          d="M0,118 L430,118 L475,92 L950,92 L995,118 L1440,118 L1440,150 L0,150 Z"
          fill="#ccd5ae"
          fillOpacity="0.65"
        />
        <path
          d="M0,96 L320,96 L370,64 L760,64 L815,96 L1120,96 L1170,58 L1440,58"
          fill="none"
          stroke="#d4a373"
          strokeOpacity="0.7"
          strokeWidth="2"
        />
        <path
          d="M0,118 L430,118 L475,92 L950,92 L995,118 L1440,118"
          fill="none"
          stroke="#8d5b2d"
          strokeOpacity="0.45"
          strokeWidth="1.8"
          strokeDasharray="12 16"
          className="animate-signal-flow-reverse"
        />
      </svg>
    </div>
  );
};

export default HeroBackdrop;
