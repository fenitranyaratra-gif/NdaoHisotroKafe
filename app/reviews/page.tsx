"use client";

import { useRef, useState } from "react";
import { Instrument_Sans } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const sans = Instrument_Sans({ subsets: ["latin"] });

// Photos : public/reviews/<id>-1.jpg (principale), <id>-2.jpg et <id>-3.jpg
type Avis = {
  id: string; nom: string; compte: string; role: string; extrait: string; texte: string[];
  lang?: string; listes?: { titre: string; points: string[] }[];
};

const AVIS: Avis[] = [
  { id: "tsik", nom: "Tsik Tsik", compte: "tsik_tsik04", role: "Passionné par la création vidéo",
    extrait: "Pour moi le Ndao Hisotro Kafé est bien plus qu'un simple meeting entre ceux qui sont dans le milieu de l'art visuel.",
    texte: [
      "Pour moi le Ndao Hisotro Kafé est bien plus qu'un simple meeting entre ceux qui sont dans le milieu de l'art visuel. ✨ On peut très rapidement apprendre des autres participants car chacun apporte sa propre perspective et son expérience à travers les topics mis en place.",
      "Et aussi, c'est une très grande opportunité de networker grâce aux échanges de contact à la fin de chaque séance. D'ailleurs c'est ce qui m'a permis de rencontrer Blaogy Voage - Tiary avec qui je travaille en ce moment. Donc ça ouvre des voies surtout pour ceux qui viennent de commencer",
    ] },
  { id: "tiary", nom: "Tiary Rakotobe", compte: "blaogy.voyage", role: "Créateur de contenu",
    extrait: "En bref, l'événement a offert de belles opportunités de connexion et d'apprentissage, malgré quelques limitations organisationnelles.",
    listes: [
      { titre: "Points forts", points: ["Réseautage avec professionnels.", "Partage d'expériences enrichissant.", "Rencontres inspirantes."] },
      { titre: "Points faibles", points: ["Manque de thèmes spécifiques.", "Sessions trop courtes."] },
    ],
    texte: [
      "Expérience positive: Rencontre et future collaboration avec un vidéaste.",
      "En bref, l'événement a offert de belles opportunités de connexion et d'apprentissage, malgré quelques limitations organisationnelles.",
    ] },
  { id: "mael", nom: "Maël", compte: "_maelova_", role: "Passionnée de photo et vidéo",
    extrait: "J'en suis sortie inspirée et déterminée à réaliser mes projets.",
    texte: ["Ndao hisotro kafé est ce qu'il faut pour rencontrer des jeunes passionnés et talentueux. J'ai apprécié les échanges d'expériences entre participants sur le monde de la photo et la vidéo à Madagascar. J'en suis sortie inspirée et déterminée à réaliser mes projets. Merci Mialy pour cette belle initiative!"] },
  { id: "iangy", nom: "Iangy Andriatsimialona", compte: "iangystramgram", role: "Grill'hena", lang: "mg",
    extrait: "Tena mahafinaritra be le izy satria fotoana nahafahana nifampizara hevitra sy fomba fijery amin'ny olona tonga rehetra.",
    texte: [
      "Tena mahafinaritra be le izy satria fotoana nahafahana nifampizara hevitra sy fomba fijery amin'ny olona tonga rehetra.",
      "Mandrisika anao ny tsara kokoa amin'ny sehatra misy azy avy na dia samy manana ny misy azy ary.",
      "Merci be Mialy amin'le initiative dia hitohy foana ny Ndao Hisotro Kafé eh 🔥",
    ] },
  { id: "nick", nom: "Ramaherison James Nick Rey", compte: "nick_rey21", role: "Cinématographer", lang: "mg",
    extrait: "Lasa nampitombo ny cercle ako noho ilay izy",
    listes: [
      { titre: "Points forts", points: ["Rencontre tamin'ny olona mitovy passion amiko sy afaka nanao partage ary nahazoko conseils maro."] },
      { titre: "Points faible", points: ["asina règles kely angambany ohatra hoe ny fahatarana sy ohatran'izany"] },
    ],
    texte: ["Vokany tena betsaka be raha izaho manokana satria lasa nampitombo ny cercle ako noho ilay izy, teo ihany koa no nahitako ireo zoky sy fizara'izy ireo izay nanome motivation ahy."] },
  { id: "mampiseho", nom: "Mampiseho Gasikara", compte: "mampiseho_gasikara", role: "Photographe",
    extrait: "C'est avec bienveillance qu'on se partage nos expériences et point de vue.",
    texte: ["Expérience et discussion très enrichissante pendant laquelle j'ai également pu rencontrer des personnes incroyables. C'est avec bienveillance qu'on se partage nos expériences et point de vue. Merci à toi pour l'organisation des 'ndao hisotro kafé"] },
];

const photo = (id: string, n: number) => `#2a2a2a url(/reviews/${id}-${n}.jpg) center / cover no-repeat`;

// Phrases mises en gras (elles doivent être écrites exactement comme dans le texte)
const GRAS: Record<string, string[]> = {
  tsik: ["bien plus qu'un simple meeting", "apprendre des autres participants", "opportunité de networker"],
  tiary: ["future collaboration avec un vidéaste", "belles opportunités de connexion et d'apprentissage"],
  mael: ["rencontrer des jeunes passionnés et talentueux", "inspirée et déterminée à réaliser mes projets"],
  iangy: ["nifampizara hevitra sy fomba fijery", "hitohy foana ny Ndao Hisotro Kafé"],
  nick: ["nampitombo ny cercle ako", "nanome motivation ahy"],
  mampiseho: ["très enrichissante", "C'est avec bienveillance"],
};

const enGras = (texte: string, phrases: string[]) =>
  texte.split(new RegExp(`(${phrases.join("|")})`)).map((m, i) => (i % 2 ? <strong key={i}>{m}</strong> : m));

const disposition = (a: Avis) => {
  // Les listes prennent de la hauteur, d'où le bonus de 200
  const points = a.listes?.flatMap((l) => l.points) ?? [];
  const longueur = [...a.texte, ...points].join("").length + (a.listes ? 200 : 0);
  if (longueur < 300) return "duo";
  if (longueur < 450) return "cote";
  return "grand";
};

export default function Reviews() {
  const root = useRef<HTMLElement>(null);
  const [ouvert, setOuvert] = useState<string | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".ligne").forEach((ligne) => {
          gsap.fromTo(ligne.querySelector(".volet"),
            { rotateX: -85, opacity: 0, transformOrigin: "50% 0%" },
            { rotateX: 0, opacity: 1, ease: "none",
              scrollTrigger: { trigger: ligne, start: "top 95%", end: "top 60%", scrub: 0.6 } });
        });
      });
    },
    { scope: root }
  );

  return (
    <main
      ref={root}
      className={sans.className}
      style={{ minHeight: "100svh", background: "#121212", color: "#fff", padding: "140px 0 64px" }}
    >
      <style>{`
        .contenu { width: min(1300px, 100% - clamp(40px, 5vw, 80px)); margin: 0 auto; }
        .ligne { position: relative; }
        .volet { display: grid; grid-template-columns: 200px 1fr 2fr 32px; gap: 32px; align-items: center; width: 100%;
          padding: 28px 0; background: none; border: 0; color: inherit; font: inherit; text-align: left; cursor: pointer; }
        .vignette { height: 140px; border-radius: 12px; }
        .plus { display: block; font-size: 2rem; font-weight: 300; text-align: center; transition: transform .4s; }
        .ouvert .volet { display: block; position: absolute; top: 24px; right: 0; width: 40px; padding: 0; z-index: 2; }
        .ouvert .volet > :not(.plus) { display: none !important; }
        .ouvert .plus { transform: rotate(45deg); }

        .panneau { display: grid; grid-template-rows: 0fr; visibility: hidden; transition: grid-template-rows .7s cubic-bezier(.7,0,.2,1), visibility .7s; }
        .ouvert .panneau { grid-template-rows: 1fr; visibility: visible; }
        .panneau > div { min-height: 0; overflow: hidden; }
        .suite { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); column-gap: clamp(32px, 5.5vw, 80px);
          align-items: start; padding: 24px 0 48px; perspective: 1200px; }

        .photos { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .photos figure { margin: 0; transform-origin: 50% 0; transform: rotateX(-85deg); opacity: 0; transition: transform .8s cubic-bezier(.2,.8,.2,1), opacity .5s; }
        .photos figure:first-child { grid-column: 1 / -1; }
        .ouvert figure { transform: none; opacity: 1; }
        .ouvert figure:nth-child(2) { transition-delay: .12s; }
        .ouvert figure:nth-child(3) { transition-delay: .24s; }
        .grande { aspect-ratio: 11 / 12; border-radius: 16px; }
        .photos figure:first-child .grande { aspect-ratio: 7 / 4; }

        .infos { padding-top: 48px; }
        .infos h2 { margin: 0; font-size: 1.5rem; }
        .meta { margin: 4px 0 28px; font-size: .875rem; line-height: 1.4; opacity: .6; }
        .recit { color: #9c9c9c; font-size: 1.15rem; line-height: 1.65; }
        .recit p { margin: 0 0 16px; }
        .recit strong, .listes h3 { color: #dcdcdc; font-weight: 500; }
        .listes { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 24px; }
        .listes h3 { margin: 0 0 8px; font-size: 1rem; }
        .listes ul { margin: 0; padding-left: 18px; }
        .infos a { display: inline-block; margin-top: 8px; color: inherit; text-decoration: none; }
        .infos a:hover, .infos a:focus-visible { text-decoration: underline; text-underline-offset: 4px; }

        .photos.duo { align-self: stretch; padding-top: 48px; }
        .photos.duo figure:first-child { grid-column: auto; }
        .photos.duo figure { display: flex; }
        .photos.duo figure .grande { flex: 1; aspect-ratio: auto; }

        .photos.cote { grid-template-columns: 1.6fr 1fr; }
        .photos.cote figure:first-child { grid-column: 1; grid-row: 1 / span 2; }
        .photos.cote figure .grande { aspect-ratio: 1; }
        .photos.cote figure:first-child .grande { aspect-ratio: auto; height: 100%; }

        @media (max-width: 767px) {
          .volet { grid-template-columns: 1fr 32px; gap: 14px; }
          .vignette { grid-column: 1 / -1; height: 200px; }
          .volet > .texte { grid-column: 1 / -1; grid-row: 3; }
          .volet > .plus { grid-column: 2; grid-row: 2; }
          .suite { grid-template-columns: minmax(0, 1fr); padding-top: 80px; }
          .infos { padding-top: 24px; }
          .listes { grid-template-columns: 1fr; gap: 16px; }
          .photos.duo { padding-top: 0; }
          .photos.duo figure .grande { aspect-ratio: 3 / 4; }
        }
        @media (prefers-reduced-motion: reduce) { .panneau, .plus, .photos figure { transition: none; } }
      `}</style>

      <div className="contenu">
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 48 }}>
  <img src="/bulle.png" alt="" style={{ width: "clamp(56px, 7vw, 100px)", height: "auto" }} />
  <h1 style={{ margin: 0, fontSize: "clamp(2.2rem, 6vw, 5rem)", letterSpacing: "-0.03em" }}>
    Ils en parlent
  </h1>
</div>

        {AVIS.map((a) => {
          const actif = ouvert === a.id;
          return (
            <div key={a.id} className={actif ? "ligne ouvert" : "ligne"} style={{ borderTop: "1px solid rgba(255,255,255,.18)", perspective: 900 }}>
              <button type="button" className="volet" aria-expanded={actif} aria-controls={`avis-${a.id}`}
                aria-label={actif ? `Fermer l'avis de ${a.nom}` : undefined}
                onClick={() => setOuvert(actif ? null : a.id)}>
                <span className="vignette" style={{ display: "block", background: photo(a.id, 1) }} />
                <span>
                  <strong style={{ display: "block", fontSize: 24 }}>{a.nom}</strong>
                  <span style={{ display: "block", opacity: 0.6, fontSize: 14 }}>{a.role}<br />@{a.compte}</span>
                </span>
                <span className="texte" lang={a.lang} style={{ fontSize: "clamp(1.1rem, 1.9vw, 1.6rem)", lineHeight: 1.35 }}>« {a.extrait} »</span>
                <span className="plus" aria-hidden="true">+</span>
              </button>

              <div id={`avis-${a.id}`} className="panneau"
                onTransitionEnd={(e) => { if (e.propertyName === "grid-template-rows") ScrollTrigger.refresh(); }}>
                <div>
                  <div className="suite">
                    <div className={`photos ${disposition(a)}`}>
                      {[1, 2, 3].slice(0, disposition(a) === "duo" ? 2 : 3).map((n) => (
                        <figure key={n}>
                          <div className="grande" role="img" aria-label={`Photo de ${a.nom}`} style={{ background: photo(a.id, n) }} />
                        </figure>
                      ))}
                    </div>
                    <div className="infos">
                      <h2>{a.nom}</h2>
                      <p className="meta">{a.role}<br />@{a.compte}</p>
                      <div className="recit" lang={a.lang}>
                        {a.listes && (
                          <div className="listes">
                            {a.listes.map((l) => (
                              <div key={l.titre}>
                                <h3>{l.titre}</h3>
                                <ul>{l.points.map((p) => <li key={p}>{p}</li>)}</ul>
                              </div>
                            ))}
                          </div>
                        )}
                        {a.texte.map((t) => <p key={t}>{enGras(t, GRAS[a.id])}</p>)}
                      </div>
                      <a href={`https://instagram.com/${a.compte}`} target="_blank" rel="noreferrer">Voir @{a.compte} sur Instagram</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}