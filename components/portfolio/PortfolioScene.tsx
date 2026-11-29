"use client";

import { useEffect, useRef } from "react";
import styles from "./PortfolioScene.module.css";

// Three paper layers of the AI PM war-room scene; depth and range follow the reference (.05 / .22 / .4).
const LAYERS: { name: "back" | "mid" | "front"; par: number; rng: number }[] = [
  { name: "back", par: 0.05, rng: 12 },
  { name: "mid", par: 0.22, rng: 12 },
  { name: "front", par: 0.4, rng: 25 },
];

/** Scene opener for /projects: layers drift with the pointer and by depth on scroll, and the scene sinks under the torn page edge. */
export default function PortfolioScene() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el: HTMLDivElement | null = stage.current;
    const host: HTMLElement | null | undefined = el?.parentElement;
    if (!el || !host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const set = (x: number, y: number): void => {
      el.style.setProperty("--mx", x.toFixed(3));
      el.style.setProperty("--my", y.toFixed(3));
    };
    const move = (e: PointerEvent): void => {
      const r: DOMRect = el.getBoundingClientRect();
      set(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
    };
    const leave = (): void => set(0, 0);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <section
      className={styles.scene}
      data-scene=""
      aria-label="Paper-craft scene: Shubham in his AI product war room, pinning a sticky note on a roadmap beside a glowing user-to-launch flow, with two monitors, a laptop, a small robot helper and a glass of chai, and Pune through the window"
    >
      <div className={styles.stage} ref={stage}>
        {LAYERS.map((l) => (
          <div key={l.name} className={styles.layer} style={{ ["--par" as string]: l.par, ["--rng" as string]: l.rng + "px" }}>
            <img className="d" src={`/art/portfolio/scene-${l.name}-day.webp`} alt="" width={1916} height={821} decoding="async" fetchPriority={l.name === "back" ? "high" : "auto"} />
            <img className="n" src={`/art/portfolio/scene-${l.name}-night.webp`} alt="" width={1916} height={821} decoding="async" />
          </div>
        ))}
      </div>
    </section>
  );
}
