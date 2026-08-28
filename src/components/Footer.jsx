import { FaGithub, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-900/40">
      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          {/* Logo */}
          <a
            href="/"
            className="text-xl font-bold tracking-tight text-white transition-colors duration-300 hover:text-cyan-400"
          >
            SHEHERYAR AHMED
          </a>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Sheheryar-de"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="group flex h-10 w-10 items-center justify-center rounded-full border border-slate-800 bg-slate-950 text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-400"
            >
              <FaGithub className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
            </a>

            <a
              href="https://www.linkedin.com/in/sheheryar-ahmad-6a1b6517a/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="group flex h-10 w-10 items-center justify-center rounded-full border border-slate-800 bg-slate-950 text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-400"
            >
              <FaLinkedin className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 border-t border-slate-800 pt-6 text-center">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Sheheryar Ahmed. Built with React &
            Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
