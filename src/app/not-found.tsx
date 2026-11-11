import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-[11px] uppercase tracking-[0.35em] text-brass">404</p>
      <h1 className="mt-3 font-display text-4xl text-parchment">That page is not on the shelf.</h1>
      <Link href="/" className="mt-6 inline-flex text-sm text-brass">
        Back to the table
      </Link>
    </div>
  );
}
