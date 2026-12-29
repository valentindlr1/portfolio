# Valentín Herrera De la Rúa, portfolio

**[valentinherrera.vercel.app](https://valentinherrera.vercel.app/)**

My personal site: a single page in English and Spanish, with case studies of the two products I work on, [ArbiTrack](https://arbitrack.com.ar) and [Muebles del Estero](https://mueblesdelestero.com.ar).

![Home page of the portfolio](./docs/preview.png)

Both products record money and orders, so the design borrows from an accounting ledger: green paper, a red margin line and short notes in the margin.

## Built with

React, Vite and Tailwind CSS. No backend and no UI library.

## Some decisions

- **A demo with the real rule.** The Muebles del Estero case lets you try how its chat decides whether to email someone about a new message. It follows the same logic as the store, in [`src/lib/shouldNotify.js`](./src/lib/shouldNotify.js).
- **Two languages, one file.** All the text lives in [`src/content.js`](./src/content.js). The site follows the browser's language, remembers the visitor's choice, and accepts `?lang=en` or `?lang=es` in the link.
- **My time, compared to yours.** The contact section shows what time it is in Argentina and how many hours apart we are.
- **Accessible by default.** It works with a keyboard, announces the demo's result to screen readers and respects the reduced motion setting.

## Run it locally

You need Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

`npm run build` creates the production site in `dist/`.

## Contact

[Email](mailto:valeherreradelarua@gmail.com) | [LinkedIn](https://www.linkedin.com/in/valentinhr/)
