PAKAL CARDS - Accessibility fixes, batch 1

Files to replace:
components/CookiePreferences.tsx - modal keyboard focus and Escape for settings.
components/SiteAuth.tsx - login dialog keyboard focus and Escape.
app/admin/page.tsx - labels, accessible messages, named delete actions.

This is a partial batch, not the entire accessibility remediation.
Do not delete other files. Back up current versions before replacing.
Remaining: RoutesCarousel.tsx, app/routes-gallery/page.tsx, plus live browser checks, contrast and zoom tests.
The admin page still requires authorization/security review separately.
Syntax parsing was checked; full Next.js build and browser tests were not run.
