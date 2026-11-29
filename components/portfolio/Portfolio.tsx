"use client";

import { useEffect, useRef, useState } from "react";
import type { FilterKey, Product, ProductSlug } from "@/lib/projects";
import { EVIDENCE_LABEL, FILTERS, PAGE, PRODUCTS } from "@/lib/projects";
import Actions from "./Actions";
import { Fold, Logo } from "./Fold";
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

/** Status pills: code, status, and a note while there's no video yet. */
function Pills({ p }: { p: Product }) {
  return (
    <ul className={styles.pills}>
      <li className={styles.pillCode}>{p.id}</li>
      <li className={styles.pillOk}>{p.status}</li>
      <li className={styles.pillNote}>Video soon</li>
    </ul>
  );
}

/** Info card beside (desktop) or under (tablet) the screen. Keyed by product so it re-enters on switch. */
function Info({ p, index }: { p: Product; index: number }) {
  return (
    <div className={styles.info}>
      <p className={styles.kicker}>
        <span className={styles.kCount}>{pad(index + 1)} / {TOTAL}</span>
        <span className={styles.kCat}>
          {p.tags[0]}
          <span className={styles.kRest}> · {p.tags.slice(1).join(" · ")}</span>
        </span>
      </p>
      <h2 className={styles.name}>
        <Logo src={p.logo.src} alt={p.name} w={p.logo.w} h={p.logo.h} />
      </h2>
      <p className={styles.tagline}>{p.tagline}</p>
      <span className={styles.poster} aria-hidden="true">
        <span className={styles.posterFrame}>
          <img className="d" src={`/art/portfolio/poster-${p.poster}-day.webp`} alt="" width={1600} height={900} loading="lazy" />
          <img className="n" src={`/art/portfolio/poster-${p.poster}-night.webp`} alt="" width={1600} height={900} loading="lazy" />
        </span>
      </span>
      <Pills p={p} />
      <p className={styles.desc}>{p.pitch}</p>
      <p className={styles.meta}>
        {p.id} · {p.status} · Video soon
      </p>
      <Actions product={p} />
    </div>
  );
}

const N: number = PRODUCTS.length;
const mod = (n: number): number => ((n % N) + N) % N;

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

  // Selector: the list is drawn three times so it loops; `pos` is the active tile in that long list.
  const [pos, setPos] = useState<number>(N + index);
  const track = useRef<HTMLDivElement>(null);
  const smooth = useRef<boolean>(false);

  useEffect(() => {
    const t: HTMLDivElement | null = track.current;
    const el = t?.children[pos] as HTMLElement | undefined;
    if (!t || !el) return;
    const row: boolean = getComputedStyle(t).flexDirection === "row";
    const calm: boolean = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior: ScrollBehavior = smooth.current && !calm ? "smooth" : "auto";
    if (row) t.scrollTo({ left: el.offsetLeft - (t.clientWidth - el.offsetWidth) / 2, behavior });
    else t.scrollTo({ top: el.offsetTop - (t.clientHeight - el.offsetHeight) / 2, behavior });
    // After the glide, hop back to the middle copy without animating, so the loop never runs out.
    if (pos < N || pos >= 2 * N) {
      const id = window.setTimeout(() => {
        smooth.current = false;
        setPos(N + mod(pos));
      }, behavior === "smooth" ? 420 : 0);
      return () => window.clearTimeout(id);
    }
  }, [pos]);

  // Keep the selector centred when the layout changes size (desktop ↔ tablet).
  useEffect(() => {
    const onResize = (): void => {
      const t = track.current;
      const el = t?.children[N + mod(pos)] as HTMLElement | undefined;
      if (!t || !el) return;
      if (getComputedStyle(t).flexDirection === "row") t.scrollLeft = el.offsetLeft - (t.clientWidth - el.offsetWidth) / 2;
      else t.scrollTop = el.offsetTop - (t.clientHeight - el.offsetHeight) / 2;
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [pos]);

  function goTo(v: number): void {
    smooth.current = true;
    setPos(v);
    const slug: ProductSlug = PRODUCTS[mod(v)].slug;
    setCurrent(slug);
    syncUrl(slug, filter);
  }

  function pickFilter(f: FilterKey): void {
    setFilter(f);
    syncUrl(null, f);
  }

  function openDetail(slug: ProductSlug): void {
    opened.current = true;
    setCurrent(slug);
    setPos(N + PRODUCTS.findIndex((p: Product) => p.slug === slug));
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

  const rel = (i: number): number => Math.max(-3, Math.min(3, i - pos));

  return (
    <>
      {/* ---------- tablet + desktop: selector | screen | info ---------- */}
      <div className={styles.showcase}>
        <div className={styles.carousel}>
          <div className={styles.carTag}>
            <p className={styles.select}>{PAGE.select}</p>
            <p className={styles.carCount} aria-live="polite">
              <b>{pad(index + 1)}</b> / {TOTAL}
            </p>
          </div>
          <button type="button" className={styles.arrow} data-dir="prev" onClick={() => goTo(pos - 1)} aria-label="Previous product">
            <Fold className={styles.fold} />
          </button>
          <div className={styles.track} ref={track}>
            {[0, 1, 2].flatMap((copy: number) =>
              PRODUCTS.map((p: Product, i: number) => {
                const v: number = copy * N + i;
                const live: boolean = copy === 1;
                return (
                  <button
                    key={`${copy}-${p.slug}`}
                    type="button"
                    className={styles.thumb}
                    data-rel={rel(v)}
                    aria-current={v === pos ? "true" : undefined}
                    aria-hidden={live ? undefined : true}
                    tabIndex={live ? undefined : -1}
                    onClick={() => goTo(v)}
                  >
                    <span className={styles.thumbArt}>
                      <img className="d" src={`/art/portfolio/poster-${p.poster}-day.webp`} alt="" width={1600} height={900} loading="lazy" />
                      <img className="n" src={`/art/portfolio/poster-${p.poster}-night.webp`} alt="" width={1600} height={900} loading="lazy" />
                    </span>
                    <span className={styles.thumbMeta}>
                      <span className={styles.thumbNum}>{pad(i + 1)}</span>
                      <span className={styles.thumbName}>{p.name}</span>
                      <span className={styles.thumbCat}>{p.tags.join(" · ")}</span>
                    </span>
                  </button>
                );
              }),
            )}
          </div>
          <button type="button" className={styles.arrow} data-dir="next" onClick={() => goTo(pos + 1)} aria-label="Next product">
            <Fold className={styles.fold} />
          </button>
          <span className={styles.pointer} aria-hidden="true">
            <Fold />
          </span>
        </div>

        <div className={styles.feature}>
          <figure className={styles.stage}>
            <span className={styles.stageLabel}>{PAGE.stageLabel}</span>
            <PosterScreen product={product} eager />
            <figcaption className="sr-only">
              {product.name} {PAGE.stageLabel.toLowerCase()}. {PAGE.videoSoon}.
            </figcaption>
          </figure>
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
              <Logo className={styles.backLogo} src={product.logo.src} alt="" w={product.logo.w} h={product.logo.h} />
            </div>
            <div className={styles.phoneScreen}>
              <PosterScreen product={product} eager />
            </div>
            <div className={styles.head}>
              <p className={styles.kicker}>
                <span className={styles.kCount}>{pad(index + 1)} / {TOTAL}</span>
                <span className={styles.kCat}>
                  {product.tags[0]}
                  <span className={styles.kRest}> · {product.tags.slice(1).join(" · ")}</span>
                </span>
              </p>
              <h2 className={styles.headLogo}>
                <Logo src={product.logo.src} alt={product.name} w={product.logo.w} h={product.logo.h} />
              </h2>
              <p className={styles.tagline}>{product.tagline}</p>
              <p className={styles.desc}>{product.pitch}</p>
              <p className={styles.meta}>
                {product.id} · {product.status} · Video soon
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
