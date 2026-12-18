# Armature home page

Static pages, no build step and no server code:

- `index.html`: the home page (its own styles are inline).
- `terms/`, `privacy/`, `government/`, `notices/`: the legal pages. Don't edit them here: they are made by
  `site/legal/build.mjs` in `Armature-Legal/legal-suite` and copied over.
- `site.css`: fonts, colours and the footer, shared by every page. `site.js`: the home page's menus, module tour and
  animations.
- `fonts/`: Geist, Geist Mono and Newsreader (SIL Open Font License), served from the site itself, so a visit makes
  no requests to anyone else. `images/`: photos (JPEG with a WebP copy), and `og.png`, the picture shown when the
  page is shared.
- `404.html`, `robots.txt`, `sitemap.xml`, `favicon.svg`, `apple-touch-icon.png`.

GitHub Pages can't send security headers, so the pages carry a Content-Security-Policy `<meta>` tag: scripts,
styles, fonts and images come only from this site. Keep scripts in files (no inline `<script>`).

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
