"use client";

import { useRef } from "react";
import { Instrument_Sans } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Objectifs from "@/app/objectifs/Objectifs";

gsap.registerPlugin(useGSAP, ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const sans = Instrument_Sans({ subsets: ["latin"] });

const IMAGE_FOND = "/hero.jpg";
const LIEN_CONTACT = "https://www.instagram.com/ndaohisotrokafe/"; // mets ta vraie adresse
const TEXTE =
  "“Ndao Hisotro Kafé” est un projet dédié à la création d’un lieu de discussion passionnant, où les créatifs de Madagascar peuvent se rassembler, partager des idées et explorer des questions pertinentes liées à leur vie artistique. L’objectif central de cette initiative est de créer une plateforme collaborative où les voix créatives peuvent s’élever, s’entrelacer et s’enrichir mutuellement.";

const PHOTOS = Array.from({ length: 8 }, (_, i) => `/${i + 1}.jpg`);
const COLONNES = [0, 2, null, 4, 6];
const PHOTOS_OBJECTIFS = ["/objectifs/objectifs1.webp", "/objectifs/objectifs2.webp", "/objectifs/objectifs3.webp"];
const tuile = (src: string, key: number) => (
  <div key={key} className="tuile" style={{ backgroundImage: `url(${src})` }} />
);

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          bureau: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const mobile = ctx.conditions!.mobile;
          const section = root.current!;
          const trou = section.querySelector<HTMLElement>(".trou")!;
          const mur = section.querySelector<HTMLElement>(".mur")!;
          const W = () => section.offsetWidth;
          const H = () => section.offsetHeight;
          const largeur = () => W() * (mobile ? 0.86 : 0.44);
          const hauteur = () =>
            mobile
              ? Math.min(largeur() * 0.8, H() * 0.28)
              : Math.min(largeur() * 0.85, H() * 0.75);

          const tl = gsap.timeline({
            scrollTrigger: {
              id: "hero",
              trigger: section.parentElement,
              start: "top top",
              end: "bottom bottom",
              scrub: 1,
              invalidateOnRefresh: true,
            },
            onUpdate: () => {
              section.classList.toggle("fige", tl.time() >= tl.labels.cadre);
            },
          });

          tl.fromTo(".mot", { opacity: 0.2 }, { opacity: 1, stagger: 0.1 })
            .fromTo(".cta", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1 })
            .to(".contenu", { autoAlpha: 0, y: -40, duration: 1 }, "+=1")
            .to(".voile", { opacity: 0, duration: 1 }, "<")
            .fromTo(".fond",
              { width: "100%", height: "100%", left: "0%", top: "0%", borderRadius: 0 },
              {
                width: () => `${(trou.offsetWidth / mur.offsetWidth) * 100}%`,
                height: () => `${(trou.offsetHeight / mur.offsetHeight) * 100}%`,
                left: () => `${50 - (trou.offsetWidth / mur.offsetWidth) * 50}%`,
                top: () => `${50 - (trou.offsetHeight / mur.offsetHeight) * 50}%`,
                borderRadius: 16, duration: 3, ease: "power2.inOut", immediateRender: false,
              })
            .addLabel("cadre", "+=1")
            .fromTo(".ordi",
              { width: "100%", height: "100%", left: "0%", top: "0%" },
              {
                width: () => `${(largeur() / W()) * 100}%`,
                height: () => `${(hauteur() / H()) * 100}%`,
                left: () => {
                  const marge = section.querySelector<HTMLElement>(".ob-wrap")!.offsetLeft;
                  return mobile ? "7%" : `${((W() - marge - largeur() - 8) / W()) * 100}%`;
                },
                top: () => `${((mobile ? H() - hauteur() - 20 : (H() - hauteur()) / 2) / H()) * 100}%`,
                borderRadius: 20,
                borderColor: "rgba(255,255,255,.18)",
                boxShadow: "0 0 0 8px #1f1f1f, 0 30px 80px rgba(0,0,0,.6)",
                duration: 3, ease: "power2.inOut", immediateRender: false,
              }, "cadre")
            .to(mur, {
              scale: () => Math.max(largeur() / W(), hauteur() / H()),
              duration: 3, ease: "power2.inOut",
            }, "cadre");

          tl.to(".ob-barres", { autoAlpha: 1, duration: 0.5 }, "cadre+=2")
            .fromTo(".ob-ligne", { autoAlpha: 0, yPercent: 110 }, { autoAlpha: 1, yPercent: 0, stagger: 0.2, duration: 1 }, "<");

          const blocs = gsap.utils.toArray<HTMLElement>(".ob-bloc", section);
          const chapitres = gsap.utils.toArray<HTMLElement>(".chapitre", section);
          const barres = gsap.utils.toArray<HTMLElement>(".ob-barres i", section);

          blocs.forEach((bloc, i) => {
            const elements = bloc.querySelectorAll(".ob-anim");
            tl.fromTo(elements, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, stagger: 0.2, duration: 1 })
              .fromTo(chapitres[i], { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2 }, "<")
              .fromTo(barres[i], { scaleX: 0 }, { scaleX: 1, duration: 3, ease: "none" }, "<");
            if (i === 0) tl.addLabel("objectifs");
            if (i < blocs.length - 1) tl.to(elements, { autoAlpha: 0, y: -40, stagger: 0.08, duration: 0.6 });
          });
        }
      );
    },
    { scope: root }
  );

  return (
    <div className="piste-hero">
      <section
        ref={root}
        className={sans.className}
        style={{ position: "sticky", top: 0, height: "100dvh", overflow: "hidden", color: "#fff", background: "#121212" }}
      >
        <style>{`
          .ordi { position: absolute; left: 0; top: 0; width: 100%; height: 100%; overflow: hidden; border: 1px solid transparent; }
          .mur { position: absolute; left: calc(50% - 50vw); top: calc(50% - 50lvh); width: 100vw; height: 100lvh; display: flex; justify-content: center; gap: 16px; overflow: hidden; }
          .colonne { flex: 0 0 clamp(140px, 22vw, 300px); }
          .centre { display: flex; flex-direction: column; justify-content: center; }
          .tuile, .trou { flex-shrink: 0; height: 38svh; margin-bottom: 16px; border-radius: 16px; background-size: cover; background-position: center; }
          .centre > * { margin: 8px 0; }
          .defile { animation: derive 40s linear infinite; }
          .inverse { animation-direction: reverse; }
          .fige .defile { animation-play-state: paused; }
          @keyframes derive { to { transform: translateY(-50%); } }

          .objectifs { position: absolute; inset: 0; z-index: 2; pointer-events: none; }
          .objectifs-texte { width: min(100px, 100% - clamp(40px, 5vw, 80px)); height: 100%; margin: 0 auto; display: flex; flex-direction: column; justify-content: center; }
          .objectifs-texte > * { max-width: 44%; }
          @media (max-width: 767px) {
            .objectifs-texte { justify-content: flex-start; padding-top: 88px; font-size: .9rem; }
            .objectifs-texte > * { max-width: 100%; }
          }
          @media (prefers-reduced-motion: no-preference) {
            .obj { opacity: 0; visibility: hidden; }
          }
          @media (prefers-reduced-motion: reduce) {
            .defile { animation: none; }
            section:has(> .objectifs) { height: auto !important; }
            .contenu { min-height: 100lvh; }
            .objectifs { position: relative; padding: 64px 0; }
          }

          .piste-hero { height: 850lvh; background: #121212; }
          @media (prefers-reduced-motion: reduce) {
            .piste-hero { height: auto; }
            .piste-hero > section { position: relative !important; }
          }

          @media (prefers-reduced-motion: no-preference) {
            .mot { opacity: .2; }
            .cta { opacity: 0; visibility: hidden; }
          }
        `}</style>

        <div className="ordi">
          <div className="mur" aria-hidden="true">
            {COLONNES.map((debut, c) =>
              debut === null ? (
                <div key={c} className="colonne centre">
                  {tuile(PHOTOS[1], 0)}
                  <div className="trou" />
                  {tuile(PHOTOS[5], 1)}
                </div>
              ) : (
                <div key={c} className="colonne">
                  <div className={c % 2 ? "defile inverse" : "defile"}>
                    {[0, 1, 2, 3, 0, 1, 2, 3].map((n, i) => tuile(PHOTOS[(debut + n) % PHOTOS.length], i))}
                  </div>
                </div>
              )
            )}

            <div
              className="fond"
              style={{
                position: "absolute", top: 0, left: 0, width: "100%", height: "100%", overflow: "hidden",
                backgroundImage: `url(${IMAGE_FOND})`, backgroundSize: "cover", backgroundPosition: "center",
              }}
            >
              <div
                className="voile"
                style={{ position: "absolute", inset: 0, background: "linear-gradient(rgba(0,0,0,.65), rgba(0,0,0,.75))" }}
              />
            </div>
          </div>

          {PHOTOS_OBJECTIFS.map((src) => (
            <div
              key={src}
              className="chapitre"
              style={{
                position: "absolute", inset: 0,
                backgroundImage: `url(${src})`, backgroundSize: "cover", backgroundPosition: "center",
                clipPath: "inset(100% 0 0 0)",
              }}
            />
          ))}
        </div>

        <div
          className="contenu"
          style={{
            position: "relative", height: "100%",
            width: "min(1400px, 100% - clamp(40px, 5vw, 80px))", margin: "0 auto",
            padding: "96px 0 32px", boxSizing: "border-box",
            display: "grid", alignContent: "center", alignItems: "center",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
            gap: "clamp(24px, 5vw, 80px)",
          }}
        >
          <div>
            <p style={{ margin: "0 0 12px", fontSize: "clamp(.75rem, .9vw, .85rem)", color: "rgba(255,255,255,.55)", letterSpacing: ".15em", textTransform: "uppercase" }}>
              Bienvenue
            </p>
            <h1 style={{ margin: 0, fontSize: "clamp(2.5rem, 6.5vw, 5.5rem)", lineHeight: 1, fontWeight: 600, letterSpacing: "-0.03em" }}>
              C’est quoi ?
            </h1>
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 28 }}>
            <p style={{ margin: 0, fontSize: "clamp(1rem, 1.8vw, 1.6rem)", lineHeight: 1.3 }}>
              {TEXTE.split(" ").map((mot, i) => (
                <span key={i}>
                  <span className="mot" style={{ display: "inline-block" }}>{mot}</span>{" "}
                </span>
              ))}
            </p>

            <a
              className="cta"
              href={LIEN_CONTACT}
              style={{ padding: "12px 24px", borderRadius: 999, background: "#fff", color: "#121212", textDecoration: "none", fontWeight: 600 }}
            >
              Contactez-nous
            </a>
          </div>
        </div>

        <Objectifs />
      </section>
    </div>
  );
}