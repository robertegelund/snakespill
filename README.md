# Snake

Et snake-spill i nettleseren, skrevet i TypeScript. Slangen blir lengre og går fortere for hver skatt den spiser.

Prøv det: <https://breaksnake-7f439.web.app/> (**usikkert** om siden fortsatt er oppe)

## Slik spilles det

- Spillet starter med en gang siden lastes, på et brett med 12 x 12 ruter.
- Styr med piltastene eller med knappene Up, Down, Left og Right under brettet.
- Hver skatt gir ett poeng og gjør slangen ett ledd lengre. Farten øker for hvert poeng, opp til en toppfart ved 20 poeng.
- Spillet er over når slangen krasjer i veggen eller i seg selv. Last siden på nytt for å spille igjen.

## Teknologi

- TypeScript, delt etter model/view/controller (`src/model.ts`, `src/view.ts`, `src/controller.ts`)
- SCSS for stil (`src/styles/main.scss`)
- webpack 5 med ts-loader, sass-loader og html-webpack-plugin
- Firebase Hosting (serverer mappen `public/`)

## Kom i gang

```bash
npm install
npm run dev     # webpack-dev-server på http://localhost:3000
npm run build   # bygger til public/
```

Publisering til Firebase gjøres med Firebase CLI (`firebase deploy`). Prosjekt-ID står i `.firebaserc`. Det finnes ikke noe npm-skript for det.

Det ferdige bygget ligger i `public/` og er sjekket inn i repoet, fordi det er den mappen Firebase publiserer.

## Kjente begrensninger

- Det finnes ingen knapp for å starte på nytt etter game over.
- Det er ingen styring med sveip på mobil, bare knappene.
- Byggverktøyene er fra 2022 og har kjente sårbarheter ifølge `npm audit`. De gjelder utviklingsverktøyene, ikke spillet som kjører i nettleseren.
