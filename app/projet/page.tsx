"use client";

import { useEffect, useRef } from "react";
import { Instrument_Sans } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const sans = Instrument_Sans({ subsets: ["latin"] });

const photo = (nom: string) => `#2a2a2a url(/projet/${nom}.jpg) center / cover no-repeat`;

const POLAROIDS = [["-18%", "-6%", "-9deg"], ["16%", "-2%", "7deg"], ["-10%", "6%", "4deg"], ["12%", "7%", "-6deg"], ["0%", "0%", "2deg"]];

// vc_h264 + .mp4 : Cloudinary convertit le .mov dans un format lu par tous les navigateurs
const VIDEO = "https://res.cloudinary.com/nsub916s/video/upload/vc_h264,q_auto/v1798444223/7f16623c-152b-47ac-a27d-7c2d6ac470f7.mp4";
const POSTER = "https://res.cloudinary.com/nsub916s/image/upload/v1798395169/hero.jpg";

const RESEAUX = [
  { nom: "LinkedIn", lien: "https://www.linkedin.com/in/mialy-razafintsalama/",
    icone: <path fill="currentColor" d="M4 9h4v11H4zM6 3.5a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 0 1 0-4.6zM10.5 9h3.8v1.6c.6-1 1.9-1.9 3.6-1.9 3 0 3.6 2 3.6 4.6V20h-4v-6c0-1.3-.2-2.3-1.6-2.3s-1.7 1-1.7 2.4V20h-3.7z" /> },
  { nom: "Instagram", lien: "https://www.instagram.com/mialee_r/",
    icone: (
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" strokeLinecap="round" />
      </g>
    ) },
  { nom: "Facebook", lien: "https://www.facebook.com/41ntm3",
    icone: <path fill="currentColor" d="M14 8.5V7c0-.8.3-1.2 1.3-1.2H17V3h-2.6C11.6 3 11 4.8 11 6.7v1.8H9V12h2v9h3v-9h2.5l.4-3.5z" /> },
];

const INTRO = "\"Ndao Hisotro Kafé\" est plus qu'une simple session de partage, c'est une invitation à tisser des liens durables au sein d'une communauté créative et passionnée.";
const ESPOIR = "Nous espérons que cette rencontre sera le point de départ de nombreuses collaborations fructueuses et d'une source inépuisable d'inspiration pour chacun.";

const Mots = ({ texte }: { texte: string }) => (
  <>
    {texte.split(" ").map((m, i) => (
      <span key={i}><span className="mot">{m}</span>{" "}</span>
    ))}
  </>
);

export default function Projet() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.muted = true;
    const lancer = () => { v.play().catch(() => {}); };
    lancer();
    // si le téléphone bloque la lecture automatique, on relance au premier toucher
    window.addEventListener("touchend", lancer);
    return () => window.removeEventListener("touchend", lancer);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".titre span span", { yPercent: 110, duration: 1.2, ease: "expo.out", stagger: 0.12 });
        gsap.from(".sous-titre", { opacity: 0, y: 20, duration: 0.8, delay: 0.5 });
        gsap.from(".cadre video", { scale: 1.4, opacity: 0, duration: 1.4, delay: 0.3, ease: "expo.out" });

        const hero = root.current!.querySelector<HTMLElement>(".hero")!;
        const cadre = root.current!.querySelector<HTMLElement>(".cadre")!;

        gsap.timeline({ scrollTrigger: { trigger: hero, start: "top top", end: "+=220%", pin: true, scrub: 0.8, invalidateOnRefresh: true } })
          // le titre s'écarte et le carré grandit au centre
          .to(".titre > span:first-child", { x: () => -window.innerWidth, ease: "power2.in" }, 0)
          .to(".titre > span:last-child", { x: () => window.innerWidth, ease: "power2.in" }, 0)
          .to(".sous-titre", { autoAlpha: 0, duration: 0.2 }, 0)
          .fromTo(cadre, { y: 0, scale: 1, rotate: -4 }, {
            y: () => hero.offsetHeight / 2 - (cadre.offsetTop + cadre.offsetHeight / 2),
            scale: () => Math.min(window.innerWidth * 0.94, window.innerHeight * 0.8) / cadre.offsetWidth,
            rotate: 0, duration: 0.8, ease: "power2.inOut",
          }, 0)
          // la vidéo s'assombrit et le texte s'écrit par-dessus
          .to(".voile", { opacity: 0.68, duration: 0.3 }, 0.7)
          .fromTo(".recit .mot", { opacity: 0, y: 30, rotate: 6 }, { opacity: 1, y: 0, rotate: 0, stagger: 0.04, duration: 0.25 }, 0.85)
          .to({}, { duration: 0.4 });

        gsap.utils.toArray<HTMLElement>(".lecture").forEach((p) => {
          gsap.fromTo(p.querySelectorAll(".mot"), { opacity: 0.12 },
            { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: p, start: "top 80%", end: "bottom 45%", scrub: true } });
        });

        gsap.timeline({ scrollTrigger: { trigger: ".galerie", start: "top top", end: "+=250%", pin: true, scrub: 0.8, invalidateOnRefresh: true } })
          .from(".polaroid", { y: () => -window.innerHeight * 1.2, rotate: (i) => (i % 2 ? 45 : -45), scale: 1.2, ease: "power3.out", duration: 1, stagger: 0.8 })
          .to({}, { duration: 0.5 });

        gsap.timeline({ scrollTrigger: { trigger: ".signature", start: "top 65%" } })
          .from(".portrait", { clipPath: "inset(100% 0 0 0)", duration: 1.4, ease: "expo.inOut" })
          .from(".nom span span", { yPercent: 110, duration: 1, ease: "expo.out", stagger: 0.08 }, "-=0.6")
          .from(".role", { opacity: 0, duration: 0.6 }, "-=0.4");
        gsap.fromTo(".motif", { yPercent: 6 }, { yPercent: -6, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 1 } });
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      });
    },
    { scope: root }
  );

  return (
    <main ref={root} className={sans.className} style={{ background: "#121212", color: "#fff", overflowX: "clip" }}>
      <div className="motif" aria-hidden="true">
        {Array.from({ length: 15 }, (_, i) => <img key={i} src="/bulle.png" alt="" />)}
      </div>
      <style>{`
        main { position: relative; z-index: 0; }
        main > :not(.motif):not(style) { position: relative; z-index: 1; }
        .motif { position: fixed; inset: -10% 0; z-index: 0; pointer-events: none; display: grid; grid-template-columns: repeat(5, 1fr); place-items: center; overflow: hidden; }
        .motif img { width: clamp(40px, 6vw, 90px); height: auto; opacity: .07; transform: rotate(-12deg); }
        .motif img:nth-child(even) { transform: translate(40%, 45%) rotate(14deg) scale(.65); }
        .motif img:nth-child(3n) { transform: translate(-35%, -20%) rotate(6deg) scale(1.3); }
        @media (max-width: 767px) { .motif { grid-template-columns: repeat(3, 1fr); } .motif img:nth-child(n+10) { display: none; } }
        .hero { position: relative; height: 100svh; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 32px; padding: 90px 16px 24px; box-sizing: border-box; }
        .entete { width: 100%; }
        .titre { margin: 0; text-align: center; font-size: clamp(2.6rem, 8vw, 6rem); line-height: .95; letter-spacing: -0.05em; }
        .sous-titre { margin: 16px 0 0; text-align: center; color: #9c9c9c; font-size: clamp(1.1rem, 2.2vw, 1.5rem); }
        .cadre { position: relative; flex-shrink: 0; width: min(80vw, 42svh); aspect-ratio: 1; border-radius: 24px; overflow: hidden; background: #2a2a2a; }
        .cadre video { width: 100%; height: 100%; object-fit: cover; }
        .voile { position: absolute; inset: 0; background: #000; opacity: 0; }
        .recit { position: absolute; inset: 0; margin: auto; height: fit-content; width: min(82vw, 66svh); text-align: center; font-size: clamp(1.5rem, min(5vw, 4.4svh), 3rem); line-height: 1.2; letter-spacing: -0.025em; }
        .recit .mot { display: inline-block; }
        .titre > span, .nom > span { display: block; overflow: hidden; padding-bottom: .08em; }
        .titre > span > span, .nom > span > span { display: block; }
        .bloc { width: min(1100px, 100% - 40px); margin: 0 auto; padding: 22vh 0; }
        .lecture { margin: 0; font-size: clamp(1.8rem, 4.2vw, 3.8rem); line-height: 1.2; letter-spacing: -0.025em; }
        .galerie { height: 100svh; display: grid; place-items: center; overflow: hidden; }
        .pose { grid-area: 1 / 1; transform: translate(var(--x), var(--y)) rotate(var(--r)); }
        .polaroid { width: min(68vw, 52svh, 420px); padding: 12px 12px 56px; background: #f5f5f2; border-radius: 4px; box-shadow: 0 18px 40px rgba(0,0,0,.55); }
        .polaroid div { aspect-ratio: 1; }
        .signature { display: grid; grid-template-columns: 1fr 1.3fr; gap: clamp(32px, 6vw, 96px); align-items: center; }
        .portrait { aspect-ratio: 4 / 5; border-radius: 300px 300px 16px 16px; }
        .nom { margin: 0; font-size: clamp(2.4rem, 6vw, 5.5rem); line-height: 1; letter-spacing: -0.04em; }
        .role { margin: 20px 0 0; color: #9c9c9c; font-size: 1.15rem; line-height: 1.6; }
        .reseaux { display: flex; gap: 12px; margin-top: 24px; }
        .reseaux a { display: grid; place-items: center; width: 48px; height: 48px; border: 1px solid rgba(255,255,255,.25); border-radius: 50%; color: #fff; transition: background .25s, color .25s, transform .25s; }
        .reseaux a:hover, .reseaux a:focus-visible { background: #fff; color: #121212; transform: translateY(-4px); }
        @media (max-width: 767px) {
          .bloc { padding: 12vh 0; }
          .signature { grid-template-columns: 1fr; text-align: center; }
          .portrait { width: min(100%, 340px); margin: 0 auto; }
          .reseaux { justify-content: center; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero { height: auto; }
          .recit { position: static; }
          .galerie { height: auto; display: flex; flex-wrap: wrap; justify-content: center; gap: 24px; padding: 40px 16px; }
        }
      `}</style>

      <section className="hero">
        <div className="entete">
          <h1 className="titre">
            <span><span>Ndao</span></span>
            <span><span>Hisotro Kafé</span></span>
          </h1>
          <p className="sous-titre">Alors, le projet ?</p>
        </div>
        <div className="cadre">
          <video ref={video} src={VIDEO} poster={POSTER} autoPlay muted loop playsInline preload="auto" aria-hidden="true" />
          <div className="voile" />
        </div>
        <p className="recit"><Mots texte={INTRO} /></p>
      </section>

      <div className="galerie" aria-hidden="true">
        {POLAROIDS.map(([x, y, r], i) => (
          <div key={i} className="pose" style={{ "--x": x, "--y": y, "--r": r } as React.CSSProperties}>
            <div className="polaroid"><div style={{ background: photo(String(i + 1)) }} /></div>
          </div>
        ))}
      </div>

      <section className="bloc">
        <p className="lecture"><Mots texte={ESPOIR} /></p>
      </section>

      <footer className="bloc signature">
        <div className="portrait" style={{ background: photo("mialy") }} role="img" aria-label="Portrait de Mialy Razafintsalama" />
        <div>
          <h2 className="nom">
            <span><span>Mialy</span></span>
            <span><span>Razafintsalama</span></span>
          </h2>
          <p className="role">Porteur de Projet<br />Artiste photographe</p>
          <div className="reseaux">
            {RESEAUX.map((r) => (
              <a key={r.nom} href={r.lien} target="_blank" rel="noreferrer" aria-label={`${r.nom} de Mialy`}>
                <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">{r.icone}</svg>
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}