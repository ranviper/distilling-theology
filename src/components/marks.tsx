import { cn } from "@/lib/utils";

type MarkProps = {
  className?: string;
};

export function GlassMark({ className }: MarkProps) {
  return (
    <svg
      viewBox="0 0 24 32"
      fill="none"
      aria-hidden
      className={cn("shrink-0", className)}
    >
      <path
        d="M8.1 2.4h7.8c.35 0 .62.4.78 1.7.55 3.9 2.05 7.7 1.25 11.1C17.1 19.2 14.8 21.2 12 21.2S6.9 19.2 6.07 15.2c-.8-3.4.7-7.2 1.25-11.1.16-1.3.43-1.7.78-1.7Z"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path d="M12 21.2v4.4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M8.2 26.6h7.6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path
        d="M9.4 8.2c.7 2.4 1.5 4.2 2.6 4.2"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

export function CrossMark({ className }: MarkProps) {
  return (
    <svg viewBox="0 0 24 32" fill="none" aria-hidden className={cn("shrink-0", className)}>
      <path d="M12 3.2v24.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
      <path d="M5.2 9.4h13.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
    </svg>
  );
}

export function BookMark({ className }: MarkProps) {
  return (
    <svg viewBox="0 0 28 24" fill="none" aria-hidden className={cn("shrink-0", className)}>
      <path
        d="M3 5.5c3.2-1.8 6.2-1.8 9.4 0 3.2-1.8 6.2-1.8 9.4 0V19c-3.2-1.8-6.2-1.8-9.4 0-3.2-1.8-6.2-1.8-9.4 0V5.5Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M12.4 5.5V19" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function BrassRule({ children, className }: { children?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center gap-3 text-brass", className)}>
      <div className="rule-brass min-w-8 flex-1" />
      {children}
      <div className="rule-brass min-w-8 flex-1" />
    </div>
  );
}

export function InTheGlass({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("flex items-start gap-2 text-brass", className)}>
      <GlassMark className="mt-0.5 size-4" />
      <span>
        <span className="uppercase tracking-[0.16em] text-[0.78em]">In the glass</span>
        <span className="text-parchment/80"> · </span>
        {children}
      </span>
    </p>
  );
}
