"use client";

import { useRef, useState } from "react";
import { Instrument_Sans } from "next/font/google";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const sans = Instrument_Sans({ subsets: ["latin"] });

// Réglages : change seulement ces valeurs
// Position finale de chaque bulle, en fraction de TAILLE
// x négatif = à gauche, y négatif = vers le haut
const POSITION_HAUT = { x: 0, y: -0.35 };
const POSITION_BAS = { x: 0.03, y: 0.33 };
const TAILLE_BAS = 0.76;
const BULLE_HAUT = "/Haut.png";
const BULLE_BAS = "/Bas.png";
const PHOTOS = ["/Rafale/photo1.jpg", "/Rafale/photo2.jpg", "/Rafale/photo3.jpg", "/Rafale/photo4.jpg", "/Rafale/photo5.jpg", "/Rafale/photo6.jpg"];
const LOGO_FINAL = "/logo.png"; // l'image affichée après la rafale
const LARGEUR_LOGO_FINAL = 300; // en pixels
const DUREE_PHOTO = 0.34; // secondes par photo
const OPACITE_VOILE = 0.7; // noir par-dessus la dernière photo
const PAUSE_LOGO = 0.8; // secondes avant le départ vers la navbar
const DUREE_VOL = 1.1; // secondes pour rejoindre la navbar
const TAILLE = 130; // taille du logo en pixels
const COULEUR_FOND = "#121212";
const COULEUR_TEXTE = "#ffffff";
const DUREE_ENTREE = 1.2; // secondes
const ATTENTE_MAX = 6000; // millisecondes

const pleinEcran = { position: "absolute", inset: 0, width: "100%", height: "100%" } as const;
const styleBulle = { ...pleinEcran, objectFit: "contain", opacity: 0 } as const;
const stylePhoto = { ...pleinEcran, objectFit: "cover", opacity: 0 } as const;

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useGSAP(
    (_context, contextSafe) => {
      let cancelled = false;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const progress = { value: 0 };
      const showProgress = () => {
        root.current?.querySelectorAll<HTMLElement>(".mot-charge").forEach((mot, i) => {
          mot.style.opacity = progress.value > [5, 45, 85][i] ? "1" : "0.15";
        });
      };

      // Le logo de la navbar reste caché jusqu'à l'arrivée
      const cible = document.getElementById("navbar-logo");
      if (cible) cible.style.opacity = "0";

      // 1. Les deux bulles arrivent et forment le logo
      const intro = gsap.timeline({ paused: true, defaults: { duration: reduced ? 0 : DUREE_ENTREE, ease: "back.out(1.4)" } });
      intro
        .fromTo(".bulle-haut", { y: -window.innerHeight, rotation: -25, opacity: 0 },
          { x: POSITION_HAUT.x * TAILLE, y: POSITION_HAUT.y * TAILLE, rotation: 0, opacity: 1, transformOrigin: "50% 50%" })
        .fromTo(".bulle-bas", { y: window.innerHeight, rotation: 25, opacity: 0 },
          { x: POSITION_BAS.x * TAILLE, y: POSITION_BAS.y * TAILLE, scale: TAILLE_BAS, rotation: 0, opacity: 1, transformOrigin: "50% 50%" }, "<0.15")
        .to(".logo", { scale: 1.08, duration: 0.2, yoyo: true, repeat: 1, ease: "power1.inOut" });

      const introDone = new Promise<void>((resolve) => intro.eventCallback("onComplete", () => resolve()));

      // On attend que les images (photos comprises) soient prêtes
      const images = Array.from(root.current!.querySelectorAll("img"));
      const imagesReady = Promise.all(images.map((img) => img.decode().catch(() => {})));
      imagesReady.then(() => {
        if (!cancelled) intro.play();
      });

      // 2. Pendant l'attente : le logo flotte et les mots s'allument
      const float = gsap.to(".logo", { y: -8, duration: 0.9, yoyo: true, repeat: -1, ease: "sine.inOut", paused: true });
      intro.call(() => { float.play(); });
      const count = gsap.to(progress, { value: 90, duration: 2.5, ease: "power2.out", onUpdate: showProgress });

      // 3. Vrai chargement (page + polices), avec une attente maximum
      const pageLoaded = new Promise<void>((resolve) => {
        if (document.readyState === "complete") resolve();
        else window.addEventListener("load", () => resolve(), { once: true });
      });
      const timeout = new Promise<void>((resolve) => setTimeout(resolve, ATTENTE_MAX));

      // 4. Sortie : rafale de photos, voile + logo, puis tout monte
      const exit = contextSafe!(() => {
        if (cancelled) return;
        count.kill();
        float.pause();

        const fin = gsap.timeline({
          onComplete: () => {
            if (cible) cible.style.opacity = "1";
            setVisible(false);
          },
        });
        const logo = root.current!.querySelector<HTMLImageElement>(".logo-final")!;
        // Distance entre le centre du logo et celui de la navbar
        const ecart = (axe: "x" | "y") => {
          if (!cible) return 0;
          const a = logo.getBoundingClientRect();
          const b = cible.getBoundingClientRect();
          return axe === "x"
            ? b.left + b.width / 2 - (a.left + a.width / 2)
            : b.top + b.height / 2 - (a.top + a.height / 2);
        };
        fin
          .to(progress, { value: 100, duration: 0.4, onUpdate: showProgress })
          .to(".logo, .compteur", { opacity: 0, duration: 0.25 });

        // Chaque photo recouvre la précédente
        const photos = gsap.utils.toArray<HTMLImageElement>(".photo", root.current);
        if (reduced) {
          fin.set(photos[photos.length - 1], { opacity: 1 });
        } else {
          const debut = fin.duration();
          fin.set(".viseur", { opacity: 1 }, debut);
          photos.forEach((photo, i) => {
            const t = debut + i * DUREE_PHOTO;
            fin
              .set(photo, { opacity: 1 }, t)
              .fromTo(photo, { scale: 1.1 }, { scale: 1, duration: DUREE_PHOTO, ease: "power3.out", immediateRender: false }, t)
              .fromTo(".flash", { opacity: 0.8 }, { opacity: 0, duration: 0.22, immediateRender: false }, t);
          });
          fin.set(".viseur", { opacity: 0 });
        }

        fin
          .to(".voile", { opacity: OPACITE_VOILE, duration: 0.4 })
          .fromTo(".logo-final", { scale: 0.85 }, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.6)" }, "<")
          .to(logo, {
            x: () => ecart("x"),
            y: () => ecart("y"),
            scale: () => (cible ? cible.getBoundingClientRect().width / logo.offsetWidth : 1),
            duration: reduced ? 0 : DUREE_VOL,
            ease: "power3.inOut",
          }, `+=${PAUSE_LOGO}`)
          .to(".rideau", { yPercent: -100, duration: reduced ? 0 : DUREE_VOL, ease: "power4.inOut" }, "<");
      });

      Promise.all([introDone, Promise.race([Promise.all([pageLoaded, document.fonts.ready]), timeout])])
        .then(() => exit());

      return () => {
        cancelled = true;
        if (cible) cible.style.opacity = "1";
      };
    },
    { scope: root }
  );

  if (!visible) return null;

  return (
    <div
      ref={root}
      className={sans.className}
      aria-label="Chargement"
      role="status"
      style={{
        position: "fixed", inset: 0, zIndex: 9999, color: COULEUR_TEXTE, overflow: "hidden",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 0,
      }}
    >
      {/* Le rideau : fond, photos et voile montent ensemble */}
      <div className="rideau" style={{ ...pleinEcran, background: COULEUR_FOND }}>
        {PHOTOS.map((src) => (
          <img key={src} className="photo" src={src} alt="" style={stylePhoto} />
        ))}
        <div className="voile" style={{ ...pleinEcran, background: "#000", opacity: 0 }} />
      </div>

      <img className="logo-final" src={LOGO_FINAL} alt=""
        style={{ position: "absolute", width: LARGEUR_LOGO_FINAL, maxWidth: "80%", opacity: 0 }} />

      <div className="logo" style={{ position: "relative", width: TAILLE, height: TAILLE }}>
        <img className="bulle-haut" src={BULLE_HAUT} alt="" style={styleBulle} />
        <img className="bulle-bas" src={BULLE_BAS} alt="" style={styleBulle} />
      </div>

      <div className="viseur" style={{ position: "absolute", inset: 24, opacity: 0, pointerEvents: "none" }}>
        {["Top Left", "Top Right", "Bottom Left", "Bottom Right"].map((coin) => {
          const [v, h] = coin.split(" ");
          return (
            <span
              key={coin}
              style={{
                position: "absolute", width: 32, height: 32,
                [v.toLowerCase()]: 0, [h.toLowerCase()]: 0,
                [`border${v}`]: "2px solid #fff", [`border${h}`]: "2px solid #fff",
              }}
            />
          );
        })}
      </div>

      <div className="flash" style={{ ...pleinEcran, background: "#fff", opacity: 0, pointerEvents: "none" }} />

      <div
        className="compteur"
        style={{
          position: "relative", display: "flex", gap: "0.5em", marginTop: 56,
          fontSize: 18, fontWeight: 600, letterSpacing: "0.001em", textTransform: "uppercase",
        }}
      >
        {["Ndao", "Hisotro", "Kafé"].map((mot) => (
          <span key={mot} className="mot-charge" style={{ opacity: 0.15, transition: "opacity .4s" }}>
            {mot}
          </span>
        ))}
      </div>
    </div>
  );
}