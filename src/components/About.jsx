import { FaReact, FaPalette, FaMobileAlt, FaCode } from "react-icons/fa";
import { SiJavascript, SiTailwindcss } from "react-icons/si";
import { FiArrowUpRight } from "react-icons/fi";

function About() {
  return (
    <section id="about" className="border-b border-slate-800 py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          {/* LEFT — ABSTRACT VISUAL */}
          <div className="relative mx-auto w-full max-w-xl">
            {/* Background glow */}
            <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-[100px]" />

            {/* Decorative elements */}
            <div className="absolute -left-4 top-16 h-16 w-16 rounded-full border border-cyan-400/10 sm:-left-8" />

            <div className="absolute -right-4 bottom-12 h-24 w-24 rounded-full border border-slate-700/60 sm:-right-8" />

            {/* Main composition */}
            <div className="relative mx-auto h-107.5 w-full max-w-125">
              {/* Background grid */}
              <div className="absolute inset-0 rounded-3xl border border-slate-800 bg-slate-950/40" />

              {/* Browser window */}
              <div className="absolute left-1/2 top-1/2 w-[88%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-slate-700 bg-slate-950 shadow-2xl">
                {/* Browser header */}
                <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
                  </div>

                  <div className="h-2 w-24 rounded-full bg-slate-800" />

                  <div className="h-6 w-6 rounded-full bg-slate-800" />
                </div>

                {/* Browser content */}
                <div className="p-6 sm:p-8">
                  {/* Fake navigation */}
                  <div className="mb-8 flex items-center justify-between">
                    <div className="h-3 w-20 rounded-full bg-cyan-400/70" />

                    <div className="flex gap-2">
                      <span className="h-2 w-10 rounded-full bg-slate-800" />
                      <span className="h-2 w-10 rounded-full bg-slate-800" />
                      <span className="h-2 w-10 rounded-full bg-slate-800" />
                    </div>
                  </div>

                  {/* Main UI */}
                  <div className="grid grid-cols-[1fr_0.7fr] gap-5">
                    <div>
                      <div className="mb-3 h-4 w-28 rounded bg-slate-700" />
                      <div className="mb-2 h-3 w-full rounded bg-slate-800" />
                      <div className="mb-2 h-3 w-[85%] rounded bg-slate-800" />
                      <div className="h-3 w-[65%] rounded bg-slate-800" />

                      <div className="mt-6 flex gap-2">
                        <div className="h-8 w-20 rounded-lg bg-cyan-400/80" />
                        <div className="h-8 w-20 rounded-lg border border-slate-700" />
                      </div>
                    </div>

                    <div className="flex items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/80">
                      <FaCode className="text-5xl text-cyan-400/70" />
                    </div>
                  </div>

                  {/* Cards */}
                  <div className="mt-6 grid grid-cols-3 gap-3">
                    <div className="h-16 rounded-xl border border-slate-800 bg-slate-900" />
                    <div className="h-16 rounded-xl border border-cyan-400/10 bg-cyan-400/5" />
                    <div className="h-16 rounded-xl border border-slate-800 bg-slate-900" />
                  </div>
                </div>
              </div>

              {/* Floating React card */}
              <div className="absolute -left-2 top-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-700 bg-slate-900 shadow-xl sm:-left-6">
                <FaReact className="h-7 w-7 text-cyan-400" />
              </div>

              {/* Floating JS card */}
              <div className="absolute -right-2 top-20 flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-700 bg-slate-900 shadow-xl sm:-right-5">
                <SiJavascript className="h-6 w-6 text-yellow-400" />
              </div>

              {/* Floating UI card */}
              <div className="absolute -bottom-2 left-5 flex items-center gap-3 rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 shadow-xl sm:left-0">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/10">
                  <FaPalette className="h-4 w-4 text-cyan-400" />
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-wider text-slate-500">
                    Focus
                  </p>

                  <p className="text-sm font-semibold text-white">Clean UI</p>
                </div>
              </div>

              {/* Floating responsive card */}
              <div className="absolute -bottom-5 right-2 flex items-center gap-3 rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 shadow-xl sm:-right-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/10">
                  <FaMobileAlt className="h-4 w-4 text-cyan-400" />
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-wider text-slate-500">
                    Approach
                  </p>

                  <p className="text-sm font-semibold text-white">Responsive</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT — CONTENT */}
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
              About Me
            </p>

            <h2 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              A developer who
              <br />
              <span className="text-slate-500">cares about the details.</span>
            </h2>

            <p className="mt-7 text-lg leading-8 text-slate-400">
              I&apos;m{" "}
              <span className="font-medium text-white">Sheheryar Ahmed</span>, a
              frontend developer who enjoys turning ideas into clean,
              responsive, and interactive digital experiences.
            </p>

            <p className="mt-5 text-lg leading-8 text-slate-400">
              I like working at the intersection of design and development —
              taking a concept and transforming it into an interface that feels
              intuitive, fast, and polished.
            </p>

            {/* Strengths */}
            <div className="mt-10 space-y-3">
              <Feature
                number="01"
                title="Clean Interfaces"
                description="Simple, thoughtful designs with attention to spacing, typography, and detail."
              />

              <Feature
                number="02"
                title="Responsive Experiences"
                description="Interfaces that look and feel great across phones, tablets, and desktops."
              />

              <Feature
                number="03"
                title="Interactive Products"
                description="Modern interactions that make websites feel engaging without unnecessary complexity."
              />
            </div>

            {/* Tech row */}
            <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-slate-800 pt-7">
              <span className="mr-2 text-xs font-semibold uppercase tracking-widest text-slate-600">
                Currently working with
              </span>

              <TechIcon icon={<FaReact />} />
              <TechIcon icon={<SiJavascript />} />
              <TechIcon icon={<SiTailwindcss />} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Feature({ number, title, description }) {
  return (
    <div className="group flex gap-5 rounded-2xl border border-transparent p-4 transition-all duration-300 hover:border-slate-800 hover:bg-slate-900/40">
      <span className="pt-1 font-mono text-xs text-cyan-400">{number}</span>

      <div>
        <h3 className="font-semibold text-white transition-colors duration-300 group-hover:text-cyan-400">
          {title}
        </h3>

        <p className="mt-1 text-sm leading-6 text-slate-500">{description}</p>
      </div>
    </div>
  );
}

function TechIcon({ icon }) {
  return (
    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-cyan-400 transition-all duration-300 hover:border-cyan-400/30 hover:bg-slate-800">
      {icon}
    </div>
  );
}

export default About;
