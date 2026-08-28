type SectionHeadingProps = { eyebrow: string; title: string; accent?: string; intro?: string }

export function SectionHeading({ eyebrow, title, accent, intro }: SectionHeadingProps) {
  return <div className="col-span-full mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-muted">{eyebrow}</p><h2 className="font-[family-name:var(--font-geist)] text-title font-semibold text-text">{title}{accent && <><br /><span className="text-muted">{accent}</span></>}</h2></div>{intro && <p className="max-w-xs text-sm leading-6 text-muted">{intro}</p>}</div>
}
