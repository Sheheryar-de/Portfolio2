import HeroDetails from "./HeroDetails";

function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-80px)] overflow-hidden">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-10 right-1/4 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl items-center px-6 py-20 sm:px-8 lg:px-12">
        <HeroDetails description="I build modern, responsive and interactive web experiences that turn ideas into engaging digital products." />
      </div>
    </section>
  );
}

export default Hero;
