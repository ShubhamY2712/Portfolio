import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyPage from "@/components/casestudy/CaseStudyPage";
import StudyPage from "@/components/study/StudyPage";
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
  // InvAI uses the new panel template; the other two keep the earlier page until theirs is built.
  if (p.slug === "invai") return <StudyPage product={p} />;
  return <CaseStudyPage product={p} />;
}
