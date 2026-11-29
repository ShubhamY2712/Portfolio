import Link from "next/link";
import type { Action, Product } from "@/lib/projects";
import { PAGE } from "@/lib/projects";
import styles from "./Portfolio.module.css";

type Icon = "watch" | "pitch" | "spin" | "code" | "story" | "localhost";

function Glyph({ icon }: { icon: Icon }) {
  return <img className={styles.actIcon} src={`/art/portfolio/icon-${icon}.webp`} alt="" width={112} height={112} />;
}

/** One action: a link when it has a target, otherwise a quiet "coming soon" tile (never a dead link). */
function Act({ action, label, icon, primary = false }: { action: Action; label: string; icon: Icon; primary?: boolean }) {
  const cls: string = primary ? styles.actPrimary : styles.act;
  if (!action.href) {
    return (
      <span className={cls + " " + styles.actOff} aria-disabled="true">
        <Glyph icon={icon} />
        <span className={styles.actText}>
          {label}
          <small>{action.note ?? "Coming soon"}</small>
        </span>
      </span>
    );
  }
  return (
    <a className={cls} href={action.href} target="_blank" rel="noopener noreferrer">
      <Glyph icon={icon} />
      <span className={styles.actText}>{action.label || label}</span>
      <span className={styles.ext} aria-hidden="true">↗</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export default function Actions({ product }: { product: Product }) {
  const a = product.actions;
  const liveIcon: Icon = product.slug === "invai" ? "localhost" : "spin";
  return (
    <div className={styles.actions}>
      <Act action={a.demo} label="Watch it work" icon="watch" primary />
      <div className={styles.actGrid}>
        <Act action={a.pitch} label="Hear the pitch" icon="pitch" />
        <Act action={a.live} label={a.live.label} icon={liveIcon} />
        <Act action={a.code} label="Peek at the code" icon="code" />
        <Link className={styles.act} href={`/work/${product.slug}`}>
          <Glyph icon="story" />
          <span className={styles.actText}>{PAGE.caseLink}</span>
          <span className={styles.ext} aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
