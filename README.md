# yigitcangirgin.github.io

Portfolio of Yiğit Can Girgin, backend developer (Python, C#).
Live at https://yigitcangirgin.github.io

Plain HTML, CSS and vanilla JavaScript: no build step, no frameworks, no third-party requests.
English and Turkish, one dark theme, reduced-motion support.

## Interactive exhibits

Each one mirrors behaviour in the project it links to:

- **StokFatura:** 20 parallel requests against 5 units of stock, with and without the conditional `UPDATE`.
- **KargoTakip:** the shipment state machine, using the transition table from the API.
- **DermaGAN:** how splitting by photo leaks lesions into the test set, and splitting by lesion does not.

## Run locally

```sh
python -m http.server 8000
```

Then open http://localhost:8000.

## Structure

- `index.html`: the page, including all English text
- `assets/js/i18n-tr.js`: Turkish text
- `assets/js/stream.js`: opening animation, with a pause button
- `assets/js/main.js`: language, menu, navigation state
- `assets/js/exhibits.js`: the interactive exhibits
- `assets/css/style.css`: styles, tokens, motion
- `assets/fonts/`: Geist and Geist Mono (SIL Open Font License)
