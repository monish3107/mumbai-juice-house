# Mumbai Juice House website

Single-page React + Vite + Tailwind + Framer Motion site. No backend.

## Run locally (Windows, macOS, Linux; Node 20.19+ or 22.12+)
    npm install
    npm run dev       # http://localhost:5173
    npm run build     # output in dist/
    npm run preview

## Deploy on Vercel (free tier)
1. Push this folder to a GitHub repository.
2. In Vercel: Add New > Project > import it. Framework preset "Vite"; keep the defaults.
3. After the first deploy, change `og:image` in `index.html` to the full URL (https://your-domain/og.jpg).

Vercel's free Hobby plan is meant for non-commercial use. Check its terms for a business site.

## Edit content
- `src/data/menu.js` - items and prices
- `src/data/site.js` - address, phone, hours, links, highlights, reviews, gallery, map
  (empty hours, reviews, socials and map stay hidden)
- `index.html` - title, description, structured data (repeats the address and phone)

## New photos
Put them in `src/assets/`, add them to `src/data/images.js`, then list them in `gallery` in `site.js`.
The logo and current photos were cut from one storefront photo; replace with originals when available.
