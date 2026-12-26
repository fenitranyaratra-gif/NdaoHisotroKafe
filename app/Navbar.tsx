/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Instrument_Sans } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const sans = Instrument_Sans({ subsets: ["latin"] });

const LIENS = [
  { label: "Home", id: "accueil" },
  { label: "Objectifs", id: "objectifs" },
  { label: "Contact", id: "contact" },
];

function allerVers(id: string) {
  const element = document.getElementById(id);
  let top = element ? element.getBoundingClientRect().top + window.scrollY : 0;
  if (id === "accueil") top = 0;
  if (id === "objectifs") top = ScrollTrigger.getById("hero")?.labelToScroll("objectifs") ?? top;
  if (id === "contact") top = ScrollTrigger.getById("pied")?.end ?? top;

  window.scrollTo({ top, behavior: "instant" });

  // termine tout de suite les animations liées au scroll
  ScrollTrigger.update();
  ScrollTrigger.getAll().forEach((st) => st.getTween()?.progress(1));
}

export default function Navbar() {
  const [ouvert, setOuvert] = useState(false);
  const pathname = usePathname();

  // quand on arrive d'une autre page avec /#objectifs ou /#contact
  useEffect(() => {
    if (pathname !== "/" || !window.location.hash) return;
    const t = setTimeout(() => allerVers(window.location.hash.slice(1)), 300);
    return () => clearTimeout(t);
  }, [pathname]);

  const cliquer = (e: MouseEvent, id: string) => {
    setOuvert(false);
    if (pathname !== "/") return;
    e.preventDefault();
    allerVers(id);
  };

  return (
    <header
      className={sans.className}
      style={{
        position: "fixed", top: 0, left: 0, width: "100%", zIndex: 50,
        padding: "14px 0", boxSizing: "border-box",
        background: ouvert ? "rgba(18, 18, 18, 0.96)" : "rgba(255, 255, 255, 0.04)",
        backdropFilter: "blur(2px)", WebkitBackdropFilter: "blur(2px)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      <style>{`
        .nav-liens { display: flex; gap: 40px; }
        .nav-liens a { color: #fff; text-decoration: none; font-size: 15px; font-weight: 500; letter-spacing: .5px; }
        .nav-burger { display: none; background: none; border: 0; padding: 10px; margin-right: -10px; cursor: pointer; }
        .nav-burger span { display: block; width: 24px; height: 2px; margin: 5px 0; background: #fff; transition: transform .25s, opacity .25s; }
        .nav-burger[aria-expanded="true"] span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .nav-burger[aria-expanded="true"] span:nth-child(2) { opacity: 0; }
        .nav-burger[aria-expanded="true"] span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
        @media (max-width: 767px) {
          .nav-burger { display: block; }
          .nav-liens { display: none; width: 100%; flex-direction: column; gap: 0; padding-top: 12px; }
          .nav-liens.ouvert { display: flex; }
          .nav-liens a { padding: 14px 0; font-size: 18px; }
        }
      `}</style>

      <nav
        style={{
          display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between",
          width: "min(1400px, 100% - clamp(40px, 5vw, 80px))", margin: "0 auto",
        }}
      >
        <Link href="/" aria-label="Accueil" onClick={(e) => cliquer(e, "accueil")}>
          <img id="navbar-logo" src="/logo.png" alt="Accueil" style={{ display: "block", width: 76, height: "auto" }} />
        </Link>

        <button
          type="button"
          className="nav-burger"
          aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={ouvert}
          aria-controls="nav-liens"
          onClick={() => setOuvert(!ouvert)}
        >
          <span />
          <span />
          <span />
        </button>

        <div id="nav-liens" className={ouvert ? "nav-liens ouvert" : "nav-liens"}>
          {LIENS.map((l) => (
            <Link key={l.id} href={l.id === "accueil" ? "/" : `/#${l.id}`} onClick={(e) => cliquer(e, l.id)}>
              {l.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}