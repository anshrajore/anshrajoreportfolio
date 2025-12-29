import { useEffect } from "react";
import { Linkedin } from "lucide-react";
import recap1 from "@/assets/recap-1.png";
import recap2 from "@/assets/recap-2.png";
import recap3 from "@/assets/recap-3.png";
import recap4 from "@/assets/recap-4.png";
import recap5 from "@/assets/recap-5.png";
import recap6 from "@/assets/recap-6.png";

const Achievements = () => {
  useEffect(() => {
    document.title = "Ansh Rajore | Achievements & 2025 Recap";

    const cards = document.querySelectorAll<HTMLElement>("[data-achievement]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-soft");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    cards.forEach((card) => {
      card.classList.add("opacity-0", "translate-y-3");
      observer.observe(card);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border/60 bg-background/80 backdrop-blur">
        <div className="container flex items-center justify-between py-4">
          <a href="/" className="text-sm font-semibold tracking-tight">
            Ansh Rajore
          </a>
          <nav className="flex items-center gap-6 text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
            <a href="/" className="transition-colors hover:text-foreground">
              Home
            </a>
            <span className="text-[0.65rem] text-muted-foreground">Achievements</span>
          </nav>
        </div>
      </header>

      <main className="container space-y-12 py-10 md:py-16">
        <section
          aria-labelledby="achievements-hero-heading"
          className="mx-auto max-w-3xl space-y-4 text-center animate-hero-float"
        >
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-muted-foreground">2025 Recap</p>
          <h1
            id="achievements-hero-heading"
            className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
          >
            <span className="font-elegant block text-4xl sm:text-5xl md:text-6xl">Building, leading &amp; learning</span>
            <span className="mt-2 block text-xs font-medium uppercase tracking-[0.4em] text-muted-foreground">
              a year in public
            </span>
          </h1>
          <p className="text-sm text-muted-foreground sm:text-base">
            A visual logbook of the stages, hackathons, and communities that shaped my thinking as an engineer and
            founder.
          </p>
        </section>

        <section aria-label="Highlights from 2025" className="space-y-10">
          <div
            className="grid gap-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:items-center"
            data-achievement
          >
            <figure className="overflow-hidden rounded-3xl border border-border/70 bg-background/80 shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
              <img
                src={recap1}
                alt="Organising SunHacks, a large GenAI hackathon with record participation"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </figure>
            <article className="space-y-3 rounded-3xl bg-background/80 p-5 shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
              <h2 className="text-base font-semibold tracking-tight md:text-lg">
                Organised the World&apos;s Largest GenAI Hackathon
              </h2>
              <p className="text-sm text-muted-foreground">
                Led the planning and execution of SUNHACKS, bringing together thousands of innovators to build, learn,
                and compete at scale.
              </p>
              <p className="text-sm text-muted-foreground">
                This experience strengthened my leadership, coordination, and ability to deliver under pressure.
              </p>
              <div className="pt-1">
                <a
                  href="https://www.linkedin.com/posts/ansh-rajore-98a7b629b_istandwithanshrajore-dreambig-innovation-activity-7370777913807409152-9MYF?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEiOLPoBFXwn0OrqECytsL_zdOyxKmHgZmo"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm transition-colors hover:border-primary/60 hover:text-primary"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  <span>See more on LinkedIn</span>
                </a>
              </div>
            </article>
          </div>

          <div
            className="grid gap-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-center"
            data-achievement
          >
            <article className="order-2 space-y-3 rounded-3xl bg-background/80 p-5 shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg md:order-1">
              <h2 className="text-base font-semibold tracking-tight md:text-lg">
                Representing Dark Arcane at National Startup Day
              </h2>
              <p className="text-sm text-muted-foreground">
                Shared our vision on a national stage, interacting with founders, policymakers, and ecosystem leaders.
                It was a crash course in storytelling—compressing complex product thinking into a narrative people can
                instantly connect with.
              </p>
              <p className="text-sm text-muted-foreground">
                Walking off that stage meant more than a talk; it meant owning the responsibility to build for scale.
              </p>
              <div className="pt-1">
                <a
                  href="https://www.linkedin.com/posts/ansh-rajore-98a7b629b_darkarcane-nationalstartupday-innovation-activity-7286257409482743808-KAhG?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEiOLPoBFXwn0OrqECytsL_zdOyxKmHgZmo"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm transition-colors hover:border-primary/60 hover:text-primary"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  <span>See more on LinkedIn</span>
                </a>
              </div>
            </article>
            <figure className="order-1 overflow-hidden rounded-3xl border border-border/70 bg-background/80 shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg md:order-2">
              <img
                src={recap2}
                alt="Speaking and representing Dark Arcane on stage during National Startup Day 2025"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </figure>
          </div>

          <div
            className="grid gap-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] md:items-center"
            data-achievement
          >
            <figure className="overflow-hidden rounded-3xl border border-border/70 bg-background/80 shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
              <img
                src={recap3}
                alt="Presenting and networking at a BRICS entrepreneurship platform"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </figure>
            <article className="space-y-3 rounded-3xl bg-background/80 p-5 shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
              <h2 className="text-base font-semibold tracking-tight md:text-lg">
                Pitching on a BRICS platform
              </h2>
              <p className="text-sm text-muted-foreground">
                Took the stage at a national-level BRICS forum to talk about responsible, scalable technology. It
                reinforced one belief: when your vision is clear and your intent is honest, your voice deserves to be
                heard globally.
              </p>
              <p className="text-sm text-muted-foreground">
                This experience sharpened how I think about impact, policy, and building products that outlive hype
                cycles.
              </p>
              <div className="pt-1">
                <a
                  href="https://www.linkedin.com/posts/ansh-rajore-98a7b629b_brics-entrepreneurship-innovation-activity-7290328046035722240-p4Ce?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEiOLPoBFXwn0OrqECytsL_zdOyxKmHgZmo"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm transition-colors hover:border-primary/60 hover:text-primary"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  <span>See more on LinkedIn</span>
                </a>
              </div>
            </article>
          </div>

          <div
            className="grid gap-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-center"
            data-achievement
          >
            <article className="order-2 space-y-3 rounded-3xl bg-background/80 p-5 shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg md:order-1">
              <h2 className="text-base font-semibold tracking-tight md:text-lg">Leading through chaos – TechUdaan</h2>
              <p className="text-sm text-muted-foreground">
                2025 began with a real leadership stress test: organising TechUdaan when an unexpected bee attack
                disrupted the event. We chose calm execution over panic, prioritising safety while still shipping a
                meaningful experience.
              </p>
              <p className="text-sm text-muted-foreground">
                Moments like this teach more than any playbook—leadership shows up when things stop going to plan.
              </p>
              <div className="pt-1">
                <a
                  href="https://www.linkedin.com/posts/ansh-rajore-98a7b629b_hackprix2025-teamdarkarcane-innovationinmotion-activity-7340278891636260864-OhLY?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEiOLPoBFXwn0OrqECytsL_zdOyxKmHgZmo"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm transition-colors hover:border-primary/60 hover:text-primary"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  <span>See more on LinkedIn</span>
                </a>
              </div>
            </article>
            <figure className="order-1 overflow-hidden rounded-3xl border border-border/70 bg-background/80 shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg md:order-2">
              <img
                src={recap4}
                alt="TechUdaan event team photos and press coverage after overcoming unexpected challenges"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </figure>
          </div>

          <div
            className="grid gap-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:items-center"
            data-achievement
          >
            <figure className="overflow-hidden rounded-3xl border border-border/70 bg-background/80 shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
              <img
                src={recap5}
                alt="Winning Smart Axis My India hackathon with a large cheque and event badge"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </figure>
            <article className="space-y-3 rounded-3xl bg-background/80 p-5 shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
              <h2 className="text-base font-semibold tracking-tight md:text-lg">
                Smart Axis My India – 1st Runner Up
              </h2>
              <p className="text-sm text-muted-foreground">
                From idea to execution, this hackathon validated our ability to solve real problems under pressure.
                Long nights of prototyping, refining user flows, and aligning on a crisp narrative paid off in front of
                judges and users.
              </p>
              <p className="text-sm text-muted-foreground">
                It strengthened my belief that speed and quality can co-exist when the team shares the same intent.
              </p>
              <div className="pt-1">
                <a
                  href="https://www.linkedin.com/posts/ansh-rajore-98a7b629b_istandwithanshrajore-dreambig-innovation-activity-7370777913807409152-9MYF?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEiOLPoBFXwn0OrqECytsL_zdOyxKmHgZmo"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm transition-colors hover:border-primary/60 hover:text-primary"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  <span>See more on LinkedIn</span>
                </a>
              </div>
            </article>
          </div>

          <div
            className="grid gap-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-center"
            data-achievement
          >
            <article className="order-2 space-y-3 rounded-3xl bg-background/80 p-5 shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg md:order-1">
              <h2 className="text-base font-semibold tracking-tight md:text-lg">
                Hackprix National – 1st Runner Up
              </h2>
              <p className="text-sm text-muted-foreground">
                Competing with top minds from across the country taught me that consistency beats luck. Every round
                demanded sharper problem framing, clearer communication, and tighter execution.
              </p>
              <p className="text-sm text-muted-foreground">
                These hackathons weren&apos;t just competitions—they were high-speed environments to test how I think, build,
                and lead.
              </p>
              <div className="pt-1">
                <a
                  href="https://www.linkedin.com/posts/ansh-rajore-98a7b629b_istandwithanshrajore-dreambig-innovation-activity-7370777913807409152-9MYF?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEiOLPoBFXwn0OrqECytsL_zdOyxKmHgZmo"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm transition-colors hover:border-primary/60 hover:text-primary"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  <span>See more on LinkedIn</span>
                </a>
              </div>
            </article>
            <figure className="order-1 overflow-hidden rounded-3xl border border-border/70 bg-background/80 shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg md:order-2">
              <img
                src={recap6}
                alt="Receiving Hackprix national hackathon prize and standing beside event banner"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </figure>
          </div>
        </section>

        <section
          aria-labelledby="achievements-outro-heading"
          className="mx-auto max-w-3xl space-y-4 border-t border-border/60 pt-10 text-center"
        >
          <h2 id="achievements-outro-heading" className="text-lg font-semibold tracking-tight md:text-xl">
            More than trophies
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            Every stage, panel, and hackathon here shaped how I build today—calm under pressure, obsessed with
            execution, and always anchored in real-world impact.
          </p>
          <a
            href="/#contact"
            className="inline-flex items-center justify-center rounded-full border border-border/70 bg-background/80 px-5 py-2 text-sm font-medium text-foreground shadow-sm transition-colors hover:border-primary/60 hover:text-primary"
          >
            Back to portfolio
          </a>
        </section>
      </main>
    </div>
  );
};

export default Achievements;
