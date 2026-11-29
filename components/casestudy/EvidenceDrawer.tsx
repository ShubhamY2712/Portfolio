"use client";

import { useRef } from "react";
import type { Product } from "@/lib/projects";
import styles from "./CaseStudy.module.css";

/** "All evidence" tile + a right-side <dialog> listing where each claim comes from. Esc closes it. */
export default function EvidenceDrawer({ product }: { product: Product }) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className={styles.tile} onClick={() => ref.current?.showModal()}>
        <svg className={styles.tileIcon} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 3h9l3 3v15H6z M15 3v3h3 M9 11h6 M9 15h6" />
        </svg>
        <span className={styles.tileText}>
          <b>All evidence</b>
          <span>Where every number comes from</span>
        </span>
      </button>
      <dialog
        ref={ref}
        className={styles.drawer}
        aria-labelledby={`ev-${product.slug}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className={styles.drawerHead}>
          <h2 id={`ev-${product.slug}`}>Evidence</h2>
          <button type="button" className={styles.close} onClick={() => ref.current?.close()} aria-label="Close evidence">
            ×
          </button>
        </div>
        <p className={styles.drawerNote}>Each claim on this page, and the file or page that backs it.</p>
        <ul className={styles.drawerList}>
          {product.study.evidence.map((e) => (
            <li key={e.title}>
              <a href={e.href} target="_blank" rel="noopener noreferrer">
                {e.title} <span aria-hidden="true">↗</span>
              </a>
              <p>
                <span className={styles.typeChip}>{e.type}</span>
              </p>
              <p className={styles.supports}>Supports: {e.supports}</p>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
