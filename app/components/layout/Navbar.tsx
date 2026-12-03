import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Hexagon, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { PrimaryButton } from "../ui/Button";

// These paths are temporary placeholders until the destination routes are implemented.
export const navigationItems = [
  { label: "Explore", href: "/explore" },
  { label: "Opportunities", href: "/opportunities" },
  { label: "Experiences", href: "/experiences" },
  { label: "Community", href: "/community" },
  { label: "For Partners", href: "/partners" },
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
      className="text-[13px] font-medium text-[#D4CFE0] transition-colors hover:text-white"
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
          className="absolute inset-x-0 top-18 border-b border-white/10 bg-[#171717]/95 px-6 pb-7 pt-3 shadow-2xl backdrop-blur-2xl xl:hidden"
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
              <PrimaryButton
                href="/register"
                onClick={onClose}
                className="min-h-11 flex-1 px-4 text-xs"
              >
                Join InteractUp <ArrowUpRight size={15} aria-hidden="true" />
              </PrimaryButton>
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
        ? "border-white/9 bg-[#171329]/85 shadow-[0_8px_32px_rgba(6,4,18,0.12)] backdrop-blur-xl"
        : "border-transparent bg-transparent"
        }`}
    >
      <div className="mx-auto flex h-19 w-[min(100%-40px,1180px)] items-center justify-between gap-4">
        <a
          href="/"
          aria-label="InteractUp home"
          className="flex shrink-0 items-center gap-2.5"
          onClick={() => setMenuOpen(false)}
        >
          <span className="grid h-8 w-8 place-items-center text-white">
            <Hexagon size={25} strokeWidth={2.2} aria-hidden="true" />
          </span>
          <span className="font-display text-[17px] font-bold tracking-[-0.06em] text-white">
            interact<span className="text-[#B69AFF]">up</span>
          </span>
        </a>

        <DesktopNavigation />

        <div className="hidden shrink-0 items-center gap-5 xl:flex">
          <NavLink href="/login">Log in</NavLink>
          <PrimaryButton href="/register" className="min-h-10 px-4 text-xs">
            Join InteractUp <ArrowUpRight size={15} aria-hidden="true" />
          </PrimaryButton>
        </div>

        {/* <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
          className="grid h-10 w-10 place-items-center rounded-[10px] border border-white/4 bg-white/9 text-white transition-colors hover:bg-white/[0.14]"
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button> */}
        {/* <MobileNavigation open={menuOpen} onClose={() => setMenuOpen(false)} /> */}
      </div>
    </header>
  );
}
