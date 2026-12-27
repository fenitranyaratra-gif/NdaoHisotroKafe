// "use client";

// import { useRef, useState } from "react";
// import gsap from "gsap";
// import { useGSAP } from "@gsap/react";

// gsap.registerPlugin(useGSAP);

// // Réglages : change seulement ces valeurs
// // Position finale de chaque bulle, en fraction de TAILLE
// // x négatif = à gauche, y négatif = vers le haut
// const POSITION_HAUT = { x: 0, y: -0.35 };
// const POSITION_BAS = { x: 0.03, y: 0.33 };
// const TAILLE_BAS = 0.76;
// const BULLE_HAUT = "/Haut.png";
// const BULLE_BAS = "/Bas.png";
// const PHOTOS = ["/photo1.jpg", "/photo2.jpg", "/photo3.jpg"];
// const LOGO_FINAL = "/logo.png"; // l'image affichée après la rafale
// const LARGEUR_LOGO_FINAL = 300; // en pixels
// const DUREE_PHOTO = 0.3; // secondes par photo
// const OPACITE_VOILE = 0.7; // noir par-dessus la dernière photo
// const PAUSE_LOGO = 0.8; // secondes avant que tout monte
// const TAILLE = 200; // taille du logo en pixels
// const COULEUR_FOND = "#121212";
// const COULEUR_TEXTE = "#ffffff";
// const DUREE_ENTREE = 1.2; // secondes
// const ATTENTE_MAX = 6000; // millisecondes

// const pleinEcran = { position: "absolute", inset: 0, width: "100%", height: "100%" } as const;
// const styleBulle = { ...pleinEcran, objectFit: "contain", opacity: 0 } as const;
// const stylePhoto = { ...pleinEcran, objectFit: "cover", opacity: 0 } as const;

// export default function Preloader() {
//   const root = useRef<HTMLDivElement>(null);
//   const counter = useRef<HTMLSpanElement>(null);
//   const [visible, setVisible] = useState(true);

//   useGSAP(
//     (_context, contextSafe) => {
//       let cancelled = false;
//       const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
//       const progress = { value: 0 };
//       const showProgress = () => {
//         if (counter.current) counter.current.textContent = `${Math.round(progress.value)}%`;
//       };

//       // 1. Les deux bulles arrivent et forment le logo
//       const intro = gsap.timeline({ paused: true, defaults: { duration: reduced ? 0 : DUREE_ENTREE, ease: "back.out(1.4)" } });
//       intro
//         .fromTo(".bulle-haut", { y: -window.innerHeight, rotation: -25, opacity: 0 },
//           { x: POSITION_HAUT.x * TAILLE, y: POSITION_HAUT.y * TAILLE, rotation: 0, opacity: 1, transformOrigin: "50% 50%" })
//         .fromTo(".bulle-bas", { y: window.innerHeight, rotation: 25, opacity: 0 },
//           { x: POSITION_BAS.x * TAILLE, y: POSITION_BAS.y * TAILLE, scale: TAILLE_BAS, rotation: 0, opacity: 1, transformOrigin: "50% 50%" }, "<0.15")
//         .to(".logo", { scale: 1.08, duration: 0.2, yoyo: true, repeat: 1, ease: "power1.inOut" });

//       const introDone = new Promise<void>((resolve) => intro.eventCallback("onComplete", () => resolve()));

//       // On attend que les images (photos comprises) soient prêtes
//       const images = Array.from(root.current!.querySelectorAll("img"));
//       const imagesReady = Promise.all(images.map((img) => img.decode().catch(() => {})));
//       imagesReady.then(() => {
//         if (!cancelled) intro.play();
//       });

//       // 2. Pendant l'attente : le logo flotte et le compteur monte
//       const float = gsap.to(".logo", { y: -8, duration: 0.9, yoyo: true, repeat: -1, ease: "sine.inOut", paused: true });
//       intro.call(() => { float.play(); });
//       const count = gsap.to(progress, { value: 90, duration: 2.5, ease: "power2.out", onUpdate: showProgress });

//       // 3. Vrai chargement (page + polices), avec une attente maximum
//       const pageLoaded = new Promise<void>((resolve) => {
//         if (document.readyState === "complete") resolve();
//         else window.addEventListener("load", () => resolve(), { once: true });
//       });
//       const timeout = new Promise<void>((resolve) => setTimeout(resolve, ATTENTE_MAX));

//       // 4. Sortie : rafale de photos, voile + logo, puis tout monte
//       const exit = contextSafe!(() => {
//         if (cancelled) return;
//         count.kill();
//         float.pause();

//         const fin = gsap.timeline({ onComplete: () => setVisible(false) });
//         fin
//           .to(progress, { value: 100, duration: 0.4, onUpdate: showProgress })
//           .to(".logo, .compteur", { opacity: 0, duration: 0.25 });

//         // Chaque photo recouvre la précédente
//         const photos = gsap.utils.toArray<HTMLImageElement>(".photo", root.current);
//         if (reduced) {
//           fin.set(photos[photos.length - 1], { opacity: 1 });
//         } else {
//           photos.forEach((photo) => {
//             fin.set(photo, { opacity: 1 }).to({}, { duration: DUREE_PHOTO });
//           });
//         }

//         fin
//           .to(".voile", { opacity: OPACITE_VOILE, duration: 0.4 })
//           .fromTo(".logo-final", { scale: 0.85 }, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.6)" }, "<")
//           .to(root.current, { yPercent: -100, duration: reduced ? 0 : 0.9, ease: "power4.inOut" }, `+=${PAUSE_LOGO}`);
//       });

//       Promise.all([introDone, Promise.race([Promise.all([pageLoaded, document.fonts.ready]), timeout])])
//         .then(() => exit());

//       return () => { cancelled = true; };
//     },
//     { scope: root }
//   );

//   if (!visible) return null;

//   return (
//     <div
//       ref={root}
//       aria-label="Chargement"
//       role="status"
//       style={{
//         position: "fixed", inset: 0, zIndex: 9999, background: COULEUR_FOND, color: COULEUR_TEXTE, overflow: "hidden",
//         display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 100,
//       }}
//     >
//       {PHOTOS.map((src) => (
//         <img key={src} className="photo" src={src} alt="" style={stylePhoto} />
//       ))}
//       <div className="voile" style={{ ...pleinEcran, background: "#000", opacity: 0 }} />

//       <img className="logo-final" src={LOGO_FINAL} alt=""
//         style={{ position: "absolute", width: LARGEUR_LOGO_FINAL, maxWidth: "80%", opacity: 0 }} />

//       <div className="logo" style={{ position: "relative", width: TAILLE, height: TAILLE }}>
//         <img className="bulle-haut" src={BULLE_HAUT} alt="" style={styleBulle} />
//         <img className="bulle-bas" src={BULLE_BAS} alt="" style={styleBulle} />
//       </div>
//       <span ref={counter} className="compteur" style={{ position: "relative", fontSize: 18, fontVariantNumeric: "tabular-nums" }}>0%</span>
//     </div>
//   );
// }