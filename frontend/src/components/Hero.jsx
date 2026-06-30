export const Hero = () => {
  return (
    <section
      id="home"
      data-testid="hero-section"
      className="relative w-full h-screen min-h-[640px] flex items-center justify-center overflow-hidden bg-[#030303]"
    >
      {/* Grid overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]"
      />

      {/* Ambient cyan glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[45vw] md:h-[45vw] bg-[#00E5FF] rounded-full blur-[160px] opacity-[0.15] pointer-events-none animate-[pulse_8s_ease-in-out_infinite]"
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

      {/* Noise texture overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.05] pointer-events-none mix-blend-screen"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.9'/></svg>\")",
        }}
      />

      {/* Scroll indicator line */}
      <div
        data-testid="hero-scroll-cue"
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-24 bg-gradient-to-t from-[#00E5FF]/70 to-transparent"
      >
        <span className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#00E5FF] shadow-[0_0_12px_#00E5FF] animate-[bounce_2.4s_ease-in-out_infinite]" />
      </div>
    </section>
  );
};

export default Hero;
