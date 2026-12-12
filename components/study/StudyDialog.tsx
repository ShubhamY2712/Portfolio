"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import styles from "./Study.module.css";

/** A button that opens a right-side <dialog> (evidence list, run-locally steps). Esc or a backdrop click closes it. */
export default function StudyDialog({
  id,
  title,
  note,
  triggerClass,
  trigger,
  children,
}: {
  id: string;
  title: string;
  note: string;
  triggerClass: string;
  trigger: ReactNode;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className={triggerClass} onClick={() => ref.current?.showModal()} aria-haspopup="dialog">
        {trigger}
      </button>
      <dialog
        ref={ref}
        className={styles.drawer}
        aria-labelledby={id}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className={styles.drawerIn}>
          <div className={styles.drawerHead}>
            <h2 id={id}>{title}</h2>
            <button type="button" className={styles.close} onClick={() => ref.current?.close()} aria-label={`Close ${title.toLowerCase()}`}>
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <p className={styles.drawerNote}>{note}</p>
          {children}
        </div>
      </dialog>
    </>
  );
}
