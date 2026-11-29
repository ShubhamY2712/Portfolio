"use client";

import { useEffect, useState } from "react";
import styles from "./CaseStudy.module.css";

/** Sticky pill bar of the six numbered sections; the one in view gets aria-current. */
export default function SectionNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    const els: HTMLElement[] = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        const seen = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (seen[0]) setActive(seen[0].target.id);
      },
      { rootMargin: "-200px 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav className={styles.nav} aria-label="Case study sections">
      <ol>
        {items.map((it, i: number) => (
          <li key={it.id}>
            <a href={`#${it.id}`} aria-current={active === it.id ? "location" : undefined}>
              <b>{String(i + 1).padStart(2, "0")}</b> {it.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
