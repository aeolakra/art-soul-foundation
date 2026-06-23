import {
  BookOpen,
  HandHeart,
  Handshake,
  Heart,
  Leaf,
  Paintbrush,
  Palette,
  School,
  Smile,
  Sparkles,
  Sprout,
  Users
} from "lucide-react";

const iconMap = {
  book: BookOpen,
  handheart: HandHeart,
  handshake: Handshake,
  heart: Heart,
  leaf: Leaf,
  paintbrush: Paintbrush,
  palette: Palette,
  school: School,
  smile: Smile,
  sparkles: Sparkles,
  sprout: Sprout,
  users: Users
};

type IconBadgeProps = {
  name: keyof typeof iconMap;
  tone?: "gold" | "forest" | "terracotta" | "light";
  size?: "sm" | "md" | "lg";
  className?: string;
};

const toneClasses = {
  gold: "bg-[rgba(200,155,67,0.16)] text-[var(--gold)] ring-[rgba(200,155,67,0.25)]",
  forest: "bg-[rgba(23,59,42,0.12)] text-[var(--forest)] ring-[rgba(23,59,42,0.18)]",
  terracotta:
    "bg-[rgba(185,107,74,0.14)] text-[var(--terracotta)] ring-[rgba(185,107,74,0.2)]",
  light: "bg-white/12 text-[#f7e9ca] ring-white/16"
};

const sizeClasses = {
  sm: "h-10 w-10",
  md: "h-12 w-12",
  lg: "h-16 w-16"
};

const iconSizes = {
  sm: 19,
  md: 22,
  lg: 28
};

export function IconBadge({ name, tone = "gold", size = "md", className = "" }: IconBadgeProps) {
  const Icon = iconMap[name];

  return (
    <span
      className={`icon-badge-${tone} inline-flex shrink-0 items-center justify-center rounded-full ring-1 ${toneClasses[tone]} ${sizeClasses[size]} ${className}`}
    >
      <Icon size={iconSizes[size]} strokeWidth={1.75} aria-hidden="true" />
    </span>
  );
}
