import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyPage from "@/components/casestudy/CaseStudyPage";
import type { Product } from "@/lib/projects";
import { PRODUCTS, productBySlug } from "@/lib/projects";

export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return PRODUCTS.map((p: Product) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p: Product | undefined = productBySlug(params.slug);
  if (!p) return {};
  return { title: `${p.name}: case study`, description: `${p.tagline} ${p.pitch}` };
}

export default function Page({ params }: { params: { slug: string } }) {
  const p: Product | undefined = productBySlug(params.slug);
  if (!p) notFound();
  return <CaseStudyPage product={p} />;
}
