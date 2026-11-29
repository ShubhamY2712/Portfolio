"use client";

import { useEffect, useRef, useState } from "react";
import type { FilterKey, Product, ProductSlug } from "@/lib/projects";
import { EVIDENCE_LABEL, FILTERS, PAGE, PRODUCTS } from "@/lib/projects";
import Actions from "./Actions";
import PosterScreen from "./PosterScreen";
import styles from "./Portfolio.module.css";

const pad = (n: number): string => String(n).padStart(2, "0");
const TOTAL: string = pad(PRODUCTS.length);

function syncUrl(product: ProductSlug | null, filter: FilterKey): void {
  const q = new URLSearchParams();
  if (product) q.set("product", product);
  if (filter !== "all") q.set("filter", filter);
  const s: string = q.toString();
  window.history.replaceState(null, "", s ? `?${s}` : window.location.pathname);
}

/** Status pills: code, status, and a note when there's no video yet. */
function Pills({ p }: { p: Product }) {
  return (
    <ul className={styles.pills}>
      <li className={styles.pillCode}>{p.id}</li>
      <li className={styles.pillOk}>{p.status}</li>
      <li className={styles.pillNote}>Video soon</li>
    </ul>
  );
}

/** Info panel beside (desktop) or under (tablet) the screen. Keyed by product so it re-enters on switch. */
function Info({ p, index }: { p: Product; index: number }) {
  return (
    <div className={styles.info}>
      <p className={styles.kicker}>
        <span className={styles.count}>{pad(index + 1)}</span> / {TOTAL} · {p.tags.join(" · ")}
      </p>
      <h2 className={styles.logo}>
        <img className={styles.logoPlate} src={p.logo.src} alt={p.name} width={p.logo.w} height={p.logo.h} />
      </h2>
      <p className={styles.tagline}>{p.tagline}</p>
      <Pills p={p} />
      <p className={styles.desc}>{p.pitch}</p>
      <Actions product={p} />
    </div>
  );
}

export default function Portfolio({ initialProduct, initialFilter }: { initialProduct: ProductSlug | null; initialFilter: FilterKey }) {
  const [current, setCurrent] = useState<ProductSlug>(initialProduct ?? PRODUCTS[0].slug);
  const [filter, setFilter] = useState<FilterKey>(initialFilter);
  // Phones: list first, or the detail when a product was linked (Home cards link to ?product=).
  const [detail, setDetail] = useState<boolean>(initialProduct !== null);
  const detailTop = useRef<HTMLDivElement>(null);
  const opened = useRef<boolean>(false);

  const index: number = PRODUCTS.findIndex((p: Product) => p.slug === current);
  const product: Product = PRODUCTS[index];
  const visible: Product[] = PRODUCTS.filter((p: Product) => p.filters.includes(filter));

  function select(slug: ProductSlug): void {
    setCurrent(slug);
    syncUrl(slug, filter);
  }

  function step(by: number): void {
    select(PRODUCTS[(index + by + PRODUCTS.length) % PRODUCTS.length].slug);
  }

  function pickFilter(f: FilterKey): void {
    setFilter(f);
    syncUrl(null, f);
  }

  function openDetail(slug: ProductSlug): void {
    opened.current = true;
    setCurrent(slug);
    setDetail(true);
    syncUrl(slug, filter);
  }

  function closeDetail(): void {
    setDetail(false);
    syncUrl(null, filter);
  }

  // Phone detail opens at its top, not wherever the list was scrolled.
  useEffect(() => {
    if (detail && opened.current && window.matchMedia("(max-width: 639px)").matches) {
      detailTop.current?.scrollIntoView({ block: "start" });
    }
  }, [detail, current]);

  return (
    <>
      {/* ---------- tablet + desktop: selector | screen | info ---------- */}
      <div className={styles.showcase}>
        <div className={styles.selector}>
          <p className={styles.selTag}>
            <span>{PAGE.select}</span>
            <span className={styles.selCount} aria-live="polite">
              <b>{pad(index + 1)}</b> / {TOTAL}
            </span>
          </p>
          <button type="button" className={styles.arrow + " " + styles.up} onClick={() => step(-1)} aria-label="Previous product">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 15l7-7 7 7" /></svg>
          </button>
          <ul className={styles.track}>
            {PRODUCTS.map((p: Product, i: number) => (
              <li key={p.slug}>
                <button
                  type="button"
                  className={styles.thumb}
                  aria-current={p.slug === current ? "true" : undefined}
                  onClick={() => select(p.slug)}
                >
                  <img src={p.thumb} alt="" width={600} height={450} loading="lazy" />
                  <span className={styles.thumbText}>
                    <span className={styles.thumbNum}>{pad(i + 1)}</span>
                    <span className={styles.thumbName}>{p.name}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <button type="button" className={styles.arrow + " " + styles.down} onClick={() => step(1)} aria-label="Next product">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7" /></svg>
          </button>
        </div>

        <div className={styles.feature}>
          <div className={styles.stage}>
            <span className={styles.stageTab}>Demo video</span>
            <div className={styles.enter} key={product.slug}>
              <PosterScreen product={product} eager />
            </div>
          </div>
          <Info key={product.slug} p={product} index={index} />
        </div>
      </div>

      {/* ---------- phones: filtered list, then a detail view ---------- */}
      <div className={styles.phone}>
        {!detail ? (
          <div className={styles.list}>
            <div className={styles.filters} role="group" aria-label="Filter products">
              {FILTERS.map((f) => {
                const n: number = PRODUCTS.filter((p: Product) => p.filters.includes(f.key)).length;
                return (
                  <button
                    key={f.key}
                    type="button"
                    className={styles.chip + (f.key === "has-video" ? " " + styles.chipSep : "")}
                    aria-pressed={filter === f.key}
                    onClick={() => pickFilter(f.key)}
                  >
                    {f.label}
                    {n === 0 && <span className={styles.chipZero}> 0</span>}
                  </button>
                );
              })}
            </div>
            <p className={styles.countPill} aria-live="polite">
              {filter === "all" ? `${PRODUCTS.length} products` : `${visible.length} of ${PRODUCTS.length} products`}
            </p>
            {visible.length === 0 ? (
              <p className={styles.empty}>No videos yet. The demos are being made; every product has its poster and case study meanwhile.</p>
            ) : (
              <ul className={styles.cards}>
                {visible.map((p: Product) => (
                  <li key={p.slug}>
                    <button type="button" className={styles.card} onClick={() => openDetail(p.slug)}>
                      <span className={styles.cardArt}>
                        <img src={p.thumb} alt="" width={600} height={450} loading="lazy" />
                      </span>
                      <span className={styles.cardBody}>
                        <span className={styles.cardName}>{p.name}</span>
                        <span className={styles.cardLine}>{p.tagline}</span>
                        <span className={styles.cardTags}>
                          {p.tags.map((t: string) => (
                            <span key={t}>{t}</span>
                          ))}
                        </span>
                      </span>
                      <span className={styles.cardGo} aria-hidden="true">→</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : (
          <div className={styles.detail} ref={detailTop}>
            <div className={styles.backBar}>
              <button type="button" className={styles.back} onClick={closeDetail}>
                <span aria-hidden="true">‹</span> {PAGE.back}
              </button>
              <img className={styles.backLogo + " " + styles.logoPlate} src={product.logo.src} alt="" width={product.logo.w} height={product.logo.h} />
            </div>
            <div className={styles.phoneScreen}>
              <PosterScreen product={product} eager />
            </div>
            <div className={styles.head}>
              <p className={styles.kicker}>
                <span className={styles.count}>{pad(index + 1)}</span> / {TOTAL} · {product.tags.join(" · ")}
              </p>
              <h2 className={styles.headLogo}>
                <img className={styles.logoPlate} src={product.logo.src} alt={product.name} width={product.logo.w} height={product.logo.h} />
              </h2>
              <p className={styles.tagline}>{product.tagline}</p>
              <p className={styles.desc}>{product.pitch}</p>
              <p className={styles.meta}>
                {product.id} · {product.status}
              </p>
              <Actions product={product} />
            </div>
            <div className={styles.strip} aria-hidden="true">
              <img className="d" src="/art/portfolio/pf-strip-day.webp" alt="" width={1440} height={480} loading="lazy" />
              <img className="n" src="/art/portfolio/pf-strip-night.webp" alt="" width={1440} height={480} loading="lazy" />
            </div>
            <section className={styles.outcomes} aria-labelledby="outcomes-h">
              <h3 id="outcomes-h">{PAGE.keyOutcomes}</h3>
              <ul>
                {product.study.metrics.map((m) => (
                  <li key={m.label}>
                    <b>{m.value}</b>
                    <span>{m.label}</span>
                    <em>{EVIDENCE_LABEL[m.evidence]}</em>
                  </li>
                ))}
              </ul>
              <p className={styles.credit}>{product.study.credit}</p>
            </section>
          </div>
        )}
      </div>
    </>
  );
}
