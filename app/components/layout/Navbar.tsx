import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  Observer,
  prefersReducedMotion,
  registerGsapPlugins,
  smoothScrollTo,
} from "~/lib/gsap";
import { InkButton } from "../ui/InkButton";

export const navigationItems = [
  { label: "How it Works", href: "/#how-it-works" },
  { label: "Programs", href: "/programs" },
  { label: "Stage Ladder", href: "/ladder" },
  { label: "Chapters", href: "/chapters" },
  { label: "Stories", href: "/stories" },
  { label: "About", href: "/about" },
] as const;

export function NavLink({
  href,
  children,
  onClick,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (href.startsWith("/#") && window.location.pathname === "/") {
      const targetId = href.slice(1);
      const el = document.querySelector<HTMLElement>(targetId);
      if (el) {
        e.preventDefault();
        smoothScrollTo(el, 24);
      }
    }
    onClick?.();
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      data-cursor="Open"
      className={`transition-colors duration-300 ${className}`}
    >
      {children}
    </a>
  );
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex h-full w-full items-center justify-center overflow-hidden bg-transparent">
      <h2
        className={`flex max-w-full items-baseline justify-center gap-1 whitespace-nowrap font-heading font-semibold text-white ${
          compact ? "text-sm" : "text-lg"
        }`}
      >
        Interact
        <span className="rounded-full bg-[#A574F4] px-2 py-0.5 text-center text-sm font-medium text-white">
          Up
        </span>
      </h2>
    </div>
  );
}

export function DesktopNavigation() {
  return (
    <nav
      aria-label="Main navigation"
      className="hidden items-center gap-1 lg:flex"
    >
      {navigationItems.map((item) => (
        <NavLink
          key={item.href}
          href={item.href}
          className="group relative rounded-full px-3.5 py-2.5 text-[13px] font-medium text-white/70 hover:bg-white hover:text-black"
        >
          <span className="relative block overflow-hidden">
            <span className="block transition-transform duration-300 ease-[cubic-bezier(0.6,0,0.2,1)] group-hover:-translate-y-full">
              {item.label}
            </span>
            <span
              aria-hidden="true"
              className="absolute inset-0 block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.6,0,0.2,1)] group-hover:translate-y-0"
            >
              {item.label}
            </span>
          </span>
        </NavLink>
      ))}
    </nav>
  );
}

export function MobileNavigation({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-navigation"
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto absolute inset-x-0 top-0 z-[-1] min-h-[70vh] rounded-b-[36px] bg-black px-5 pb-8 pt-24 text-white shadow-2xl lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {navigationItems.map((item, index) => (
              <motion.a
                key={item.href}
                href={item.href}
                onClick={onClose}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + index * 0.035 }}
                className="border-b border-white/10 py-3.5 text-[24px] font-semibold uppercase tracking-[-0.04em]"
              >
                {item.label}
              </motion.a>
            ))}
            <div className="mt-7 grid grid-cols-2 gap-3">
              <NavLink
                href="/login"
                onClick={onClose}
                className="flex min-h-12 items-center justify-center rounded-full border border-white/15 text-sm font-medium text-white"
              >
                Log in
              </NavLink>
              <NavLink
                href="/register"
                onClick={onClose}
                className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-white text-sm font-semibold text-black"
              >
                Join free <ArrowUpRight size={16} aria-hidden="true" />
              </NavLink>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const menuOpenRef = useRef(menuOpen);
  menuOpenRef.current = menuOpen;

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  // GSAP Observer for NiceCrate scroll-direction auto-hide/reveal
  useEffect(() => {
    if (typeof window === "undefined" || prefersReducedMotion()) return;
    registerGsapPlugins();

    const obs = Observer.create({
      type: "wheel,touch,scroll",
      tolerance: 10,
      onDown: () => {
        if (menuOpenRef.current) return;
        if (window.scrollY > 140) setNavHidden(true);
      },
      onUp: () => {
        setNavHidden(false);
      },
    });

    const handleTopCheck = () => {
      if (window.scrollY < 90) setNavHidden(false);
    };
    window.addEventListener("scroll", handleTopCheck, { passive: true });

    return () => {
      obs.kill();
      window.removeEventListener("scroll", handleTopCheck);
    };
  }, []);

  return (
    <header
      data-hero-nav="true"
      className={`pointer-events-none fixed inset-x-0 top-0 z-50 ${
        navHidden && !menuOpen ? "is-nav-hidden" : ""
      }`}
    >
      <svg className="absolute size-0" aria-hidden="true">
        <filter
          id="nav-shape"
          x="-10%"
          y="-50%"
          width="120%"
          height="200%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur in="SourceGraphic" stdDeviation="8" />
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8" />
        </filter>
      </svg>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-19 will-change-transform block"
        style={{ filter: "url(#nav-shape)" }}
      >
        <div className="absolute -inset-x-10 -top-6 h-12 rounded-b-3xl bg-[#0a0a0a]" />
        <div className="absolute left-6 top-0 h-18 w-34 rounded-b-3xl bg-[#0a0a0a]" />
        <div className="absolute right-6 top-0 h-18 w-fit lg:w-196 rounded-b-3xl bg-[#0a0a0a]" />
      </div>

      <div className="relative hidden h-19 items-center justify-between px-6 md:flex">
        <a
          href="/"
          aria-label="InteractUp home"
          onClick={() => setMenuOpen(false)}
          data-cursor="Open"
          className="pointer-events-auto flex h-16 w-34 items-center justify-center overflow-hidden bg-transparent"
        >
          <Brand />
        </a>

        <nav
          aria-label="Main navigation"
          className="pointer-events-auto flex h-13 items-center gap-1 rounded-b-3xl px-2"
        >
          <DesktopNavigation />
          <div className="ml-1 flex shrink-0 items-center gap-1 border-l border-white/10 pl-2">
            <NavLink
              href="/login"
              className="rounded-full px-3 py-2.5 text-[13px] font-medium text-white/70 hover:text-white"
            >
              Log in
            </NavLink>
            <InkButton
              href="/register"
              variant="purple"
              className="min-h-10! py-1! pl-4! pr-1.5! text-xs!"
            >
              Join free
            </InkButton>
          </div>
        </nav>
      </div>

      <div className="relative flex h-17 items-start justify-between px-4 pt-2.5 md:hidden">
        <a
          href="/"
          aria-label="InteractUp home"
          onClick={() => setMenuOpen(false)}
          className="pointer-events-auto flex h-14 w-30 items-center justify-center overflow-hidden rounded-b-[20px] bg-transparent shadow-none"
        >
          <Brand compact />
        </a>
        <button
          type="button"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
          className="pointer-events-auto grid h-12 w-12 place-items-center rounded-b-[20px] bg-[#0a0a0a] text-white"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <MobileNavigation open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
