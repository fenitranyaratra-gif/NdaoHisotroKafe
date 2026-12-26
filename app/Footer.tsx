"use client";

import { useRef } from "react";
import { Instrument_Sans } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const sans = Instrument_Sans({ subsets: ["latin"] });

const LARGEUR = "min(1400px, 100% - clamp(40px, 5vw, 80px))";

const svg = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
} as const;

const IconeInstagram = () => (
  <svg {...svg} fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const IconeFacebook = () => (
  <svg {...svg} fill="currentColor">
    <path d="M14 8.5V7c0-.8.3-1.2 1.3-1.2H17V3h-2.6C11.6 3 11 4.8 11 6.7v1.8H9V12h2v9h3v-9h2.5l.4-3.5H14z" />
  </svg>
);

const IconeMail = () => (
  <svg
    {...svg}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinejoin="round"
  >
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

export default function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({
            scrollTrigger: {
              id: "pied",
              trigger: root.current,
              start: "top top",
              end: "+=260%",
              scrub: 1,
              pin: true,
              invalidateOnRefresh: true,
            },
          })
          .fromTo(".pied-photo", { opacity: 0 }, { opacity: 1, duration: 2 })
          .fromTo(
            ".pied-titre",
            { color: "#4a4a4a" },
            { color: "#ffffff", duration: 2 },
            "<",
          )
          .fromTo(
            ".pied-cta",
            { autoAlpha: 0, y: 30 },
            { autoAlpha: 1, y: 0, duration: 1 },
          )
          .fromTo(
            ".pied-bas",
            { yPercent: 100 },
            { yPercent: 0, duration: 2, ease: "none" },
            "+=1",
          )
          .to(
            ".pied-contenu",
            {
              y: () =>
                -root.current!.querySelector<HTMLElement>(".pied-bas")!
                  .offsetHeight / 2,
              duration: 2,
              ease: "none",
            },
            "<",
          );
      });
    },
    { scope: root },
  );

  return (
    <section
      id="contact"
      ref={root}
      className={sans.className}
      style={{
        position: "relative",
        height: "100svh",
        overflow: "hidden",
        background: "#121212",
        color: "#fff",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        className="pied-photo"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(0,0,0,.6), rgba(0,0,0,.7)), url(/footer.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div
        className="pied-contenu"
        style={{
          position: "relative",
          flex: 1,
          width: LARGEUR,
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 32,
          textAlign: "center",
        }}
      >
        <h2
          className="pied-titre"
          style={{
            margin: 0,
            maxWidth: 900,
            fontSize: "clamp(2rem, 5vw, 4.25rem)",
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
          }}
        >
          Alors, vous voulez nous rejoindre pour la prochaine session ?
        </h2>

        <a className="pied-cta" href="mailto:ndaohisotrokafe@gmail.com">
          <span className="cta-rouleau">
            <span data-texte="Je participe">Je participe</span>
          </span>
          <img className="cta-bulle" src="/bulle.png" alt="" />
        </a>
      </div>

      <footer className="pied-bas">
        <style>{`
          .pied-bas { position: absolute; left: 0; right: 0; bottom: 0; z-index: 2; background: #1a1a1a; border-radius: 24px 24px 0 0; display: flex; flex-direction: column; align-items: center; gap: 24px; padding: 36px 24px 24px; box-sizing: border-box; }
          .pied-liens { display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; }
          .pied-liens a { display: flex; align-items: center; gap: 10px; padding: 14px 24px; border: 1px solid rgba(255,255,255,.2); border-radius: 999px; color: #fff; text-decoration: none; transition: background .25s, color .25s; }
          .pied-liens a:hover { background: #fff; color: #121212; }
          @media (prefers-reduced-motion: reduce) { .pied-bas { position: relative; } }

          .pied-bas { flex-flow: row wrap; justify-content: space-between; align-items: center; padding: 40px max(20px, (100% - 1400px) / 2, 2.5vw) 24px; }
          .pied-liens { flex-direction: column; align-items: flex-end; gap: 12px; }
          .pied-liens a { border: 0; padding: 4px 0; border-radius: 0; }
          .pied-liens a:hover { background: none; color: #fff; opacity: .6; }
          .pied-copy { width: 100%; padding-top: 16px; font-size: .85rem; }

          .pied-cta { position: relative; padding: 14px 32px; border-radius: 999px; border: 0; background: #fff; color: #121212; text-decoration: none; font-weight: 600; }
          .pied-cta:hover, .pied-cta:focus-visible { background: #2e2e2e; color: #fff; }
          .cta-rouleau { display: block; overflow: hidden; height: 1.5em; line-height: 1.5em; }
          .cta-rouleau span { display: block; transition: transform .4s cubic-bezier(.7,0,.2,1); }
          .cta-rouleau span::after { content: attr(data-texte); display: block; }
          .pied-cta:hover .cta-rouleau span, .pied-cta:focus-visible .cta-rouleau span { transform: translateY(-1.5em); }
          .cta-bulle { position: absolute; top: -26px; right: -18px; width: 34px; opacity: 0; transform: scale(0) rotate(-30deg); transition: transform .4s cubic-bezier(.3,1.8,.5,1), opacity .2s; pointer-events: none; }
          .pied-cta:hover .cta-bulle, .pied-cta:focus-visible .cta-bulle { opacity: 1; transform: scale(1) rotate(8deg); }
          @media (prefers-reduced-motion: reduce) { .cta-rouleau span, .cta-bulle { transition: none; } }
          @media (max-width: 767px) {
  .pied-bas { flex-direction: column; flex-wrap: nowrap; align-items: flex-start; gap: 24px; padding: 32px 24px 20px; }
  .pied-liens { align-items: flex-start; gap: 8px; }
  .pied-liens a { gap: 14px; padding: 6px 0; }
  
}
        `}</style>

        <div style={{ maxWidth: 360 }}>
          <img
            src="/logo.png"
            alt="Ndao Hisotro Kafé"
            style={{
              display: "block",
              width: 140,
              height: "auto",
              marginBottom: 16,
            }}
          />
          <p
            style={{
              margin: 0,
              fontSize: ".95rem",
              lineHeight: 1.6,
              color: "rgba(255,255,255,.6)",
            }}
          >
            Lieu de discussion où les créatifs de Madagascar peuvent se
            rassembler, partager des idées et explorer des questions liées à
            leur vie artistique.
          </p>
        </div>

        <nav className="pied-liens">
          <a
            href="https://www.instagram.com/ndaohisotrokafe/"
            target="_blank"
            rel="noreferrer"
          >
            <IconeInstagram /> Instagram
          </a>
          <a
            href="https://www.facebook.com/profile.php?id=61561656555073"
            target="_blank"
            rel="noreferrer"
          >
            <IconeFacebook /> Facebook
          </a>
          <a href="mailto:ndaohisotrokafe@gmail.com">
            <IconeMail /> ndaohisotrokafe@gmail.com
          </a>
        </nav>

        <span className="pied-copy" style={{ opacity: 0.5 }}>
          © Ndao Hisotro Kafé
        </span>
      </footer>
    </section>
  );
}
