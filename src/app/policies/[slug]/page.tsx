import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PolicyPage } from "@/components/pages/Info";
import { POLICY_SLUGS } from "@/lib/policies";

export function generateStaticParams() { return POLICY_SLUGS.map((slug) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: slug.replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase()) };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!POLICY_SLUGS.includes(slug)) notFound();
  return <PolicyPage slug={slug} />;
}
