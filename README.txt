PAKAL CARDS V33 - REAL separated artwork, desktop only
Replace exactly:
 components/DesktopIsland.tsx
 components/DesktopIsland.css
 components/DesktopHeroOverride.tsx
Add:
 public/assets/home-hero-no-island.jpeg
 public/assets/pakal-island-graphic.png

Existing app/template.tsx (v31) already renders DesktopIsland and DesktopHeroOverride: do not replace it.
Existing app/page.tsx, app/globals.css, public/assets/home-hero-exact.png and ALL mobile CSS are unchanged.
Desktop: the new user-supplied hero is used as the background (without baked-in nav); original Next Image is hidden only on desktop. The nav graphic is a cropped strip from the user-supplied navigation artwork, with transparent clickable regions and a functional purchase dropdown.
The desktop hero source is 1024x1445. Navigation strip is 2048x114.
Check Vercel build and desktop visual alignment. No production browser test was performed.
