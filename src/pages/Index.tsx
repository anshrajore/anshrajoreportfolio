import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Github, Instagram, Linkedin, MessageCircle, Target, Workflow } from "lucide-react";
import heroVideo from "@/assets/hero-video-portfolio.mp4";
import profileImage from "@/assets/profile.png";
import nayamargLogo from "@/assets/nayamarg-logo.jpeg";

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
                NayaMarg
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
             <div className="grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)] md:items-center">
               <div className="max-w-3xl space-y-6 rounded-3xl bg-background/60 p-6 shadow-lg backdrop-blur-md md:p-10 animate-hero-float">
                 <div className="flex items-center gap-3">
                   <img
                     src={nayamargLogo}
                     alt="NayaMarg logo – Connecting People to Opportunities"
                     className="h-10 w-10 rounded-full border border-border/70 bg-background/80 object-contain p-1 shadow-sm"
                     loading="lazy"
                   />
                   <p className="text-xs font-medium uppercase tracking-[0.35em] text-muted-foreground">Founder · NayaMarg</p>
                 </div>
                 <h1
                   id="hero-heading"
                   className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
                 >
                   Building NayaMarg – AI-powered workforce platform for India
                 </h1>
                 <p className="max-w-xl text-balance text-sm text-muted-foreground sm:text-base">
                   I started NayaMarg with a simple belief: access to dignified work should not depend on connections,
                   location, or privilege. I am building a workforce platform that uses AI, automation, and thoughtful
                   product design to connect skilled workers with the right opportunities at the right time.
                 </p>
                 <div className="space-y-3 pt-2 text-xs text-muted-foreground sm:text-sm">
                   <p>
                     Today&apos;s employment ecosystem is fragmented. NayaMarg is my attempt to build an infrastructure layer
                     for India&apos;s workforce economy—simplifying hiring while protecting trust, dignity, and scale.
                   </p>
                 </div>
                 <div className="flex flex-wrap gap-3 pt-4">
                   <Button size="lg" className="transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg">
                     See NayaMarg in action
                   </Button>
                   <Button
                     size="lg"
                     variant="outline"
                     className="transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
                   >
                     Talk about founder roles
                   </Button>
                 </div>
               </div>
               <div className="mx-auto flex max-w-xs items-center justify-center md:max-w-sm">
                 <div className="relative w-full max-w-xs rounded-3xl border border-border/70 bg-background/80 p-2 shadow-lg backdrop-blur-md animate-hero-float">
                   <div className="relative overflow-hidden rounded-2xl">
                     <img
                       src={profileImage}
                       alt="Portrait of Ansh Rajore, founder of NayaMarg and Software Engineer"
                       className="h-full w-full object-cover"
                       loading="lazy"
                     />
                     <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                   </div>
                   <div className="mt-3 space-y-1 px-1 pb-1 text-xs text-muted-foreground">
                     <p className="text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                       Ansh Rajore
                     </p>
                     <p className="text-foreground">Founder, NayaMarg · Software Engineer</p>
                     <p className="text-[0.7rem]">
                       Building AI-native systems that create opportunity, dignity, and stability for workers.
                     </p>
                   </div>
                 </div>
               </div>
             </div>
           </section>
 
           {/* Intro / NayaMarg story */}
          <section
             id="intro"
             aria-labelledby="intro-heading"
             className="space-y-4 rounded-3xl bg-background/70 p-6 shadow-md backdrop-blur md:p-10 animate-fade-in-soft nayamarg-accent-card"
           >
             <div className="flex items-center gap-3">
               <img
                 src={nayamargLogo}
                 alt="NayaMarg logo – Connecting People to Opportunities"
                 className="h-8 w-8 rounded-full border border-border/70 bg-background/80 object-contain p-1 shadow-sm"
                 loading="lazy"
               />
               <h2 id="intro-heading" className="text-lg font-semibold tracking-tight md:text-xl">
                 Why I&apos;m building NayaMarg
               </h2>
             </div>
             <div className="space-y-3 text-sm text-muted-foreground md:text-base">
               <p className="max-w-2xl">
                 Coming from a background where I&apos;ve closely seen the challenges faced by blue-collar and semi-skilled
                 workers, I realized the problem wasn&apos;t a lack of talent—it was the absence of a reliable system that
                 connects people to the right opportunities at the right time.
               </p>
               <p className="max-w-2xl">
                 NayaMarg exists to fix that disconnect. We use AI-powered communication, automation workflows, and
                 data-driven decision layers to make hiring simpler for employers and more reliable and dignified for
                 workers.
               </p>
               <p className="max-w-2xl">
                 My long-term vision is to build NayaMarg as an infrastructure layer for India&apos;s workforce economy—where
                 technology quietly powers opportunity, trust, and stability for millions of workers.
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

          {/* How I Work */}
          <section
            id="how-i-work"
            aria-labelledby="how-i-work-heading"
            className="space-y-6 rounded-3xl bg-background/70 p-6 shadow-md backdrop-blur md:p-10 animate-fade-in-soft"
          >
            <div className="space-y-2">
              <h2 id="how-i-work-heading" className="text-lg font-semibold tracking-tight md:text-xl">
                How I Work - Ansh Rajore&apos;s Engineering Philosophy
              </h2>
              <p className="max-w-2xl text-sm text-muted-foreground md:text-base">
                A practical, founder-style way of building products that balances speed, quality, and real-world impact.
              </p>
            </div>
            <div className="grid gap-4 text-sm text-muted-foreground md:grid-cols-3">
              <div className="rounded-2xl border border-border/70 bg-background/60 p-4 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-2 flex items-center gap-2 text-foreground">
                  <Target className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-medium tracking-tight">Bias to ship, without shipping junk</h3>
                </div>
                <p className="text-xs text-muted-foreground md:text-sm">
                  I move fast on the 80% that matters, then tighten the last 20% with small, high-leverage iterations instead of
                  endless planning.
                </p>
              </div>
              <div className="rounded-2xl border border-border/70 bg-background/60 p-4 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-2 flex items-center gap-2 text-foreground">
                  <Workflow className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-medium tracking-tight">Data-informed, founder mindset</h3>
                </div>
                <p className="text-xs text-muted-foreground md:text-sm">
                  I treat every feature like a mini product: clarify whose life it improves, define success upfront, and use
                  data to decide what to simplify or scale.
                </p>
              </div>
              <div className="rounded-2xl border border-border/70 bg-background/60 p-4 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-2 flex items-center gap-2 text-foreground">
                  <MessageCircle className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-medium tracking-tight">Over-communicate and de-risk</h3>
                </div>
                <p className="text-xs text-muted-foreground md:text-sm">
                  I share tradeoffs early, surface unknowns, and keep stakeholders in the loop so there are no surprises - just
                  predictable, compounding progress.
                </p>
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
                  <Button asChild size="sm">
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
                  <h3 className="text-sm font-semibold tracking-tight text-foreground md:text-base">Automation &amp; n8n Expert</h3>
                  <p className="mt-2 text-xs text-muted-foreground md:text-sm">
                    Design and ship end-to-end automation systems using n8n—connecting tools, building resilient
                    workflows, and adding intelligence layers so products scale without adding operational chaos.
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
                    <li>Production-grade LLM systems: retrieval, evaluation, and safety for real users.</li>
                    <li>Scalable backend architectures that stay simple to operate and debug.</li>
                    <li>High-performance frontends that feel cinematic but ship in milliseconds.</li>
                    <li>Product-led growth loops for early-stage products and communities.</li>
                    <li>Bringing AI into everyday workflows for teams who aren&apos;t &quot;AI experts&quot; yet.</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Recommendations */}
          <section
            id="recommendations"
            aria-labelledby="recommendations-heading"
            className="space-y-6 rounded-3xl bg-background/70 p-6 shadow-md backdrop-blur md:p-10 animate-fade-in-soft"
          >
            <div className="space-y-2">
              <h2 id="recommendations-heading" className="text-lg font-semibold tracking-tight md:text-xl">
                Recommendations
              </h2>
              <p className="max-w-2xl text-sm text-muted-foreground md:text-base">
                How people who&apos;ve built with me describe my work, ownership, and impact.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <article className="flex flex-col rounded-2xl border border-border/70 bg-background/60 p-4 text-sm text-muted-foreground shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg md:p-6">
                <header className="mb-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">From</p>
                  <h3 className="text-sm font-semibold tracking-tight text-foreground">Tanishq Tiwari</h3>
                  <p className="text-xs text-muted-foreground">
                    4× Hackathon Winner · Mentor @ Leads Community, Sandip University · Microsoft Certified: Azure AI
                    Fundamentals · AI/ML &amp; Data Science Engineer
                  </p>
                  <p className="mt-1 text-[0.7rem] text-muted-foreground">December 23, 2025 · Studied together</p>
                </header>
                <p className="flex-1 text-xs md:text-sm">
                  Ansh Rajore is a highly driven and innovative individual with a strong ability to turn ideas into impactful
                  solutions. His technical skills combined with a sharp problem solving mindset make him stand out in
                  competitive environments like hackathons and real world projects. Ansh approaches every challenge with
                  curiosity, dedication and clarity of thought. He is a reliable team player, a quick learner and someone who
                  consistently delivers quality results. I strongly recommend Ansh for any opportunity where passion,
                  technology and execution matter.
                </p>
                <a
                  href="https://www.linkedin.com/in/ansh-rajore-98a7b629b/"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 text-xs font-medium text-primary underline-offset-4 hover:underline"
                >
                  View on LinkedIn – Please scroll to the Recommendations section
                </a>
              </article>

              <article className="flex flex-col rounded-2xl border border-border/70 bg-background/60 p-4 text-sm text-muted-foreground shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg md:p-6">
                <header className="mb-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">From</p>
                  <h3 className="text-sm font-semibold tracking-tight text-foreground">Sai Kannadkar</h3>
                  <p className="text-xs text-muted-foreground">
                    CS Junior · Building SECT 2.0 · Dev @ Heart · Building with AI/ML · Student Council
                  </p>
                  <p className="mt-1 text-[0.7rem] text-muted-foreground">December 23, 2025 · Worked on the same team</p>
                </header>
                <p className="flex-1 text-xs md:text-sm">
                  I highly recommend Ansh for opportunities in AI development, hackathons, early-stage startups, and tech
                  leadership roles. What really stands out about Ansh is his initiative and ownership. In fast-moving,
                  high-pressure environments like national hackathons and startup ecosystems, he doesn&apos;t wait for
                  instructions – he takes charge, adapts quickly, and gets things done. As the lead organiser of SUNHacks,
                  positioned as Asia&apos;s largest GenAI hackathon, Ansh played a key role in bringing together 2000+ students
                  and 600+ teams. From shaping meaningful problem statements to managing large-scale operations and
                  coordinating with mentors, partners, and communities, he handled it all with clarity and confidence. More
                  than just an event, SUNHacks reflects Ansh&apos;s vision to build a strong AI and ML culture, giving students
                  and builders a platform to experiment with Generative AI, ship fast, and work with modern tools and APIs.
                  Any team looking for someone who combines hands-on AI and ML experience with the ability to lead and scale
                  large GenAI initiatives will find immense value in Ansh and his work.
                </p>
                <a
                  href="https://www.linkedin.com/in/ansh-rajore-98a7b629b/"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 text-xs font-medium text-primary underline-offset-4 hover:underline"
                >
                  View on LinkedIn – Please scroll to the Recommendations section
                </a>
              </article>

              <article className="flex flex-col rounded-2xl border border-border/70 bg-background/60 p-4 text-sm text-muted-foreground shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg md:p-6">
                <header className="mb-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">From</p>
                  <h3 className="text-sm font-semibold tracking-tight text-foreground">Tejas Jadhav</h3>
                  <p className="text-xs text-muted-foreground">Founder SECT India · Building ELRON · UN Intern</p>
                  <p className="mt-1 text-[0.7rem] text-muted-foreground">December 23, 2025 · Worked on the same team</p>
                </header>
                <p className="flex-1 text-xs md:text-sm">
                  I&apos;ve worked closely with Ansh and have seen firsthand how reliably he takes ownership and delivers. He has a
                  strong ability to turn ideas into practical outcomes, whether leading Team Dark Arcane in demanding
                  hackathons or handling the responsibility of organizing large-scale initiatives like SunHacks. Ansh brings
                  solid technical depth in AI/ML along with a calm, disciplined leadership style. He follows through, makes
                  thoughtful decisions, and consistently raises the quality of work around him. I would confidently recommend
                  him for roles in AI, startups, and teams that value execution and impact.
                </p>
                <a
                  href="https://www.linkedin.com/in/ansh-rajore-98a7b629b/"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 text-xs font-medium text-primary underline-offset-4 hover:underline"
                >
                  View on LinkedIn – Please scroll to the Recommendations section
                </a>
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
