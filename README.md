# Hangnwen — Industrial Automation & Electrical Components Site

中文操作说明见 [`操作说明书.md`](./操作说明书.md)（上线、后台编辑、上架商品、常见问题）。

Static, SEO-focused bilingual (English / Spanish) marketing site for an industrial automation distributor. Built with Astro, deployed to GitHub Pages at **https://hangnwen.com**. Content is editable through **Pages CMS**.

> Scope: industrial automation and electrical components only. CNC blades, cutting tools, injection molding machines and other non-industrial-control categories are intentionally excluded.

## 1. Quick start

```bash
npm install
npm run images     # generate placeholder WebP/PNG/SVG artwork (safe to re-run)
npm run dev        # local dev at http://localhost:4321
npm run build      # static output in dist/
npm run preview    # preview the production build
```

Requirements: Node.js 22+ (Node 24 tested), npm 10+.

Routes work with or without a trailing slash in dev (e.g. `/brands` and `/brands/` both load); canonical URLs and the sitemap always use the trailing-slash form.

## 2. Project structure

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages build + deploy
├── .pages.yml                     # Pages CMS field configuration
├── astro.config.mjs               # site URL, i18n, sitemap
├── tsconfig.json
├── package.json
├── public/
│   ├── CNAME                      # hangnwen.com
│   ├── robots.txt                 # points to sitemap-index.xml
│   ├── favicon.svg
│   └── images/                    # placeholder artwork (replace in place)
│       ├── hero-industrial-*.webp
│       ├── office-shenzhen-*.webp
│       ├── og-default.webp
│       ├── wechat-qr.png
│       ├── alibaba-logo.png
│       ├── category-<slug>-*.webp
│       ├── product-<slug>-*.webp
│       ├── brands/<slug>.svg
│       └── logo.svg
├── scripts/generate-images.mjs    # regenerates placeholder artwork
├── content/
│   ├── settings/site.json         # global settings, contacts, integrations
│   ├── brands/*.json              # 16 brands
│   ├── categories/*.json          # 18 product categories
│   ├── products/*.json            # individual products (listings + detail pages)
│   └── pages/{home,about,contact,legal}.json
└── src/
    ├── data/{content.ts,types.ts}
    ├── i18n/utils.ts
    ├── styles/global.css
    ├── components/
    │   ├── BaseLayout.astro       # GTM, Brevo, analytics events, header/footer
    │   ├── SEOHead.astro          # title/description/canonical/hreflang/OG/Twitter/JSON-LD
    │   ├── Header.astro           # nav + EN|ES switch + mobile drawer
    │   ├── Footer.astro           # 4 columns + payment bar
    │   ├── Breadcrumb.astro       # visual breadcrumb + BreadcrumbList JSON-LD
    │   ├── ProductCard.astro       # category cards
    │   ├── ProductItemCard.astro   # individual product cards
    │   ├── BrandCard.astro
    │   ├── TrustSection.astro     # video call / office visit / Trade Assurance
    │   ├── FloatingContact.astro
    │   ├── InquiryForm.astro
    │   ├── Picture.astro          # <picture> + WebP srcset
    │   └── Icon.astro             # inline SVG icon set
    ├── views/                     # shared page templates
    └── pages/                     # routes (en at /, es at /es/)
        ├── index.astro
        ├── brands/, products/, products/[category].astro,
        ├── products/[category]/[product].astro
        ├── about.astro, contact.astro, privacy.astro, terms.astro, 404.astro
        └── es/ ...                # Spanish mirror of every route
```

## 3. Routes

| English | Spanish |
| --- | --- |
| `/` | `/es/` |
| `/brands/` | `/es/brands/` |
| `/products/` | `/es/products/` |
| `/products/<category>/` | `/es/products/<category>/` |
| `/products/<category>/<product>/` | `/es/products/<category>/<product>/` |
| `/about/` | `/es/about/` |
| `/contact/` | `/es/contact/` |
| `/privacy/` | `/es/privacy/` |
| `/terms/` | `/es/terms/` |
| `/404.html` | `/es/404/` |

Switching language keeps you on the same page: each page emits `hreflang="en"`, `hreflang="es"` and `x-default` links, and the EN|ES control maps the current path.

## 4. Replace-before-launch checklist

| Item | Current value | Where to change |
| --- | --- | --- |
| **WeChat ID** | `YOUR_WECHAT_ID` | `content/settings/site.json` → `wechatId` |
| **Alibaba store URL** | `https://YOUR_ALIBABA_STORE_URL/` | `content/settings/site.json` → `alibabaStoreUrl` |
| **Inquiry form endpoint** | `YOUR_FORM_ENDPOINT` (demo mode: shows success but does not send) | `content/settings/site.json` → `formEndpoint` |
| **WeChat QR image** | placeholder pattern | replace `public/images/wechat-qr.png` |
| **Alibaba logo** | text placeholder | replace `public/images/alibaba-logo.png` |
| **Company logo** | text placeholder | replace `public/images/logo.svg` (+ `favicon.svg`) |
| **Hero / category / office / product images** | generated placeholders | replace files in `public/images/` (same names) |
| **10 sample products** | realistic demo listings with placeholder photos | edit or delete files in `content/products/` via Pages CMS |
| **GTM ID** | `GTM-M9GM3R54` (carried over from the old site) | `content/settings/site.json` → `gtmId` |
| **Brevo Conversations key** | `670cd442f718268d2509c87b` (from the old site) | `content/settings/site.json` → `brevoClientKey` |
| **Phone / email / address** | `+86 17707252369` / `Info@hangnwen.com` / Shenzhen address (from the old site) | `content/settings/site.json` |
| **Office map** | OpenStreetMap iframe centred on Longgang, Shenzhen | `content/pages/home.json` → `trust.officeMap` |
| **Legal copy** | generic but complete text | `content/pages/legal.json` |

The site deliberately keeps the real contact details, GTM and Brevo IDs found in the old website. Verify each one before going live.

### Form endpoint

Set `formEndpoint` to a Brevo form action URL or a Formspree endpoint, e.g.:

```json
"formEndpoint": "https://formspree.io/f/YOUR_FORM_ID"
```

The form posts `FormData` (`name`, `email`, `company`, `country`, `interest`, `message`, `privacy`) with `Accept: application/json`, shows a success/error message, and fires a `generate_lead` dataLayer event. If the endpoint still contains `YOUR_`, the form runs in demo mode.

## 5. Third-party integrations

- **Google Tag Manager**: injected once in `BaseLayout.astro` `<head>`; `<noscript>` iframe at the start of `<body>`. Events pushed through `window.pushEvent(...)`: `whatsapp_click`, `quote_click`, `brand_click`, `category_click`, `product_click`, `language_switch`, `office_visit_click`, `alibaba_click`, `social_click`, `generate_lead`, `form_submit_success`. Configure matching triggers in GTM.
- **Brevo Conversations**: loaded once from `conversations-widget.brevo.com` with `brevoClientKey`. Set the key to a value starting with `BREVO` to disable loading.
- **OpenStreetMap iframe** is used instead of Google Maps for faster loading in all regions.

## 6. Editing content with Pages CMS

1. Go to <https://app.pagescms.org> and sign in with **GitHub**.
2. Add this repository; Pages CMS reads `.pages.yml` automatically.
3. Edit **Site Settings**, **Brands**, **Product Categories**, **Products**, **Home / About / Contact / Legal** in the sidebar. Every field has a Chinese + English label.
4. Uploaded media is stored in `public/images/` and referenced as `/images/...`.
5. Saving creates a commit; the GitHub Actions workflow rebuilds and deploys automatically.

### How to list a new product

1. In Pages CMS open **Products / 商品** → **New entry**.
2. Fill in: `slug` (lowercase + hyphens, becomes the page URL), `model` (part number), bilingual names and summaries, `brand` slug, `category` slug, specs, MOQ and lead time.
3. For the image, either upload a real photo through the media field, or keep the suggested `/images/product-<slug>` path and run `npm run images` locally once to generate a placeholder.
4. Save. Pages CMS commits `content/products/<slug>.json`; the product detail page (both languages), the category listing and the sitemap are generated automatically.
5. If you want the new item to have its own placeholder image without uploading one, add the slug to your local image script input by running `npm run images` after the content commit is pulled.

Valid `brand` slugs: `siemens`, `abb`, `schneider-electric`, `chint`, `omron`, `mitsubishi-electric`, `delta`, `fatek`, `ls-electric`, `fuji-electric`, `panasonic`, `yaskawa`, `danfoss`, `sick`, `phoenix-contact`, `weg`. Valid `category` slugs are the 18 category filenames in `content/categories/` (e.g. `plc`, `inverters`, `sensors`). Both must already exist or the item will not appear.

`categories[].brands` also uses **slugs**. When adding a category, use an existing icon name from `src/components/Icon.astro`. To add a new icon, add its SVG path there first. Product pages link to the quote form with hidden `product` and selected `interest` fields, so the model number travels with every inquiry.

## 7. DNS and GitHub Pages setup

In your DNS provider (for `hangnwen.com`):

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `<github用户名>.github.io` |

Then in the GitHub repository:

1. **Settings → Pages → Build and deployment**: Source = **GitHub Actions**.
2. **Settings → Pages → Custom domain**: enter `hangnwen.com`, save, then tick **Enforce HTTPS**.
3. Push to `main`; `deploy.yml` builds and publishes. The `public/CNAME` file keeps the custom domain attached on every deploy.

## 8. Deployment in three steps

1. **Prepare**: replace everything in the checklist above, commit, and confirm `npm run build` succeeds locally.
2. **Configure**: set the four A records and the `www` CNAME, add the custom domain in GitHub Pages, enable Enforce HTTPS, and (optionally) add `pagescms[bot]` via the Pages CMS GitHub App.
3. **Publish**: push to `main` (or run the workflow manually); verify `https://hangnwen.com`, `/es/`, `/products/`, the sitemap and a test inquiry.

## 9. SEO implementation notes

- Unique titles ≤ 60 characters and descriptions ≤ 155 characters per page/language, written natively in EN and ES.
- Canonical + `hreflang` en/es/x-default on every page; `sitemap-index.xml` generated by `@astrojs/sitemap` with hreflang alternates; `robots.txt` points to the sitemap.
- JSON-LD: Organization, WebSite with SearchAction, BreadcrumbList on inner pages, FAQPage on the home page, Product + ItemList on category pages, ItemList on brands/products overview, and Product/Offer (sku, brand, image, availability) on product detail pages. Prices are intentionally omitted because quotes are request-based.
- Semantic landmarks, single `h1` per page, descriptive `alt` text, width/height on images, lazy loading except the hero, `<picture>` + WebP `srcset`, visible focus states and a skip link.
- Global event tracking via GTM `dataLayer`; no heavy front-end framework.

## 10. Regenerating placeholders

```bash
npm run images
```

The script uses `sharp` to write small WebP files for the hero, office, 18 categories, every product in `content/products/`, and the OG image, plus PNG placeholders for WeChat/Alibaba and 16 brand SVGs. Replace any generated file with a real asset of the same filename at any time — no code change required.
