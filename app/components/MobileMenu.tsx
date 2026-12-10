"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Native <details> menu that closes itself after client-side navigation
 * (the header persists across routes, so it would otherwise stay open) and
 * on Escape. Works without JS as a plain disclosure.
 */
export function MobileMenu({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && ref.current?.open) {
        ref.current.open = false;
        ref.current.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <details ref={ref} className={className}>
      {children}
    </details>
  );
}
