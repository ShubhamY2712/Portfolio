/** Folded-paper triangle (our own drawing): three facets lit from the top-left. Points right; rotate with CSS. */
export function Fold({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <polygon points="7,6 15,21 9,34" fill="var(--fold-c)" />
      <polygon points="7,6 35,19 15,21" fill="var(--fold-a)" />
      <polygon points="9,34 35,19 15,21" fill="var(--fold-b)" />
    </svg>
  );
}

/** Folded-paper play mark for the video screen (our own drawing). */
export function PlayFold({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <polygon points="26,12 52,48 30,88" fill="var(--fold-c)" />
      <polygon points="26,12 90,47 52,48" fill="var(--fold-a)" />
      <polygon points="30,88 90,47 52,48" fill="var(--fold-b)" />
      <polygon points="52,48 90,47 66,40" fill="#F7D3B4" opacity=".55" />
    </svg>
  );
}

/** Day and night logo pair. The night file is the same art with the navy letters turned cream (no plate). */
export function Logo({ src, alt, w, h, className }: { src: string; alt: string; w: number; h: number; className?: string }) {
  const night: string = src.replace(/\.webp$/, "-night.webp");
  return (
    <>
      <img className={(className ? className + " " : "") + "d"} src={src} alt={alt} width={w} height={h} />
      <img className={(className ? className + " " : "") + "n"} src={night} alt={alt} width={w} height={h} />
    </>
  );
}
