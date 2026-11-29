import Link from "next/link";
import type { Evidence, Metric, Product } from "@/lib/projects";
import { EVIDENCE_LABEL, PAGE, nextProduct } from "@/lib/projects";
import ScrollReveal from "@/components/home/ScrollReveal";
import EvidenceDrawer from "./EvidenceDrawer";
import SectionNav from "./SectionNav";
import { Logo } from "@/components/portfolio/Fold";
import styles from "./CaseStudy.module.css";

const GLYPH: Record<Evidence, string> = { measured: "●", code: "◇", sourced: "◆", live: "◉" };

const ICONS: Record<Metric["icon"], string> = {
  check: "M5 12.5l4.5 4.5L19 7.5",
  shield: "M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z M9 12l2 2 4-4",
  layers: "M12 4l8 4-8 4-8-4z M4 12l8 4 8-4 M4 16l8 4 8-4",
  up: "M4 18l6-6 4 4 6-8 M14 8h6v6",
  people: "M9 11a3 3 0 100-6 3 3 0 000 6z M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6 M17 11a2.5 2.5 0 100-5 M21 20c0-2.6-1.6-4.8-4-5.6",
  spark: "M12 3v5 M12 16v5 M3 12h5 M16 12h5 M6 6l3 3 M15 15l3 3 M18 6l-3 3 M9 15l-3 3",
  pin: "M12 21s-6-6.3-6-11a6 6 0 1112 0c0 4.7-6 11-6 11z M12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",
  globe: "M12 21a9 9 0 100-18 9 9 0 000 18z M3 12h18 M12 3c2.5 2.5 3.8 5.6 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.6-3.8-9S9.5 5.5 12 3z",
};

function Badge({ e }: { e: Evidence }) {
  return (
    <span className={styles.badge}>
      <span aria-hidden="true">{GLYPH[e]}</span> {EVIDENCE_LABEL[e]}
    </span>
  );
}

function CtaLink({ href, label, primary }: { href: string | null; label: string; primary?: boolean }) {
  const cls: string = primary ? styles.cta : styles.ctaGhost;
  if (!href) {
    return (
      <span className={cls + " " + styles.ctaOff} aria-disabled="true">
        {label} <small>Link coming soon</small>
      </span>
    );
  }
  return (
    <a className={cls} href={href} target="_blank" rel="noopener noreferrer">
      {label} <span aria-hidden="true">↗</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export default function CaseStudyPage({ product }: { product: Product }) {
  const s = product.study;
  const next: Product = nextProduct(product.slug);
  const nav = s.sections.map((sec, i: number) => ({ id: `s${i + 1}`, label: sec.label }));
  const used: Evidence[] = [...new Set(s.metrics.map((m) => m.evidence))];

  return (
    <main id="main" className={styles.page}>
      <ScrollReveal />
      {/* ---------- hero ---------- */}
      <header className={styles.hero}>
        <div className={styles.copy}>
          <nav className={styles.crumbs} aria-label="Breadcrumb">
            <Link href={`/projects?product=${product.slug}`}>{PAGE.back}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Case study</span>
          </nav>
          <p className={styles.kicker}>
            {product.id} · {product.status}
          </p>
          <h1 className={styles.h1}>
            <Logo src={product.logo.src} alt={product.name} w={product.logo.w} h={product.logo.h} />
          </h1>
          <p className={styles.tagline}>{product.tagline}</p>
          <p className={styles.lede}>{s.lede}</p>
          <div className={styles.ctas}>
            <CtaLink href={product.actions.live.href} label={product.actions.live.label} primary />
            <CtaLink href={product.actions.code.href} label={product.actions.code.label} />
          </div>
        </div>
        <div className={styles.art}>
          <img className={styles.diorama} src={s.diorama.src} alt="" width={s.diorama.w} height={s.diorama.h} fetchPriority="high" />
          {s.shot && (
            <figure className={styles.shot}>
              <img src={s.shot.src} alt={s.shot.alt} width={s.shot.w} height={s.shot.h} loading="lazy" />
            </figure>
          )}
          <p className={styles.sticky}>{s.sticky}</p>
        </div>
      </header>

      {/* ---------- metrics ---------- */}
      <section className={styles.metricsWrap} aria-label="Key outcomes">
        <ul className={styles.metrics} data-reveal-list="">
          {s.metrics.map((m: Metric) => (
            <li key={m.label} className={styles.metric}>
              <span className={styles.metricIcon} aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d={ICONS[m.icon]} />
                </svg>
              </span>
              <span className={styles.metricText}>
                <b className={styles.value}>{m.value}</b>
                <span className={styles.label}>{m.label}</span>
                <span className={styles.foot}>
                  <Badge e={m.evidence} />
                </span>
                <span className={styles.note}>{m.note}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className={styles.key}>
          <span className={styles.keyLabel}>Evidence key</span>
          {used.map((e: Evidence) => (
            <Badge key={e} e={e} />
          ))}
        </p>
      </section>

      <SectionNav items={nav} />

      {/* ---------- numbered sections ---------- */}
      <div className={styles.sections}>
        {s.sections.map((sec, i: number) => (
          <section key={sec.title} id={`s${i + 1}`} className={styles.section} aria-labelledby={`s${i + 1}-h`} data-reveal="">
            <span className={styles.num} aria-hidden="true">
              {i + 1}
            </span>
            <div className={styles.secBody}>
              <p className={styles.secLabel}>{sec.label}</p>
              <h2 id={`s${i + 1}-h`} className={styles.h2}>
                {sec.title}
              </h2>
              <p className={styles.p}>{sec.body}</p>
              {i === s.sections.length - 1 && (
                <div className={styles.unmeasured}>
                  <h3>What isn&apos;t measured yet</h3>
                  <ul>
                    {s.unmeasured.map((u: string) => (
                      <li key={u}>{u}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        ))}
      </div>

      {/* ---------- sources ---------- */}
      <section className={styles.sources} aria-labelledby="src-h" data-reveal="">
        <p className={styles.secLabel}>Sources</p>
        <h2 id="src-h" className={styles.h2}>
          Check the work.
        </h2>
        <ul className={styles.chips}>
          {s.artifacts.map((a: string) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
        <div className={styles.tiles}>
          {s.sources.map((l) => (
            <a key={l.label} className={styles.tile} href={l.href} target="_blank" rel="noopener noreferrer">
              <svg className={styles.tileIcon} viewBox="0 0 24 24" aria-hidden="true">
                <path d="M10 14l10-10 M14 4h6v6 M18 14v6H4V6h6" />
              </svg>
              <span className={styles.tileText}>
                <b>{l.label}</b>
                <span>{l.hint}</span>
              </span>
            </a>
          ))}
          <EvidenceDrawer product={product} />
        </div>
        <p className={styles.credit}>{s.credit}</p>
      </section>

      {/* ---------- next project ---------- */}
      <section className={styles.next} aria-label="Next project">
        <img className={styles.nextArt + " d"} src="/art/portfolio/next-band-day.webp" alt="" width={1600} height={640} loading="lazy" />
        <img className={styles.nextArt + " n"} src="/art/portfolio/next-band-night.webp" alt="" width={1600} height={640} loading="lazy" />
        <Link className={styles.nextCard} href={`/work/${next.slug}`}>
          <span className={styles.nextEyebrow}>Next project</span>
          <span className={styles.nextLogo}>
            <Logo src={next.logo.src} alt={next.name} w={next.logo.w} h={next.logo.h} />
            <span aria-hidden="true">→</span>
          </span>
          <span className={styles.nextLine}>{next.tagline}</span>
        </Link>
      </section>
    </main>
  );
}
