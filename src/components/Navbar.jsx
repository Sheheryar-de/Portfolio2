import { FaGithub, FaLinkedin, FaFileAlt } from "react-icons/fa";

function Navbar() {
  const handleResumePreview = () => {
    window.open("/resume.pdf", "_blank", "noopener,noreferrer");
  };

  return (
    <header className="relative z-10 py-6">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12">
        {/* Logo */}
        <a
          href="/"
          className="text-2xl font-bold tracking-tight text-white transition-colors duration-300 hover:text-cyan-400 sm:text-3xl"
        >
          SHEHERYAR AHMED
        </a>

        {/* Social Links */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* GitHub */}
          <a
            href="https://github.com/Sheheryar-de"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="group flex h-11 w-11 items-center justify-center rounded-full border border-slate-800 bg-slate-900/60 text-white transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-400"
          >
            <FaGithub className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/sheheryar-ahmad-6a1b6517a/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="group flex h-11 w-11 items-center justify-center rounded-full border border-slate-800 bg-slate-900/60 text-white transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-400"
          >
            <FaLinkedin className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
          </a>

          {/* Resume */}
          <button
            type="button"
            onClick={handleResumePreview}
            aria-label="View Resume"
            title="View Resume"
            className="group flex h-11 w-11 items-center justify-center rounded-full border border-slate-800 bg-slate-900/60 text-white transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-400"
          >
            <FaFileAlt className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
