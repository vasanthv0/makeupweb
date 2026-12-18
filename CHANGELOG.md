# Changelog — site review, testing & bug-fix update

Tested in Chromium at 320, 360, 375, 390, 414, 768, 1024, 1280 and 1440 px wide
(phones with touch, tablet, laptop, desktop), plus keyboard use, no-JavaScript,
"reduce motion" and a stalled-loading case. Google Fonts could not be loaded in the
test environment, so check the final fonts once on a real phone after publishing.

## Bugs fixed
| Problem found | Fix |
|---|---|
| Name shown as "Thalir Shards" (5×) and old template name "Velvet Touch" (19×) in titles, logo, footer, alt text, Google/Schema data | Everything now says **Thalir Shades** |
| Page scrolled sideways on small phones (320 px) | Header re-fitted; page now has zero sideways overflow on every size tested |
| Photo zoom button invisible on phones and tapping a photo did nothing | Whole photo is tappable; caption + zoom icon always visible on touch |
| Gallery filter left hidden photos reachable with the keyboard; masonry grid broke when filtered; photos were cropped | Rebuilt gallery: hidden photos truly hidden, uncropped photos, 2 columns on phones |
| Photo viewer: small image, arrows covering the photo, no swipe, page showed through | Larger viewer, arrows below the photo on phones, swipe, keyboard (←, →, Esc), focus returns to the photo, 1/10 counter |
| Phone link `tel:+9180154 80224` had a space (call button failed on some phones) | Fixed |
| "Reviews" menu link led nowhere (section was commented out) and the hidden block held made-up reviews | Link removed; fake reviews and unused review code deleted |
| Contact page: right half empty on desktop (form was commented out) | Two-column layout: booking form + contact details |
| Years of experience: 5+ in hero/text but 3+ in the badge and counter | All say **5+** |
| About section showed a grey placeholder silhouette | Replaced with a real photo from your gallery (swap for Nandhini's portrait — see README) |
| Hero stats wrapped onto two lines with a stray divider on phones | Neat 3-column row |
| Preloader could trap visitors if a font/photo loaded slowly | Safety timer (opens after 3 s); no-JavaScript visitors never see it |
| Content invisible if JavaScript failed; ignored "reduce motion" setting | Fixed both |
| Closed mobile menu links could still be tabbed to; menu couldn't close with Esc; tiny 32 px menu button | Fixed; button is now 44 px |
| Endless background animation loop draining phone batteries; hero parallax that never actually worked | Removed; hero animation pauses when off-screen |
| Share previews (WhatsApp/Facebook) used an SVG image, which they don't support; iPhones ignore SVG home-screen icons | Real 1200×630 share image + PNG icons |
| `.htaccess` cached CSS/JS for a full year (edits would not show) and the 404 page returned the home page (bad for Google) | Sensible caching; real `404.html` |
| Loaded an unused font (Playfair Display) and unused font weights | Removed — faster loading |
| Form fields too small (iPhone zooms in on <16 px text) | 16 px fields |

## Added
* **Working booking form** — opens WhatsApp with name, phone, service, date and message pre-filled (validates Indian mobile numbers, blocks past dates).
* **"Book this" link on every service** — pre-selects that service in the form.
* **3D photo viewer** — photos flip in and tilt in 3D toward the mouse / finger, with moving shine and shadow; a "3D" button turns it on/off (see README).
* **Floating WhatsApp button** on every screen.
* **"Get directions"** link (Google Maps) + clean address.
* **How-booking-works** 3-step strip.
* Two extra bridal photos that were uploaded but never shown (gallery now has 10).
* Local-SEO: page title/description for "beauty parlour Dharmapuri", address + phone in Google structured data.
* Hero tagline stating what you offer and where.
* Accessibility: skip link, labelled form with inline errors, proper filter buttons, keyboard-friendly viewer.
* Home-screen icon + manifest, 404 page, updated README.

## Needs your confirmation
1. **Website address** — replace `YOUR-DOMAIN.com` (see README).
2. **Email** `thalirshardes.makeover@gmail.com` — is "shardes" spelled correctly?
3. **Business hours** (Mon–Fri 9–7, Sat 8–8, Sun by appointment) — still the template's; confirm.
4. **Prices** — Home Service (₹8,999) is higher than Bridal (₹7,599); confirm that's intended.
5. **Photos** — `bridelook.jpg` shows another studio's watermark; use only photos you have permission for. `rithika.jpeg` shows the same braid twice side by side.
6. **Portrait of Nandhini** for the About section.
7. **Real customer reviews** — add a Reviews section only with genuine ones.
