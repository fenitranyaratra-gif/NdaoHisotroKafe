"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Curseur() {
  const rond = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // pas de curseur personnalisé sur téléphone ou tablette
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = rond.current!;
    const x = gsap.quickTo(el, "x", { duration: 0.2, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.2, ease: "power3" });

    const bouger = (e: PointerEvent) => {
      x(e.clientX);
      y(e.clientY);
      const cible = (e.target as Element).closest("a, button");
      gsap.to(el, { opacity: 1, scale: cible ? 3 : 1, duration: 0.25, overwrite: "auto" });
    };
    const cacher = () => gsap.to(el, { opacity: 0, duration: 0.2 });

    document.documentElement.classList.add("sans-curseur");
    window.addEventListener("pointermove", bouger);
    document.documentElement.addEventListener("pointerleave", cacher);
    return () => {
      document.documentElement.classList.remove("sans-curseur");
      window.removeEventListener("pointermove", bouger);
      document.documentElement.removeEventListener("pointerleave", cacher);
    };
  }, []);

  return (
    <div
      ref={rond}
      aria-hidden="true"
      style={{
        position: "fixed", top: -8, left: -8, width: 16, height: 16, borderRadius: "50%",
        background: "#fff", mixBlendMode: "difference", pointerEvents: "none", zIndex: 10000, opacity: 0,
      }}
    />
  );
}