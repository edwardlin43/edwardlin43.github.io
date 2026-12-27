export const HeroSection = () => { 
  return ( 
    <section 
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-24 pb-12 md:pt-28"
    >
      <div className="container mx-auto grid max-w-6xl items-center gap-10 z-10 md:grid-cols-[1fr_24rem]">
        <div className="space-y-5 text-center md:space-y-6 md:text-left">
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">
            Welcome to my portfolio
          </p>
          <h1 className="text-5xl md:text-7xl font-bold leading-[0.95] tracking-tight">
            <span className="opacity-0 animate-fade-in-delay-1">Hi, I'm </span>
            <span className="block text-primary opacity-0 animate-fade-in-delay-2">Edward.</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl opacity-0 animate-fade-in-delay-4">
            I am a computer engineering student at McMaster University. From first-year prototypes to whatever comes next, this is my engineering logbook. Follow along!
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-4 opacity-0 animate-fade-in-delay-4 md:justify-start">
            <a href="#projects" className="cosmic-button">
              View My Work
            </a>
            <a
              href={`${import.meta.env.BASE_URL}projects/Edward%20Kairui%20Lin%20Resume.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
            >
              View My Resume
            </a>
            <a
              href={`${import.meta.env.BASE_URL}projects/Edward%20Kairui%20Lin%20Resume.pdf`}
              download
              className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
            >
              Download Resume
            </a>
          </div>
        </div>

        <img
          src={`${import.meta.env.BASE_URL}projects/Headshot.JPEG`}
          alt="Edward Kairui Lin"
          className="mx-auto aspect-[4/5] w-72 rounded-2xl border-4 border-primary/70 object-cover object-[57%_30%] shadow-xl md:w-96"
        />
      </div>
    </section>
  );
};
