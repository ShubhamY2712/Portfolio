import type { Metadata } from "next";
import Portfolio from "@/components/portfolio/Portfolio";
import PortfolioScene from "@/components/portfolio/PortfolioScene";
import PaperDivider from "@/components/shell/PaperDivider";
import type { FilterKey, ProductSlug } from "@/lib/projects";
import { FILTERS, PAGE, productBySlug } from "@/lib/projects";
import styles from "@/components/portfolio/Portfolio.module.css";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "InvAI, CreditSaathi and Groundtruth: three AI products, from the problem to what changed.",
};

type Search = { product?: string | string[]; filter?: string | string[] };

const one = (v: string | string[] | undefined): string | undefined => (Array.isArray(v) ? v[0] : v);

export default function Page({ searchParams }: { searchParams: Search }) {
  const product: ProductSlug | null = productBySlug(one(searchParams.product))?.slug ?? null;
  const f: string | undefined = one(searchParams.filter);
  const filter: FilterKey = FILTERS.some((x) => x.key === f) ? (f as FilterKey) : "all";

  return (
    <main id="main">
      <PortfolioScene />
      <section className={styles.sheet} aria-labelledby="pf-h1">
        <PaperDivider sheet="rgb(var(--c-paper))" shade="rgb(var(--shadow-ink))" />
        <div className={styles.sheetBody}>
          <div className={styles.intro}>
            <p className={styles.eyebrow}>{PAGE.eyebrow}</p>
            <h1 className={styles.h1} id="pf-h1">
              {PAGE.h1[0]}
              <span className={styles.u}>
                {PAGE.h1[1]}
                <svg viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2,8 C45,4 90,10 130,6 C160,4 182,6 198,5" />
                </svg>
              </span>
            </h1>
            <p className={styles.sub}>{PAGE.sub}</p>
          </div>
          <Portfolio initialProduct={product} initialFilter={filter} />
        </div>
      </section>
    </main>
  );
}
