"use client";

import * as React from "react";

export function Spotlight() {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    function handleMove(e: MouseEvent) {
      if (!ref.current) return;
      ref.current.style.setProperty("--x", `${e.clientX}px`);
      ref.current.style.setProperty("--y", `${e.clientY}px`);
    }
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 opacity-0 transition-opacity duration-500 md:opacity-100"
      style={{
        background:
          "radial-gradient(600px circle at var(--x, 50%) var(--y, 50%), rgba(139,92,246,0.08), transparent 40%)",
      }}
    />
  );
}
