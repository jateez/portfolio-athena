import { ArrowRight, Award, Cloud, Code2, Layout, Server } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Highlight } from "@/components/page-header";
import ProjectCard from "@/components/project-card";
import Tag from "@/components/tag";
import { featuredProjects, projects } from "@/data/projects";
import { EXTERNAL_LINK_PROPS, ROUTES, site, skillGroups } from "@/data/site";

const SKILL_ICONS = [Code2, Layout, Server, Cloud] as const;

const HIGHLIGHTS = [
  {
    label: "Currently",
    value: "Software Engineer at BRI",
    href: ROUTES.experiences,
    internal: true,
  },
  {
    label: "Google Cloud",
    value: "Associate Cloud Engineer",
    href: site.credlyUrl,
    internal: false,
  },
  {
    label: "Bangkit & Hacktiv8",
    value: "Top 10% · Honor Awardee",
  },
];

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="animate-enter flex flex-col-reverse items-start justify-between gap-8 md:flex-row md:items-center md:gap-12">
        <div className="min-w-0 flex-1 space-y-4">
          <p className="inline-flex items-center gap-2 rounded-md border-2 border-line bg-surface px-2.5 py-1 text-xs font-semibold shadow-brutal-sm">
            <span className="size-2 rounded-xs bg-accent" aria-hidden="true" />
            Hello, welcome!
          </p>

          <div className="space-y-1">
            <h1 className="font-heading text-3xl font-extrabold tracking-tight md:text-5xl">
              I&apos;m {site.name}!
            </h1>
            <p className="font-heading text-xl font-bold text-fg/90 md:text-2xl">
              Software Engineer with <Highlight>high curiosity</Highlight>
            </p>
          </div>

          <p className="max-w-xl leading-relaxed text-muted">
            I love building software that makes a real difference in people&apos;s everyday lives —
            it&apos;s a big reason I work in banking, where reliable systems reach millions of
            people. I graduated in Computer Science from Brawijaya University, hold the{" "}
            <a
              href={site.credlyUrl}
              {...EXTERNAL_LINK_PROPS}
              className="font-medium text-accent underline decoration-2 underline-offset-4 transition hover:opacity-80"
            >
              Google Certified Associate Cloud Engineer
            </a>{" "}
            credential, and enjoy working across the stack from backend services to clean
            interfaces.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href={ROUTES.projects}
              className="inline-flex items-center gap-2 rounded-md border-2 border-line bg-accent px-4 py-2 font-heading text-sm font-bold text-accent-fg shadow-brutal transition duration-150 hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
            >
              Explore projects <ArrowRight size={16} />
            </Link>
            <Link
              href={ROUTES.experiences}
              className="inline-flex items-center gap-2 rounded-md border-2 border-line bg-surface px-4 py-2 font-heading text-sm font-bold shadow-brutal transition duration-150 hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
            >
              My journey
            </Link>
          </div>
        </div>

        <div className="mx-auto shrink-0 md:mx-0">
          <div className="size-44 overflow-hidden rounded-2xl border-2 border-line bg-bg shadow-brutal transition duration-300 hover:-rotate-2 md:size-52">
            <Image
              src="/avatar.jpg"
              alt="Hand-painted Chiikawa-style watercolor illustration of a determined little bear in a cobalt-blue hoodie furiously typing on a laptop beside a steaming mug of coffee"
              width={208}
              height={208}
              priority
              className="size-full object-cover"
            />
          </div>
        </div>
      </section>

      <section
        aria-label="Highlights"
        className="animate-enter grid gap-3 sm:grid-cols-3"
        style={{ "--enter-delay": "60ms" } as React.CSSProperties}
      >
        {HIGHLIGHTS.map((item) => {
          const content = (
            <div className="flex items-start gap-2.5 p-3.5">
              <Award size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-medium text-muted">{item.label}</p>
                <p className="truncate font-heading text-sm font-bold">{item.value}</p>
              </div>
            </div>
          );
          return item.href && item.internal ? (
            <Link
              key={item.label}
              href={item.href}
              className="card transition duration-150 hover:-translate-y-0.5"
            >
              {content}
            </Link>
          ) : item.href ? (
            <a
              key={item.label}
              href={item.href}
              {...EXTERNAL_LINK_PROPS}
              className="card transition duration-150 hover:-translate-y-0.5"
            >
              {content}
            </a>
          ) : (
            <div key={item.label} className="card">
              {content}
            </div>
          );
        })}
      </section>

      <section
        className="animate-enter"
        style={{ "--enter-delay": "120ms" } as React.CSSProperties}
      >
        <SectionTitle>Technologies I work with</SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = SKILL_ICONS[index % SKILL_ICONS.length];
            return (
              <div key={group.title} className="card p-5">
                <div className="mb-3 flex items-center gap-2">
                  <Icon size={16} className="text-accent" aria-hidden="true" />
                  <h3 className="font-heading text-sm font-bold tracking-wide uppercase">
                    {group.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <Tag key={skill}>{skill}</Tag>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section
        className="animate-enter"
        style={{ "--enter-delay": "180ms" } as React.CSSProperties}
      >
        <SectionTitle>Featured projects</SectionTitle>
        <div className="grid gap-6 md:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.name} project={project} eager={index === 0} compact />
          ))}
        </div>
        <Link
          href={ROUTES.projects}
          className="mt-6 flex items-center justify-center gap-2 card py-3 font-heading font-bold transition duration-150 hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
        >
          See all {projects.length} projects <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-6 inline-block border-b-3 border-accent pb-1 font-heading text-xl font-extrabold">
      {children}
    </h2>
  );
}
