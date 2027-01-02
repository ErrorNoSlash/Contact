<picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/banner-m-dark.svg"><source media="(max-width: 600px)" srcset="assets/banner-m-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg"><img src="assets/banner-light.svg" alt="Contact - every way to reach Dias Stas, at contact.errornoslash.be" width="100%"></picture>

<p align="center">
  <picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/motd-m-dark.svg"><source media="(max-width: 600px)" srcset="assets/motd-m-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/motd-dark.svg"><img src="assets/motd-light.svg" alt="Studying & writing code, reachable through six doors." width="100%"></picture>
</p>

<p align="center">
  <a href="https://contact.errornoslash.be"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/link-site-dark.svg"><img src="assets/link-site-light.svg" alt="links" height="40"></picture></a>
  <a href="https://hello.errornoslash.be"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/link-website-dark.svg"><img src="assets/link-website-light.svg" alt="website" height="40"></picture></a>
</p>

---

## ✳︎ Pages

<p align="center">
  <a href="https://contact.errornoslash.be"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/page-links-m-dark.svg"><source media="(max-width: 600px)" srcset="assets/page-links-m-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/page-links-dark.svg"><img src="assets/page-links-light.svg" alt="links: the title, the portrait and six link rows" width="50%"></picture></a><br><a href="https://contact.errornoslash.be/noscript.html"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/page-noscript-m-dark.svg"><source media="(max-width: 600px)" srcset="assets/page-noscript-m-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/page-noscript-dark.svg"><img src="assets/page-noscript-light.svg" alt="noscript: one window, every link, no javascript" width="50%"></picture></a><a href="https://contact.errornoslash.be/404.html"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/page-404-m-dark.svg"><source media="(max-width: 600px)" srcset="assets/page-404-m-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/page-404-dark.svg"><img src="assets/page-404-light.svg" alt="404: the path you typed, and every link" width="50%"></picture></a>
</p>

## ✳︎ How it works

<p align="center">
  <a href="https://contact.errornoslash.be"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/how-it-works-m-dark.svg"><source media="(max-width: 600px)" srcset="assets/how-it-works-m-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/how-it-works-dark.svg"><img src="assets/how-it-works-light.svg" alt="How it works: six links, the look of the portfolio, one screen and GitHub Pages" width="100%"></picture></a>
</p>

## ✳︎ links.txt

<p align="center">
  <picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/links-txt-m-dark.svg"><source media="(max-width: 600px)" srcset="assets/links-txt-m-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/links-txt-dark.svg"><img src="assets/links-txt-light.svg" alt="links.txt: the website, the blog, GitHub, GitLab, Mastodon and mail" width="100%"></picture>
</p>

<details>
<summary>✳︎ The links</summary>

<br>

| #  | link     | goes to                                                    |
| -- | -------- | ---------------------------------------------------------- |
| 01 | website  | [hello.errornoslash.be](https://hello.errornoslash.be/)    |
| 02 | blog     | [blog.errornoslash.be](https://blog.errornoslash.be/)      |
| 03 | github   | [@ErrorNoSlash](https://github.com/ErrorNoSlash)           |
| 04 | gitlab   | [@ErrorN0Slash](https://gitlab.com/ErrorN0Slash/)          |
| 05 | mastodon | [@slashy@mastodon.social](https://mastodon.social/@slashy) |
| 06 | mail     | [dias.stas@pm.me](mailto:dias.stas@pm.me)                  |

</details>

<details>
<summary>✳︎ Features</summary>

<br>

### Look

- **One screen** — a sheet of bordered rows in a thin frame, the same look as the portfolio
- **Huge title** — built from thousands of squares that fly in and make room for the mouse
- **Two fonts, two colours** — Archivo and Sometype Mono, black and white
- **Dark and light** — dark is the default, the toggle remembers your choice and turns from a sun into a moon

### Moving around

- **Preloader** — a grid of tiles that fill in with a big percentage over it (once per browser); while it plays, the fonts come in
- **Page transition** — small squares cover the page, with the ds logo in the middle; the next page already loads when you point at a link
- **Link rows** fill from the edge the mouse crosses, and the badge in the button grows
- **Buttons** — a circle opens where the mouse comes in and inverts the button
- **Custom cursor** — an inverting dot that opens into a circle over links
- **My time** — a clock for Belgium, how far it is from yours, and a square for every hour of the day
- **LED ticker** — a line of text scrolls by on a board of small squares
- **Liquid portrait** — the mouse drags through its pixels
- **Signature** in the footer that writes itself
- **Tab title** types and deletes small commands, like a shell prompt

### Extras

- **Always one screen** — nothing scrolls, from small phones, also held sideways, to 4k screens
- **The same on Windows** — scrollbars, high contrast and "animation effects off" do not change the site
- **No JavaScript?** Visitors are sent to `noscript.html`, which keeps every link working
- **404 page** — shows the path that was typed and every link
- **mail.html** — for visitors without a mail app
- **Verified on Mastodon** — the Mastodon links carry `rel="me"`
- **Link preview** — Open Graph and Twitter tags with a 1200×630 image

</details>

<details>
<summary>✳︎ Run locally</summary>

<br>

No build step. Open `index.html`, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

</details>

<details>
<summary>✳︎ Deploy</summary>

<br>

Served with GitHub Pages on a subdomain:

1. **Settings → Pages → Source: GitHub Actions**, once
2. Push to `main`: [`pages.yml`](.github/workflows/pages.yml) copies the site, [`assets/languages.py`](assets/languages.py) adds the Dutch pages (`/`, the English ones go to `/en/`), [`assets/pack.py`](assets/pack.py) turns the scripts and styles of every page into one small file each, and that goes online. The files here stay readable
3. Add a `CNAME` record at the DNS provider: `contact` → `errornoslash.github.io`
4. Keep the `CNAME` file in this repo — it holds the custom domain

</details>

<details>
<summary>✳︎ Customize</summary>

<br>

| to change           | edit                                                                                               |
| ------------------- | -------------------------------------------------------------------------------------------------- |
| the links           | the `.link-row` links in `index.html`, `noscript.html` and `404.html` |
| the mail address    | the links above, and `mail.html`                                                                   |
| a text              | the page (English) and the same line in `assets/words.txt`, with its Dutch version on the line below it. The deploy warns about a text that is missing there |
| the tab title       | the `tabCommands` list at the top of `scripts/home/tabTitle.js`                                         |
| the profile picture | replace `images/pfp-480.webp` and `images/pfp-1020.webp` (the same picture, 480 and 1020 px wide)  |
| the link preview    | the Open Graph tags in the `<head>` of `index.html`, and `images/og-image.png` (1200×630)            |
| colours and lines   | the CSS variables at the top of `styles/style.css`                                                 |

The main colours, the same on every site (`:root` in `styles/style.css`, the light theme under `:root[data-theme="light"]`):

```css
:root {
    --background: #040507;   /* light: #fafafa */
    --foreground: #ececec;   /* light: #0c0d0f */
    --line-color: #8a8a8a;   /* light: #6f6f6f */
}
```

</details>

<details>
<summary>✳︎ Structure</summary>

<br>

```
.
├── index.html          # the link page
├── noscript.html       # shown when JavaScript is turned off
├── 404.html            # shown by GitHub Pages for a missing address
├── mail.html           # for visitors without a mail app
├── CNAME               # custom domain for GitHub Pages
├── favicon.ico         # tab icon (16, 32, 48)
├── assets/             # this README's SVGs (build.py), words.txt with every text in English and Dutch, languages.py and pack.py for the deploy
├── fonts/              # Archivo and Sometype Mono (SIL OFL, licences next to them)
├── images/             # profile picture, icons and the link preview image
├── styles/
│   ├── normalize.css
│   └── style.css       # fonts, colours, layout, transitions
└── scripts/
    ├── shared/                 # on more than one page, most of them the same file on my other sites
    │   ├── helpers.js          # small tools the other scripts share
    │   ├── firstPaint.js       # runs first: https, preloader or transition, saved theme
    │   ├── pageFlip.js         # the squares that slide over the page
    │   ├── pageTransition.js   # covers the page, opens the next one and uncovers it
    │   ├── pageCover.js        # the cover over a page and how it moves (shared)
    │   ├── loading.js          # how a preloader counts and waits for the page (shared)
    │   ├── preloader.js        # the tiles
    │   ├── driftTitle.js       # the title made of squares
    │   ├── cursor.js           # custom cursor
    │   ├── radialReveal.js     # the circle in the buttons
    │   ├── directionHover.js   # the link rows and the rolling text links
    │   ├── arrowReveal.js      # the badge that grows over the go buttons
    │   ├── glProgram.js        # builds a webgl program from two shaders
    │   ├── pixelDistortion.js  # the liquid portrait
    │   ├── signature.js        # the signature in the footer
    │   ├── theme.js            # the light / dark toggle and its question
    │   ├── themeReveal.js      # the circle of new colours
    │   ├── card.js             # the small cards
    │   ├── growing.js          # a box that grows out of its button
    │   ├── lenis.min.js        # smooth scrolling, by Lenis (MIT, shared)
    │   ├── smoothScroll.js     # its settings (shared)
    │   ├── copy.js             # copy buttons
    │   ├── mailHint.js         # offers mail.html when a mail link opens nothing
    │   ├── getYear.js          # footer year
    │   └── notFound.js         # shows the missing address on 404.html
    ├── home/                   # only the link page
    │   ├── ledTicker.js        # the led board with scrolling text
    │   ├── localTime.js        # my local time and how far it is from yours
    │   ├── tabTitle.js         # typing and deleting text in the browser tab
    │   └── qrCode.js           # the button that turns into a qr code of this page (shared with the mc site)
    └── copies/                 # the portrait as text, only for opening from a folder
```

</details>

<details>
<summary>✳︎ Credits</summary>

<br>

Icons are from [Phosphor Icons](https://phosphoricons.com). Fonts: [Archivo](https://github.com/Omnibus-Type/Archivo) and [Sometype Mono](https://github.com/googlefonts/sometype-mono), both SIL Open Font License 1.1 (licences in `fonts/`). The preloader tiles, the page transition, the button hovers, the title, the led ticker, the liquid portrait (originally DistortedPixels by akella, MIT) and the signature are plain JavaScript versions of components by Originkit. The letters of the signature are from Mrs Saint Delafield (Sudtipos, SIL OFL 1.1), the original is based on Signature from Componentry by Harsh Jadhav (MIT).

</details>

<details>
<summary>✳︎ How this README works</summary>

<br>

No widgets, no third-party cards. Like the [mc-site](https://github.com/ErrorNoSlash/mc-site) and [docs](https://github.com/ErrorNoSlash/docs) READMEs, the banner and the terminal are hand-written SVGs, animated with SMIL and a little CSS, in a dark and a light version that follow your system theme, and a narrow version for phones. The fonts of the previous design (Outfit and Space Mono) are embedded in each one, only the letters they need.

| piece | what moves |
| --- | --- |
| **banner** | the DS blocks pop in and flicker, the prompt types small commands, the title glitches, the marquee scrolls over graph paper |
| **terminal** | types five commands and prints their output, then starts over |
| **the rest** | the motd, the cards, `how-it-works.md`, `links.txt` and the buttons rise in once, the cursors blink |

They're generated by [`assets/build.py`](assets/build.py) (Python 3 and `fonttools`), the same file as in the docs repo: only its `SITE` block at the top is this README's. Change the words there and run `python3 assets/build.py`.

Fonts: [Outfit](https://github.com/Outfitio/Outfit-Fonts) and [Space Mono](https://github.com/googlefonts/spacemono), both SIL Open Font License 1.1 (licences in `assets/src/`).

</details>

---

<p align="center">
  <a href="https://contact.errornoslash.be"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/footer-copy-dark.svg"><img src="assets/footer-copy-light.svg" alt="©Dias Stas" height="44"></picture></a>
  <a href="https://hello.errornoslash.be"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/footer-website-dark.svg"><img src="assets/footer-website-light.svg" alt="website" height="44"></picture></a>
  <a href="https://blog.errornoslash.be"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/footer-blog-dark.svg"><img src="assets/footer-blog-light.svg" alt="blog" height="44"></picture></a>
  <a href="https://contact.errornoslash.be"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/footer-contact-dark.svg"><img src="assets/footer-contact-light.svg" alt="contact" height="44"></picture></a>
  <a href="https://gitlab.com/ErrorN0Slash"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/footer-gitlab-dark.svg"><img src="assets/footer-gitlab-light.svg" alt="gitlab" height="44"></picture></a>
  <a href="https://mastodon.social/@slashy" rel="me"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/footer-mastodon-dark.svg"><img src="assets/footer-mastodon-light.svg" alt="mastodon" height="44"></picture></a>
</p>
