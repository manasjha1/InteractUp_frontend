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
    <nav aria-label="Main navigation" className="hidden items-center gap-4 lg:flex xl:gap-6">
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
          className="absolute inset-x-0 top-18 border-b border-[#000000]/10 bg-white/95 px-6 pb-7 pt-3 text-black shadow-xl backdrop-blur-2xl lg:hidden"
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
                render={<a href="/register" />}
                nativeButton={false}
                onClick={onClose}
                className="ui-button-primary min-h-10 px-6 text-xs font-semibold text-white"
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
      className={`fixed inset-x-0 top-0 z-50 border-b border-black/4 transition-[background-color,border-color,box-shadow] duration-300 ${scrolled || menuOpen
        ? "bg-white/95 shadow-[0_8px_32px_rgba(0,0,0,0.06)] backdrop-blur-xl"
        : "bg-white/90 backdrop-blur-md"
        }`}
    >
      <div className="mx-auto grid h-19 w-full md:w-[90%] lg:w-[80%] grid-cols-[1fr_auto_1fr] items-center gap-5">
        <a
          href="/"
          aria-label="InteractUp home"
          className="flex shrink-0 items-center gap-2.5 justify-self-start"
          onClick={() => setMenuOpen(false)}
        >
          <span className="grid h-9 w-9 place-items-center text-[#ED65AD]">
            <Hexagon size={24} strokeWidth={2.2} aria-hidden="true" />
          </span>
          <span className="font-display text-[18px] font-semibold tracking-[-0.06em] text-black">
            interact<span className="text-[#A252F3]">up</span>
          </span>
        </a>

        <DesktopNavigation />

        <div className="hidden shrink-0 items-center justify-self-end gap-5 lg:flex">
          <NavLink href="/login">Log in</NavLink>
          <Button
            render={<a href="/register" />}
            nativeButton={false}
            className="min-h-10 rounded-full bg-linear-to-r from-[#B951D7] to-[#FF4E88] px-6 text-xs font-semibold text-white shadow-sm hover:brightness-105"
          >
            Join free <ArrowUpRight size={15} aria-hidden="true" />
          </Button>
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
          className="col-start-3 grid h-11 w-11 place-items-center justify-self-end rounded-full border border-[#000000]/10 text-black transition-colors hover:bg-[#F1F1F1] lg:hidden"
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
        <MobileNavigation open={menuOpen} onClose={() => setMenuOpen(false)} />
      </div>
    </header>
  );
}
