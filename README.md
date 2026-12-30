# Global Landers LLC — Website

A complete, multi-page, production-ready website. Pure HTML, CSS and JavaScript — no build step, no framework, no npm install. Upload the folder to any host and it works.

---

## 1. What's in here

| File | Page |
|---|---|
| `index.html` | Home |
| `about.html` | About us |
| `services.html` | All six services, each with its own anchor link |
| `packages.html` | Pricing, comparison table, pricing FAQ |
| `portfolio.html` | All 62 projects, filterable by industry |
| `blog.html` | Blog index |
| `blog/` | Six full SEO articles |
| `contact.html` | Contact page with working form + map |
| `privacy.html` / `terms.html` | Legal pages |
| `404.html` | Not-found page |
| `sitemap.xml` | 15 URLs, ready to submit to Google |
| `robots.txt` | Search engine instructions |
| `site.webmanifest` | Icons and theme for mobile home-screen saves |
| `.htaccess` | Apache: compression, caching, security headers, 404 |
| `assets/css/style.css` | The entire design system — one file |
| `assets/js/main.js` | Nav, animations, FAQ, portfolio filter, form |
| `assets/img/` | 26 optimized images + logo + favicons |

---

## 2. Putting it live

**Any standard web host (Hostinger, Bluehost, GoDaddy, Namecheap, SiteGround…)**

1. Log into your hosting control panel → File Manager.
2. Open the `public_html` folder.
3. Upload **everything inside** the `global-landers-website` folder — not the folder itself.
4. Visit your domain. Done.

**Free options if you want to test first**

- **Netlify** — go to [app.netlify.com/drop](https://app.netlify.com/drop) and drag the folder onto the page. Live in about ten seconds, with free HTTPS.
- **GitHub Pages** — same setup as your portfolio sites. Create a repo, upload the files, enable Pages in Settings.
- **Cloudflare Pages** — free, fast, free HTTPS.

**After it's live, do these four things**

1. Turn on your SSL certificate (free on every host now), then uncomment the HTTPS block at the bottom of `.htaccess`.
2. Add the site to [Google Search Console](https://search.google.com/search-console) and submit `sitemap.xml`.
3. Add it to [Bing Webmaster Tools](https://www.bing.com/webmasters) too — it also feeds some AI search results.
4. Update your Google Business Profile website link to the new URL.

---

## 3. Making the contact form work — important

The form is wired up and ready. It uses **FormSubmit**, which is free and needs no account.

**Activation (one time only):**

1. Put the site live first — FormSubmit won't activate from a file on your computer.
2. Go to your contact page and **submit the form once yourself**.
3. FormSubmit emails `contactglanders@gmail.com` with a confirmation link.
4. **Click that link.** That's it — every message from then on arrives in your inbox automatically.

**If a message ever fails to send,** the form doesn't just die. It opens the visitor's email app with their message already filled in, and shows your phone number. Nobody hits a dead end.

### Want to use something else instead?

Open `assets/js/main.js`. The very first setting is:

```js
var FORM_ENDPOINT = 'https://formsubmit.co/ajax/contactglanders@gmail.com';
```

Replace that one line with any of these:

| Service | What to paste | Why |
|---|---|---|
| **Web3Forms** | `https://api.web3forms.com/submit` | Free, 250/month, cleaner dashboard. Needs a free access key added as a hidden field. |
| **Formspree** | `https://formspree.io/f/YOUR_ID` | Free tier, spam filtering, exports to CSV. |
| **Your own PHP** | `contact.php` | Full control if your host supports PHP. |

> Change the email in that line if you ever move away from the Gmail address — it's also used for the fallback.

---

## 4. Editing content

Everything is plain HTML — open any file in Notepad, VS Code or your host's file editor.

**To change a price:** open `packages.html`, search for `$1,000`, change it. Then do the same in `index.html` (the homepage pricing section) and the schema block at the top of `packages.html`.

**To add a portfolio project:** open `portfolio.html`, copy any block starting with `<a class="pf-card`, paste it, and change the name, the niche, the icon and the link. Icons come from [Font Awesome](https://fontawesome.com/search?o=r&m=free) — just swap the class name.

**To add a blog post:** copy any file in `blog/`, rename it, replace the article text between `<article class="article">` and `</article>`, then add a card to `blog.html` and a line to `sitemap.xml`.

**To change colours:** open `assets/css/style.css`. Everything is at the top under `:root`. Change `--blue-700` and the whole site follows.

---

## 5. What's already handled for SEO

- Unique title, meta description and canonical URL on every page
- Open Graph + Twitter Card tags, so links preview properly when shared
- Schema.org structured data: `ProfessionalService`, `Service`, `Product` (with prices), `BlogPosting`, `FAQPage`, `BreadcrumbList`
- One `<h1>` per page, clean heading hierarchy underneath
- Alt text on every single image
- `sitemap.xml` and `robots.txt`
- Mobile-first responsive layout
- Images compressed (16 MB of source images → 2.7 MB), lazy-loaded below the fold
- `prefers-reduced-motion` respected, skip-to-content link, ARIA labels on icon buttons

---

## 6. Things only you can finish

A few items need your input — none of them block launch:

1. **Clutch and Trustpilot** — both are linked in the footer and on the contact page. Make sure both profiles have reviews on them before sending traffic there.
2. **The LinkedIn link** points to your Company Page (`/company/global-landers-llc/`) — good. If that page is thin, fill it out; it's linked from every page now.
3. **Email address** — `contactglanders@gmail.com` works, but `hello@globallanders.com` would look more established and helps with deliverability. If you set one up, search and replace across all files.
4. **Google Analytics** — not installed, deliberately. If you want it, paste the tag before `</head>` in each page and add a line to `privacy.html`.
5. **Real client photos** — the imagery is from your `web imag` folder. If you ever get permission to show real client work or faces, those always outperform stock.

---

## 7. Credits

- Fonts: Inter + Sora (Google Fonts)
- Icons: Font Awesome 6.5.2 Free
- Imagery: from your own `web imag` folder, resized and compressed
- Logo: your own `Logo without background PNG.png`, trimmed and exported at several sizes

---

**Built for Global Landers LLC — Florida, USA**
globallanders.com · contactglanders@gmail.com · +1 786-741-1714
