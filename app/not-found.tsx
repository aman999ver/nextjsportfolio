import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-bg text-text-primary px-6 text-center grid-bg">
      <p className="label-tag mb-4">error · 404</p>
      <h1 className="font-display text-5xl sm:text-6xl font-semibold mb-4">Route not found</h1>
      <p className="text-text-secondary max-w-md mb-8">
        This path doesn&apos;t resolve to anything. Let&apos;s route you back to a page that exists.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-pill bg-accent-blue px-6 py-3 font-medium text-white transition-colors hover:bg-accent-violet"
      >
        Back to home
      </Link>
    </main>
  );
}
