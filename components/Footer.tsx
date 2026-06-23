import {
  Camera,
  Globe2,
  Heart,
  Mail,
  MapPin,
  MessagesSquare,
  Phone,
  PlayCircle
} from "lucide-react";
import Link from "next/link";
import { navLinks } from "@/data/home";

const socialLinks = [
  { label: "Facebook placeholder", icon: Globe2 },
  { label: "Instagram placeholder", icon: Camera },
  { label: "YouTube placeholder", icon: PlayCircle },
  { label: "LinkedIn placeholder", icon: MessagesSquare }
] as const;

export function Footer() {
  return (
    <footer id="footer" className="bg-[var(--forest-strong)] text-white">
      <div className="section-shell grid gap-10 py-14 md:grid-cols-[1.2fr_0.8fr_0.9fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-14 w-14 place-items-center rounded-full border border-[#c89b43]/60 bg-[#c89b43]/10">
              <Heart size={24} className="text-[#e8d2a7]" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-2xl font-bold uppercase tracking-[0.1em]">Art & Soul</p>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#e8d2a7]">Foundation</p>
            </div>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-7 text-white/68">
            A Living Ecosystem of Care, nurturing creativity, education, and community belonging.
          </p>
        </div>

        <div>
          <h2 className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#e8d2a7]">Quick Links</h2>
          <div className="mt-4 grid gap-3 text-sm text-white/72">
            {navLinks.slice(1).map((link) => (
              <Link key={link.label} href={link.href} className="transition hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#e8d2a7]">Connect</h2>
          <div className="mt-4 grid gap-3 text-sm text-white/72">
            <a href="mailto:hello@artandsoulfoundation.org" className="flex items-center gap-2 transition hover:text-white">
              <Mail size={16} aria-hidden="true" />
              hello@artandsoulfoundation.org
            </a>
            <a href="tel:+97798XXXXXXXX" className="flex items-center gap-2 transition hover:text-white">
              <Phone size={16} aria-hidden="true" />
              +977 98XXXXXXXX
            </a>
            <p className="flex items-center gap-2">
              <MapPin size={16} aria-hidden="true" />
              Nepal
            </p>
          </div>
          <div className="mt-5 flex gap-3 text-white/78">
            {socialLinks.map(({ label, icon: Icon }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="grid h-9 w-9 place-items-center rounded-full border border-white/12 transition hover:border-[#e8d2a7] hover:text-[#e8d2a7]"
              >
                <Icon size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#e8d2a7]">Newsletter</h2>
          <p className="mt-4 text-sm leading-7 text-white/68">
            Stay updated with stories, impact, and opportunities.
          </p>
          <form className="mt-5 flex rounded-full border border-white/14 bg-white/6 p-1">
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="Your email address"
              className="min-w-0 flex-1 bg-transparent px-4 text-sm text-white placeholder:text-white/45"
            />
            <button
              type="submit"
              className="rounded-full bg-[var(--gold)] px-4 text-sm font-bold text-[var(--forest-strong)] transition hover:bg-[#d7ad5b] focus-visible:outline focus-visible:outline-2"
            >
              Join
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-white/8 py-5 text-center text-xs text-white/45">
        © 2026 Art & Soul Foundation. All rights reserved.
      </div>
    </footer>
  );
}
