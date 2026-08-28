const skills = [
  {
    id: 1,
    title: "HTML5",
    category: "Frontend",
    experience: "1.5+ Years",
  },
  {
    id: 2,
    title: "CSS3",
    category: "Frontend",
    experience: "1.5+ Years",
  },
  {
    id: 3,
    title: "Tailwind CSS",
    category: "Frontend",
    experience: "1.5+ Years",
  },
  {
    id: 4,
    title: "Bootstrap",
    category: "Frontend",
    experience: "1+ Year",
  },
  {
    id: 5,
    title: "JavaScript",
    category: "Language",
    experience: "1.5+ Years",
  },
  {
    id: 6,
    title: "ReactJS",
    category: "Frontend",
    experience: "1+ Year",
  },
  {
    id: 7,
    title: "NextJS",
    category: "Frontend",
    experience: "1+ Year",
  },
  {
    id: 8,
    title: "Firebase",
    category: "Backend",
    experience: "1+ Year",
  },
  {
    id: 9,
    title: "SQL Server",
    category: "Database",
    experience: "1+ Year",
  },
  {
    id: 10,
    title: "Git",
    category: "Tools",
    experience: "1+ Year",
  },
  {
    id: 11,
    title: "GitHub",
    category: "Tools",
    experience: "1+ Year",
  },
];

function Skills() {
  return (
    <section className="border-b border-slate-800 py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400">
            What I Work With
          </p>

          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Skills & Technologies
          </h2>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">
            Technologies and tools I use to build modern, responsive, and
            scalable web applications.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <div
              key={skill.id}
              className="group rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-slate-900"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-white transition-colors duration-300 group-hover:text-cyan-400">
                    {skill.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    {skill.category}
                  </p>
                </div>

                <span className="rounded-full border border-slate-800 px-3 py-1 text-xs text-slate-400">
                  {skill.experience}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
