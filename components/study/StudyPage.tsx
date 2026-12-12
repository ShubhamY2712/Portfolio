import Link from "next/link";
import type { CSSProperties } from "react";
import type { Product } from "@/lib/projects";
import { nextProduct } from "@/lib/projects";
import type { FunnelGroup, FunnelRow, StudyBadge, StudyMetric } from "@/lib/study/invai";
import { INVAI_STUDY } from "@/lib/study/invai";
import ScrollReveal from "@/components/home/ScrollReveal";
import { Logo } from "@/components/portfolio/Fold";
import StudyNav from "./StudyNav";
import StudyDialog from "./StudyDialog";
import { ArchStrip, FlowStrip, HeroScene, InvaiLogo, NextBandArt } from "./InvaiArt";
import styles from "./Study.module.css";

const S = INVAI_STUDY;

const ICONS: Record<StudyMetric["icon"], string> = {
  check: "M5 12.5l4.5 4.5L19 7.5",
  shield: "M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z M9 12l2 2 4-4",
  layers: "M12 4l8 4-8 4-8-4z M4 12l8 4 8-4 M4 16l8 4 8-4",
};

const BADGE: Record<StudyBadge, { glyph: string; label: string }> = {
  measured: { glyph: "●", label: "Measured" },
  design: { glyph: "◇", label: "By design" },
};

/** Node positions along the architecture strip (centre of each, as a share of the strip width). */
const ARCH_X: number[] = [10, 30, 50, 70, 90];

function Badge({ b }: { b: StudyBadge }) {
  return (
    <span className={styles.badge} data-b={b}>
      <span aria-hidden="true">{BADGE[b].glyph}</span> {BADGE[b].label}
    </span>
  );
}

function Chip({ n, label }: { n: number; label: string }) {
  return (
    <p className={styles.chip}>
      <span className={styles.chipNum} aria-hidden="true">
        {String(n).padStart(2, "0")}
      </span>
      {label}
    </p>
  );
}

function Ext() {
  return (
    <>
      <span aria-hidden="true">↗</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </>
  );
}

function Bar({ row }: { row: FunnelRow }) {
  const pct: number = row.max > 0 ? (row.value / row.max) * 100 : 0;
  return (
    <li className={styles.fRow} data-key={row.key ? "" : undefined}>
      <span className={styles.fLabel}>{row.label}</span>
      <span className={styles.fTrack} aria-hidden="true">
        <span className={styles.fBar} style={{ "--w": `${(pct * 0.84).toFixed(2)}%` } as CSSProperties} />
      </span>
      <span className={styles.fValue}>{row.value}</span>
    </li>
  );
}

export default function StudyPage({ product }: { product: Product }) {
  const next: Product = nextProduct(product.slug);
  const nav: { id: string; label: string }[] = [{ id: "overview", label: "Overview" }, ...S.panels.map((p) => ({ id: p.id, label: p.nav }))];
  const panel = (id: string) => {
    const i: number = S.panels.findIndex((p) => p.id === id);
    return { n: i + 1, ...S.panels[i] };
  };
  const pWorkflow = panel("workflow");
  const pDemo = panel("demo");
  const pDecisions = panel("decisions");
  const pSystem = panel("system");
  const pResults = panel("results");
  const pLearnings = panel("learnings");
  const pExplore = panel("explore");

  return (
    <main id="main" className={styles.page}>
      <ScrollReveal />
      <article className={styles.study}>
        {/* ---------- hero ---------- */}
        <section className={styles.hero} aria-labelledby="study-h1">
          <div className={styles.container}>
            <div className={styles.heroIn}>
              <div className={styles.copy}>
                <nav className={styles.crumb} aria-label="Breadcrumb">
                  <Link href={`/projects?product=${product.slug}`}>Portfolio</Link>
                  <span aria-hidden="true">/</span>
                  <span aria-current="page">{S.crumb}</span>
                </nav>
                <p className={styles.kicker}>{S.kicker}</p>
                <h1 id="study-h1" className={styles.h1}>
                  <InvaiLogo className={styles.h1Logo} title={product.name} />
                  <span className={styles.h1Line}>{S.h1[0]}</span>
                  <span className={styles.h1Line2}>{S.h1[1]}</span>
                </h1>
                <p className={styles.lede}>{S.lede}</p>
              </div>
              <div className={styles.cta}>
                <a className={styles.btn} href="#demo">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8 5.5v13l11-6.5z" />
                  </svg>
                  {S.demoCta}
                </a>
                <StudyDialog
                  id="live-h"
                  title={S.live.title}
                  note={S.live.note}
                  triggerClass={styles.btnGhost}
                  trigger={
                    <>
                      {S.liveCta}
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 12h13 M13 6l6 6-6 6" />
                      </svg>
                    </>
                  }
                >
                  <ol className={styles.steps}>
                    {S.live.steps.map((st: string) => (
                      <li key={st}>{st}</li>
                    ))}
                  </ol>
                  <a className={styles.drawerLink} href={S.live.link.href} target="_blank" rel="noopener noreferrer">
                    {S.live.link.label} <Ext />
                  </a>
                </StudyDialog>
              </div>
              <div className={styles.art}>
                <HeroScene className={styles.scene} />
                <p className={styles.sticky}>{S.sticky}</p>
              </div>
            </div>

            {/* ---------- metrics ---------- */}
            <div className={styles.metricsWrap}>
              <ul className={styles.metrics} aria-label="Key outcomes">
                {S.metrics.map((m: StudyMetric) => (
                  <li key={m.label} className={styles.metric} data-b={m.badge}>
                    <span className={styles.metricIcon} aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d={ICONS[m.icon]} />
                      </svg>
                    </span>
                    <span className={styles.metricText}>
                      <b className={styles.value}>{m.value}</b>
                      <span className={styles.label}>{m.label}</span>
                      <span className={styles.foot}>
                        <Badge b={m.badge} />
                        <span className={styles.asOf}>as of {S.asOf}</span>
                      </span>
                      <span className={styles.note}>{m.note}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className={styles.key}>
                <span className={styles.keyLabel}>Evidence key</span>
                <Badge b="measured" />
                <Badge b="design" />
              </p>
            </div>
          </div>
        </section>

        <StudyNav items={nav} />

        <div className={styles.body}>
          <div className={styles.container}>
            <div className={styles.track}>
              <span className={styles.conveyor} aria-hidden="true">
                <span className={styles.parcels} />
              </span>

              {/* ---------- overview ---------- */}
              <section id="overview" className={styles.problem} aria-labelledby="overview-h" data-reveal="">
                <h2 id="overview-h" className={styles.problemH2}>
                  {S.problem.title}
                </h2>
                <p className={styles.problemP}>{S.problem.body}</p>
                <figure className={styles.quote}>
                  <blockquote>{S.problem.quote}</blockquote>
                  <figcaption>{S.problem.cite}</figcaption>
                </figure>
              </section>

              <div className={styles.panels}>
                {/* ---------- 01 workflow ---------- */}
                <section id={pWorkflow.id} className={styles.panel} aria-labelledby={`${pWorkflow.id}-h`} data-reveal="">
                  <Chip n={pWorkflow.n} label={pWorkflow.chip} />
                  <h2 id={`${pWorkflow.id}-h`} className={styles.h2}>
                    {pWorkflow.title}
                  </h2>
                  <div className={styles.flow}>
                    <FlowStrip className={styles.flowArt} />
                    <ol className={styles.flowSteps}>
                      {S.flow.steps.map((st, i: number) => (
                        <li key={st.title}>
                          <span className={styles.flowNum} aria-hidden="true">
                            {i + 1}
                          </span>
                          <span className={styles.flowText}>
                            <b>{st.title}</b>
                            <span>{st.caption}</span>
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <p className={styles.p}>{S.flow.body}</p>
                  <details className={styles.more}>
                    <summary>{S.flow.loopSummary}</summary>
                    <ol className={styles.loop}>
                      {S.flow.loop.map((l: string) => (
                        <li key={l}>{l}</li>
                      ))}
                    </ol>
                    <p className={styles.small}>{S.flow.loopNote}</p>
                  </details>
                </section>

                {/* ---------- 02 demo ---------- */}
                <section id={pDemo.id} className={styles.panel} aria-labelledby={`${pDemo.id}-h`} data-reveal="">
                  <Chip n={pDemo.n} label={pDemo.chip} />
                  <h2 id={`${pDemo.id}-h`} className={styles.h2}>
                    {pDemo.title}
                  </h2>
                  <figure className={styles.video}>
                    <div className={styles.poster}>
                      {[S.demo.screenA, S.demo.screenB].map((sc, i: number) => (
                        <div key={sc.title} className={styles.screen} data-i={i}>
                          <p className={styles.screenTop}>
                            <span>InvAI API</span>
                            <span>{sc.title}</span>
                          </p>
                          <ul>
                            {sc.rows.map(([m, path]: [string, string]) => (
                              <li key={path}>
                                <span className={styles.method} data-m={m}>
                                  {m}
                                </span>
                                <span className={styles.path}>{path}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      <span className={styles.videoChip}>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M8 5.5v13l11-6.5z" />
                        </svg>
                        {S.demo.chip}
                      </span>
                    </div>
                    <figcaption className={styles.small}>{S.demo.caption}</figcaption>
                  </figure>
                </section>

                {/* ---------- 03 decisions ---------- */}
                <section id={pDecisions.id} className={styles.panel} aria-labelledby={`${pDecisions.id}-h`} data-reveal="">
                  <Chip n={pDecisions.n} label={pDecisions.chip} />
                  <h2 id={`${pDecisions.id}-h`} className={styles.h2}>
                    {pDecisions.title}
                  </h2>
                  <ul className={styles.decisions}>
                    {S.decisions.map((d) => (
                      <li key={d.title} className={styles.decision}>
                        <h3 className={styles.h3}>{d.title}</h3>
                        <p>
                          <span className={styles.tag}>Considered</span>
                          {d.considered}
                        </p>
                        <p>
                          <span className={styles.tag}>Why</span>
                          {d.why}
                        </p>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* ---------- 04 system ---------- */}
                <section id={pSystem.id} className={styles.panel} aria-labelledby={`${pSystem.id}-h`} data-reveal="">
                  <Chip n={pSystem.n} label={pSystem.chip} />
                  <h2 id={`${pSystem.id}-h`} className={styles.h2}>
                    {pSystem.title}
                  </h2>
                  <div className={styles.arch} tabIndex={0} role="group" aria-label="System architecture diagram">
                    <div className={styles.archIn}>
                      <ArchStrip className={styles.archArt} />
                      <ol className={styles.nodes}>
                        {S.system.nodes.map((nd, i: number) => (
                          <li key={nd.label} style={{ "--x": `${ARCH_X[i]}%` } as CSSProperties} data-planned={nd.planned ? "" : undefined}>
                            <b>{nd.label}</b>
                            <span>{nd.note}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                  <p className={styles.small}>{S.system.caption}</p>
                  <details className={styles.more}>
                    <summary>{S.system.notesSummary}</summary>
                    <ul className={styles.notes}>
                      {S.system.notes.map((n: string) => (
                        <li key={n}>{n}</li>
                      ))}
                    </ul>
                  </details>
                </section>

                {/* ---------- 05 results ---------- */}
                <section id={pResults.id} className={styles.panel} aria-labelledby={`${pResults.id}-h`} data-reveal="">
                  <Chip n={pResults.n} label={pResults.chip} />
                  <h2 id={`${pResults.id}-h`} className={styles.h2}>
                    {pResults.title}
                  </h2>
                  {S.results.groups.map((g: FunnelGroup) => (
                    <div key={g.title} className={styles.funnel}>
                      <h3 className={styles.fTitle}>{g.title}</h3>
                      <ul>
                        {g.rows.map((r: FunnelRow) => (
                          <Bar key={r.label} row={r} />
                        ))}
                      </ul>
                    </div>
                  ))}
                  <p className={styles.fCaption}>
                    <Badge b="measured" />
                    <span>{S.results.caption}</span>
                  </p>
                  <ul className={styles.callouts}>
                    {S.results.callouts.map((c) => (
                      <li key={c.value}>
                        <b>{c.value}</b> <span>{c.label}</span> <Badge b={c.badge} />
                      </li>
                    ))}
                  </ul>
                  <div className={styles.gaps}>
                    <h3 className={styles.h3}>{S.results.gapsTitle}</h3>
                    <ul>
                      {S.results.gaps.map((g: string) => (
                        <li key={g}>{g}</li>
                      ))}
                    </ul>
                  </div>
                </section>

                {/* ---------- 06 learnings ---------- */}
                <section id={pLearnings.id} className={styles.panel} aria-labelledby={`${pLearnings.id}-h`} data-reveal="">
                  <Chip n={pLearnings.n} label={pLearnings.chip} />
                  <h2 id={`${pLearnings.id}-h`} className={styles.h2}>
                    {pLearnings.title}
                  </h2>
                  <ol className={styles.learnings}>
                    {S.learnings.map((l, i: number) => (
                      <li key={l.title}>
                        <span className={styles.lNum} aria-hidden="true">
                          {i + 1}
                        </span>
                        <span>
                          <h3 className={styles.h3}>{l.title}</h3>
                          <p>{l.body}</p>
                        </span>
                      </li>
                    ))}
                  </ol>
                </section>

                {/* ---------- 07 explore ---------- */}
                <section id={pExplore.id} className={styles.panel + " " + styles.wide} aria-labelledby={`${pExplore.id}-h`} data-reveal="">
                  <Chip n={pExplore.n} label={pExplore.chip} />
                  <h2 id={`${pExplore.id}-h`} className={styles.h2}>
                    {pExplore.title}
                  </h2>
                  <div className={styles.tiles}>
                    {S.tiles.map((t) =>
                      t.href ? (
                        <a key={t.label} className={styles.tile} href={t.href} target="_blank" rel="noopener noreferrer">
                          <span className={styles.tileText}>
                            <b>{t.label}</b>
                            <span>{t.hint}</span>
                          </span>
                          <Ext />
                        </a>
                      ) : (
                        <span key={t.label} className={styles.tile + " " + styles.tileOff} aria-disabled="true">
                          <span className={styles.tileText}>
                            <b>{t.label}</b>
                            <span>{t.hint}</span>
                          </span>
                        </span>
                      ),
                    )}
                    <span className={styles.tile + " " + styles.tileOff} aria-disabled="true">
                      <span className={styles.tileText}>
                        <b>Pitch video</b>
                        <span>Coming soon</span>
                      </span>
                    </span>
                    <StudyDialog
                      id="ev-invai"
                      title="Evidence"
                      note="Each claim on this page, and the file or page that backs it."
                      triggerClass={styles.tile + " " + styles.tileDrawer}
                      trigger={
                        <>
                          <span className={styles.tileText}>
                            <b>{S.evidenceCta}</b>
                            <span>Where every number comes from</span>
                          </span>
                          <span aria-hidden="true">→</span>
                        </>
                      }
                    >
                      <ul className={styles.drawerList}>
                        {S.evidence.map((e) => (
                          <li key={e.title}>
                            <a href={e.href} target="_blank" rel="noopener noreferrer">
                              {e.title} <Ext />
                            </a>
                            <p className={styles.drawerMeta}>
                              <span className={styles.typeTag}>{e.type}</span> {e.date}
                            </p>
                            <p className={styles.supports}>Supports: {e.supports}</p>
                          </li>
                        ))}
                      </ul>
                    </StudyDialog>
                  </div>
                  <p className={styles.small}>{S.meta}</p>
                </section>
              </div>
            </div>
          </div>
        </div>

        {/* ---------- next project ---------- */}
        <section className={styles.next} aria-label="Next project">
          <NextBandArt className={styles.nextArt} />
          <div className={styles.nextIn}>
            <Link className={styles.nextCard} href={`/work/${next.slug}`}>
              <span className={styles.nextEyebrow}>Next project</span>
              <span className={styles.nextLogo}>
                <Logo src={next.logo.src} alt={next.name} w={next.logo.w} h={next.logo.h} />
                <span aria-hidden="true">→</span>
              </span>
              <span className={styles.nextLine}>{next.tagline}</span>
            </Link>
          </div>
        </section>
      </article>
    </main>
  );
}
