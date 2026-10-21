/**
 * The heading every sub page opens with: title on the left, nothing else but
 * an optional count. Sub pages carry no standfirst — the page itself says it.
 */
export function PageHeading({ title, meta }: { title: string; meta?: string }) {
  return (
    <header className="shell-grid flex items-baseline justify-between gap-6">
      <h1 className="label label-wide">{title}</h1>
      {meta && <p className="label label-mute">{meta}</p>}
    </header>
  );
}
