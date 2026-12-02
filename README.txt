PAKAL CARDS v34 - Desktop hero image restoration

Replace: components/DesktopHeroOverride.tsx
Upload: public/assets/home-hero-no-island.jpeg

The image in this ZIP is exactly the newly supplied 1024x1445 hero WITHOUT the navigation bar.
The desktop hero uses the real img element with CSS content:url, not a background image that can be hidden by another rule.
The separate desktop navigation from v33 remains unchanged.
The mobile version (max-width:760px) remains untouched, including its original image and navigation.
Do not change app/page.tsx, app/template.tsx, or app/globals.css.

After deployment verify in browser that /assets/home-hero-no-island.jpeg loads, and hard-refresh the page.
