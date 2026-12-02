PAKAL CARDS - Purchase navigation visible fix v29

Replace app/template.tsx (existing legal footer is included) and add app/purchase/private/page.tsx and app/purchase/business/page.tsx.
This fixes the previous package's missing integration: no changes to app/page.tsx are required.

Desktop: 'לרכישה' is placed as a visible overlay on the original image navigation, with hover and click dropdown.
Mobile: unchanged (purchase overlay hidden at <=760px).
The underlying menu is embedded in home-hero-exact.png. The overlay covers part of the old text. Review visual placement on the live desktop page.
Purchase pages are placeholders, no checkout.
The template continues to render the legal footer links.
