import { Calendar } from "lucide-react";
import type { Metadata } from "next";

import PageHeader, { Highlight } from "@/components/page-header";
import { experiences } from "@/data/experiences";
import { formatDateRange } from "@/lib/format-date-range";

export const metadata: Metadata = { title: "Experiences" };

export default function ExperiencesPage() {
  return (
    <>
      <PageHeader
        title={
          <>
            Experiences that <Highlight>shaped</Highlight> my journey
          </>
        }
      >
        Each experience brought a mix of fun, challenges, lessons, and memories. The common thread
        across them is how they each contributed to my growth, helping me become a better engineer
        and teammate.
      </PageHeader>

      <ol className="ml-2 border-l-2 border-line">
        {experiences.map((experience, index) => {
          const isCurrent = !experience.end;
          return (
            <li
              key={`${experience.title}-${experience.organization}`}
              className="animate-enter relative pb-8 pl-6 last:pb-0 sm:pl-8"
              style={{ "--enter-delay": `${index * 40}ms` } as React.CSSProperties}
            >
              <span
                className={`absolute top-6 -left-[9px] size-4 rounded-full border-2 border-line ${
                  isCurrent ? "bg-accent" : "bg-surface"
                }`}
              />
              <div className="card p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h2 className="font-heading text-lg font-extrabold sm:text-xl">
                      {experience.title}
                    </h2>
                    <p className="mt-0.5 text-sm font-medium text-accent">
                      {experience.organization}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 text-xs font-semibold ${
                      isCurrent
                        ? "border-line bg-accent text-accent-fg shadow-brutal-sm"
                        : "border-line/30 bg-tag text-fg"
                    }`}
                  >
                    <Calendar size={12} aria-hidden="true" />
                    {formatDateRange(experience.start, experience.end)}
                  </span>
                </div>
                <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                  {experience.description}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
