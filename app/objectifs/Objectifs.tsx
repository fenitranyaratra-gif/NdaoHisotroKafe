const OBJECTIFS = [
  {
    titre: "Échange et Dialogue Ouverts",
    points: [
      "Encourager des discussions ouvertes et franches sur des questions pertinentes pour la vie des créatifs à Madagascar",
      "Créer un espace où chacun se sent libre de partager ses expériences, ses préoccupations et ses idées.",
    ],
  },
  {
    titre: "Exploration de Thèmes Pertinents",
    points: [
      "Aborder des thèmes variés tels que la promotion de l’art local, les défis rencontrés par les artistes malgaches, et les opportunités de collaboration.",
      "Créer un dialogue stimulant pour générer des idées innovantes et des solutions pratiques.",
    ],
  },
  {
    titre: "Cohésion et Collaboration",
    points: [
      "Faciliter les connexions entre les créatifs malgaches afin de promouvoir la collaboration et le soutien mutuel.",
      "Encourager le partage de ressources, de conseils et d’expériences pour renforcer la communauté créative.",
    ],
  },
];

export default function Objectifs() {
  return (
    <div id="objectifs" className="objectifs">
      <style>{`
        .ob-wrap { width: min(1400px, 100% - clamp(40px, 5vw, 80px)); height: 100%; margin: 0 auto; display: flex; flex-direction: column; justify-content: center; }
        .ob-wrap > * { max-width: 44%; }
        .ob-titre { margin: 0 0 40px; font-size: clamp(2.5rem, 5.5vw, 5rem); line-height: 1; letter-spacing: -.035em; }
        .ob-masque { display: block; overflow: hidden; padding-bottom: .08em; }
        .ob-ligne { display: block; }
        .ob-barres { display: flex; gap: 8px; margin-bottom: 32px; }
        .ob-barres span { flex: 1; height: 2px; background: rgba(255,255,255,.18); }
        .ob-barres i { display: block; height: 100%; background: #fff; transform-origin: left; }
        .ob-pile { display: grid; }
        .ob-num { font-size: .85rem; opacity: .55; }
        .ob-bloc h3 { margin: 8px 0 20px; font-size: clamp(1.25rem, 2.2vw, 1.9rem); line-height: 1.2; font-weight: 500; }
        .ob-bloc ul { margin: 0; padding: 0; list-style: none; }
        .ob-bloc li { padding: 14px 0; border-top: 1px solid rgba(255,255,255,.14); line-height: 1.5; color: rgba(255,255,255,.75); }
        @media (max-width: 767px) {
          .ob-wrap { justify-content: flex-start; padding-top: 88px; }
          .ob-wrap > * { max-width: 100%; }
          .ob-titre { font-size: 2.1rem; margin-bottom: 20px; }
          .ob-barres { margin-bottom: 16px; }
          .ob-bloc h3 { margin: 4px 0 8px; }
          .ob-bloc li { padding: 8px 0; font-size: .85rem; }
        }
        @media (prefers-reduced-motion: no-preference) {
          .ob-pile > * { grid-area: 1 / 1; }
          .ob-ligne, .ob-anim, .ob-barres { visibility: hidden; }
        }

        .ob-wrap > * { max-width: 46%; }
        .ob-titre { font-size: clamp(3rem, min(6.5vw, 11svh), 6rem); margin-bottom: 36px; }
        .ob-bloc h3 { display: flex; gap: .4em; margin: 0 0 24px; font-size: clamp(1.6rem, min(2.8vw, 5svh), 2.5rem); font-weight: 600; line-height: 1.15; letter-spacing: -.02em; }
        .ob-num { font-size: inherit; opacity: 1; color: rgba(255,255,255,.4); }
        .ob-bloc li { position: relative; border: 0; padding: 0 0 0 28px; margin-bottom: 18px; font-size: clamp(1.05rem, min(1.4vw, 2.6svh), 1.3rem); line-height: 1.55; color: rgba(255,255,255,.85); }
        .ob-bloc li::before { content: ""; position: absolute; left: 0; top: .75em; width: 14px; height: 2px; background: currentColor; opacity: .5; }

        @media (max-width: 767px) {
          .ob-wrap > * { max-width: 100%; }
          .ob-titre { font-size: 2.2rem; margin-bottom: 18px; }
          .ob-bloc h3 { font-size: 1.4rem; margin-bottom: 14px; }
          .ob-bloc li { font-size: .95rem; line-height: 1.45; margin-bottom: 10px; padding-left: 22px; }
        }

        .ob-bloc li { padding-left: 32px; }
        .ob-bloc li::before {
          content: "";
          top: .15em; width: 20px; height: 20px; opacity: 1;
          background: url("/bulle.png") center / contain no-repeat;
        }

        @media (min-width: 768px) {
          .ob-titre { font-size: clamp(2.4rem, min(4.5vw, 8svh), 4.25rem); margin-bottom: 28px; }
          .ob-bloc h3 { font-size: clamp(1.3rem, min(2vw, 3.6svh), 1.8rem); margin-bottom: 20px; }
          .ob-bloc li { font-size: clamp(.95rem, min(1.1vw, 2.1svh), 1.1rem); margin-bottom: 14px; }
        }
          @media (max-width: 767px) {
  .ob-wrap { padding-top: clamp(96px, 16svh, 128px); }
}
      `}</style>

      <div className="ob-wrap">
        <h2 className="ob-titre">
          <span className="ob-masque"><span className="ob-ligne">Objectifs</span></span>
          <span className="ob-masque"><span className="ob-ligne">de la Session</span></span>
        </h2>

        <div className="ob-barres" aria-hidden="true">
          {OBJECTIFS.map((o) => <span key={o.titre}><i /></span>)}
        </div>

        <div className="ob-pile">
          {OBJECTIFS.map((o, i) => (
            <article key={o.titre} className="ob-bloc">
              <h3 className="ob-anim">
                <span className="ob-num">0{i + 1}.</span>
                <span>{o.titre}</span>
              </h3>
              <ul>
                {o.points.map((p) => <li key={p} className="ob-anim">{p}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}