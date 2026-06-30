import {
  Database,
  Code2,
  Sigma,
  Table2,
  BarChart3,
  LineChart,
  PieChart,
  Activity,
  Cloud,
  GitBranch,
  Layers,
  Workflow,
  Map,
  ShieldCheck,
  Users,
  GitMerge,
} from "lucide-react";

const GROUPS = [
  {
    id: "data",
    label: "Data & Analytics",
    eyebrow: "01",
    skills: [
      { name: "SQL", Icon: Database },
      { name: "Python", Icon: Code2 },
      { name: "SPSS", Icon: Sigma },
      { name: "Excel", Icon: Table2 },
    ],
  },
  {
    id: "viz",
    label: "Visualization",
    eyebrow: "02",
    skills: [
      { name: "Tableau", Icon: BarChart3 },
      { name: "Power BI", Icon: LineChart },
      { name: "Looker", Icon: PieChart },
      { name: "Plotly", Icon: Activity },
    ],
  },
  {
    id: "stack",
    label: "Cloud & Stack",
    eyebrow: "03",
    skills: [
      { name: "Snowflake", Icon: Cloud },
      { name: "BigQuery", Icon: Layers },
      { name: "dbt", Icon: Workflow },
      { name: "Git", Icon: GitBranch },
    ],
  },
  {
    id: "process",
    label: "Business & Process",
    eyebrow: "04",
    skills: [
      { name: "Process Mapping", Icon: Map },
      { name: "Risk Mitigation", Icon: ShieldCheck },
      { name: "Stakeholder Mgmt", Icon: Users },
      { name: "Change Management", Icon: GitMerge },
    ],
  },
];

export const Skills = () => {
  return (
    <section
      id="skills"
      data-testid="skills-section"
      className="relative w-full bg-[#030303] py-20 md:py-32 overflow-hidden scroll-mt-24"
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[60vw] h-[40vw] bg-[#00E5FF] rounded-full blur-[200px] opacity-[0.05] pointer-events-none"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-10">
          <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-[#00E5FF]">
            03 /
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-[#8A8A93]">
            Skills
          </span>
          <span className="flex-1 h-px bg-white/5 ml-2" />
        </div>

        {/* Heading */}
        <h2
          data-testid="skills-heading"
          className="font-sans font-black tracking-[-0.03em] leading-[1.02] text-white text-4xl sm:text-5xl md:text-6xl max-w-2xl mb-16"
        >
          The toolkit
          <br />
          behind the <span className="text-[#00E5FF]">work.</span>
        </h2>

        {/* Groups */}
        <div className="space-y-12 md:space-y-16">
          {GROUPS.map((group) => (
            <div
              key={group.id}
              data-testid={`skill-group-${group.id}`}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10"
            >
              {/* Group label */}
              <div className="md:col-span-3">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#00E5FF]">
                    {group.eyebrow}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#8A8A93]">
                    Category
                  </span>
                </div>
                <h3 className="mt-3 font-sans font-bold text-2xl md:text-3xl text-white tracking-tight">
                  {group.label}
                </h3>
              </div>

              {/* Icon grid */}
              <div className="md:col-span-9 grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
                {group.skills.map(({ name, Icon }) => (
                  <div
                    key={name}
                    data-testid={`skill-${name.toLowerCase().replace(/\s+/g, "-")}`}
                    className="group relative flex flex-col items-start gap-4 p-5 md:p-6 bg-[#0A0A0C] border border-white/5 rounded-sm hover:border-[#00E5FF]/40 transition-colors duration-500 overflow-hidden h-full"
                  >
                    {/* Icon */}
                    <div className="relative inline-flex items-center justify-center w-11 h-11 rounded-sm bg-white/[0.03] border border-white/5 group-hover:border-[#00E5FF]/30 transition-colors duration-500">
                      <Icon className="w-5 h-5 text-[#8A8A93] group-hover:text-[#00E5FF] transition-colors duration-500" />
                    </div>

                    {/* Name */}
                    <span className="font-sans font-semibold text-base text-white tracking-tight">
                      {name}
                    </span>

                    {/* Hover accent line */}
                    <span
                      aria-hidden="true"
                      className="absolute left-0 bottom-0 h-px w-0 bg-[#00E5FF] group-hover:w-full transition-all duration-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
