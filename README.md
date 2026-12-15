Premium Numbers.LK — VIP Mobile Number Marketplace
Premium dark VIP number marketplace for a Sri Lankan business.
Built with HTML5 + CSS3 + Vanilla JavaScript only (CDN: Google Fonts, Font Awesome, AOS, SweetAlert2).
Files
`index.html` — full page markup
`style.css`  — complete responsive styling
`script.js`  — catalogue data, search/filter/sort, WhatsApp booking, UI logic
Run locally
No build step, no server required:
Keep all three files in the same folder.
Double-click `index.html` — it opens directly in any modern browser.
Optional (recommended for the smoothest experience):
```
# from inside the project folder
python -m http.server 8080
# then open http://localhost:8080
```
Manage your number listings
Open `script.js` and edit the `NUMBER_DATA` array at the top:
Add a number — copy any existing block, change the values, give it a unique `id`.
Remove a number — delete its block.
Mark as sold / booked — set `status: "sold"` or `status: "booked"`.
Each entry:
```js
{ id: 17, number: "0777 456 456", digits: "0777456456",
  network: "Dialog", category: "gold", price: 99000, status: "available" }
```
`category` must be `premium`, `gold` or `platinum`; `network` must be
`Dialog`, `Mobitel`, `Hutch` or `Airtel`.
> The listings included are **demonstration data**, as requested — clearly
> labelled as such on the page. Replace them with your real inventory.
Brand logo
The prompt referenced an uploaded logo file, but only the text brief arrived,
so the current mark is an inline SVG rebuilt from the brief (black background,
glowing red ring, geometric red/white symbol). To use the official logo:
Save it as `logo.png` (square, ideally 240x240+) in this folder.
In `index.html`, find every `<svg class="brand-logo"...>`, `hero-logo`,
`about-logo`, `footer-logo` block and replace it with:
`<img src="logo.png" alt="Premium Numbers.LK" class="brand-logo">`
(keep the same class names so styling still applies).
Contact settings
WhatsApp / phone number is set once at the top of `script.js`:
```js
const WHATSAPP_NUMBER = "94703333392"; // international format, no '+'
```
All inquiry buttons, the floating button and the Call Now button update automatically.
Features implemented
Sticky nav + mobile hamburger, hero with counters, three category tiers
(Premium silver / Gold gold / Platinum red accents), live marketplace with
search (digit/pattern matching with highlight), category + network + price-range
filters, availability toggle, price sorting, "No Numbers Found" state,
per-card WhatsApp inquiry with pre-filled message, floating WhatsApp button,
Call Now button, Why Choose Us, About, Contact, Footer, back-to-top,
loading screen, scrollspy, AOS animations, SEO meta tags, fully responsive.
