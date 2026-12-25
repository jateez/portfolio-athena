export default function PageHeader({
  title,
  children,
}: {
  title: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className="animate-enter mb-10">
      <h1 className="font-heading text-3xl font-extrabold md:text-4xl">{title}</h1>
      {children && <p className="mt-4 max-w-2xl leading-relaxed text-muted">{children}</p>}
    </header>
  );
}

/** Accent color for an emphasized word in a heading. */
export function Highlight({ children }: { children: React.ReactNode }) {
  return <span className="text-accent">{children}</span>;
}
