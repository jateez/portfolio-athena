import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

import GithubIcon from "@/components/github-icon";
import Tag from "@/components/tag";
import type { Project } from "@/data/projects";
import { EXTERNAL_LINK_PROPS } from "@/data/site";

type Props = {
  project: Project;
  /** Use "h2" when the card sits directly under the page <h1>. */
  headingAs?: "h2" | "h3";
  /** Load the image right away (for cards visible on first paint). */
  eager?: boolean;
  /** Keep cards balanced on the 3-column home grid by capping visible tags and hiding long notes. */
  compact?: boolean;
};

export default function ProjectCard({
  project,
  headingAs: Heading = "h3",
  eager = false,
  compact = false,
}: Props) {
  const { name, description, techStacks, repoUrl, appUrl, image, ongoing, note } = project;
  const visibleTags = compact ? techStacks.slice(0, 4) : techStacks;
  const extraCount = techStacks.length - visibleTags.length;

  return (
    <article className="group flex flex-col card transition duration-200 hover:-translate-y-1">
      <div className="relative aspect-video overflow-hidden border-b-2 border-line bg-tag">
        {image ? (
          <Image
            src={image}
            alt={name}
            fill
            sizes={compact ? "(min-width: 768px) 280px, 100vw" : "(min-width: 768px) 420px, 100vw"}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : "auto"}
            className="object-cover transition duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full flex-col bg-tag bg-dots">
            <div className="flex items-center gap-1.5 border-b-2 border-line/20 bg-surface/60 px-3 py-1.5">
              <span className="size-2 rounded-full border border-line bg-bg" />
              <span className="size-2 rounded-full border border-line bg-bg" />
              <span className="size-2 rounded-full border border-line bg-bg" />
              <span className="ml-auto truncate font-mono text-[10px] font-medium text-muted">
                {techStacks[0] ?? "project"}
              </span>
            </div>
            <div className="flex flex-1 items-center justify-center gap-3 px-4">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-lg border-2 border-line bg-surface font-heading text-2xl font-extrabold text-fg shadow-brutal-sm">
                {name.slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="truncate font-heading text-sm font-extrabold text-fg">{name}</p>
                <p className="truncate text-xs text-muted">{techStacks.slice(0, 2).join(" · ")}</p>
              </div>
            </div>
          </div>
        )}
        {ongoing && (
          <span className="absolute top-2.5 right-2.5 rounded-md border-2 border-line bg-surface px-2 py-0.5 text-[11px] font-bold tracking-wide text-accent uppercase shadow-brutal-sm">
            WIP
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3.5 p-5">
        <div className="flex items-start justify-between gap-2">
          <Heading className="font-heading text-lg leading-snug font-extrabold md:text-xl">
            {name}
          </Heading>
        </div>

        <p className={`text-sm leading-relaxed text-fg/90 ${compact ? "line-clamp-4" : ""}`}>
          {description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {visibleTags.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
          {extraCount > 0 && <Tag>+{extraCount}</Tag>}
        </div>

        {!compact && note && (
          <p className="border-l-2 border-accent pl-3 text-xs leading-relaxed text-muted">{note}</p>
        )}

        {(repoUrl || appUrl) && (
          <div className="mt-auto flex flex-wrap gap-2 pt-2">
            {repoUrl && (
              <a
                href={repoUrl}
                {...EXTERNAL_LINK_PROPS}
                aria-label={`${name} source code`}
                className="inline-flex items-center gap-1.5 rounded-md border-2 border-line bg-bg px-2.5 py-1 text-xs font-semibold shadow-brutal-sm transition duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:bg-surface hover:shadow-none"
              >
                <GithubIcon size={14} /> Code
              </a>
            )}
            {appUrl && (
              <a
                href={appUrl}
                {...EXTERNAL_LINK_PROPS}
                aria-label={`Open ${name}`}
                className="inline-flex items-center gap-1 rounded-md border-2 border-line bg-accent px-2.5 py-1 text-xs font-semibold text-accent-fg shadow-brutal-sm transition duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
              >
                Live <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
