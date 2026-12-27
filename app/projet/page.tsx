"use client";

import { useRef } from "react";
import { Instrument_Sans } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const sans = Instrument_Sans({ subsets: ["latin"] });

// Photos à mettre dans public/projet/ : hero.jpg, 1.jpg à 5.jpg, mialy.jpg
const photo = (nom: string) => `#2a2a2a url(/projet/${nom}.jpg) center / cover no-repeat`;

// Décalage horizontal, vertical et inclinaison de chaque polaroid
const POLAROIDS = [["-18%", "-6%", "-9deg"], ["16%", "-2%", "7deg"], ["-10%", "6%", "4deg"], ["12%", "7%", "-6deg"], ["0%", "0%", "2deg"]];

// Contour intérieur de bulle.png, en fraction du carré .orbite
const FORME = [[0.258, 0.452], [0.746, 0.292], [0.712, 0.558], [0.624, 0.592], [0.556, 0.72], [0.544, 0.63], [0.32, 0.692]];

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

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. La bulle flotte, puis le défilement ouvre la photo depuis son centre
        gsap.from(".titre span span", { yPercent: 110, duration: 1.2, ease: "expo.out", stagger: 0.12 });
        gsap.from(".sous-titre", { opacity: 0, y: 20, duration: 0.8, delay: 0.5 });
        gsap.from(".centre", { scale: 0, rotate: -30, duration: 1.4, delay: 0.4, ease: "elastic.out(1, 0.6)" });
        gsap.utils.toArray<HTMLElement>(".mini").forEach((el, i) => {
          gsap.to(el, { y: i % 2 ? 18 : -18, rotate: i % 2 ? -10 : 10, duration: 2 + i * 0.4, ease: "sine.inOut", yoyo: true, repeat: -1 });
        });

        // La bulle grossit et la photo reste découpée exactement à sa forme
        const $ = (sel: string) => root.current!.querySelector<HTMLElement>(sel)!;
        const hero = $(".hero"), scene = $(".scene"), bulle = $(".orbite"), image = $(".photo");
        const zoom = { p: 0 };
        const dessiner = () => {
          const L = bulle.offsetWidth;
          const x = scene.offsetLeft + bulle.offsetLeft, y = scene.offsetTop + bulle.offsetTop;
          const fin = (1.2 * Math.hypot(hero.offsetWidth, hero.offsetHeight)) / (L * 0.14);
          const k = 1 + (fin - 1) * zoom.p;
          const points = FORME.map(([px, py]) =>
            `${x + L * (0.48 + (px - 0.48) * k)}px ${y + L * (0.48 + (py - 0.48) * k)}px`);
          image.style.clipPath = `polygon(${points.join(",")})`;
          gsap.set(bulle, { scale: k, transformOrigin: "48% 48%" });
        };
        dessiner();

        gsap.timeline({ scrollTrigger: { trigger: ".hero", start: "top top", end: "+=160%", pin: true, scrub: 0.8, onRefresh: dessiner } })
          .to(".entete", { yPercent: -40, autoAlpha: 0, duration: 0.3 }, 0)
          .to(".mini", { autoAlpha: 0, duration: 0.3 }, 0)
          .fromTo(".photo", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1 }, 0.05)
          .to(".orbite", { autoAlpha: 0, duration: 0.35 }, 0.5)
          .to(zoom, { p: 1, duration: 1, ease: "power3.in", onUpdate: dessiner }, 0.1)
          .fromTo(".photo img", { scale: 1.25 }, { scale: 1, duration: 1 }, 0.1)
          .to({}, { duration: 0.2 });

        // 2. Les mots s'allument un à un
        gsap.utils.toArray<HTMLElement>(".lecture").forEach((p) => {
          gsap.fromTo(p.querySelectorAll(".mot"), { opacity: 0.12 },
            { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: p, start: "top 80%", end: "bottom 45%", scrub: true } });
        });

        // 3. Les polaroids tombent et s'empilent l'un après l'autre
        gsap.timeline({ scrollTrigger: { trigger: ".galerie", start: "top top", end: "+=250%", pin: true, scrub: 0.8, invalidateOnRefresh: true } })
          .from(".polaroid", { y: () => -window.innerHeight * 1.2, rotate: (i) => (i % 2 ? 45 : -45), scale: 1.2, ease: "power3.out", duration: 1, stagger: 0.8 })
          .to({}, { duration: 0.5 });

        // 4. Le portrait se dévoile, puis la signature
        gsap.timeline({ scrollTrigger: { trigger: ".signature", start: "top 65%" } })
          .from(".portrait", { clipPath: "inset(100% 0 0 0)", duration: 1.4, ease: "expo.inOut" })
          .from(".nom span span", { yPercent: 110, duration: 1, ease: "expo.out", stagger: 0.08 }, "-=0.6")
          .from(".role", { opacity: 0, duration: 0.6 }, "-=0.4");
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      });
    },
    { scope: root }
  );

  return (
    <main ref={root} className={sans.className} style={{ background: "#121212", color: "#fff", overflowX: "clip" }}>
      <style>{`
        .hero { position: relative; height: 100lvh; overflow: hidden; display: flex; flex-direction: column; padding: 96px 16px calc(100lvh - 100svh + 24px); box-sizing: border-box; }
        .titre { margin: 0; text-align: center; font-size: clamp(2.6rem, 8vw, 7rem); line-height: .95; letter-spacing: -0.05em; }
        .sous-titre { margin: 20px 0 0; text-align: center; color: #9c9c9c; font-size: clamp(1.1rem, 2.2vw, 1.6rem); }
        .scene { flex: 1; min-height: 0; position: relative; display: grid; place-items: center; }
        .orbite { position: relative; width: min(78vw, 46svh, 440px); aspect-ratio: 1; }
        .centre { position: absolute; inset: 22%; width: 56%; height: 56%; object-fit: contain; }
        .mini { position: absolute; width: clamp(36px, 8vw, 90px); height: auto; opacity: .35; }
        .m1 { left: 4%; top: 8%; } .m2 { right: 6%; top: 18%; width: clamp(24px, 5vw, 56px); }
        .m3 { left: 10%; bottom: 6%; width: clamp(20px, 4vw, 44px); } .m4 { right: 3%; bottom: 14%; }
        .photo { position: absolute; inset: 0; z-index: 1; background: #121212; visibility: hidden; }
        .photo img { width: 100%; height: 100%; object-fit: cover; }
        @media (prefers-reduced-motion: reduce) {
          .hero { height: auto; }
          .photo { position: static; visibility: visible; }
          .photo img { height: auto; }
        }
        .titre > span, .nom > span { display: block; overflow: hidden; padding-bottom: .08em; }
        .titre > span > span, .nom > span > span { display: block; }
        .bloc { width: min(1100px, 100% - 40px); margin: 0 auto; padding: 22vh 0; }
        .lecture { margin: 0; font-size: clamp(1.8rem, 4.2vw, 3.8rem); line-height: 1.2; letter-spacing: -0.025em; }
        .galerie { height: 100svh; display: grid; place-items: center; overflow: hidden; }
        .pose { grid-area: 1 / 1; transform: translate(var(--x), var(--y)) rotate(var(--r)); }
        .polaroid { width: min(68vw, 52svh, 420px); padding: 12px 12px 56px; background: #f5f5f2; border-radius: 4px; box-shadow: 0 18px 40px rgba(0,0,0,.55); }
        .polaroid div { aspect-ratio: 1; }
        @media (prefers-reduced-motion: reduce) {
          .galerie { height: auto; display: flex; flex-wrap: wrap; justify-content: center; gap: 24px; padding: 40px 16px; }
        }
        .signature { display: grid; grid-template-columns: 1fr 1.3fr; gap: clamp(32px, 6vw, 96px); align-items: center; }
        .portrait { aspect-ratio: 4 / 5; border-radius: 300px 300px 16px 16px; }
        .nom { margin: 0; font-size: clamp(2.4rem, 6vw, 5.5rem); line-height: 1; letter-spacing: -0.04em; }
        .role { margin: 20px 0 0; color: #9c9c9c; font-size: 1.15rem; line-height: 1.6; }
        @media (max-width: 767px) {
          .hero { padding-top: calc(96px + 12svh); }
          .scene { align-items: start; }
          .orbite { margin-top: -10vw; }
          .bloc { padding: 12vh 0; }
          .signature { grid-template-columns: 1fr; text-align: center; }
          .portrait { width: min(100%, 340px); margin: 0 auto; }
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
        <div className="scene" aria-hidden="true">
          {[1, 2, 3, 4].map((n) => <img key={n} className={`mini m${n}`} src="/bulle.png" alt="" />)}
          <div className="orbite">
            <img className="centre" src="/bulle.png" alt="" />
          </div>
        </div>
        <div className="photo">
          <img src="/projet/hero.jpg" alt="Rencontre Ndao Hisotro Kafé" />
        </div>
      </section>

      <section className="bloc">
        <p className="lecture"><Mots texte={INTRO} /></p>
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
        </div>
      </footer>
    </main>
  );
}