import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, GraduationCap, MapPin } from "lucide-react";
import { achievements, education, skills, LOCATION } from "@/lib/profile";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vansh Singh — CSE Undergrad & Full-Stack Developer" },
      {
        name: "description",
        content:
          "Portfolio of Vansh Singh, a Computer Science undergrad at Graphic Era Hill University building full-stack apps with Node.js, React, and PostgreSQL.",
      },
      { property: "og:title", content: "Vansh Singh — CSE Undergrad & Full-Stack Developer" },
      {
        property: "og:description",
        content:
          "Full-stack developer in the making: Node.js, React, PostgreSQL. 350+ LeetCode problems, national hackathon finalist.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div className="bg-grid">
      {/* Hero */}
      <section className="bg-glow">
        <div className="mx-auto max-w-5xl px-4 pb-20 pt-24 sm:px-6 sm:pt-32">
          <div className="animate-rise">
            <p className="font-mono text-sm text-primary">
              <span className="text-muted-foreground">$</span> whoami
              <span className="caret-blink ml-1 inline-block h-4 w-2 translate-y-0.5 bg-primary" />
            </p>
            <h1 className="mt-6 text-5xl font-bold tracking-tight sm:text-7xl">
              Vansh Singh
            </h1>
            <p className="mt-4 max-w-xl text-lg text-muted-foreground sm:text-xl">
              Computer Science undergrad building full-stack products with
              Node.js, React, and PostgreSQL — and learning something new every day.
            </p>
            <p className="mt-3 flex items-center gap-2 font-mono text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              {LOCATION}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                View my projects
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <p className="font-mono text-sm text-primary">
            <span className="text-muted-foreground">$</span> ls ~/skills
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight">Technical Skills</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((group) => (
              <div
                key={group.label}
                className="rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/40"
              >
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                  {group.label}
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-border bg-secondary px-2 py-1 font-mono text-xs text-secondary-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <p className="font-mono text-sm text-primary">
            <span className="text-muted-foreground">$</span> cat education.txt
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight">Education</h2>
          <div className="mt-8 space-y-4">
            {education.map((edu) => (
              <div
                key={edu.school}
                className="flex gap-4 rounded-lg border border-border bg-card p-5"
              >
                <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <h3 className="font-semibold">{edu.school}</h3>
                    <span className="font-mono text-xs text-muted-foreground">{edu.period}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{edu.detail}</p>
                  <p className="mt-1 font-mono text-xs text-terminal-dim">{edu.extra}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <p className="font-mono text-sm text-primary">
            <span className="text-muted-foreground">$</span> grep -r "achievements"
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight">Achievements & Certifications</h2>
          <ul className="mt-8 space-y-3">
            {achievements.map((item) => (
              <li key={item} className="flex gap-3 rounded-lg border border-border bg-card p-4">
                <Award className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="text-sm text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
