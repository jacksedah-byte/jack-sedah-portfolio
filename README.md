# Jack Sedah — Portfolio

A single-page personal portfolio for Jack Sedah, focused on AI policy, governance and technology diplomacy.

**Live preview:** [jack-sedah-portfolio-noj8pb-preview.freebuff.site](https://jack-sedah-portfolio-noj8pb-preview.freebuff.site/)

Built with plain HTML, CSS and JavaScript. There is no build step and no dependencies.

## Repository map

| Path | Purpose |
| --- | --- |
| `files/index.html` | All page content, metadata and structured data |
| `files/assets/styles.css` | Layout, colour, typography, motion and responsive styles |
| `files/assets/site.js` | Navigation, accordions, reveal motion, timeline progress and the contact form |
| `files/assets/jack-sedah.webp` | Portrait, via the AfroTalks speaker page |
| `files/assets/favicon.svg` | Site icon |
| `worker/index.js` | Small Cloudflare Worker that serves the static site |
| `freebuff-site.json` | Deployment manifest for Freebuff Sites |
| `designs/` | Desktop and mobile preview images of the design |

## Run locally

From the repository root:

```bash
python3 -m http.server 3000 --bind 0.0.0.0 --directory files
```

Then open [http://localhost:3000](http://localhost:3000). No install or build step is needed.

## Editing

- **Text, links and sections:** edit `files/index.html`.
- **Colours, spacing and type:** edit `files/assets/styles.css`.
- **Contact email:** set `CONTACT_EMAIL` at the top of `files/assets/site.js`; the label beside it is in `files/index.html`.
- **Contact form:** the form does not store data. It opens the visitor's email app with a ready-to-send message to the address above.

## Design previews

### Desktop

![Desktop hero](designs/desktop-hero.jpg)

![Focus areas](designs/focus-areas.jpg)

![Selected work and initiatives](designs/work-initiatives.jpg)

![Experience and leadership](designs/experience.jpg)

![Contact](designs/contact.jpg)

More desktop boards: [Recognition and international engagement](designs/recognition.jpg) · [Education and research](designs/education.jpg) · [About](designs/about.jpg) · [Full page](designs/desktop-full.jpg).

### Mobile

![Mobile hero](designs/mobile-hero.jpg)

![Mobile menu](designs/mobile-menu.jpg)

![Mobile focus areas](designs/mobile-focus.jpg)

More mobile previews: [Mobile full page](designs/mobile-full.jpg).

## Content notes

- The contact section uses AFRINNET Foundation's verified office address, `info@afrinnet.com`, clearly labelled as the office. No personal email is published.
- The AFRINNET Foundation title is **Executive Lead**, as shown on the foundation's official leadership page.
- Initiative cards without a verified public destination have no external links. AI Policy Atlas is marked "In development".
- FORENTECH is shown as 2025, and the EAMUN role is shown as Secretary General of the Laiser Hill Academy chapter, 2016–2017, based on the public record.
