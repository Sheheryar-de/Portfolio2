import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

import linked from "../assets/linked.png";
import workhive from "../assets/workhive.png";
import chat from "../assets/chat.png";
import Gems from "../assets/Gems.png";
import New from "../assets/NewPort.png";
import Old from "../assets/oldPort.png";

const projects = [
  {
    id: 1,
    title: "LinkedIn Clone",
    description:
      "A professional social networking application inspired by LinkedIn. Built with React and Firebase with authentication, profiles, posts, and social interactions.",
    image: linked,
    technologies: ["React", "Firebase", "JavaScript", "CSS"],
    github: "https://github.com/Sheheryar-de/linked-in-clone",
    link: "https://linked-in-clone-ruby-six.vercel.app/",
  },
  {
    id: 2,
    title: "Workhive",
    description:
      "A web application that allows users to get coWorking spaces and book them. Built with React, Node.js, Express, and MongoDB.",
    image: workhive,
    technologies: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/Sheheryar-de/WorkHive",
    link: "https://workhive.netlify.app/",
  },
  {
    id: 3,
    title: "Gems & Jewels",
    description:
      "A modern e-commerce website for a jewelry store, featuring product listings, shopping cart functionality, and a responsive design.",
    image: Gems,
    technologies: ["React", "JavaScript", "Tailwind CSS", "CSS", "HTML"],
    github: "https://github.com/Sheheryar-de/Gems-Jewel",
    link: "https://gems-jewels.netlify.app/",
  },
  {
    id: 4,
    title: "Chat App",
    description:
      "A real-time chat application that allows users to communicate with each other in a seamless and intuitive interface.",
    image: chat,
    technologies: ["React", "JavaScript", "Tailwind CSS", "CSS", "HTML"],
    github: "https://github.com/Sheheryar-de/Chat-App-Frontend",
    link: "https://chat-app-frontendd.netlify.app/",
  },
  {
    id: 5,
    title: "New Portfolio",
    description:
      "A modern portfolio website showcasing my skills, projects, and experience as a developer.",
    image: New,
    technologies: ["React", "JavaScript", "Tailwind CSS", "CSS", "HTML"],
    github: "https://github.com/Sheheryar-de/Portfolio-Sheri",
    link: "https://portfolio-sheri.netlify.app/",
  },
  {
    id: 6,
    title: "Old Portfolio",
    description:
      "A modern portfolio website showcasing my skills, projects, and experience as a developer.",
    image: Old,
    technologies: [
      "React",
      "JavaScript",
      "NodeJs",
      "Express",
      "Tailwind CSS",
      "CSS",
      "HTML",
    ],
    github: "https://github.com/Sheheryar-de/Portfolio",
    link: "https://sheheryar-portfolio.netlify.app/",
  },
];

function Projects() {
  return (
    <section id="projects" className="border-b border-slate-800 py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            My Work
          </p>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Selected Projects
              </h2>

              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">
                A selection of projects I&apos;ve built while developing my
                frontend and full-stack skills.
              </p>
            </div>

            <a
              href="https://github.com/Sheheryar-de"
              target="_blank"
              rel="noopener noreferrer"
              className="flex shrink-0 items-center gap-2 font-semibold text-slate-300 transition-colors duration-300 hover:text-cyan-400"
            >
              View GitHub
              <FaExternalLinkAlt className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              className="
                group overflow-hidden rounded-2xl
                border border-slate-800
                bg-slate-900/60
                transition-all duration-300
                hover:-translate-y-2
                hover:border-cyan-400/50
                hover:shadow-xl
                hover:shadow-cyan-400/5
              "
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="
                    h-60 w-full object-cover
                    transition-transform duration-500
                    group-hover:scale-105
                  "
                />

                <div className="absolute inset-0 bg-linear-to-t from-slate-950/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-white transition-colors duration-300 group-hover:text-cyan-400">
                  {project.title}
                </h3>

                <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-400">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="
                        rounded-full
                        border border-slate-800
                        bg-slate-950
                        px-3 py-1
                        text-xs text-slate-400
                      "
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="mt-7 flex items-center justify-between">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      flex items-center gap-2
                      text-sm font-semibold text-white
                      transition-colors duration-300
                      hover:text-cyan-400
                    "
                  >
                    <FaGithub className="h-4 w-4" />
                    Source Code
                  </a>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      text-sm font-semibold
                      text-cyan-400
                      transition-colors duration-300
                      hover:text-cyan-300
                    "
                  >
                    View Project →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
