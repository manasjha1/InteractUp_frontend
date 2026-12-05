import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Hexagon, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "../ui/Button";

// These paths are temporary placeholders until the destination routes are implemented.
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
}: {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="text-[13px] font-medium text-[#666666] transition-colors hover:text-[#A252F3]"
    >
      {children}
    </a>
  );
}

export function DesktopNavigation() {
  return (
    <nav aria-label="Main navigation" className="hidden items-center gap-6 xl:flex">
      {navigationItems.map((item) => (
        <NavLink key={item.href} href={item.href}>
          {item.label}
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
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="absolute inset-x-0 top-18 border-b border-[#000000]/10 bg-[#F1F1F1]/95 px-6 pb-7 pt-3 text-black shadow-xl backdrop-blur-2xl xl:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {navigationItems.map((item) => (
              <NavLink key={item.href} href={item.href} onClick={onClose}>
                <span className="block border-b border-white/[0.07] py-3.5 text-[15px]">
                  {item.label}
                </span>
              </NavLink>
            ))}
        <div className="mt-5 flex items-center gap-5">
              <NavLink href="/login" onClick={onClose}>
                Log in
              </NavLink>
              <Button
                onClick={onClose}
                className="min-h-11 flex-1 px-4 text-xs"
              >
                Join free <ArrowUpRight size={15} aria-hidden="true" />
              </Button>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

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

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${scrolled || menuOpen
          ? "border-[#000000]/10 bg-white/90 shadow-[0_8px_32px_rgba(0,0,0,0.10)] backdrop-blur-xl"
        : "border-transparent bg-white/80 backdrop-blur-md"
        }`}
    >
      <div className="mx-auto flex h-18 w-[min(100%-40px,1200px)] items-center justify-between gap-4">
        <a
          href="/"
          aria-label="InteractUp home"
          className="flex shrink-0 items-center gap-2.5"
          onClick={() => setMenuOpen(false)}
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#A252F3] text-white">
            <Hexagon size={21} strokeWidth={2.2} aria-hidden="true" />
          </span>
          <span className="font-display text-[18px] font-bold tracking-[-0.06em] text-black">
            interact<span className="text-[#A252F3]">up</span>
          </span>
        </a>

        <DesktopNavigation />

        <div className="hidden shrink-0 items-center gap-5 lg:flex">
          <NavLink href="/login">Log in</NavLink>
          <Button className="min-h-10 rounded-full bg-[#A252F3] px-5 text-xs text-white hover:bg-[#8F3CDE]">
            Join free <ArrowUpRight size={15} aria-hidden="true" />
          </Button>
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
          className="grid h-11 w-11 place-items-center rounded-full border border-[#000000]/10 text-black transition-colors hover:bg-[#F1F1F1] lg:hidden"
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
        <MobileNavigation open={menuOpen} onClose={() => setMenuOpen(false)} />
      </div>
    </header>
  );
}
