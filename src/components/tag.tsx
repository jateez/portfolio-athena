export default function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md border border-line/30 bg-tag px-2 py-0.5 text-xs font-medium text-fg">
      {children}
    </span>
  );
}
