# Premium Numbers.LK — VIP Mobile Number Marketplace

A premium, responsive VIP mobile number marketplace website for a Sri Lankan business.

**Tagline:** Premium Number. Premium Identity.

## Brand details

- **Website name:** Premium Numbers.LK
- **Business:** VIP & Premium Mobile Number Sales
- **Country:** Sri Lanka
- **WhatsApp / Contact:** `070 33333 92`
- **WhatsApp link:** https://wa.me/94703333392

The website uses the supplied official logo (`logo.webp`) and a dark black, red, and white visual identity.

## Tech stack

- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts (CDN)
- Font Awesome (CDN)
- AOS animations (CDN)
- SweetAlert2 (CDN)

No framework, backend, package installation, or build step is required.

## Repository files

| File | Purpose |
|---|---|
| `index.html` | Main website markup and page sections |
| `style.css` | Responsive styling, layout, and animations |
| `script.js` | Number catalogue, search, filters, sorting, and WhatsApp actions |
| `logo.webp` | Official Premium Numbers.LK logo |
| `README.md` | Project documentation |

## Run locally

1. Download or clone this repository.
2. Keep all project files in the same folder.
3. Open `index.html` in a modern browser.

Optional local server:

```bash
python -m http.server 8080
```

Then visit <http://localhost:8080>.

## Publish with GitHub Pages

1. Create a new repository on GitHub.
2. Upload all files from this project folder to the repository root.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then save.
6. Wait for GitHub Pages to publish the site. The public URL will appear in the Pages settings.

The entry file must remain named `index.html` and be in the repository root.

## Manage the number listings

Open `script.js` and edit the `NUMBER_DATA` array near the top of the file.

Example:

```js
{
  id: 17,
  number: "0777 456 456",
  digits: "0777456456",
  network: "Dialog",
  category: "gold",
  price: 99000,
  status: "available"
}
```

Supported values:

- `category`: `premium`, `gold`, or `platinum`
- `network`: `Dialog`, `Mobitel`, `Hutch`, or `Airtel`
- `status`: `available`, `booked`, or `sold`

To add a listing, copy an object and give it a unique `id`. To remove a listing, delete its object. To update a listing, edit its values.

**Important:** The included number listings and prices are demonstration data only. Replace them with real, verified inventory and prices before publishing the website. Confirm availability and pricing with the business before accepting bookings.

## Update the WhatsApp contact number

At the top of `script.js`, update:

```js
const WHATSAPP_NUMBER = "94703333392";
```

Use international format without `+` or spaces. The number cards and WhatsApp contact links use this setting.

If you change the number in the HTML manually, also update the direct WhatsApp and call links in `index.html`.

## Logo

The official logo is stored as `logo.webp`. Keep it in the repository root and do not rename it unless you also update the image references in `index.html`.

## Notes

- CDN libraries and Google Fonts require an internet connection.
- This is a front-end-only website. It does not include a server, database, admin dashboard, or payment processing.
- Search, category/network filtering, availability filtering, sorting, and WhatsApp inquiry links run in the browser.
