# yigitcangirgin.github.io

Personal portfolio and CV site of Yiğit Can Girgin, Python backend developer.
Live at https://yigitcangirgin.github.io

Plain HTML, CSS and vanilla JavaScript: no build step, no frameworks.
Includes a light/dark theme toggle and an English/Turkish language toggle
(Turkish strings live in `assets/js/main.js`).

## Run locally

```sh
python -m http.server 8000
```

Then open http://localhost:8000.

## Structure

- `index.html` – the whole page
- `assets/css/style.css` – styles and theme tokens
- `assets/js/main.js` – theme, language and mobile menu
- `assets/img/` – optimised images
- `404.html`, `favicon.svg`, `robots.txt`, `sitemap.xml`, `.nojekyll`
