# A' Graff, anteprima sito

Landing page single page in Angular 20 per A' Graff (crêpes, graffe e dolci, Sant'Anastasia, Volla, Portici).
È un'anteprima di proposta: i dati segnati "da verificare" nella pagina vanno confermati con il titolare.

## Avvio

```bash
npm install
npm start          # sviluppo su http://localhost:4200
npm run build      # build in dist/agraff/browser (base href ./, va bene anche in una sottocartella)
```

## Pubblicazione

Ogni push su `main` builda e pubblica la pagina su GitHub Pages con la Action in `.github/workflows/deploy.yml`.
In Settings > Pages la sorgente deve essere "GitHub Actions".

## Struttura

- `src/app/app.ts`: componente unico con contenuti (prodotti, sedi, orari) ed effetti GSAP
  (titolo a parole, reveal allo scroll, parallasse, contatore, "pioggia di graffe" al tocco).
- `src/styles.css`: palette del logo (azzurro #3A8FD6 su crema #F0E6D2, accenti rosa e cioccolato).
- `public/`: logo, video dell'hero (`hero.mp4`, `poster.jpg`) e foto scontornate dei dolci.
- `video/`: progetto Remotion che genera il video in loop dell'hero.

Le foto dei dolci sono immagini illustrative generate, da sostituire con foto reali del laboratorio.

## Rigenerare il video

```bash
cd video
npm install
npx remotion render src/index.ts HeroLoop out/hero.mp4 --codec h264 --crf 26 --scale 0.75
npx remotion still src/index.ts HeroLoop out/poster.jpg --frame 0 --scale 0.75 --image-format jpeg
cp out/hero.mp4 out/poster.jpg ../public/
```
