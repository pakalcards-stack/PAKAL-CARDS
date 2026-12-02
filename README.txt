PAKAL CARDS v35 - fixed navigation on all desktop pages

Replace:
 app/template.tsx
 components/DesktopIsland.tsx
 components/DesktopIsland.css
Add:
 public/assets/pakal-island-graphic-v35.png

The image asset is a pixel-exact crop of the FIRST CLOSED navigation strip (rows 171-283) in the uploaded 2048x683 reference image. No retouching or re-generation.
The purchase dropdown is live HTML layered beneath the purchase hotspot; the open state in the reference is only a design example.
Navigation is fixed to viewport top on every page at desktop width >760px. Spacer reserves the same height in document flow.
Original app/page.tsx, globals.css, DesktopHeroOverride.tsx, hero images, mobile presentation, carousel, authentication and footer links are not modified.
The existing /purchase/private and /purchase/business pages are expected from earlier packages.
No live site test or full Next build was performed. Test desktop and mobile after deployment.
