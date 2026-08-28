import { FaWhatsapp, FaGithub, FaLinkedin } from "react-icons/fa";
import { CiMail } from "react-icons/ci";

function Contact() {
  return (
    <section id="contact" className="border-b border-slate-800 py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Text */}
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400">
              Get In Touch
            </p>

            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Let&apos;s build something great.
            </h2>

            <p className="mt-6 max-w-lg text-lg leading-8 text-slate-400">
              Have a project in mind, want to collaborate, or just want to
              connect? Feel free to reach out through any of the platforms
              below.
            </p>
          </div>

          {/* Contact Cards */}
          <div className="grid gap-4 sm:grid-cols-2">
            {/* WhatsApp */}
            <a
              href="https://wa.me/923248422169"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-slate-900"
            >
              <FaWhatsapp className="h-7 w-7 text-cyan-400 transition-transform duration-300 group-hover:scale-110" />

              <h3 className="mt-5 text-lg font-semibold text-white">
                WhatsApp
              </h3>

              <p className="mt-2 text-sm text-slate-500">+92 324 8422169</p>
            </a>

            {/* Email */}
            <a
              href="mailto:sheheryar701@gmail.com"
              className="group rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-slate-900"
            >
              <CiMail className="h-8 w-8 text-cyan-400 transition-transform duration-300 group-hover:scale-110" />

              <h3 className="mt-5 text-lg font-semibold text-white">Email</h3>

              <p className="mt-2 break-all text-sm text-slate-500">
                sheheryar701@gmail.com
              </p>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/Sheheryar-de"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-slate-900"
            >
              <FaGithub className="h-7 w-7 text-cyan-400 transition-transform duration-300 group-hover:scale-110" />

              <h3 className="mt-5 text-lg font-semibold text-white">GitHub</h3>

              <p className="mt-2 text-sm text-slate-500">
                Check out my projects
              </p>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/sheheryar-ahmad-6a1b6517a/"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-slate-900"
            >
              <FaLinkedin className="h-7 w-7 text-cyan-400 transition-transform duration-300 group-hover:scale-110" />

              <h3 className="mt-5 text-lg font-semibold text-white">
                LinkedIn
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Let&apos;s connect professionally
              </p>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
