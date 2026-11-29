import type { Product } from "@/lib/projects";
import { PAGE } from "@/lib/projects";
import styles from "./Portfolio.module.css";

/** The 16:9 "screen": the product poster, a title chip and the not-yet-playable badge (no videos yet). */
export default function PosterScreen({ product, eager = false }: { product: Product; eager?: boolean }) {
  return (
    <div className={styles.screen} role="img" aria-label={`${product.name} poster. ${PAGE.videoSoon}`}>
      <img
        className={styles.posterArt + " d"}
        src={`/art/portfolio/poster-${product.poster}-day.webp`}
        alt=""
        width={1600}
        height={900}
        decoding="async"
        loading={eager ? "eager" : "lazy"}
      />
      <img
        className={styles.posterArt + " n"}
        src={`/art/portfolio/poster-${product.poster}-night.webp`}
        alt=""
        width={1600}
        height={900}
        decoding="async"
        loading="lazy"
      />
      <span className={styles.titleChip} aria-hidden="true">
        <img src={product.logo.src} alt="" width={product.logo.w} height={product.logo.h} />
      </span>
      <span className={styles.soon} aria-hidden="true">
        <span className={styles.play}>
          <svg viewBox="0 0 24 24"><path d="M7 4.5l12 7.5-12 7.5z" /></svg>
        </span>
        <span className={styles.soonText}>{PAGE.videoSoon}</span>
      </span>
    </div>
  );
}
