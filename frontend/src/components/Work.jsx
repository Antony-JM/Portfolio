import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const CATEGORIES = [
  "All",
  "Dashboards",
  "Machine Learning",
  "SQL",
  "Reports",
  "Automation",
];

const PROJECTS = [
  {
    id: 1,
    title: "Healthcare KPI Analytics",
    description:
      "An interactive dashboard tracking core hospital quality and outcome metrics — 30-day Mortality, Readmissions and HAC — built on public CMS Hospital Compare data, giving a single view to compare hospital performance across states.",
    category: "Dashboards",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop",
    tag: "Tableau · PostgreSQL",
  },
  {
    id: 2,
    title: "Legacy-to-Modern Platform Migration",
    description:
      "A case study documenting the migration of a legacy BI reporting setup (Tableau/SSRS-style reports) to Power BI, including the underlying shift from an on-premises data source to a cloud data warehouse.",
    category: "Dashboards",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop",
    tag: "Power BI · Snowflake",
  },
  {
    id: 3,
    title: "SQL Data Modeling Project",
    description:
      "A from-scratch data modeling project demonstrating the process of taking raw, unstructured source data and building clean, reusable SQL views suitable for reporting and analysis.",
    category: "SQL",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
    tag: "PostgreSQL · SQL",
  },
  {
    id: 4,
    title: "Process Automation Tool",
    description:
      "A lightweight workflow automation tool replacing a manual intake/tracking process with a structured form, automated routing, and a connected dashboard for visibility.",
    category: "Automation",
    image:
      "https://images.unsplash.com/photo-1581090700227-1e37b190418e?q=80&w=1200&auto=format&fit=crop",
    tag: "Power Automate · Forms",
  },
  {
    id: 5,
    title: "Forecast OS",
    description:
      "Time-series forecasting pipeline blending Prophet + LightGBM for weekly operational planning.",
    category: "Machine Learning",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
    tag: "Prophet · LightGBM",
  },
  {
    id: 6,
    title: "North Star Cockpit",
    description:
      "Single-pane KPI cockpit for the C-suite — north star metric, leading indicators and alerting.",
    category: "Dashboards",
    image:
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=1200&auto=format&fit=crop",
    tag: "Looker",
  },
];

export const Work = () => {
  const [active, setActive] = useState("All");

  const filtered = useMemo(
    () =>
      active === "All"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === active),
    [active]
  );

  return (
    <section
      id="work"
      data-testid="work-section"
      className="relative w-full bg-[#030303] py-24 md:py-36 overflow-hidden"
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-[#00E5FF] rounded-full blur-[200px] opacity-[0.05] pointer-events-none"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-10">
          <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-[#00E5FF]">
            02 /
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-[#8A8A93]">
            Selected Work
          </span>
          <span className="flex-1 h-px bg-white/5 ml-2" />
        </div>

        {/* Heading + filters */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 mb-14">
          <h2
            data-testid="work-heading"
            className="font-sans font-black tracking-[-0.03em] leading-[1.02] text-white text-4xl sm:text-5xl md:text-6xl max-w-xl"
          >
            Projects that
            <br />
            shipped <span className="text-[#00E5FF]">outcomes.</span>
          </h2>

          {/* Filters */}
          <div
            data-testid="work-filters"
            className="flex flex-wrap gap-2 md:justify-end"
          >
            {CATEGORIES.map((cat) => {
              const isActive = active === cat;
              return (
                <button
                  key={cat}
                  data-testid={`filter-${cat.toLowerCase().replace(/\s+/g, "-")}`}
                  onClick={() => setActive(cat)}
                  className={`font-mono text-[10px] uppercase tracking-[0.22em] px-4 py-2.5 rounded-full border transition-all duration-300 ${
                    isActive
                      ? "bg-[#00E5FF] text-[#030303] border-[#00E5FF]"
                      : "border-white/10 text-[#8A8A93] hover:text-white hover:border-white/30"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <div
          data-testid="work-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7"
        >
          {filtered.map((p) => (
            <article
              key={p.id}
              data-testid={`project-card-${p.id}`}
              className="group relative flex flex-col bg-[#0A0A0C] border border-white/5 rounded-sm overflow-hidden hover:border-[#00E5FF]/40 transition-colors duration-500"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#080809]">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 scale-105 group-hover:scale-100 transition-all duration-700 ease-out"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#00E5FF] mix-blend-color opacity-25 group-hover:opacity-0 transition-opacity duration-700 pointer-events-none"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0A0A0C] via-[#0A0A0C]/40 to-transparent" />
                <span className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#00E5FF] bg-[#030303]/70 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/5">
                  {p.tag}
                </span>
              </div>

              {/* Body */}
              <div className="flex flex-col gap-3 p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-sans font-bold text-xl text-white tracking-tight group-hover:text-[#00E5FF] transition-colors duration-300">
                    {p.title}
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#6B6B73] shrink-0 mt-1.5">
                    {String(p.id).padStart(2, "0")}
                  </span>
                </div>

                <p className="font-sans text-sm text-[#A8A8B0] leading-relaxed">
                  {p.description}
                </p>

                <a
                  href="#contact"
                  data-testid={`view-project-${p.id}`}
                  className="mt-4 inline-flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-white hover:text-[#00E5FF] transition-colors duration-300 border-t border-white/5 pt-4"
                >
                  <span>View project</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div
            data-testid="work-empty"
            className="text-center py-20 font-mono text-xs uppercase tracking-[0.22em] text-[#6B6B73]"
          >
            No projects in this category yet.
          </div>
        )}
      </div>
    </section>
  );
};

export default Work;
