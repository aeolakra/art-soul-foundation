type SectionLabelProps = {
  children: string;
  light?: boolean;
};

export function SectionLabel({ children, light = false }: SectionLabelProps) {
  return (
    <div
      className={`mb-4 flex items-center gap-3 text-[0.72rem] font-extrabold uppercase tracking-[0.18em] ${
        light ? "text-[#ead7b1]" : "text-[var(--muted)]"
      }`}
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        className={`h-px w-10 ${light ? "bg-[#ead7b1]/70" : "bg-[var(--gold)]/60"}`}
      />
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${
          light ? "bg-[#ead7b1]/80" : "bg-[var(--gold)]"
        }`}
      />
    </div>
  );
}
