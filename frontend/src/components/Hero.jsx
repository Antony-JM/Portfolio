import { ArrowUpRight, Mail, FileText } from "lucide-react";

export const Hero = () => {
  return (
    <section
      id="home"
      data-testid="hero-section"
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-[#030303] pt-28 pb-24 scroll-mt-24"
    >
      {/* Grid overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]"
      />

      {/* Animated ambient orbs */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] md:w-[40vw] md:h-[40vw] bg-[#00E5FF] rounded-full blur-[160px] opacity-[0.14] pointer-events-none animate-float-slow"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[60vw] h-[60vw] md:w-[32vw] md:h-[32vw] bg-[#00E5FF] rounded-full blur-[180px] opacity-[0.10] pointer-events-none animate-float-slow-reverse"
      />

      {/* Corner brackets */}
      <span
        aria-hidden="true"
        className="absolute top-24 left-6 md:left-12 w-6 h-6 border-l border-t border-white/15"
      />
      <span
        aria-hidden="true"
        className="absolute top-24 right-6 md:right-12 w-6 h-6 border-r border-t border-white/15"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-24 left-6 md:left-12 w-6 h-6 border-l border-b border-white/15"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-24 right-6 md:right-12 w-6 h-6 border-r border-b border-white/15"
      />

      {/* Noise texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.05] pointer-events-none mix-blend-screen"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.9'/></svg>\")",
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl px-6 md:px-12 flex flex-col items-start text-left">
        {/* Eyebrow */}
        <div
          data-testid="hero-eyebrow"
          className="animate-hero-fade-up flex items-center gap-3 mb-8"
          style={{ animationDelay: "0.05s" }}
        >
          <span className="w-2 h-2 rounded-full bg-[#00E5FF] animate-pulse-dot" />
          <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-[#8A8A93]">
            Data Analyst · Available for work
          </span>
        </div>

        {/* Name / Headline */}
        <h1
          data-testid="hero-name"
          className="animate-hero-fade-up font-sans font-black tracking-[-0.04em] leading-[0.92] text-white text-[3.25rem] sm:text-7xl md:text-8xl lg:text-[9rem]"
          style={{ animationDelay: "0.15s" }}
        >
          Antony
          <br />
          <span className="text-white">
            Martin<span className="text-[#00E5FF]">.</span>
          </span>
        </h1>

        {/* Description */}
        <p
          data-testid="hero-description"
          className="animate-hero-fade-up mt-8 max-w-2xl font-sans text-base sm:text-lg md:text-xl text-[#A8A8B0] leading-relaxed"
          style={{ animationDelay: "0.3s" }}
        >
          Turning <span className="text-white">messy datasets</span> into clear
          decisions — SQL, Python &amp; dashboards that move revenue, not
          vanity.
        </p>

        {/* CTAs */}
        <div
          className="animate-hero-fade-up mt-12 flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          style={{ animationDelay: "0.45s" }}
        >
          <a
            href="#contact"
            data-testid="hero-cta-contact"
            className="group relative inline-flex items-center justify-center gap-2 bg-[#00E5FF] text-[#030303] font-mono text-xs uppercase tracking-[0.22em] px-7 py-4 rounded-full overflow-hidden hover:bg-white transition-colors duration-300 shadow-[0_0_40px_-10px_#00E5FF]"
          >
            <Mail className="w-4 h-4" />
            <span>Hire Me</span>
            <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none" />
          </a>

          <a
            href="#work"
            data-testid="hero-cta-portfolio"
            className="group inline-flex items-center justify-center gap-2 border border-white/15 text-white font-mono text-xs uppercase tracking-[0.22em] px-7 py-4 rounded-full hover:border-[#00E5FF] hover:text-[#00E5FF] transition-colors duration-300"
          >
            <span>View Portfolio</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <a
            href="https://customer-assets.emergentagent.com/job_hero-portfolio-10/artifacts/ajci61xn_Antony%20Analyst%20Resume.pdf"
            data-testid="hero-cta-resume"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 border border-white/15 text-white font-mono text-xs uppercase tracking-[0.22em] px-7 py-4 rounded-full hover:border-[#00E5FF] hover:text-[#00E5FF] transition-colors duration-300"
          >
            <FileText className="w-4 h-4" />
            <span>Resume</span>
          </a>
        </div>

        {/* Footnote metric strip */}
        <div
          className="animate-hero-fade-up mt-16 flex flex-wrap items-center gap-x-10 gap-y-4 font-mono text-[11px] uppercase tracking-[0.22em] text-[#6B6B73]"
          style={{ animationDelay: "0.6s" }}
          data-testid="hero-metrics"
        >
          <span>
            <span className="text-white">5+ </span>years experience
          </span>
          <span className="hidden sm:inline w-1 h-1 rounded-full bg-white/20" />
          <span>
            <span className="text-white">40+ </span>dashboards shipped
          </span>
          <span className="hidden sm:inline w-1 h-1 rounded-full bg-white/20" />
          <span>
            <span className="text-white">SQL · Python · Tableau</span>
          </span>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        data-testid="hero-scroll-cue"
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-20 bg-gradient-to-t from-[#00E5FF]/70 to-transparent"
      >
        <span className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#00E5FF] shadow-[0_0_12px_#00E5FF] animate-pulse-dot" />
      </div>
    </section>
  );
};

export default Hero;
