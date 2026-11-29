import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x py-24 text-center">
      <p className="font-display text-7xl font-bold text-violet">404</p>
      <h1 className="mt-2 text-3xl font-bold">This page wandered off</h1>
      <p className="mt-2 text-ink/70">Let&apos;s get you back to learning.</p>
      <Link href="/shop" className="btn btn-primary mt-6">Explore Collections</Link>
    </div>
  );
}
