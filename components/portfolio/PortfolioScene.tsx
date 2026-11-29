import styles from "./PortfolioScene.module.css";

/** Scene opener for /projects: the workshop picture, which sinks under the torn page edge as you scroll (like Home). */
export default function PortfolioScene() {
  return (
    <section
      className={styles.scene}
      aria-label="Paper-craft scene: Shubham in his workshop, pinning prototypes of his three products to a cork board, with paper models of a shop, a scooter and an office on the bench"
    >
      <div className={styles.stage}>
        <img className="d" src="/art/portfolio/pf-scene-day.webp" alt="" width={1914} height={822} decoding="async" fetchPriority="high" />
        <img className="n" src="/art/portfolio/pf-scene-night.webp" alt="" width={1914} height={822} decoding="async" />
      </div>
    </section>
  );
}
