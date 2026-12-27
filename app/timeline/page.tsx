"use client";

import { useRef, useState } from "react";
import { Instrument_Sans } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const sans = Instrument_Sans({ subsets: ["latin"] });

// Photos dans public/editions/ : 1.jpg, 2.jpg, ... 12.jpg
const EDITIONS = [
  { date: "03 Déc. 2023", lieu: "Dune Coffeeshop Ampandrana" },
  { date: "28 Jan. 2024", lieu: "Ochaud Grand Coffeeshop" },
  { date: "24 Mars 2024", lieu: "Hotel Cannelle Behoririka" },
  { date: "09 Juin 2024", lieu: "Urban Ambodivona" },
  { date: "08 Sept. 2024", lieu: "Raffia Home Alarobia" },
  {
    date: "19 Oct. 2024",
    lieu: "NHK Special New York",
    mode: "Live Instagram / en ligne",
  },
  { date: "08 Déc. 2024", lieu: "NHK One Year Anniversary, Mercure Alarobia" },
  { date: "11 Mai 2025", lieu: "Espace Kolomahaolo Ampitatafika" },
  { date: "27 Nov. 2025", lieu: "En ligne" },
  { date: "11 Juin 2026", lieu: "En ligne" },
  { date: "29 Juillet 2026", lieu: "En ligne" },
  { date: "28 Août 2026", lieu: "En ligne" },
];
const N = EDITIONS.length;

export default function Timeline() {
  const root = useRef<HTMLElement>(null);
  const piste = useRef<HTMLOListElement>(null);
  const [actif, setActif] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const pas = () =>
          piste.current!.querySelector<HTMLElement>("li")!.offsetWidth;

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
          onUpdate: () => setActif(Math.round(tl.progress() * (N - 1))),
        });

        tl.to(piste.current, { x: () => -(N - 1) * pas() }, 0).fromTo(
          ".tl-barre",
          { scaleX: 0 },
          { scaleX: 1 },
          0,
        );
      });
    },
    { scope: root },
  );

  return (
    <main
      ref={root}
      className={`tl ${sans.className}`}
      style={{ height: `${100 + N * 45}lvh` }}
    >
      <style>{`
        .tl { --m: max(clamp(20px, 2.5vw, 40px), (100vw - 1300px) / 2); --h: clamp(56px, 13vw, 130px); background: #121212; color: #fff; }
        .tl-scene { position: sticky; top: 0; height: 100dvh; overflow: hidden; display: flex; flex-direction: column; justify-content: center; gap: clamp(10px, 2svh, 20px); padding-top: 70px; box-sizing: border-box; }
.tl h1 {
  margin: 0 var(--m);
  font-size: clamp(.75rem, 1.1vw, 1rem);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: .15em;
  opacity: .55;
}        .tl-roule { margin: 0 var(--m); height: var(--h); overflow: hidden; }
        .tl-roule div { height: var(--h); line-height: var(--h); white-space: nowrap; font-size: calc(var(--h) * .8); font-weight: 600; letter-spacing: -.05em; transition: transform .6s cubic-bezier(.7,0,.2,1); }
        .tl-piste { display: flex; width: max-content; margin: 0; padding: 0 var(--m); list-style: none; }
        .tl-piste li { width: clamp(260px, 30vw, 380px); box-sizing: border-box; padding-right: 24px; opacity: .35; transition: opacity .5s; }
        .tl-piste li.actif { opacity: 1; }
        .tl-cadre { height: min(36svh, 360px); overflow: hidden; border-radius: 16px; }
        .tl-photo { height: 100%; background-color: #2a2a2a; background-size: cover; background-position: center; filter: grayscale(1); clip-path: inset(18% 0 0 0 round 16px); transform: scale(1.15); transition: clip-path .7s cubic-bezier(.7,0,.2,1), transform .9s, filter .5s; }
        .actif .tl-photo { filter: none; clip-path: inset(0 round 16px); transform: scale(1); }
        .tl-ligne { position: relative; height: 1px; margin: 24px -24px 18px 0; background: rgba(255,255,255,.3); }
        .tl-ligne span { position: absolute; top: -5px; left: 0; width: 11px; height: 11px; border-radius: 50%; background: #fff; transition: transform .4s, box-shadow .4s; }
        .actif .tl-ligne span { transform: scale(1.3); box-shadow: 0 0 0 6px rgba(255,255,255,.2); }
        .tl-piste p { margin: 0; line-height: 1.35; }
        .tl-rail { margin: 0 var(--m); height: 2px; background: rgba(255,255,255,.14); }
        .tl-barre { height: 100%; background: #fff; transform-origin: left; transform: scaleX(0); }
        @media (max-width: 767px) { .tl-piste li { width: 76vw; } }
        @media (prefers-reduced-motion: reduce) {
          .tl { height: auto !important; }
          .tl-scene { position: relative; height: auto; padding: 110px 0 48px; }
          .tl-piste-zone { overflow-x: auto; }
          .tl-roule, .tl-rail { display: none; }
          .tl-piste li { opacity: 1; }
          .tl-photo { filter: none; clip-path: none; transform: none; }
        }
      `}</style>

      <div className="tl-scene">
        <h1>Nos éditions</h1>

        <div className="tl-roule" aria-hidden="true">
          {EDITIONS.map((e) => (
            <div
              key={e.date}
              style={{ transform: `translateY(${-100 * actif}%)` }}
            >
              {e.date}
            </div>
          ))}
        </div>

        <div className="tl-piste-zone">
          <ol ref={piste} className="tl-piste">
            {EDITIONS.map((e, i) => (
              <li key={e.date} className={i === actif ? "actif" : undefined}>
                <div className="tl-cadre">
                  <div
                    className="tl-photo"
                    style={{ backgroundImage: `url(/editions/${i + 1}.jpg)` }}
                  />
                </div>
                <div className="tl-ligne">
                  <span />
                </div>
                <p style={{ fontWeight: 600 }}>{e.date}</p>
                <p style={{ marginTop: 6 }}>{e.lieu}</p>
                {e.mode && (
                  <p style={{ marginTop: 4, fontSize: 13, opacity: 0.6 }}>
                    {e.mode}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>

        <div className="tl-rail">
          <div className="tl-barre" />
        </div>
      </div>
    </main>
  );
}
