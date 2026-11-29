import styles from "./PortfolioScene.module.css";

/** Scene opener for /projects: the war-room picture (day/night), which sinks under the torn page edge as you scroll. */
export default function PortfolioScene() {
  return (
    <section
      className={styles.scene}
      data-scene=""
      aria-label="Paper-craft scene: Shubham in his AI product war room, pinning a sticky note on a roadmap beside a glowing user-to-launch flow, with two monitors, a laptop, a small robot helper and a glass of chai, and Pune through the window"
    >
      <div className={styles.stage}>
        <img className="d" src="/art/portfolio/scene-day.webp" alt="" width={1916} height={821} decoding="async" fetchPriority="high" />
        <img className="n" src="/art/portfolio/scene-night.webp" alt="" width={1916} height={821} decoding="async" />
      </div>
    </section>
  );
}
