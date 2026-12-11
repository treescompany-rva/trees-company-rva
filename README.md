# Trees Company RVA website

Static website for [treescompanyrva.com](https://treescompanyrva.com), hosted on GitHub Pages.
Every page is a plain HTML file in its own folder, so each page has a clean address
(for example `/services/tree-removal/`) that search engines can read directly.

## What's where

| Path | What it is |
|---|---|
| `index.html` | Homepage |
| `services/…`, `food-forests/`, `portfolio/`, `journal/`, `about/`, `why/…`, `quote/` | One folder per page |
| `projects/sample-project/`, `journal/richmond-almanac/sample-edition/` | Templates: copy the folder to add a new project or Almanac edition |
| `assets/site.css`, `assets/site.js` | Shared styles and scripts for every page |
| `assets/site-config.js` | **Settings to fill in** (form addresses, phone, email) |
| `img/` | Photos, logo and the homepage video |
| `docs/` | Put `certificate-of-insurance.pdf` here |
| `404.html`, `sitemap.xml`, `robots.txt`, `CNAME` | Hosting and search files |

## Before launch

1. **Quote form and job applications.** Create a free form at [formspree.io](https://formspree.io) that emails hello@treescompanyrva.com, then paste its URL into `formEndpoint` in `assets/site-config.js`. Until then, the forms ask people to call or email.
2. **Richmond Almanac signup.** Paste the signup form URL from your email tool (Mailchimp, Buttondown, Kit…) into `newsletterEndpoint`.
3. **Live Google reviews.** Create a Google Reviews widget (Elfsight, EmbedSocial, Trustindex…), using the Google Place ID `ChIJ9750eS9nh4kRDzHPxK-ine8`. Then paste its embed code into the testimonials section of `index.html`.
4. **Certificate of insurance.** Add the current PDF as `docs/certificate-of-insurance.pdf`, and replace it when the policy renews.
5. **Placeholders.** Search the site for `[` to find every bracketed spot that still needs real details (team roles, discount amounts, project titles…).

## Turning on GitHub Pages

1. In the repository: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, then choose branch `main` and folder `/ (root)`.
2. Under **Custom domain**, enter `treescompanyrva.com` (the `CNAME` file already says this). Tick **Enforce HTTPS** once it's available.

## Pointing the domain at GitHub

At your domain registrar's DNS settings:

- For `treescompanyrva.com`, add four **A** records pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`.
- For `www`, add a **CNAME** record pointing to `<your-github-username>.github.io`.

Remove any old A/CNAME records for the same names, for example ones pointing at Lovable. DNS changes can take up to a day to spread.
