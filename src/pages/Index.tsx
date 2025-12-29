import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Github, Instagram, Linkedin } from "lucide-react";
import heroVideo from "@/assets/hero-video-portfolio.mp4";

const Index = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [activeSection, setActiveSection] = useState<string>("hero");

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

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("section[id]");
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.4 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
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
                Core Expertise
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
              <div className="hidden items-center gap-3 md:flex">
                <a
                  href="https://www.linkedin.com/in/ansh-rajore-98a7b629b/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-border/70 bg-background/60 p-2 text-muted-foreground shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md transition-colors hover:border-primary/60 hover:text-primary"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href="https://github.com/anshrajore"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-border/70 bg-background/60 p-2 text-muted-foreground shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md transition-colors hover:border-primary/60 hover:text-primary"
                  aria-label="GitHub"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href="https://www.instagram.com/anshrajoreofficial/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-border/70 bg-background/60 p-2 text-muted-foreground shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md transition-colors hover:border-primary/60 hover:text-primary"
                  aria-label="Instagram"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <Button asChild variant="outline" size="sm" className="transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
                  <a href="#contact">Let&apos;s talk</a>
                </Button>
              </div>
            </div>
          </div>
        </header>

        <main id="top" className="container flex flex-1 flex-col gap-24 py-10 md:py-20">
          {/* Scroll progress bullets */}
          <aside className="pointer-events-none fixed inset-y-1/2 right-4 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex">
            {[
              { id: "hero", label: "Hero" },
              { id: "intro", label: "Intro" },
              { id: "about", label: "Expertise" },
              { id: "projects", label: "Work" },
              { id: "contact", label: "Contact" },
            ].map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-label={section.label}
                className={`pointer-events-auto h-2.5 w-2.5 rounded-full border border-border/70 transition-all duration-200 hover:scale-110 ${
                  activeSection === section.id ? "bg-primary" : "bg-background/60"
                }`}
              />
            ))}
          </aside>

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
                <Button size="lg" className="transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg">
                  View selected work
                </Button>
                <Button size="lg" variant="outline" className="transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
                  Get in touch
                </Button>
              </div>
            </div>
          </section>

          {/* Intro */}
          <section
            id="intro"
            aria-labelledby="intro-heading"
            className="space-y-4 rounded-3xl bg-background/70 p-6 shadow-md backdrop-blur md:p-10 animate-fade-in-soft"
          >
            <h2 id="intro-heading" className="text-lg font-semibold tracking-tight md:text-xl">
              Intro
            </h2>
            <div className="space-y-3 text-sm text-muted-foreground md:text-base">
              <p className="max-w-2xl">
                I am a Software Engineer with hands-on experience in full-stack development, artificial intelligence,
                and product-driven engineering. My work spans building scalable systems, intelligent automation, and
                user-focused digital products. I combine strong technical execution with a deep understanding of
                product thinking, allowing me to create solutions that are both functional and impactful.
              </p>
              <p className="max-w-2xl">
                I thrive in fast-paced environments, enjoy ownership-driven roles, and consistently aim to build
                technology that delivers real-world value.
              </p>
            </div>
          </section>

          {/* About */}
          <section
            id="about"
            aria-labelledby="about-heading"
            className="space-y-6 rounded-3xl bg-background/70 p-6 shadow-md backdrop-blur md:p-10 animate-fade-in-soft"
          >
            <div className="space-y-2">
              <h2 id="about-heading" className="text-lg font-semibold tracking-tight md:text-xl">
                Core Expertise
              </h2>
              <p className="max-w-2xl text-sm text-muted-foreground md:text-base">
                A blend of engineering depth, AI experience, and product-first thinking across the stack.
              </p>
            </div>
            <div className="grid gap-4 text-sm text-muted-foreground md:grid-cols-3">
              <div className="rounded-2xl border border-border/70 bg-background/60 p-4 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
                <h3 className="mb-2 text-sm font-medium tracking-tight text-foreground">Engineering &amp; Development</h3>
                <ul className="space-y-1 text-xs text-muted-foreground md:text-sm">
                  <li>Full-Stack Web Development (React, Node.js, TypeScript)</li>
                  <li>Scalable Backend Architecture &amp; REST APIs</li>
                  <li>Database Design &amp; System Optimization</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-border/70 bg-background/60 p-4 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
                <h3 className="mb-2 text-sm font-medium tracking-tight text-foreground">AI &amp; Intelligent Systems</h3>
                <ul className="space-y-1 text-xs text-muted-foreground md:text-sm">
                  <li>Machine Learning &amp; Applied AI Solutions</li>
                  <li>Recommendation Systems &amp; Data Pipelines</li>
                  <li>Prompt Engineering &amp; LLM-based Workflows</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-border/70 bg-background/60 p-4 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
                <h3 className="mb-2 text-sm font-medium tracking-tight text-foreground">
                  Product &amp; Engineering Practices
                </h3>
                <ul className="space-y-1 text-xs text-muted-foreground md:text-sm">
                  <li>System Design &amp; Architecture</li>
                  <li>Performance Optimization &amp; Clean Code</li>
                  <li>Agile Development &amp; Cross-functional Collaboration</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Projects */}
          <section
            id="projects"
            aria-labelledby="projects-heading"
            className="space-y-6 rounded-3xl bg-background/70 p-6 shadow-md backdrop-blur md:p-10 animate-fade-in-soft"
          >
            <div className="space-y-6">
              <div>
                <h2 id="projects-heading" className="text-lg font-semibold tracking-tight md:text-xl">
                  Key Achievements &amp; Experience
                </h2>
                <p className="max-w-xl text-sm text-muted-foreground md:text-base">
                  Recognition, leadership, and products that reflect how I think about engineering and impact.
                </p>
              </div>

              {/* Key Achievements */}
              <div className="space-y-3 rounded-2xl border border-border/70 bg-background/60 p-4 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg md:p-6">
                <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
                  <h3 className="text-sm font-semibold tracking-tight text-foreground md:text-base">Key Achievements</h3>
                  <Button asChild size="sm" variant="outline">
                    <a href="/achievements">
                      View full achievement list
                    </a>
                  </Button>
                </div>
                <ul className="mt-2 space-y-2 text-xs text-muted-foreground md:text-sm">
                  <li>
                    3× Hackathon Winner, recognized for innovation, execution, and real-world problem solving.
                  </li>
                  <li>
                    Founder, NayaMarg – building a tech-driven platform enabling accessible and dignified employment
                    opportunities.
                  </li>
                  <li>
                    Top 10 – BRICS Startup Festival, selected for innovation and social impact.
                  </li>
                  <li>
                    Lead Organizer – SunHacks (Asia&apos;s Largest GenAI Hackathon), managing large-scale operations and
                    technical execution.
                  </li>
                  <li>Led and mentored 20+ engineers and designers across multiple national-level hackathons.</li>
                </ul>
              </div>

              {/* Selected Experience */}
              <div className="grid gap-4 md:grid-cols-2">
                <article className="rounded-2xl border border-border/70 bg-background/60 p-4 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg md:p-6">
                  <h3 className="text-sm font-semibold tracking-tight text-foreground md:text-base">Founder – NayaMarg</h3>
                  <p className="mt-2 text-xs text-muted-foreground md:text-sm">
                    Built a workforce technology platform focused on connecting skilled workers with sustainable job
                    opportunities. Led end-to-end product development, system architecture, and strategic direction
                    while driving real-world adoption.
                  </p>
                </article>
                <article className="rounded-2xl border border-border/70 bg-background/60 p-4 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg md:p-6">
                  <h3 className="text-sm font-semibold tracking-tight text-foreground md:text-base">
                    Lead – SECT India / Dark Arcane
                  </h3>
                  <p className="mt-2 text-xs text-muted-foreground md:text-sm">
                    Directed technical teams across hackathons and innovation challenges, delivering solutions in AI,
                    sustainability, and civic technology.
                  </p>
                </article>
              </div>

              {/* What I&apos;m Known For / Currently Exploring */}
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-border/70 bg-background/60 p-4 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg md:p-6">
                  <h3 className="text-sm font-semibold tracking-tight text-foreground md:text-base">Skills → In Action</h3>
                  <p className="mt-2 text-xs text-muted-foreground md:text-sm">
                    How core skills show up in real work.
                  </p>
                  <div className="mt-3 grid gap-3 text-xs text-muted-foreground md:text-sm">
                    <div>
                      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-muted-foreground">System Design</p>
                      <ul className="mt-1 space-y-1 list-disc pl-4">
                        <li>Architected NayaMarg platform for scalable job matching.</li>
                        <li>Designed end-to-end SunHacks infrastructure for thousands of participants.</li>
                      </ul>
                    </div>
                    <div>
                      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-muted-foreground">LLMs &amp; AI</p>
                      <ul className="mt-1 space-y-1 list-disc pl-4">
                        <li>Applied LLM workflows to automate and improve hackathon operations.</li>
                        <li>Built AI-driven features inside product prototypes during national hackathons.</li>
                      </ul>
                    </div>
                    <div>
                      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-muted-foreground">Leadership</p>
                      <ul className="mt-1 space-y-1 list-disc pl-4">
                        <li>Led SunHacks organising team end-to-end—from partnerships to on-ground execution.</li>
                        <li>Guided teams to podium finishes at Smart Axis My India and Hackprix.</li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl border border-border/70 bg-background/60 p-4 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg md:p-6">
                  <h3 className="text-sm font-semibold tracking-tight text-foreground md:text-base">Currently Exploring</h3>
                  <ul className="mt-2 space-y-2 text-xs text-muted-foreground md:text-sm">
                    <li>Advanced AI systems &amp; LLM-based workflows.</li>
                    <li>Scalable backend architectures.</li>
                    <li>High-performance frontend engineering.</li>
                    <li>Product-led growth &amp; startup ecosystems.</li>
                  </ul>
                </div>
              </div>

              {/* Case Study */}
              <div className="mt-4 rounded-2xl border border-border/70 bg-background/60 p-4 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg md:p-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div className="space-y-2 md:max-w-xl">
                    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                      Case Study
                    </p>
                    <h3 className="text-sm font-semibold tracking-tight text-foreground md:text-base">
                      SunHacks – Scaling a GenAI Hackathon
                    </h3>
                    <p className="text-xs text-muted-foreground md:text-sm">
                      Designed and led SunHacks, a large-scale GenAI hackathon that brought together thousands of
                      builders. I owned the end-to-end experience—from systems and tooling to communication, ops, and
                      on-ground execution.
                    </p>
                    <p className="text-xs text-muted-foreground md:text-sm">
                      The goal: create a space where participants could experiment fearlessly while the underlying
                      systems stayed calm and reliable.
                    </p>
                  </div>
                  <div className="grid flex-1 gap-3 text-xs text-muted-foreground md:grid-cols-3 md:text-[0.7rem]">
                    <div className="rounded-xl border border-border/60 bg-background/80 p-3">
                      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                        System Design
                      </p>
                      <ul className="mt-1 space-y-1 list-disc pl-4">
                        <li>Participant and submission flows that scaled smoothly.</li>
                        <li>Clear ownership across tools, stages, and teams.</li>
                      </ul>
                    </div>
                    <div className="rounded-xl border border-border/60 bg-background/80 p-3">
                      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-muted-foreground">LLMs</p>
                      <ul className="mt-1 space-y-1 list-disc pl-4">
                        <li>Experimented with GenAI helpers for judging and participant support.</li>
                        <li>Shaped prompts and workflows for reliability over hype.</li>
                      </ul>
                    </div>
                    <div className="rounded-xl border border-border/60 bg-background/80 p-3">
                      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                        Leadership
                      </p>
                      <ul className="mt-1 space-y-1 list-disc pl-4">
                        <li>Kept cross-functional teams aligned under time pressure.</li>
                        <li>Balanced sponsor expectations with a builder-first experience.</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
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
              <Button asChild size="lg" className="transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg">
                <a href="mailto:anshrajore1266@gmail.com?subject=Let%27s%20build%20something%20memorable&body=Hi%20Ansh%2C%0D%0A%0D%0AI%27d%20love%20to%20connect%20about...">
                  Email me
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
                <a href="/Ansh_Rajore_Resume.pdf" target="_blank" rel="noreferrer">
                  View resume
                </a>
              </Button>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Index;
