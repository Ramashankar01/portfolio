export function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted transition-colors duration-150 hover:border-accent/50 hover:text-foreground">
      {children}
    </span>
  );
}
