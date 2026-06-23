export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "#mission" },
  { label: "Our Work", href: "#programs" },
  { label: "Stories & Impact", href: "#stories" },
  { label: "Partners", href: "#partners" },
  { label: "Support Us", href: "#support" },
  { label: "Contact", href: "#footer" }
] as const;

export const pillars = [
  {
    title: "Educate",
    icon: "book",
    accent: "gold",
    imagePosition: "42% 46%",
    description:
      "We provide access to quality learning, arts education and life skills to unlock potential."
  },
  {
    title: "Empower",
    icon: "sprout",
    accent: "forest",
    imagePosition: "58% 42%",
    description:
      "We build confidence, nurture leadership and support pathways to self-reliance."
  },
  {
    title: "Engage",
    icon: "users",
    accent: "terracotta",
    imagePosition: "72% 48%",
    description:
      "We bring communities together to create, heal and drive meaningful, lasting change."
  }
] as const;

export const programs = [
  {
    title: "Arts & Creativity",
    description: "Fostering imagination, self-expression, and creative confidence.",
    icon: "palette",
    imagePosition: "60% 46%"
  },
  {
    title: "Education Support",
    description: "Supporting learning through tutoring, school resources, and scholarships.",
    icon: "book",
    imagePosition: "42% 48%"
  },
  {
    title: "Life Skills & Leadership",
    description: "Building resilience, communication, leadership, and essential life skills.",
    icon: "heart",
    imagePosition: "72% 48%"
  },
  {
    title: "Community Initiatives",
    description: "Collaborative projects that strengthen communities and create shared impact.",
    icon: "handshake",
    imagePosition: "50% 62%"
  },
  {
    title: "Little Earth Makers",
    description: "Connecting children with nature, planting, sustainability, and environmental care.",
    icon: "leaf",
    imagePosition: "30% 46%"
  },
  {
    title: "Health & Wellness Outreach",
    description: "Supporting wellbeing through care programs, safe spaces, and community support.",
    icon: "sparkles",
    imagePosition: "82% 44%"
  }
] as const;

export const ecosystemItems = [
  { label: "Education", icon: "book", position: "top" },
  { label: "Empowerment", icon: "sprout", position: "right" },
  { label: "Creativity", icon: "palette", position: "bottom" },
  { label: "Compassion", icon: "heart", position: "left" },
  { label: "Community", icon: "users", position: "topRight" },
  { label: "Nature", icon: "leaf", position: "bottomLeft" }
] as const;

export const impactSnapshot = [
  { label: "Children Reached", value: "100+", icon: "smile" },
  { label: "Schools Supported", value: "20+", icon: "school" },
  { label: "Workshops Conducted", value: "50+", icon: "paintbrush" },
  { label: "Trees Planted", value: "500+", icon: "sprout" },
  { label: "Partners Collaborated", value: "15+", icon: "handshake" },
  { label: "Volunteers Engaged", value: "100+", icon: "users" }
] as const;

export const stories = [
  {
    title: "A day of art and expression",
    tag: "Arts Program",
    quote: "Art helped me find my voice and believe in myself.",
    person: "Ananya, 12",
    imagePosition: "56% 45%"
  },
  {
    title: "A brighter school day",
    tag: "Education Program",
    quote: "With support, I can dream bigger and work harder.",
    person: "Rohan, 14",
    imagePosition: "34% 50%"
  },
  {
    title: "Finding community",
    tag: "Leadership Program",
    quote: "Here, I found a community that cares.",
    person: "Meera, 15",
    imagePosition: "78% 48%"
  }
] as const;

export const partners = [
  "Project Uddeshya",
  "Docs Nepal",
  "Escapade",
  "Fresh Nepal",
  "Seeing Hands Nepal",
  "Wandering Trail Adventure",
  "Kiran Funds",
  "and many more..."
] as const;
