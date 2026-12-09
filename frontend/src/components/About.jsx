const STATS = [
  {
    value: "5+",
    label: "Years of experience",
    testid: "stat-experience",
  },
  {
    value: "6+",
    label: "Projects completed",
    testid: "stat-projects",
  },
  {
    value: "2",
    label: "Companies — Oracle Cerner · Next · TNP India",
    testid: "stat-companies",
  },
];

export const About = () => {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="relative w-full bg-[#030303] py-20 md:py-32 overflow-hidden scroll-mt-24"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 -left-32 w-[40vw] h-[40vw] bg-[#00E5FF] rounded-full blur-[180px] opacity-[0.06] pointer-events-none"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-12 md:mb-16">
          <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-[#00E5FF]">
            01 /
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-[#8A8A93]">
            About
          </span>
          <span className="flex-1 h-px bg-white/5 ml-2" />
        </div>

        {/* Photo + Bio */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start">
          {/* Photo */}
          <div
            data-testid="about-photo-wrapper"
            className="md:col-span-5 relative group mx-auto md:mx-0 w-full max-w-md md:max-w-none"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-white/10">
              <img
                data-testid="about-photo"
                src="https://customer-assets.emergentagent.com/job_hero-portfolio-10/artifacts/0qvltv9m_1772100563637.png"
                alt="Antony Martin"
                className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-700 ease-out scale-105 group-hover:scale-100"
              />
              {/* Cyan tint overlay */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#00E5FF] mix-blend-color opacity-30 group-hover:opacity-0 transition-opacity duration-700 pointer-events-none"
              />
              {/* Bottom gradient + tag */}
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#030303] via-[#030303]/70 to-transparent">
                <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-[#00E5FF]">
                  · Currently in India
                </span>
              </div>
            </div>

            {/* Decorative corner */}
            <span
              aria-hidden="true"
              className="absolute -top-3 -left-3 w-8 h-8 border-l border-t border-[#00E5FF]/60"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-3 -right-3 w-8 h-8 border-r border-b border-[#00E5FF]/60"
            />
          </div>

          {/* Bio */}
          <div className="md:col-span-7 md:pt-4">
            <h2
              data-testid="about-heading"
              className="font-sans font-black tracking-[-0.03em] leading-[1.05] text-white text-4xl sm:text-5xl md:text-6xl mb-8"
            >
              The story
              <br />
              behind the
              <span className="text-[#00E5FF]"> numbers.</span>
            </h2>

            <div
              data-testid="about-bio"
              className="space-y-5 font-sans text-base md:text-lg text-[#A8A8B0] leading-relaxed max-w-xl"
            >
              <p>
                I&apos;m Antony — a data analyst who fell for the craft after
                turning a tangled spreadsheet into a six-figure decision for a
                small business owner. Since then, I&apos;ve been chasing that
                same feeling: <span className="text-white">clarity</span> from
                chaos.
              </p>
              <p>
                I work across SQL, Python and modern BI tooling to ship
                dashboards and models that teams actually open on a Monday
                morning. No vanity metrics, no twelve-tab decks — just the
                signal, framed for the people who need to act on it.
              </p>
            </div>
          </div>
        </div>

        {/* Highlight stats */}
        <div
          data-testid="about-stats"
          className="mt-20 md:mt-28 grid grid-cols-1 sm:grid-cols-3 border-t border-white/5"
        >
          {STATS.map((stat, idx) => (
            <div
              key={stat.testid}
              data-testid={stat.testid}
              className={`group relative px-2 py-10 md:py-12 flex flex-col gap-3 ${
                idx !== STATS.length - 1
                  ? "sm:border-r border-white/5 border-b sm:border-b-0"
                  : ""
              }`}
            >
              <div className="flex items-baseline gap-2">
                <span className="font-sans font-black text-5xl md:text-6xl text-white tracking-[-0.03em] group-hover:text-[#00E5FF] transition-colors duration-500">
                  {stat.value}
                </span>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#8A8A93]">
                {stat.label}
              </span>
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 h-px w-0 bg-[#00E5FF] group-hover:w-full transition-all duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
