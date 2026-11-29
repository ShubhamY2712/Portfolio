"use client";

import { useState } from "react";
import Link from "next/link";
import type { Action, Product } from "@/lib/projects";
import { PAGE } from "@/lib/projects";
import styles from "./Portfolio.module.css";

type Icon = "watch" | "pitch" | "live" | "code" | "story";

function Glyph({ icon }: { icon: Icon }) {
  return (
    <span className={styles.actIcon} aria-hidden="true">
      <img src={`/art/portfolio/icon-${icon}.webp`} alt="" width={112} height={112} />
    </span>
  );
}

function Arrow({ external }: { external: boolean }) {
  return (
    <svg className={styles.actArrow} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {external ? <path d="M7 17L17 7M9 7h8v8" /> : <path d="M5 12h14M13 6l6 6-6 6" />}
    </svg>
  );
}

/** Not ready yet: looks like the others; a tap swaps the label for the note for a moment (never a dead link). */
function Soon({ cls, label, icon, note }: { cls: string; label: string; icon: Icon; note: string }) {
  const [shown, setShown] = useState<boolean>(false);
  function tap(): void {
    setShown(true);
    window.setTimeout(() => setShown(false), 1800);
  }
  return (
    <button type="button" className={cls + " " + styles.actSoon} onClick={tap} title={note} aria-label={`${label} (${note.toLowerCase()})`}>
      <Glyph icon={icon} />
      <span className={styles.actLabel} aria-live="polite">{shown ? note : label}</span>
      <Arrow external={false} />
    </button>
  );
}

/** One action: a link when it has a target, otherwise a "coming soon" tile. */
function Act({ action, label, icon, kind }: { action: Action; label: string; icon: Icon; kind: "primary" | "warm" | "plain" }) {
  const cls: string = styles.act + " " + styles[kind];
  if (!action.href) {
    return <Soon cls={cls} label={label} icon={icon} note={action.note ?? "Coming soon"} />;
  }
  return (
    <a className={cls} href={action.href} target="_blank" rel="noopener noreferrer">
      <Glyph icon={icon} />
      <span className={styles.actLabel}>{label}</span>
      <Arrow external />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function Divider() {
  return (
    <span className={styles.divider} aria-hidden="true">
      <svg viewBox="0 0 12 12"><path d="M6 0l1.3 4.7L12 6l-4.7 1.3L6 12l-1.3-4.7L0 6l4.7-1.3z" /></svg>
    </span>
  );
}

export default function Actions({ product }: { product: Product }) {
  const a = product.actions;
  const b = PAGE.buttons;
  const invai: boolean = product.slug === "invai";
  return (
    <div className={styles.actionSet}>
      <Divider />
      <Act action={a.demo} label={b.demo} icon="watch" kind="primary" />
      <Act action={a.pitch} label={b.pitch} icon="pitch" kind="warm" />
      <Act action={a.live} label={invai ? a.live.label : b.live} icon="live" kind="plain" />
      <Act action={a.code} label={b.code} icon="code" kind="plain" />
      <Link className={styles.act + " " + styles.plain} href={`/work/${product.slug}`}>
        <Glyph icon="story" />
        <span className={styles.actLabel}>{b.study}</span>
        <Arrow external={false} />
      </Link>
      <Divider />
      {a.code.href && (
        <a className={styles.star} href={a.code.href} target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z" />
          </svg>
          <span>{PAGE.star}</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
    </div>
  );
}
