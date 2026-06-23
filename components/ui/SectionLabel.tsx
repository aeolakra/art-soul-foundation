type SectionLabelProps = {
  children: string;
  className?: string;
  light?: boolean;
};

export function SectionLabel({ children, className = "", light = false }: SectionLabelProps) {
  return <p className={`section-eyebrow ${light ? "section-eyebrow-light" : ""} ${className}`}>{children}</p>;
}
