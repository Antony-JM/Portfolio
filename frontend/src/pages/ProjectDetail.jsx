import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Bug, Sparkles } from "lucide-react";
import { getProjectBySlug, PROJECTS } from "@/data/projects";

export const ProjectDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = getProjectBySlug(slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  if (!project) {
    return (
      <section
        data-testid="project-not-found"
        className="relative w-full min-h-screen bg-[#030303] flex items-center justify-center px-6"
      >
        <div className="text-center max-w-md">
          <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-[#00E5FF]">
            404 / Not Found
          </span>
          <h1 className="mt-4 font-sans font-black text-4xl md:text-5xl text-white tracking-tight">
            Project not found.
          </h1>
          <p className="mt-4 font-sans text-[#A8A8B0]">
            The project you&apos;re looking for moved, or never existed.
          </p>
          <Link
            to="/#work"
            className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#00E5FF] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to work
          </Link>
        </div>
      </section>
    );
  }

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject =
    PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <article
      data-testid="project-detail"
      className="relative w-full bg-[#030303] pt-32 md:pt-40 pb-24 md:pb-32 overflow-hidden"
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-[50vw] h-[40vw] bg-[#00E5FF] rounded-full blur-[220px] opacity-[0.06] pointer-events-none"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12">
        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          data-testid="back-button"
          className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.28em] text-[#8A8A93] hover:text-[#00E5FF] transition-colors mb-12"
        >
          <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
          Back
        </button>

        {/* Meta */}
        <div className="flex items-center gap-3 mb-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-[#00E5FF]">
            {String(project.id).padStart(2, "0")} /
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-[#8A8A93]">
            {project.category}
          </span>
        </div>

        {/* Title */}
        <h1
          data-testid="project-title"
          className="font-sans font-black tracking-[-0.035em] leading-[1.02] text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl max-w-4xl"
        >
          {project.title}
          <span className="text-[#00E5FF]">.</span>
        </h1>

        {/* Tools strip */}
        <div className="mt-8 flex flex-wrap gap-2">
          {[...project.tools, ...project.skills].map((t) => (
            <span
              key={t}
              className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8A8A93] border border-white/10 rounded-full px-3 py-1.5"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Hero image */}
        <div className="relative mt-14 aspect-[16/9] w-full overflow-hidden border border-white/5 rounded-sm bg-[#0A0A0C]">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#030303]/60 via-transparent to-transparent pointer-events-none"
          />
          <span className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#00E5FF] bg-[#030303]/70 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/5">
            {project.tag}
          </span>
        </div>

        {/* Body sections */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14">
          {(() => {
            let n = 0;
            const num = () => String(++n).padStart(2, "0");
            const sections = [];

            if (project.overview) {
              sections.push(
                <Section
                  key="overview"
                  number={num()}
                  label="Overview"
                  data-testid="section-overview"
                >
                  <p>{project.overview}</p>
                </Section>
              );
            }

            if (project.problem) {
              sections.push(
                <Section
                  key="problem"
                  number={num()}
                  label="The problem"
                  data-testid="section-problem"
                >
                  <p>{project.problem}</p>
                </Section>
              );
            }

            if (project.approach && project.approach.length > 0) {
              sections.push(
                <Section
                  key="approach"
                  number={num()}
                  label="My approach"
                  data-testid="section-approach"
                >
                  <ol className="space-y-4 list-none">
                    {project.approach.map((step, i) => (
                      <li key={i} className="flex gap-4">
                        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#00E5FF] pt-1 shrink-0">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </Section>
              );
            }

            if (project.debugging) {
              sections.push(
                <Section
                  key="debugging"
                  number={num()}
                  label="Debugging story"
                  data-testid="section-debugging"
                  accentIcon={<Bug className="w-3.5 h-3.5 text-[#00E5FF]" />}
                >
                  <p>{project.debugging}</p>
                </Section>
              );
            }

            if (
              project.designDecisions &&
              project.designDecisions.length > 0
            ) {
              sections.push(
                <Section
                  key="design"
                  number={num()}
                  label="Key design decisions"
                  data-testid="section-design-decisions"
                >
                  <ul className="space-y-3 list-none">
                    {project.designDecisions.map((d, i) => (
                      <li key={i} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#00E5FF] shrink-0"
                        />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </Section>
              );
            }

            if (project.result) {
              sections.push(
                <Section
                  key="result"
                  number={num()}
                  label="Result"
                  data-testid="section-result"
                  accentIcon={
                    <Sparkles className="w-3.5 h-3.5 text-[#00E5FF]" />
                  }
                >
                  <p className="text-white text-lg md:text-xl leading-relaxed">
                    {project.result}
                  </p>
                </Section>
              );
            }

            sections.push(
              <Section
                key="tools"
                number={num()}
                label="Tools & skills"
                data-testid="section-tools-skills"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                  {project.tools && project.tools.length > 0 && (
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#5F5F66] block mb-3">
                        Tools
                      </span>
                      <ol className="space-y-1.5 list-none">
                        {project.tools.map((t, i) => (
                          <li
                            key={t}
                            className="flex items-baseline gap-3 font-sans text-base text-white leading-snug"
                          >
                            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#00E5FF] tabular-nums shrink-0 w-5">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span>{t}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                  {project.skills && project.skills.length > 0 && (
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#5F5F66] block mb-3">
                        Skills
                      </span>
                      <ol className="space-y-1.5 list-none">
                        {project.skills.map((t, i) => (
                          <li
                            key={t}
                            className="flex items-baseline gap-3 font-sans text-base text-white leading-snug"
                          >
                            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#00E5FF] tabular-nums shrink-0 w-5">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span>{t}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>
              </Section>
            );

            return sections;
          })()}
        </div>

        {/* Next project + back */}
        <div className="mt-24 pt-10 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <Link
            to="/#work"
            data-testid="back-to-work"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#8A8A93] hover:text-[#00E5FF] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
            All projects
          </Link>

          {nextProject && (
            <Link
              to={`/work/${nextProject.slug}`}
              data-testid="next-project"
              className="group flex items-baseline gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[#8A8A93] hover:text-white transition-colors text-right"
            >
              <span className="text-[10px] text-[#5F5F66]">Next</span>
              <span className="font-sans not-italic text-base normal-case tracking-normal text-white group-hover:text-[#00E5FF] transition-colors">
                {nextProject.title}
              </span>
              <ArrowUpRight className="w-4 h-4 text-white group-hover:text-[#00E5FF] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
};

const Section = ({ number, label, children, accentIcon, ...rest }) => (
  <section
    {...rest}
    className="md:col-span-12 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10"
  >
    <header className="md:col-span-4">
      <div className="flex items-center gap-2">
        {accentIcon}
        <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-[#00E5FF]">
          {number} /
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-[#8A8A93]">
          {label}
        </span>
      </div>
    </header>
    <div className="md:col-span-8 font-sans text-base md:text-lg leading-relaxed text-[#C5C5CC] max-w-2xl text-justify hyphens-auto">
      {children}
    </div>
  </section>
);

export default ProjectDetail;
