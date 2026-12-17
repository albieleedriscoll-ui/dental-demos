# dental-demos

Concept website redesigns for clinics and practices, plus a small portfolio page at the root.

## Shared add-on: `shared/albie.js`

Every demo loads `../shared/albie.js` just before `</body>`. It does two things:

1. **"Concept by Albie Driscoll" bar** pinned to the bottom of each demo, with Email and Call buttons and the price ("from £500"). Visitors can close it.
2. **Visit counting with [GoatCounter](https://www.goatcounter.com/)**: no cookies and no personal data. Each demo is counted under its own folder name (for example `/briggate-dental/`), so the GoatCounter dashboard shows which practices opened their demo. Clicks on the bar's Email and Call buttons are counted as events (`email/<demo>`, `call/<demo>`).

All settings (name, email, phone, price, GoatCounter code) are at the top of `shared/albie.js`. Empty email or phone hides that button; an empty GoatCounter code turns tracking off.

New demos: add `<script src="../shared/albie.js" defer></script>` before `</body>`.

To stop your own visits being counted, open any page with `#toggle-goatcounter` on the end of the address once in each browser you use.

## Custom domain

The custom domain is set in **Settings → Pages → Custom domain** (no CNAME file is committed, so nothing changes until the domain is set there). Once it is set, GitHub sends old `albieleedriscoll-ui.github.io/dental-demos/...` links to the same page on the new domain, so links already sent in pitches keep working.
