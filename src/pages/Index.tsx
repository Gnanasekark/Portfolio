import { useEffect } from "react";
import { ArrowUpRight, BrainCircuit, Code2, Database, Github, GraduationCap, Languages, Layers3, Linkedin, Sparkles } from "lucide-react";

import PortfolioHero from "@/components/portfolio/PortfolioHero";
import PortfolioSection from "@/components/portfolio/PortfolioSection";
import resumePreview from "@/assets/resume-preview.jpg";

const skillGroups = [
  {
    title: "Programming",
    icon: Code2,
    items: ["Java"],
  },
  {
    title: "Frontend",
    icon: Layers3,
    items: ["React.js", "HTML", "CSS"],
  },
  {
    title: "Databases",
    icon: Database,
    items: ["MySQL", "MongoDB"],
  },
  {
    title: "Workflow",
    icon: Sparkles,
    items: ["Git", "Postman", "Adaptive thinking", "Time management"],
  },
];

const internshipHighlights = [
  "Developed backend APIs using Node.js and Express.js for a real estate marketing and management application.",
  "Built RESTful endpoints for property listings, user enquiries, lead submissions, and contact forms.",
  "Integrated MongoDB for efficient storage and management of property and user data.",
  "Used Postman to test, validate, and debug API flows during development.",
];

const projectHighlights = [
  "Centralized experience for property owners, buyers, tenants, and administrators.",
  "Property listings, user authentication, booking, enquiry flows, and admin dashboards.",
  "Image and document uploads for richer listing management.",
  "Node.js, Express.js, MongoDB, and JWT powering the application stack.",
];

const contactLinks = {
  githubUrl: "https://github.com/",
  linkedinUrl: "https://www.linkedin.com/in/",
};

const avatarUrl = "/profile.jpg";

const projects = [
  {
    title: "Real Estate Operations Platform",
    context: "Major project • 2025",
    description:
      "Full-stack platform for managing property listings, enquiries, and admin workflows, designed to support multiple user roles.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    repoUrl: contactLinks.githubUrl,
    demoUrl: contactLinks.linkedinUrl,
  },
  {
    title: "Developer Portfolio & Resume Site",
    context: "Personal project • 2025",
    description:
      "Responsive portfolio experience (this site) focused on clean typography, strong hierarchy, and clear calls to action for recruiters.",
    stack: ["React.js", "TypeScript", "Tailwind CSS"],
    repoUrl: contactLinks.githubUrl,
  },
  {
    title: "Student Performance Insights Dashboard",
    context: "Academic mini project",
    description:
      "Analytics dashboard that aggregates semester results and visualizes performance trends to help students identify focus areas.",
    stack: ["Java", "MySQL", "Data visualization"],
  },
];

const roleFocus = [
  { label: "Roles", items: ["Frontend Developer (Intern)", "Backend Developer (Intern)", "Full-stack Developer (Fresher)"] },
  { label: "Interests", items: ["React UI engineering", "REST APIs", "Databases", "Authentication & security basics"] },
  { label: "Strengths", items: ["Clean code", "Testing with Postman", "Team collaboration", "Fast learning"] },
];

const education = [
  {
    title: "Bachelor of Engineering — Computer Science and Engineering",
    place: "Adhiyamaan College Of Engineering (Autonomous)",
    meta: "2022 – 2026 • CGPA 7.85",
  },
  {
    title: "Higher Secondary Education",
    place: "Victoria Matric Hr Sec School",
    meta: "2021 – 2022 • 83.1%",
  },
  {
    title: "SSLC",
    place: "Victoria Matric Hr Sec School",
    meta: "2019 – 2020 • 95.4%",
  },
];

const certifications = [
  "Full Stack Development certification through Infosys Springboard.",
  "Deep Learning for Natural Language Processing certification from NPTEL.",
  "Dynamic Web Design course offered by Infochord Technology.",
];

const languagesKnown = ["English", "Tamil", "Telugu"];

const stats = [
  { label: "Graduation", value: "2026" },
  { label: "CGPA", value: "7.85" },
  { label: "Honours", value: "AI & DS" },
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Gnanasekar K",
  jobTitle: "Computer Science Engineering Student",
  email: "gnanasekarg043@gmail.com",
  telephone: "+919790254934",
  sameAs: [contactLinks.githubUrl, contactLinks.linkedinUrl],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bargur",
    addressRegion: "Krishnagiri",
    postalCode: "635104",
    addressCountry: "IN",
  },
  alumniOf: "Adhiyamaan College Of Engineering",
  knowsAbout: ["Java", "React.js", "HTML", "CSS", "MySQL", "MongoDB", "Node.js", "Express.js"],
};

const Index = () => {
  useEffect(() => {
    document.title = "Gnanasekar K | Developer Portfolio";

    const ensureMeta = (name: string, content: string) => {
      let tag = document.querySelector(`meta[name="${name}"]`);

      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", name);
        document.head.appendChild(tag);
      }

      tag.setAttribute("content", content);
    };

    const ensureCanonical = (href: string) => {
      let tag = document.querySelector("link[rel='canonical']");

      if (!tag) {
        tag = document.createElement("link");
        tag.setAttribute("rel", "canonical");
        document.head.appendChild(tag);
      }

      tag.setAttribute("href", href);
    };

    ensureMeta(
      "description",
      "Portfolio of Gnanasekar K, a Computer Science Engineering student building responsive web experiences, APIs, and real estate platform solutions.",
    );
    ensureCanonical(window.location.href);
  }, []);

  return (
    <main className="portfolio-shell pb-10">
      <script dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} type="application/ld+json" />

      <PortfolioHero
        avatarUrl={avatarUrl}
        email="gnanasekarg043@gmail.com"
        githubUrl={contactLinks.githubUrl}
        linkedinUrl={contactLinks.linkedinUrl}
        location="Bargur, Krishnagiri - 635104"
        name="Gnanasekar K"
        phone="+919790254934"
        resumePreview={resumePreview}
        stats={stats}
        summary="Enthusiastic Computer Science graduate focused on responsive interfaces, practical backend systems, and digital experiences that feel clean, reliable, and easy to use."
        title="Computer Science Engineering"
      />

      <div className="container space-y-8 pb-16 md:space-y-10">
        <div className="grid gap-8 xl:grid-cols-[1.08fr_0.92fr]">
          <PortfolioSection
            description="A balanced toolkit across frontend development, databases, and developer workflow tools — shaped by real project work in property tech."
            eyebrow="Capabilities"
            title="Modern web skills with a practical engineering mindset"
          >
            <div className="grid gap-4 md:grid-cols-2">
              {skillGroups.map(({ icon: Icon, items, title }) => (
                <article className="list-card" key={title}>
                  <div className="flex items-center gap-3">
                    <div className="rounded-full border border-border/70 bg-surface p-3 text-primary">
                      <Icon />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">{title}</h3>
                  </div>
                  <div className="tag-cloud mt-5">
                    {items.map((item) => (
                      <span className="skill-chip" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </PortfolioSection>

          <PortfolioSection
            description="I enjoy turning technical requirements into clear, approachable experiences while continuously learning across web and AI domains."
            eyebrow="Profile"
            title="Driven by clarity, adaptability, and continuous learning"
          >
            <div className="space-y-4">
              <div className="list-card">
                <div className="flex items-center gap-3">
                  <div className="rounded-full border border-border/70 bg-surface p-3 text-primary">
                    <GraduationCap />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">Honours Program</h3>
                </div>
                <p className="mt-4 text-base leading-7 text-muted-foreground">
                  Pursuing an Honours program in Artificial Intelligence &amp; Data Science with six specialized subjects focused on practical application and research.
                </p>
              </div>

              <div className="list-card">
                <div className="flex items-center gap-3">
                  <div className="rounded-full border border-border/70 bg-surface p-3 text-primary">
                    <Languages />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">Languages Known</h3>
                </div>
                <div className="tag-cloud mt-5">
                  {languagesKnown.map((language) => (
                    <span className="skill-chip" key={language}>
                      {language}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </PortfolioSection>
        </div>

        <PortfolioSection
          description="This internship sharpened my backend foundations by connecting APIs, data handling, and testing to real-world real estate workflows."
          eyebrow="Internship"
          title="API development experience at Adviyo, Hosur"
        >
          <article className="list-card grid gap-6 lg:grid-cols-[0.72fr_1.28fr]">
            <div>
              <p className="section-eyebrow">June 2025</p>
              <h3 className="mt-3 text-2xl font-semibold text-foreground">Real Estate Web Application</h3>
              <p className="mt-3 text-base leading-7 text-muted-foreground">Worked on backend logic and API integrations for a property-focused platform handling listings, leads, and user interactions.</p>
            </div>

            <ul className="space-y-4">
              {internshipHighlights.map((item) => (
                <li className="rounded-[1.25rem] border border-border/70 bg-surface/80 px-5 py-4 text-base leading-7 text-muted-foreground" key={item}>
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </PortfolioSection>

        <PortfolioSection
          description="A full-stack concept built to streamline real estate operations for multiple user types, from listing creation to secure enquiries."
          eyebrow="Project Spotlight"
          title="Online platform for property listings and real estate operations"
        >
          <div className="grid gap-4 md:grid-cols-2">
            {projectHighlights.map((item) => (
              <article className="metric-card" key={item}>
                <p className="text-lg leading-7 text-foreground">{item}</p>
              </article>
            ))}
          </div>
        </PortfolioSection>

        <PortfolioSection
          description="A selection of work spanning full-stack applications, personal builds, and academic projects that reflect my interests in web development and practical problem solving."
          eyebrow="Projects"
          title="Selected work"
        >
          <div className="grid gap-4 md:grid-cols-3">
            {projects.map((project) => (
              <article className="list-card flex flex-col justify-between" key={project.title}>
                <div>
                  <p className="section-eyebrow">{project.context}</p>
                  <h3 className="mt-3 text-xl font-semibold text-foreground">{project.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{project.description}</p>
                </div>

                <div className="mt-5">
                  <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-primary">Tech stack</p>
                  <div className="tag-cloud mt-3">
                    {project.stack.map((tech) => (
                      <span className="skill-chip" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {project.repoUrl || project.demoUrl ? (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {project.repoUrl ? (
                      <a className="glass-pill" href={project.repoUrl} rel="noreferrer" target="_blank">
                        <Github />
                        GitHub
                      </a>
                    ) : null}
                    {project.demoUrl ? (
                      <a className="glass-pill" href={project.demoUrl} rel="noreferrer" target="_blank">
                        <ArrowUpRight />
                        Live demo
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </PortfolioSection>

        <PortfolioSection
          description="A quick snapshot of the roles I’m targeting and the areas I enjoy building in—helpful context for hiring teams and collaborators."
          eyebrow="Focus"
          title="Role focus"
        >
          <div className="grid gap-4 md:grid-cols-3">
            {roleFocus.map((group) => (
              <article className="metric-card" key={group.label}>
                <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-primary">{group.label}</p>
                <ul className="mt-4 space-y-2">
                  {group.items.map((item) => (
                    <li className="text-base leading-7 text-muted-foreground" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </PortfolioSection>

        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <PortfolioSection
            description="An academic path built on strong school performance and a focused engineering degree in computer science."
            eyebrow="Education"
            title="Academic foundation"
          >
            <div className="space-y-8">
              {education.map((item) => (
                <article className="timeline-row pb-2" key={item.title}>
                  <h3 className="text-xl font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-base leading-7 text-muted-foreground">{item.place}</p>
                  <p className="mt-2 text-sm font-bold uppercase tracking-[0.24em] text-primary">{item.meta}</p>
                </article>
              ))}
            </div>
          </PortfolioSection>

          <PortfolioSection
            description="Certifications and focused study in both full-stack development and AI-related domains reflect a broad, future-facing learning track."
            eyebrow="Growth"
            title="Certifications and specialization"
          >
            <div className="space-y-4">
              {certifications.map((item) => (
                <article className="list-card" key={item}>
                  <div className="flex items-start gap-3">
                    <div className="mt-1 rounded-full border border-border/70 bg-surface p-3 text-primary">
                      <BrainCircuit />
                    </div>
                    <p className="text-base leading-7 text-muted-foreground">{item}</p>
                  </div>
                </article>
              ))}
            </div>
          </PortfolioSection>
        </div>

        <PortfolioSection
          description="The easiest way to reach me is by email, but you can also share a short message here and I’ll get back to you as soon as possible."
          eyebrow="Contact"
          title="Let&apos;s talk about opportunities"
        >
          <div className="grid gap-6 md:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-4">
              <p className="text-base leading-7 text-muted-foreground">
                I&apos;m especially interested in roles where I can work on modern web interfaces, backend APIs, and real-world product features. If
                you have an internship, project collaboration, or entry-level opening, I&apos;d be happy to connect.
              </p>
              <ul className="space-y-2 text-base leading-7 text-muted-foreground">
                <li>• Preferably: web development, full-stack, or backend-focused roles.</li>
                <li>• Comfortable working with React, Node.js / Express.js, MongoDB, and MySQL.</li>
                <li>• Open to remote, hybrid, or on-site internships and fresher positions.</li>
              </ul>
            </div>

            <form
              action="mailto:gnanasekarg043@gmail.com"
              className="section-frame space-y-4"
              encType="text/plain"
              method="POST"
            >
              <div>
                <label className="block text-sm font-medium text-foreground" htmlFor="contact-name">
                  Name
                </label>
                <input
                  className="mt-1 w-full rounded-2xl border border-border/80 bg-background px-3 py-2 text-sm text-foreground shadow-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  id="contact-name"
                  name="name"
                  placeholder="Your name"
                  required
                  type="text"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground" htmlFor="contact-email">
                  Email
                </label>
                <input
                  className="mt-1 w-full rounded-2xl border border-border/80 bg-background px-3 py-2 text-sm text-foreground shadow-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  id="contact-email"
                  name="email"
                  placeholder="you@example.com"
                  required
                  type="email"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground" htmlFor="contact-message">
                  Message
                </label>
                <textarea
                  className="mt-1 min-h-[120px] w-full rounded-2xl border border-border/80 bg-background px-3 py-2 text-sm text-foreground shadow-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  id="contact-message"
                  name="message"
                  placeholder="Share a bit about the role, timeline, and how I can help."
                  required
                />
              </div>
              <button
                className="inline-flex items-center gap-2 rounded-full bg-hero px-5 py-2.5 text-sm font-semibold text-hero-foreground shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:bg-hero/90"
                type="submit"
              >
                <ArrowUpRight className="h-4 w-4" />
                Send message via email
              </button>
              <p className="text-xs leading-6 text-muted-foreground">
                This will open your email client with the details pre-filled, so you can review before sending.
              </p>
            </form>
          </div>
        </PortfolioSection>

        <section className="footer-band">
          <p className="section-eyebrow text-primary-foreground/80">Open to opportunities</p>
          <h2 className="mt-3 text-3xl leading-tight text-hero-foreground md:text-5xl">Ready to contribute to web development teams and product-focused internships.</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-hero-foreground/80">
            If you are looking for a developer who enjoys building responsive interfaces, backend APIs, and practical digital experiences, let&apos;s connect.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="glass-pill bg-surface/10 text-hero-foreground" href="mailto:gnanasekarg043@gmail.com">
              Email Gnanasekar
            </a>
            <a className="glass-pill bg-surface/10 text-hero-foreground" href={contactLinks.githubUrl} rel="noreferrer" target="_blank">
              <Github />
              GitHub
            </a>
            <a className="glass-pill bg-surface/10 text-hero-foreground" href={contactLinks.linkedinUrl} rel="noreferrer" target="_blank">
              <Linkedin />
              LinkedIn
            </a>
            <a className="glass-pill bg-surface/10 text-hero-foreground" download href="/resume.pdf">
              Download Resume
            </a>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Index;
