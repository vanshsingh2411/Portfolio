import { createFileRoute } from "@tanstack/react-router";
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, LOCATION, PHONE } from "@/lib/profile";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Vansh Singh" },
      {
        name: "description",
        content:
          "Get in touch with Vansh Singh — email, LinkedIn, and GitHub. Open to internships, collaborations, and interesting problems.",
      },
      { property: "og:title", content: "Contact — Vansh Singh" },
      {
        property: "og:description",
        content:
          "Get in touch with Vansh Singh — email, LinkedIn, and GitHub. Open to internships, collaborations, and interesting problems.",
      },
    ],
  }),
  component: ContactPage,
});

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/vanshsinghcse",
    href: LINKEDIN_URL,
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/vanshsingh2411",
    href: GITHUB_URL,
  },
  {
    icon: Phone,
    label: "Phone",
    value: PHONE,
    href: `tel:${PHONE.replace(/\s/g, "")}`,
  },
];

function ContactPage() {
  return (
    <div className="bg-grid">
      <div className="bg-glow">
        <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-24">
          <div className="animate-rise">
            <p className="font-mono text-sm text-primary">
              <span className="text-muted-foreground">$</span> ping vansh
              <span className="caret-blink ml-1 inline-block h-4 w-2 translate-y-0.5 bg-primary" />
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Get in touch</h1>
            <p className="mt-3 max-w-xl text-muted-foreground">
              I'm open to internships, collaborations, and interesting problems.
              The fastest way to reach me is email — I usually reply within a day.
            </p>
            <p className="mt-3 flex items-center gap-2 font-mono text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              {LOCATION}
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {channels.map((channel, i) => (
              <a
                key={channel.label}
                href={channel.href}
                target={channel.href.startsWith("http") ? "_blank" : undefined}
                rel={channel.href.startsWith("http") ? "noreferrer" : undefined}
                className="animate-rise group flex items-center gap-4 rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/40"
                style={{ animationDelay: `${(i + 1) * 100}ms` }}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-border bg-secondary transition-colors group-hover:border-primary/40">
                  <channel.icon className="h-5 w-5 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    {channel.label}
                  </p>
                  <p className="truncate text-sm font-medium text-foreground">{channel.value}</p>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-12 rounded-lg border border-border bg-card p-6 font-mono text-sm">
            <p className="text-muted-foreground">
              <span className="text-primary">$</span> echo $MOTTO
            </p>
            <p className="mt-3 text-foreground">
              "I love learning about technology and am eager to use it to make a
              positive impact on people's lives."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
