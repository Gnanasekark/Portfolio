import { ArrowUpRight, Download, Github, Linkedin, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

type PortfolioHeroProps = {
  name: string;
  title: string;
  summary: string;
  location: string;
  email: string;
  phone: string;
  avatarUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  resumePreview: string;
  stats: Array<{ label: string; value: string }>;
};

const PortfolioHero = ({
  name,
  title,
  summary,
  location,
  email,
  phone,
  avatarUrl,
  githubUrl,
  linkedinUrl,
  resumePreview,
  stats,
}: PortfolioHeroProps) => {
  const [avatarReady, setAvatarReady] = useState(true);

  return (
    <section className="container pb-16 pt-8 md:pb-24 md:pt-12">
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="animate-rise motion-reduce:animate-none">
          <div className="hero-kicker">
            <Sparkles />
            <span>{title}</span>
          </div>

          <div className="mt-6 flex items-center gap-4">
            {avatarUrl && avatarReady ? (
              <img
                alt={`${name} profile`}
                className="h-24 w-24 rounded-full border border-border/70 object-cover object-top shadow-card"
                loading="lazy"
                onError={() => setAvatarReady(false)}
                src={avatarUrl}
              />
            ) : null}

            <h1 className="max-w-3xl font-display text-5xl leading-[0.95] tracking-[-0.05em] text-foreground md:text-7xl">
              {name}
            </h1>
          </div>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">{summary}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="glass-pill">
              <MapPin />
              {location}
            </span>
            <a className="glass-pill" href={`mailto:${email}`}>
              <Mail />
              {email}
            </a>
            <a className="glass-pill" href={`tel:${phone}`}>
              <Phone />
              {phone}
            </a>
            {githubUrl ? (
              <a
                aria-label="Open GitHub profile"
                className="glass-pill"
                href={githubUrl}
                rel="noreferrer"
                target="_blank"
              >
                <Github />
                GitHub
              </a>
            ) : null}
            {linkedinUrl ? (
              <a
                aria-label="Open LinkedIn profile"
                className="glass-pill"
                href={linkedinUrl}
                rel="noreferrer"
                target="_blank"
              >
                <Linkedin />
                LinkedIn
              </a>
            ) : null}
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild size="lg" variant="hero">
              <a download href="/Gnanasekar_K.pdf">
                <Download />
                Download Resume
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={`mailto:${email}`}>
                <ArrowUpRight />
                Contact Me
              </a>
            </Button>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <div className="metric-card" key={stat.label}>
                <p className="text-3xl font-semibold text-foreground md:text-4xl">{stat.value}</p>
                <p className="mt-2 text-sm uppercase tracking-[0.24em] text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute inset-6 -z-10 rounded-[2.5rem] bg-gradient-hero opacity-35 blur-3xl" />

          <div className="resume-stage animate-float motion-reduce:animate-none">
            <img
              alt={`Resume preview for ${name}`}
              className="w-full rounded-[1.5rem] border border-border/70 object-cover object-top shadow-glow"
              src={resumePreview}
            />

            <div className="mt-4 rounded-[1.5rem] border border-border/70 bg-surface/90 p-4 shadow-card backdrop-blur-sm">
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-primary">Featured build</p>
              <div className="mt-3 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xl font-semibold text-foreground">Real Estate Operations Platform</p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    Full-stack property listing workflow with authentication, enquiries, uploads, and admin tools.
                  </p>
                </div>
                <div className="rounded-full border border-border/70 bg-panel p-3 text-primary">
                  <ArrowUpRight />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioHero;
