# Armature home page

Static pages, no build step and no server code:

- `index.html`: the home page, laid out as a case file with exhibits (its own styles are inline; no script).
- The demo request form at the foot of the home page (`#contact`) posts to `https://app.armaturelegal.com/demo-request`,
  which emails sales@ through Postmark (`jury_instructions/ipi_app/demo_request.py` in legal-suite) and then sends the
  person to `demo/sent/`. That's why the home page's `form-action` allows `app.armaturelegal.com`.
- `terms/`, `privacy/`, `government/`, `notices/`: the legal pages. Don't edit them here: they are made by
  `site/legal/build.mjs` in `Armature-Legal/legal-suite` and copied over.
- `site.css`: fonts, colours, the skip link and the footer, shared by every page.
- `fonts/`: Geist, Geist Mono and Newsreader (SIL Open Font License) and TeX Gyre Schola (GUST Font License, the
  home page's type), served from the site itself, so a visit makes no requests to anyone else.
- `images/`: screenshots of the apps (WebP, full size and 760 wide), taken from the wiki's screenshots with every
  name, judge and courtroom made up; the founder's photo (JPEG with a WebP copy); and `og.png`, the picture shown
  when the page is shared.
- `demo/sent/`: where the demo form lands once the request is sent (not in the sitemap).
- `404.html`, `robots.txt`, `sitemap.xml`, `favicon.svg`, `apple-touch-icon.png`.

GitHub Pages can't send security headers, so the pages carry a Content-Security-Policy `<meta>` tag: scripts,
styles, fonts and images come only from this site, and forms post only to this site or the demo form's address. Keep scripts in files (no inline `<script>`).

## Where it lives

The live site is **https://www.armaturelegal.com**, published free by GitHub Pages from the public repo
`Armature-Legal/armature-site`. That repo holds a copy of the `site` folder of the private `Armature-Legal/legal-suite`; the app code stays private.
Settings → Pages → Custom domain (`www.armaturelegal.com`) writes the `CNAME` file that tells GitHub Pages the domain; `.nojekyll` makes it serve the files exactly as they are.

## DNS at GoDaddy (My Products → armaturelegal.com → DNS)

Delete any existing `A` record for `@` (the GoDaddy "Parked" one) and any `CNAME` for `www`, then add:

| Type | Name | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | armature-legal.github.io |

`armaturelegal.com` then forwards to `www.armaturelegal.com`. After the DNS has taken effect (minutes to a few
hours), tick **Enforce HTTPS** in the armature-site repo under Settings → Pages.

To preview locally, serve the folder (`python -m http.server`) and open http://localhost:8000. The pages use
site-root paths (`/site.css`), so opening the file directly won't load them.
