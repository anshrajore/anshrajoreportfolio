import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import heroVideo from "@/assets/hero-video-portfolio.mp4";

const Index = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let isTicking = false;

    const syncVideoToScroll = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop || 0;
      const scrollHeight = doc.scrollHeight - window.innerHeight;
      if (scrollHeight <= 0) return;

      const progress = Math.min(Math.max(scrollTop / scrollHeight, 0), 1);
      const duration = video.duration || 0;
      if (!duration || Number.isNaN(duration)) return;

      video.currentTime = progress * duration;
    };

    const onScroll = () => {
      if (!isTicking) {
        isTicking = true;
        window.requestAnimationFrame(() => {
          syncVideoToScroll();
          isTicking = false;
        });
      }
    };

    const handleLoadedMetadata = () => {
      video.pause();
      syncVideoToScroll();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    video.addEventListener("loadedmetadata", handleLoadedMetadata);

    return () => {
      window.removeEventListener("scroll", onScroll);
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
    };
  }, []);

  return (
    <div className="relative min-h-screen text-foreground">
      {/* Fixed full-screen background video */}
      <video
        ref={videoRef}
        className="fixed inset-0 -z-20 h-full w-full object-cover"
        src={heroVideo}
        muted
        playsInline
      />

      {/* Dark gradient overlay using semantic background token */}
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-b from-background/95 via-background/80 to-background/95" />

      {/* Content that scrolls over the video */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <header className="sticky top-0 z-20 border-b border-border/60 bg-background/60 backdrop-blur">
          <div className="container flex items-center justify-between py-4">
            <a href="#top" className="space-y-1">
              <p className="text-xs font-medium uppercase tracking-[0.35em] text-muted-foreground">Ansh</p>
              <p className="text-sm font-semibold tracking-tight">Software Engineer</p>
            </a>

            <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
              <a href="#intro" className="transition-colors hover:text-foreground">
                Intro
              </a>
              <a href="#about" className="transition-colors hover:text-foreground">
                About
              </a>
              <a href="#projects" className="transition-colors hover:text-foreground">
                Projects
              </a>
              <a href="#contact" className="transition-colors hover:text-foreground">
                Contact
              </a>
            </nav>

            <div className="flex items-center gap-3">
              <a href="#projects" className="text-sm font-medium text-muted-foreground md:hidden">
                Work
              </a>
              <Button asChild variant="outline" size="sm" className="hidden md:inline-flex">
                <a href="#contact">Let&apos;s talk</a>
              </Button>
            </div>
          </div>
        </header>

        <main id="top" className="container flex flex-1 flex-col gap-24 py-10 md:py-20">
          {/* Hero */}
          <section
            id="hero"
            aria-labelledby="hero-heading"
            className="flex min-h-[60vh] flex-col justify-center gap-8 py-8 md:min-h-[70vh]"
          >
            <div className="max-w-3xl space-y-6 rounded-3xl bg-background/60 p-6 shadow-lg backdrop-blur-md md:p-10 animate-hero-float">
              <p className="text-xs font-medium uppercase tracking-[0.35em] text-muted-foreground">Portfolio</p>
              <h1
                id="hero-heading"
                className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
              >
                Ansh – Software Engineer &amp; Creative Developer
              </h1>
              <p className="max-w-xl text-balance text-sm text-muted-foreground sm:text-base">
                I design and build modern web experiences that feel cinematic, fast, and thoughtfully crafted—bridging
                clean engineering with expressive visuals.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button size="lg">View selected work</Button>
                <Button size="lg" variant="outline">
                  Get in touch
                </Button>
              </div>
            </div>
          </section>

          {/* Intro */}
          <section
            id="intro"
            aria-labelledby="intro-heading"
            className="space-y-4 rounded-3xl bg-background/70 p-6 shadow-md backdrop-blur md:p-10"
          >
            <h2 id="intro-heading" className="text-lg font-semibold tracking-tight md:text-xl">
              Intro
            </h2>
            <p className="max-w-2xl text-sm text-muted-foreground md:text-base">
              I specialize in crafting immersive interfaces, smooth interactions, and reliable frontends using
              TypeScript, React, and modern tooling. I love turning complex problems into simple, elegant experiences.
            </p>
          </section>

          {/* About */}
          <section
            id="about"
            aria-labelledby="about-heading"
            className="space-y-6 rounded-3xl bg-background/70 p-6 shadow-md backdrop-blur md:p-10"
          >
            <div className="space-y-2">
              <h2 id="about-heading" className="text-lg font-semibold tracking-tight md:text-xl">
                About
              </h2>
              <p className="max-w-2xl text-sm text-muted-foreground md:text-base">
                With a strong foundation in software engineering and a passion for visual design, I build products that
                balance performance, accessibility, and aesthetic detail. I enjoy collaborating with teams that care
                deeply about craft.
              </p>
            </div>
            <div className="grid gap-4 text-sm text-muted-foreground sm:grid-cols-2">
              <div className="rounded-2xl border border-border/70 bg-background/60 p-4">
                <h3 className="mb-1 text-sm font-medium tracking-tight text-foreground">Core Stack</h3>
                <p>TypeScript, React, React Query, Tailwind CSS, shadcn/ui, modern tooling.</p>
              </div>
              <div className="rounded-2xl border border-border/70 bg-background/60 p-4">
                <h3 className="mb-1 text-sm font-medium tracking-tight text-foreground">What I care about</h3>
                <p>Delightful interactions, clean architecture, performance, and thoughtful details in every screen.</p>
              </div>
            </div>
          </section>

          {/* Projects */}
          <section
            id="projects"
            aria-labelledby="projects-heading"
            className="space-y-6 rounded-3xl bg-background/70 p-6 shadow-md backdrop-blur md:p-10"
          >
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div>
                <h2 id="projects-heading" className="text-lg font-semibold tracking-tight md:text-xl">
                  Selected Projects
                </h2>
                <p className="max-w-xl text-sm text-muted-foreground md:text-base">
                  A snapshot of the kind of experiences I like to build—snappy interfaces, rich visuals, and clear
                  storytelling.
                </p>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <article className="group flex flex-col justify-between rounded-2xl border border-border/70 bg-background/60 p-4 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:border-primary/40">
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold tracking-tight text-foreground">Cinematic Landing Page</h3>
                  <p className="text-xs text-muted-foreground">
                    A fullscreen, video-driven launch page with smooth scroll, layered depth, and subtle motion.
                  </p>
                </div>
                <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  React · Tailwind · Motion
                </p>
              </article>
              <article className="group flex flex-col justify-between rounded-2xl border border-border/70 bg-background/60 p-4 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:border-primary/40">
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold tracking-tight text-foreground">Interactive Dashboard</h3>
                  <p className="text-xs text-muted-foreground">
                    Data-rich interface with responsive layouts, charts, and micro-interactions that feel effortless.
                  </p>
                </div>
                <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  TypeScript · React Query
                </p>
              </article>
              <article className="group flex flex-col justify-between rounded-2xl border border-border/70 bg-background/60 p-4 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:border-primary/40">
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold tracking-tight text-foreground">Creative Experiments</h3>
                  <p className="text-xs text-muted-foreground">
                    Small explorations in animation, WebGL-inspired visuals, and playful UI concepts.
                  </p>
                </div>
                <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Creative Coding
                </p>
              </article>
            </div>
          </section>

          {/* Contact / Footer */}
          <section
            id="contact"
            aria-labelledby="contact-heading"
            className="mb-8 flex flex-col gap-6 rounded-3xl bg-background/80 p-6 shadow-md backdrop-blur md:mb-12 md:flex-row md:items-center md:justify-between md:p-10"
          >
            <div className="space-y-2">
              <h2 id="contact-heading" className="text-lg font-semibold tracking-tight md:text-xl">
                Let&apos;s build something memorable
              </h2>
              <p className="max-w-xl text-sm text-muted-foreground md:text-base">
                Open to roles, collaborations, and creative projects. Share a brief about what you&apos;re building and
                we&apos;ll take it from there.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button size="lg">Email me</Button>
              <Button size="lg" variant="outline">
                View resume
              </Button>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Index;
