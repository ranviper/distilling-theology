"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="font-display text-4xl text-parchment">Something stalled.</h1>
      <p className="mt-4 text-sm text-muted-foreground">
        The page did not finish. Try it again.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 h-11 bg-brass px-5 text-sm font-medium text-[#140e0a]"
      >
        Try again
      </button>
    </div>
  );
}
