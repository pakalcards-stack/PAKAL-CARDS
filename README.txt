PAKAL purchase dropdown - desktop-only v28

Copy app/purchase/* and components/PurchaseMenu*.tsx to the same paths in GitHub.
To integrate into the current app/page.tsx, add:
import PurchaseMenu from '@/components/PurchaseMenu';
import PurchaseMenuStyles from '@/components/PurchaseMenuStyles';
Then, immediately after the closing </nav> of heroImageNav, insert:
<PurchaseMenu/><PurchaseMenuStyles/>

IMPORTANT: Existing menu text is baked into home-hero-exact.png. This overlay covers part of the existing artwork rather than modifying the image itself. The visual alignment must be reviewed on the deployed desktop site; the mobile menu is untouched.
No payment system is enabled.
