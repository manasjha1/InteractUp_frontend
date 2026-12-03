import { motion } from "framer-motion";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type PrimaryButtonProps = Pick<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href" | "onClick" | "aria-label" | "target" | "rel" | "className" | "title"
> & {
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export function PrimaryButton({
  children,
  className = "",
  variant = "primary",
  ...props
}: PrimaryButtonProps) {
  const styles =
    variant === "primary"
      ? "bg-[#7856F5] text-white shadow-[0_10px_30px_rgba(120,86,245,0.24)] hover:bg-[#886bfa]"
      : "border border-white/15 bg-white/[0.045] text-white hover:border-white/25 hover:bg-white/[0.08]";

  return (
    <motion.a
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] px-6 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B69AFF] ${styles} ${className}`}
      {...props}
    >
      {children}
    </motion.a>
  );
}
