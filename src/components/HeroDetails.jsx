import { FaReact, FaGithub, FaCode, FaHtml5, FaCss3Alt } from "react-icons/fa";
import {
  SiJavascript,
  SiTailwindcss,
  SiNextdotjs,
  SiReact,
} from "react-icons/si";
import { FiArrowUpRight } from "react-icons/fi";

export default function HeroDetails({ description }) {
  return (
    <div className="relative flex min-h-[70vh] items-center py-16">
      <div className="grid w-full items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
        {/* LEFT */}
        <div>
          {/* Status */}
          <div className="mb-6 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]" />

            <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-400">
              Frontend Developer
            </p>
          </div>

          {/* Heading */}
          <h1 className="text-5xl font-bold leading-[0.95] tracking-[-0.04em] text-white sm:text-6xl md:text-7xl lg:text-[5.5rem]">
            Building
            <br />
            <span className="text-slate-500">digital</span>
            <br />
            experiences.
          </h1>

          {/* Description */}
          <p className="mt-8 max-w-xl text-base leading-7 text-slate-400 sm:text-lg">
            {description}
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3.5 font-semibold text-slate-950 transition-all duration-300 hover:-translate-y-1 hover:bg-cyan-300"
            >
              Explore Projects
              <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="#contact"
              className="rounded-full border border-slate-700 px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-400"
            >
              Let's Talk
            </a>
          </div>

          {/* Small stats */}
          <div className="mt-12 flex gap-10 border-t border-slate-800 pt-6">
            <div>
              <p className="text-2xl font-bold text-white">5+</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-slate-500">
                Projects
              </p>
            </div>

            <div>
              <p className="text-2xl font-bold text-white">2+</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-slate-500">
                Years Learning
              </p>
            </div>

            <div>
              <p className="text-2xl font-bold text-white">100%</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-slate-500">
                Passion
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative mx-auto w-full max-w-xl">
          {/* Glow */}
          <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-[100px]" />

          {/* Decorative rings */}
          <div className="absolute -left-8 top-12 h-24 w-24 rounded-full border border-cyan-400/10" />
          <div className="absolute -right-8 bottom-12 h-32 w-32 rounded-full border border-cyan-400/10" />

          {/* Main card */}
          <div className="relative rounded-3xl border border-slate-800 bg-slate-950/90 shadow-2xl shadow-black/30 backdrop-blur-xl">
            {/* Top bar */}
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
              <div className="flex gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
              </div>

              <span className="font-mono text-xs text-slate-600">
                sheheryar.dev
              </span>
            </div>

            {/* Code */}
            <div className="p-6 sm:p-8">
              <div className="font-mono text-sm leading-7">
                <p>
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-cyan-400">developer</span>{" "}
                  <span className="text-white">=</span>{" "}
                  <span className="text-yellow-300">{"{"}</span>
                </p>

                <div className="mt-1 pl-5">
                  <p>
                    <span className="text-slate-500">name:</span>{" "}
                    <span className="text-green-300">"Sheheryar Ahmed"</span>,
                  </p>

                  <p>
                    <span className="text-slate-500">role:</span>{" "}
                    <span className="text-green-300">"Frontend Developer"</span>
                    ,
                  </p>

                  <p>
                    <span className="text-slate-500">focus:</span>{" "}
                    <span className="text-green-300">
                      "Modern Web Experiences"
                    </span>
                    ,
                  </p>

                  <p>
                    <span className="text-slate-500">available:</span>{" "}
                    <span className="text-cyan-400">true</span>
                  </p>
                </div>

                <p>
                  <span className="text-yellow-300">{"};"}</span>
                </p>
              </div>

              {/* Divider */}
              <div className="my-7 border-t border-slate-800" />

              {/* Tech stack */}
              <div className="mb-4 flex items-center gap-2">
                <FaCode className="text-cyan-400" />

                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Tech Stack
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <Tech icon={<FaReact />} name="React" />
                <Tech icon={<SiNextdotjs />} name="Next.js" />
                <Tech icon={<SiReact />} name="React Native" />
                <Tech icon={<FaHtml5 />} name="HTML5" />
                <Tech icon={<FaCss3Alt />} name="CSS3" />
                <Tech icon={<SiJavascript />} name="JavaScript" />
                <Tech icon={<SiTailwindcss />} name="Tailwind" />
              </div>
            </div>
          </div>

          {/* GitHub card */}
          <a
            href="https://github.com/Sheheryar-de"
            target="_blank"
            rel="noopener noreferrer"
            className="group absolute -bottom-6 -right-2 flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 sm:-right-6"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800 transition-colors duration-300 group-hover:bg-cyan-400/10">
              <FaGithub className="h-5 w-5 text-white group-hover:text-cyan-400" />
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-500">
                Find me on
              </p>

              <p className="text-sm font-semibold text-white">GitHub</p>
            </div>

            <FiArrowUpRight className="text-cyan-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </div>
      </div>
    </div>
  );
}

function Tech({ icon, name }) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-2 text-sm text-slate-300 transition-all duration-300 hover:border-cyan-400/30 hover:bg-slate-800 hover:text-white">
      <span className="text-cyan-400">{icon}</span>
      {name}
    </div>
  );
}
