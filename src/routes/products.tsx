import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { openBookDemo } from "@/components/site/BookDemoModal";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Our Products — Digital Platforms Engineered by BRNND" },
      {
        name: "description",
        content:
          "Explore proprietary software platforms incubated, designed, and engineered by BRNND. Featuring Zambic (AI operations & client portal hub) and Ropimo (the calm team workspace).",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "BRNND" },
      { property: "og:title", content: "Our Products — Digital Platforms Engineered by BRNND" },
      {
        property: "og:description",
        content:
          "Explore Zambic and Ropimo — category-defining software platforms built and backed by BRNND for modern founders and ambitious teams.",
      },
      { property: "og:url", content: "https://brnnd.com/products" },
      { property: "og:image", content: "/brnnd-imgs/zambic_1.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Our Products — Digital Platforms Engineered by BRNND" },
      {
        name: "twitter:description",
        content:
          "Explore Zambic and Ropimo — software platforms designed and engineered by BRNND.",
      },
    ],
    links: [{ rel: "canonical", href: "https://brnnd.com/products" }],
  }),
  component: ProductsPage,
});

interface ProductDetail {
  id: "zambic" | "ropimo";
  name: string;
  url: string;
  domain: string;
  badge: string;
  status: string;
  tagline: string;
  summary: string;
  category: string;
  accentColor: string;
  heroImg: string;
  secondaryImgs?: string[];
  metrics: { label: string; value: string; desc: string }[];
  features: { title: string; desc: string; icon: string }[];
  caseStudySlug?: string;
}

const products: ProductDetail[] = [
  {
    id: "zambic",
    name: "Zambic",
    url: "https://zambic.com",
    domain: "zambic.com",
    badge: "Operations Engine",
    status: "Live Platform · v2.0",
    tagline: "Run your business, your way — effortlessly.",
    summary:
      "Zambic unifies client management, project milestones, automated invoicing, secure client portals, and intake forms into one seamless AI-powered workspace. Built to eliminate administrative drag for modern agencies and service firms.",
    category: "Business Operations & Client Hub",
    accentColor: "#10B981",
    heroImg: "/brnnd-imgs/zambic_1.png",
    secondaryImgs: ["/brnnd-imgs/zambic_2.png", "/brnnd-imgs/zambic_3.png"],
    caseStudySlug: "zambic",
    metrics: [
      { value: "5x Faster", label: "Client Onboarding", desc: "Automated proposals & intake sequences" },
      { value: "4.8 / 5.0", label: "User Satisfaction", desc: "Across 2,800+ client reviews" },
      { value: "100%", label: "Integrated Billing", desc: "Native Stripe automated recurring invoices" },
    ],
    features: [
      {
        title: "Instant Invoicing & Automated Billing",
        desc: "Generate sleek branded invoices, set automated payment reminders, and collect payments directly via integrated Stripe rails.",
        icon: "credit-card",
      },
      {
        title: "Branded Client Portals",
        desc: "Provide clients with an executive dashboard to inspect sprint milestones, sign proposals, and upload assets without friction.",
        icon: "layout",
      },
      {
        title: "AI-Powered Intake & Workflow Sequencing",
        desc: "Smart conditional questionnaires that convert discovery sessions into structured projects automatically.",
        icon: "zap",
      },
      {
        title: "Real-Time Financial Analytics",
        desc: "Instant cash flow visibility, recurring retainer projections, and project margin reporting at a glance.",
        icon: "chart",
      },
    ],
  },
  {
    id: "ropimo",
    name: "Ropimo",
    url: "https://ropimo.vercel.app",
    domain: "ropimo.vercel.app",
    badge: "Team Workspace",
    status: "Live Platform · v2.4",
    tagline: "The calm workspace for teams. Zero app-switching.",
    summary:
      "Ropimo unifies tasks, sprint velocity, meeting recaps, candidate hiring pipelines, and team documentation into one beautifully calm workspace. Engineered for fast-moving teams tired of juggling five disconnected tools.",
    category: "Modern Team Collaboration & Project OS",
    accentColor: "#3B63F0",
    heroImg: "/brnnd-imgs/ropimo-logo.png",
    metrics: [
      { value: "2,400+", label: "Modern Teams", desc: "Operating on Ropimo daily" },
      { value: "0", label: "Tool Fragmentation", desc: "Tasks, docs, hiring & CRM unified" },
      { value: "18 Min", label: "Average Offer Cycle", desc: "Streamlined ATS candidate loops" },
    ],
    features: [
      {
        title: "Sprint Velocity & Engineering Boards",
        desc: "Align specs, backlog tasks, and production releases with real-time presence indicators and zero status meeting fatigue.",
        icon: "git-commit",
      },
      {
        title: "Campaign Pipelines & Live Asset Review",
        desc: "Coordinate product launches, content calendars, and brand deliverables with live reviews and zero email back-and-forth.",
        icon: "layers",
      },
      {
        title: "Deal Flow & Automated CRM Recaps",
        desc: "Track high-value pipelines with AI meeting summaries that automatically generate and assign follow-up action items.",
        icon: "users",
      },
      {
        title: "Hiring & ATS Recruiter Loops",
        desc: "Structured interview scorecards, candidate pipelines, and frictionless digital offer letter execution.",
        icon: "check-circle",
      },
    ],
  },
];

function FeatureIcon({ name }: { name: string }) {
  const props = {
    className: "h-5 w-5",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (name) {
    case "credit-card":
      return (
        <svg {...props}>
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <line x1="2" y1="10" x2="22" y2="10" />
        </svg>
      );
    case "layout":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <line x1="3" y1="9" x2="21" y2="9" />
          <line x1="9" y1="21" x2="9" y2="9" />
        </svg>
      );
    case "zap":
      return (
        <svg {...props}>
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
    case "chart":
      return (
        <svg {...props}>
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      );
    case "git-commit":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="4" />
          <line x1="1.05" y1="12" x2="7" y2="12" />
          <line x1="17.01" y1="12" x2="22.96" y2="12" />
        </svg>
      );
    case "layers":
      return (
        <svg {...props}>
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      );
    case "users":
      return (
        <svg {...props}>
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "check-circle":
    default:
      return (
        <svg {...props}>
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      );
  }
}

function ProductsPage() {
  const [activeTab, setActiveTab] = useState<"all" | "zambic" | "ropimo">("all");
  const [activeWorkflowDept, setActiveWorkflowDept] = useState<"Marketing" | "IT" | "Product" | "Sales">("Marketing");

  const filteredProducts =
    activeTab === "all"
      ? products
      : products.filter((p) => p.id === activeTab);

  return (
    <div className="bg-background text-foreground selection:bg-brand-lime selection:text-stone-950">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border bg-[#05140F] text-[#F3F4F6] pt-32 sm:pt-40 md:pt-48 pb-20 md:pb-28">
        {/* Ambient atmospheric glows */}
        <div className="pointer-events-none absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-emerald-500/15 blur-[120px]" />
        <div className="pointer-events-none absolute top-1/3 -right-40 h-[480px] w-[480px] rounded-full bg-brand-lime/10 blur-[130px]" />

        <div className="container-edge relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 backdrop-blur-md mb-8">
            <span className="h-2 w-2 rounded-full bg-brand-lime animate-pulse" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80">
              BRNND Software Ecosystem
            </span>
          </div>

          <h1 className="editorial text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.02] tracking-tight max-w-5xl">
            Software built to solve our own problems.{" "}
            <em className="italic font-serif text-brand-lime">Engineered for yours.</em>
          </h1>

          <p className="mt-8 md:mt-10 max-w-3xl text-base sm:text-lg md:text-xl text-white/75 leading-relaxed font-sans">
            Beyond strategic brand systems and bespoke digital design, BRNND incubates, designs, and maintains proprietary software products. Meet our flagship platforms engineered to eliminate chaos for ambitious founders and high-velocity teams.
          </p>

          {/* Quick Stats Grid */}
          <div className="mt-12 md:mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 border-t border-white/10 pt-10">
            <div>
              <div className="font-mono text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">02</div>
              <div className="text-xs sm:text-sm text-white/60 mt-1 uppercase font-mono tracking-wider">Live Flagships</div>
            </div>
            <div>
              <div className="font-mono text-2xl sm:text-3xl lg:text-4xl font-bold text-brand-lime tracking-tight">2,400+</div>
              <div className="text-xs sm:text-sm text-white/60 mt-1 uppercase font-mono tracking-wider">Active Teams</div>
            </div>
            <div>
              <div className="font-mono text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">99.9%</div>
              <div className="text-xs sm:text-sm text-white/60 mt-1 uppercase font-mono tracking-wider">Uptime Reliability</div>
            </div>
            <div>
              <div className="font-mono text-2xl sm:text-3xl lg:text-4xl font-bold text-emerald-400 tracking-tight">Zero</div>
              <div className="text-xs sm:text-sm text-white/60 mt-1 uppercase font-mono tracking-wider">Template Bloat</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter / Switcher Bar */}
      <section className="sticky top-16 md:top-20 z-40 bg-background/90 backdrop-blur-md border-b border-border py-4">
        <div className="container-edge flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-foreground/50 uppercase tracking-widest hidden sm:inline-block mr-2">
              Filter:
            </span>
            <button
              type="button"
              onClick={() => setActiveTab("all")}
              className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium transition-all ${
                activeTab === "all"
                  ? "bg-foreground text-background font-semibold"
                  : "bg-foreground/5 text-foreground/75 hover:bg-foreground/10"
              }`}
            >
              All Products (2)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("zambic")}
              className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium transition-all ${
                activeTab === "zambic"
                  ? "bg-emerald-600 text-white font-semibold"
                  : "bg-foreground/5 text-foreground/75 hover:bg-foreground/10"
              }`}
            >
              Zambic
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("ropimo")}
              className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium transition-all ${
                activeTab === "ropimo"
                  ? "bg-[#3B63F0] text-white font-semibold"
                  : "bg-foreground/5 text-foreground/75 hover:bg-foreground/10"
              }`}
            >
              Ropimo
            </button>
          </div>

          <div className="text-xs font-mono text-foreground/60 hidden md:block">
            Direct access to production platforms ↗
          </div>
        </div>
      </section>

      {/* Products Showcase Container */}
      <section className="py-20 md:py-32 space-y-28 md:space-y-40">
        {filteredProducts.map((p, idx) => (
          <div key={p.id} id={p.id} className="container-edge scroll-mt-28">
            <div className="rounded-3xl border border-border/80 bg-foreground/[0.02] p-6 sm:p-10 lg:p-14 transition-all duration-300 hover:border-foreground/20 shadow-xl shadow-black/5">
              {/* Product Header Row */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-border/60">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs uppercase tracking-widest text-foreground/50">
                    Product 0{idx + 1}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-foreground/10 text-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    {p.badge}
                  </span>
                  <span className="font-mono text-xs text-foreground/60">{p.status}</span>
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:scale-[1.02] shadow-sm"
                    style={{ backgroundColor: p.accentColor }}
                  >
                    <span>Launch {p.name}</span>
                    <span className="text-xs">↗</span>
                  </a>

                  {p.caseStudySlug && (
                    <Link
                      to="/work/$slug"
                      params={{ slug: p.caseStudySlug }}
                      className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:bg-foreground/5 transition-colors"
                    >
                      <span>Case Study</span>
                      <span className="text-xs">→</span>
                    </Link>
                  )}
                </div>
              </div>

              {/* Product Body: Two-Column Showcase */}
              <div className="mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                {/* Left Column: Information, Pitch & Features */}
                <div className="lg:col-span-6 space-y-6">
                  <div>
                    <h2 className="editorial text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.08] text-foreground">
                      {p.name}
                    </h2>
                    <p className="mt-2 font-sans text-lg sm:text-xl font-medium text-foreground/80">
                      {p.tagline}
                    </p>
                  </div>

                  <p className="text-base sm:text-lg text-foreground/70 leading-relaxed font-sans">
                    {p.summary}
                  </p>

                  {/* Metrics Badges */}
                  <div className="grid grid-cols-3 gap-3 pt-2">
                    {p.metrics.map((m) => (
                      <div key={m.label} className="rounded-2xl border border-border bg-background p-3.5 sm:p-4">
                        <div className="font-mono text-base sm:text-lg lg:text-xl font-bold tracking-tight text-foreground">
                          {m.value}
                        </div>
                        <div className="text-[11px] sm:text-xs font-semibold text-foreground/80 mt-1 uppercase tracking-wider">
                          {m.label}
                        </div>
                        <div className="text-[10px] sm:text-[11px] text-foreground/50 mt-0.5 line-clamp-1">
                          {m.desc}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Feature Breakdown Grid */}
                  <div className="pt-4 space-y-3.5">
                    <h3 className="font-mono text-xs uppercase tracking-widest text-foreground/50 mb-2">
                      Engineered Capabilities
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {p.features.map((f) => (
                        <div
                          key={f.title}
                          className="rounded-xl border border-border/70 bg-background/60 p-4 transition-all hover:border-border hover:bg-background"
                        >
                          <div className="flex items-center gap-2.5 text-foreground mb-1.5">
                            <div
                              className="p-1.5 rounded-lg shrink-0 text-white"
                              style={{ backgroundColor: p.accentColor }}
                            >
                              <FeatureIcon name={f.icon} />
                            </div>
                            <h4 className="text-sm font-semibold tracking-tight text-foreground line-clamp-1">
                              {f.title}
                            </h4>
                          </div>
                          <p className="text-xs text-foreground/65 leading-relaxed">
                            {f.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Live URL Pill */}
                  <div className="pt-2">
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 text-xs font-mono text-foreground/60 hover:text-foreground transition-colors group"
                    >
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      <span>Live production deployment:</span>
                      <span className="underline group-hover:text-foreground font-semibold">
                        {p.domain}
                      </span>
                      <span>↗</span>
                    </a>
                  </div>
                </div>

                {/* Right Column: Visual Preview Canvas */}
                <div className="lg:col-span-6">
                  {p.id === "zambic" ? (
                    /* Zambic Custom Visual Mockup */
                    <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#091712] shadow-2xl">
                      {/* Browser / App Frame Top Bar */}
                      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#06120D]">
                        <div className="flex items-center gap-2">
                          <span className="h-3 w-3 rounded-full bg-[#FF5F56]/80" />
                          <span className="h-3 w-3 rounded-full bg-[#FFBD2E]/80" />
                          <span className="h-3 w-3 rounded-full bg-[#27C93F]/80" />
                        </div>
                        <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-white/5 border border-white/5 text-[11px] font-mono text-white/60">
                          <span className="text-emerald-400">🔒</span>
                          <span>app.zambic.com/workspace</span>
                        </div>
                        <div className="flex items-center gap-2 text-white/40 text-xs">
                          <span>v2.0</span>
                        </div>
                      </div>

                      {/* Main Image Showcase */}
                      <div className="relative aspect-[16/10] overflow-hidden group">
                        <img
                          src={p.heroImg}
                          alt="Zambic AI Operations Workspace"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                        
                        {/* Interactive floating badge */}
                        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between p-3.5 rounded-xl bg-[#091712]/90 backdrop-blur-md border border-white/15 text-white">
                          <div>
                            <p className="text-xs font-semibold text-emerald-400">Zambic Workflow Engine</p>
                            <p className="text-[11px] text-white/70">Instant Invoicing · Client Portals · Workflows</p>
                          </div>
                          <a
                            href={p.url}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="rounded-full bg-emerald-500 hover:bg-emerald-400 text-stone-950 px-3.5 py-1 text-xs font-bold transition-all shadow-sm"
                          >
                            Open Zambic ↗
                          </a>
                        </div>
                      </div>

                      {/* Secondary thumbnails row */}
                      {p.secondaryImgs && (
                        <div className="grid grid-cols-2 gap-2 p-3 bg-[#06120D] border-t border-white/10">
                          {p.secondaryImgs.map((img, i) => (
                            <div
                              key={img}
                              className="relative aspect-[16/9] rounded-lg overflow-hidden border border-white/10 bg-black/40 group cursor-pointer"
                            >
                              <img
                                src={img}
                                alt={`Zambic screenshot ${i + 2}`}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                loading="lazy"
                              />
                              <div className="absolute inset-0 bg-black/30 group-hover:bg-transparent transition-colors" />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    /* Ropimo Custom Visual Mockup */
                    <div className="relative rounded-2xl overflow-hidden border border-neutral-300/80 bg-[#FAF9F6] text-[#111111] shadow-2xl">
                      {/* Top Window Bar */}
                      <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-200 bg-[#EFECE0]">
                        <div className="flex items-center gap-2">
                          <span className="h-3 w-3 rounded-full bg-[#FF5F56]/80" />
                          <span className="h-3 w-3 rounded-full bg-[#FFBD2E]/80" />
                          <span className="h-3 w-3 rounded-full bg-[#27C93F]/80" />
                        </div>
                        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-neutral-200 text-[11px] font-mono text-neutral-600">
                          <span className="text-[#3B63F0]">⚡</span>
                          <span>ropimo.vercel.app</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-neutral-800">Ropimo 2.4</span>
                        </div>
                      </div>

                      {/* Ropimo Interactive Workspace Mockup */}
                      <div className="p-6 sm:p-8 space-y-6 bg-[#FAF9F6]">
                        {/* Header Pill & Title */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-white border border-neutral-200 p-1 flex items-center justify-center shadow-xs">
                              <img
                                src="/brnnd-imgs/ropimo-favicon.png"
                                alt="Ropimo Icon"
                                className="w-8 h-8 rounded-lg object-contain"
                              />
                            </div>
                            <div>
                              <h4 className="text-xl font-extrabold tracking-tight text-[#111111]">
                                Ropimo Workspace
                              </h4>
                              <p className="text-xs text-neutral-500">The Calm Workspace for Modern Teams</p>
                            </div>
                          </div>
                          <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#D6F786] text-[#155A00] border border-[#BCE85E]">
                            Live System
                          </span>
                        </div>

                        {/* Interactive Department Switcher Tabs */}
                        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar border-b border-neutral-200">
                          {(["Marketing", "IT", "Product", "Sales"] as const).map((dept) => (
                            <button
                              key={dept}
                              type="button"
                              onClick={() => setActiveWorkflowDept(dept)}
                              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                                activeWorkflowDept === dept
                                  ? "bg-[#111111] text-white shadow-xs"
                                  : "text-neutral-600 hover:text-black hover:bg-neutral-200/50"
                              }`}
                            >
                              {dept}
                            </button>
                          ))}
                        </div>

                        {/* Interactive Board Preview based on selected dept */}
                        <div className="rounded-2xl p-5 border border-neutral-200 bg-white shadow-sm space-y-4">
                          <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
                            <div className="flex items-center gap-2">
                              <span className="h-2.5 w-2.5 rounded-full bg-[#1F9D55]" />
                              <span className="text-xs font-bold uppercase tracking-wider text-neutral-700">
                                {activeWorkflowDept === "Marketing" && "Global Launch Campaign Pipeline"}
                                {activeWorkflowDept === "IT" && "Cloud Infrastructure & SRE Ops"}
                                {activeWorkflowDept === "Product" && "Sprint 34: Real-time Presence Engine"}
                                {activeWorkflowDept === "Sales" && "Enterprise Deal Flow Pipeline"}
                              </span>
                            </div>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-100 text-neutral-600">
                              Active Sprint
                            </span>
                          </div>

                          {/* Dynamic Task Rows */}
                          <div className="space-y-2.5">
                            <div className="flex items-center justify-between p-2.5 rounded-xl bg-neutral-50 border border-neutral-100 text-xs">
                              <div className="flex items-center gap-2">
                                <span className="h-4 w-4 rounded-md border border-neutral-300 flex items-center justify-center text-[10px] text-emerald-600 font-bold">
                                  ✓
                                </span>
                                <span className="font-medium text-neutral-800">
                                  {activeWorkflowDept === "Marketing" && "Marquee Hero Video Render & Motion Hand-off"}
                                  {activeWorkflowDept === "IT" && "Zero-Trust SSO Authentication Audit"}
                                  {activeWorkflowDept === "Product" && "WebSocket Presence Protocol Synchronization"}
                                  {activeWorkflowDept === "Sales" && "Acme Corp: 250 Seat Enterprise Master Agreement"}
                                </span>
                              </div>
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                                Completed
                              </span>
                            </div>

                            <div className="flex items-center justify-between p-2.5 rounded-xl bg-neutral-50 border border-neutral-100 text-xs">
                              <div className="flex items-center gap-2">
                                <span className="h-4 w-4 rounded-md border border-neutral-300" />
                                <span className="font-medium text-neutral-800">
                                  {activeWorkflowDept === "Marketing" && "Social Ad Creatives & Omnichannel Attribution"}
                                  {activeWorkflowDept === "IT" && "Postgres Read-Replica Failover Verification"}
                                  {activeWorkflowDept === "Product" && "Next.js App Router Bundle Optimization"}
                                  {activeWorkflowDept === "Sales" && "Series B Venture Pipeline Q4 Review"}
                                </span>
                              </div>
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                                In Progress
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Ropimo Launch Card Banner */}
                        <div className="rounded-xl p-4 bg-[#EFECE0] border border-neutral-300/80 flex items-center justify-between">
                          <div>
                            <p className="text-xs font-bold text-[#111111]">Ready to experience calm teamwork?</p>
                            <p className="text-[11px] text-neutral-600">Free to start · No credit card required</p>
                          </div>
                          <a
                            href={p.url}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="rounded-full bg-[#111111] hover:bg-black text-white px-4 py-2 text-xs font-bold transition-all shadow-sm flex items-center gap-1.5"
                          >
                            <span>Open Ropimo</span>
                            <span>↗</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Engineering Philosophy Section */}
      <section className="border-t border-border bg-foreground/[0.02] py-24 md:py-36">
        <div className="container-edge">
          <div className="max-w-3xl mb-16 md:mb-20">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">
              [ Product Philosophy ]
            </p>
            <h2 className="editorial text-4xl sm:text-5xl md:text-6xl tracking-tight leading-[1.08]">
              How BRNND engineers <em className="italic font-serif text-accent">digital products.</em>
            </h2>
            <p className="mt-6 text-base sm:text-lg text-foreground/75 leading-relaxed font-sans">
              We apply the exact same uncompromising rigor to our own software products as we do for category-defining client brands. Every interface is crafted to reduce cognitive fatigue, eliminate clutter, and run at the speed of thought.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                num: "01",
                title: "Cognitive Ergonomics",
                desc: "No hidden settings, no nested mazes. We design workflows so operators can complete tasks with 50% fewer clicks.",
              },
              {
                num: "02",
                title: "Sub-Second Velocity",
                desc: "Every interaction runs on modern React and edge architectures. Snappy, immediate feedback without spinning loaders.",
              },
              {
                num: "03",
                title: "Unified Design Systems",
                desc: "From typography to dark mode contrast ratios, every component is rigorously tested against WCAG standards.",
              },
              {
                num: "04",
                title: "Founder-Tested First",
                desc: "We build tools we actively need and run our own agency operations on. Battle-tested before reaching public users.",
              },
            ].map((p) => (
              <div
                key={p.num}
                className="rounded-2xl border border-border bg-background p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono text-xs font-bold text-accent tracking-widest uppercase mb-4">
                    {p.num}
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-3 font-sans">
                    {p.title}
                  </h3>
                  <p className="text-sm text-foreground/70 leading-relaxed font-sans">
                    {p.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Band */}
      <section className="theme-dark border-t border-white/10 bg-[#061812] text-white py-24 md:py-32">
        <div className="container-edge text-center max-w-4xl mx-auto">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-brand-lime mb-6">
            [ Build With Us ]
          </p>
          <h2 className="editorial text-4xl sm:text-6xl md:text-7xl leading-[1.05] tracking-tight">
            Have an ambitious software idea?{" "}
            <em className="italic font-serif text-brand-lime">Let's build it together.</em>
          </h2>
          <p className="mt-8 text-base sm:text-lg md:text-xl text-white/75 max-w-2xl mx-auto leading-relaxed font-sans">
            Whether you need end-to-end product strategy, a world-class UI/UX architecture, or complete digital flagships, BRNND turns ambitious logic into intuitive platforms.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={openBookDemo}
              className="rounded-full bg-brand-lime text-stone-950 px-8 py-3.5 text-sm font-semibold hover:bg-[#bef264] transition-all duration-200 shadow-md"
            >
              Book a Strategy Call →
            </button>
            <Link
              to="/work"
              className="rounded-full border border-white/20 text-white px-8 py-3.5 text-sm font-medium hover:bg-white/10 transition-colors"
            >
              Explore Selected Work
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
