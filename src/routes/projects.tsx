import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, FolderGit2, Github } from "lucide-react";
import { GITHUB_URL, projects } from "@/lib/profile";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Vansh Singh" },
      {
        name: "description",
        content:
          "Full-stack projects by Vansh Singh: a RAG-based search engine, a Paytm-like transaction app, and a course-selling platform.",
      },
      { property: "og:title", content: "Projects — Vansh Singh" },
      {
        property: "og:description",
        content:
          "Full-stack projects by Vansh Singh: a RAG-based search engine, a Paytm-like transaction app, and a course-selling platform.",
      },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <div className="bg-grid">
      <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="animate-rise">
          <p className="font-mono text-sm text-primary">
            <span className="text-muted-foreground">$</span> ls ~/projects
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Projects</h1>
          <p className="mt-3 max-w-xl text-muted-foreground">
            Things I've built while learning full-stack development. Source code
            lives on my{" "}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="text-primary underline-offset-4 hover:underline"
            >
              GitHub
            </a>
            .
          </p>
        </div>

        <div className="mt-12 space-y-6">
          {projects.map((project, i) => (
            <article
              key={project.title}
              className="animate-rise rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary/40 sm:p-8"
              style={{ animationDelay: `${(i + 1) * 120}ms` }}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <FolderGit2 className="h-5 w-5 text-primary" />
                  <h2 className="text-xl font-semibold sm:text-2xl">{project.title}</h2>
                </div>
                <span className="font-mono text-xs text-muted-foreground">{project.date}</span>
              </div>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border bg-secondary px-2 py-1 font-mono text-xs text-secondary-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 font-mono text-xs text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <Github className="h-3.5 w-3.5" />
                  View on GitHub
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-lg border border-dashed border-primary/30 bg-card/50 p-6 text-center">
          <p className="font-mono text-sm text-muted-foreground">
            <span className="text-primary">10+</span> repositories and counting —{" "}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="text-primary underline-offset-4 hover:underline"
            >
              explore them all on GitHub
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
