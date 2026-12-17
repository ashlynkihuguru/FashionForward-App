# FashionForward

A 2D virtual dress-up and styling web app for INST 630 (Fall 2026). Dress an avatar in 20 real
pieces from real retailers, see brand, price and a link to each store, watch the outfit total
update, and save looks to a lookbook.

Live site: https://ashlynkihuguru.github.io/FashionForward-App/

## Pages

- `index.html`: cover page
- `studio.html`: styling studio (dress the avatar, pick a skin tone, save a look)
- `lookbook.html`: every saved look with its total price

## How to run

1. Open the project folder in VS Code.
2. Right-click `index.html` and choose **Open with Live Server** (or use GitHub Pages).
3. Do not double-click the file. The page loads `data/products.json` with `fetch`, which needs a server.

## Folder structure

- `css/style.css`: all styles
- `js/data.js`: model (products, skin tones, saved looks in localStorage)
- `js/garments.js` and `js/avatar.js`: view (SVG garments and the layered avatar)
- `js/app.js`: controller (Studio and Lookbook events, loading the data)
- `data/products.json`: the 20 products with brand, price and store URL

## Notes

- Prices were checked in December 2026 and may change. Some items may be sold out.
- Code is formatted with Prettier (`.prettierrc`).
- Credits: Google Fonts (Playfair Display, DM Sans, Caveat); product names, brands and links
  belong to their retailers. AI use is described in the project report.
