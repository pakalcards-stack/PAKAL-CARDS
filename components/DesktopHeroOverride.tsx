export default function DesktopHeroOverride(){
  return <style>{`
    @media (min-width: 761px) {
      /* Desktop-only: use the supplied hero image without an embedded menu.
         The real Next Image stays visible, rather than relying on a CSS background. */
      .exactHero {
        position: relative !important;
        display: block !important;
        width: 100% !important;
        height: auto !important;
        min-height: 0 !important;
        max-height: none !important;
        aspect-ratio: 1024 / 1445 !important;
        overflow: hidden !important;
        background: #ede7dd !important;
        background-image: none !important;
      }
      .exactHero > img {
        content: url('/assets/home-hero-no-island.jpeg') !important;
        display: block !important;
        visibility: visible !important;
        opacity: 1 !important;
        position: absolute !important;
        inset: 0 !important;
        width: 100% !important;
        height: 100% !important;
        max-width: none !important;
        object-fit: contain !important;
        object-position: center top !important;
        transform: none !important;
      }
      .exactHero .heroImageNav { display: none !important; }
      .exactHero .siteAuth {
        position: absolute !important;
        top: 8px !important;
        left: 10px !important;
        z-index: 9 !important;
      }
    }
  `}</style>;
}
