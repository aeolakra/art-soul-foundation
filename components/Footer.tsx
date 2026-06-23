import { Heart, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { navLinks } from "@/data/home";

function SocialIcon({ name }: { name: string }) {
  if (name === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="5" />
        <circle cx="12" cy="12" r="3.6" />
        <path d="M16.8 7.2h.1" />
      </svg>
    );
  }

  if (name === "Facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 8h3V4h-3c-3 0-5 2-5 5v3H6v4h3v4h4v-4h3l1-4h-4V9c0-.6.4-1 1-1Z" />
      </svg>
    );
  }

  if (name === "LinkedIn") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 10v10M5 5.5v.1M10 20V10M10 14c0-2.2 1.7-4 4-4s4 1.8 4 4v6" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 4l16 16M20 4 4 20" />
      <path d="M8 4h3l5 16h-3L8 4Z" />
    </svg>
  );
}

const socialLinks = ["Instagram", "Facebook", "LinkedIn", "Twitter/X"] as const;

export function Footer() {
  return (
    <footer id="footer" className="site-footer relative overflow-hidden text-white">
      <div className="footer-top-rule" aria-hidden="true" />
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
              <Link key={link.label} href={link.href} className="footer-link">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#e8d2a7]">Connect</h2>
          <div className="mt-4 grid gap-3 text-sm text-white/72">
            <a href="mailto:hello@artandsoulfoundation.org" className="footer-link flex items-center gap-2">
              <Mail size={16} aria-hidden="true" />
              hello@artandsoulfoundation.org
            </a>
            <a href="tel:+97798XXXXXXXX" className="footer-link flex items-center gap-2">
              <Phone size={16} aria-hidden="true" />
              +977 98XXXXXXXX
            </a>
            <p className="flex items-center gap-2">
              <MapPin size={16} aria-hidden="true" />
              Nepal
            </p>
          </div>
          <div className="mt-5 flex gap-3 text-white/78">
            {socialLinks.map((label) => (
              <a key={label} href="#" aria-label={label} className="footer-social-link">
                <SocialIcon name={label} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#e8d2a7]">Newsletter</h2>
          <p className="mt-4 text-sm leading-7 text-white/68">
            Stay updated with stories, impact, and opportunities.
          </p>
          <form className="newsletter-pill mt-5">
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="Your email address"
              className="min-w-0 flex-1 bg-transparent px-4 text-sm text-white placeholder:text-white/45"
            />
            <button type="submit">Join</button>
          </form>
        </div>
      </div>
      <div className="relative z-10 border-t border-white/8 py-5 text-center text-xs text-white/45">
        &copy; 2026 Art & Soul Foundation. All rights reserved.
      </div>
    </footer>
  );
}
