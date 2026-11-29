import type { Product } from "@/lib/projects";
import { PAGE } from "@/lib/projects";
import { PlayFold } from "./Fold";
import styles from "./Portfolio.module.css";

/** The 16:9 video screen: poster, the play mark and the "coming soon" chip (no videos yet). */
export default function PosterScreen({ product, eager = false }: { product: Product; eager?: boolean }) {
  return (
    <div className={styles.screen} role="img" aria-label={`${product.name} poster. ${PAGE.videoSoon}`}>
      <span className={styles.cover} aria-hidden="true">
        <img
          className={styles.coverImg + " d"}
          src={`/art/portfolio/poster-${product.poster}-day.webp`}
          alt=""
          width={1600}
          height={900}
          decoding="async"
          loading={eager ? "eager" : "lazy"}
        />
        <img
          className={styles.coverImg + " n"}
          src={`/art/portfolio/poster-${product.poster}-night.webp`}
          alt=""
          width={1600}
          height={900}
          decoding="async"
          loading="lazy"
        />
      </span>
      <span className={styles.watch} aria-hidden="true">{PAGE.videoSoon}</span>
      <span className={styles.play} aria-hidden="true">
        <PlayFold />
      </span>
    </div>
  );
}
