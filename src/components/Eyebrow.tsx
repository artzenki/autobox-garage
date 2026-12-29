interface EyebrowProps {
  children: React.ReactNode;
  inverted?: boolean;
}

export function Eyebrow({ children, inverted = false }: EyebrowProps) {
  return (
    <div className="inline-flex items-center gap-2.5">
      <span
        className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center bg-accent"
        aria-hidden="true"
      >
        <span className="h-1 w-1 bg-white" />
      </span>
      <span
        className={`text-sm font-medium tracking-[-0.01em] ${
          inverted ? "text-white/90" : "text-muted"
        }`}
      >
        {children}
      </span>
    </div>
  );
}
