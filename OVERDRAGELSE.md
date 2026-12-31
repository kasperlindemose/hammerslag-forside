> **Forældet fra 28. dec. 2026.** Det nyeste er mappen `bydr/` (Bydr, filtuniverset). Læs START HER i `CLAUDE.md` og `docs/plan-bydr.md` i projektet `kasperlindemose/Hammerslag`. Teksten herunder handler om den gamle sort/orange forside.

# Overdragelse – Hammerslag-forsiden (opdateret 27. dec. 2026)

## Om Kasper og hvordan man arbejder med ham
- Kasper (22) bygger **Hammerslag**: en dansk markedsplads med live-auktioner (sælgere viser varer på video, købere byder, uret tæller ned).
- Er ikke programmør. **Svar altid på dansk, i almindeligt sprog uden fagord.**
- Bliver meget frustreret over fejl, omgøren og "det er klar" når det ikke er. **Tjek altid på det rigtige link (computer + iPhone 390 px) før du siger, noget er færdigt.**
- Alt skal se godt ud på **mobil**.
- Vis billeder/skærmbilleder, før han siger ja til noget.
- Send kun links/designs, du selv har set.
- Brug hans farver: **sort (#111) og orange (#ff5a1f)**.
- Ingen AI-agtigt design (ingen orange glød, ingen punktum efter overskrifter, konkrete tekster).
- Hans ven **Noah** er designekspert, og Kasper vil imponere ham. Noahs tidligere råd: intet orange skær, centreret/rolig top med luft, levende bund, ikke flow/animation på hvert afsnit, maskotten kun nogle steder, ikke for "AI".
- Kopiér aldrig andre produkter 1:1. Brug kun opbygning som inspiration.

## Projektet
- GitHub: `kasperlindemose/hammerslag-forside`
- **Live forside:** https://kasperlindemose.github.io/hammerslag-forside/ (GitHub Pages fra `main`)
- Gren `forslag-toppen`: `ny-top.html` = kildefilen (med filhenvisninger). **Ret her.**
- Gren `main`: `index.html` = kopi af kildefilen (det er den live side). `ny-top.html` på main = samlet download-version (billeder/video indlejret, ca. 20 MB).
- Udgivelse: ret `ny-top.html` på `forslag-toppen` → commit/push → kopiér den til `index.html` på `main` → commit/push → vent til linket viser ændringen → tjek med Playwright (1440 px og iPhone 13).
- Andre filer på main: `indlogget.html` (skitse af indlogget side, hvid, Twitch/Kick/Whatnot-inspireret), `skitser.html` (forside-skitser #v1–#v48), `gammel-forside.html`, `NOTER.md`, `prod/` (gratis Pexels-produktbilleder), `maskot/` (maskot-videoer + sælgervideoer show2/4/5/6, saelger).

## Sådan ser forsiden ud nu
1. **Toppen:** sort. Til venstre "Byd. Vind. **Live.**" (Live. i orange), tekst, knapperne "Kom i gang" og "Se hvordan det virker" og kategorier. Til højre en **lige iPhone** (samme stil som den gamle forside / Credit Genie) med **tydelig sølv-metalkant** og sideknapper. Inde i skærmen kører **sælgervideoer i 3,5 sek. hver**, og så glider de op til den næste (som når man scroller). Sælgernavn, vare, pris, nedtælling og byd-knap skifter med. Intet fingertryk. Ingen maskot, pose eller ekstra skærme.
2. **Sådan foregår det:** 4 trin på række, uden maskot og uden scroll-lås.
3. **Tryg handel:** 4 kort.
4. **Kom i gang:** tekst + knap, uden maskot.
5. **Bund:** tekst + kolonner (Hammerslag, Hjælp, Følg os).
- På iPhone åbnes siden fra Messenger med en bjælke "Åbn i Safari"; Android hopper selv til Chrome.

## Vigtige tekniske noter
- Klassenavnet `.go` bruges af en gammel knap. Brug det **aldrig** til andet (det fik videoen til at krympe; derfor hedder scroll-klassen `wgo`).
- Telefonens CSS-klasser starter med `g` (`.gph`, `.gsc`, `.ghost`, `.glo`, `.gbtn`), feedet hedder `#wFeed`.
- Maskot-videoer har gennemsigtig baggrund (webm); Safari får mp4/stillbillede.

## Åbent / næste skridt
- Knapperne ("Kom i gang", "Opret gratis konto", links i bunden) fører ikke nogen steder hen endnu.
- Tal som "1.284 ser med" og vinder-navne er eksempler og skal skiftes til rigtige tal.
- Den mørke live-side (inde i et show) er ikke bygget endnu. Råd fra research: stor video, nedtælling og bud i fokus, chat diskret, ingen bud ved et uheld.
- Den indloggede side (`indlogget.html`) er en skitse. Forslag: "Husk mig"-besked når et show starter, og en række "Dine bud".

## Forretning (snakket om)
- Streaming: anbefalet **Cloudflare Stream** (1 $ pr. 1.000 seerminutter, opbevaring 5 $ pr. 1.000 min, encoding gratis). Auktioner kræver hurtig **WebRTC** (under 1 sek. forsinkelse). Gæt på de første 3 måneder: ca. 1.000–1.500 kr. hvis optagelser slettes.
- Betaling: Stripe (Connect), pengene holdes til køberen har fået varen.
- Jurist-emner: markedsplads vs. part i handlen, auktionsloven, fortrydelsesret (privat vs. firma-sælger), DSA, DAC7-indberetning og moms, Stripe/Finanstilsynet, **Pokémon "breaks"/mystery boxes kan være spil efter spilleloven**, GDPR for video, Koda-musik, falske bud, markedsføringsloven, vilkår, aldersgrænse, ApS og varemærke.
- Tryg Forsikring: ingen fast pris for partnerskab; tag kontakt, når der er tal at vise.

## Bydr: billeder Kasper er glad for
- **`bydr/img/scene.webp`** (maskotten på scenen med lyskæder, ringlys og kamera). Kasper: "husk det her billede det er rigtig godt." Brugt på forsiden og efter login (stor skærm øverst på Hjem, kanalbanner, Sælg). Behold det som hovedbillede.
- **Fast regel fra Kasper: "Du skal slet ikke ændre på forsiden."** Rør aldrig `bydr/index.html` eller `bydr/forside/`. Alt arbejde efter login ligger i `bydr/log-ind.html` og `bydr/app/`.
- **Forsiden er nu Noahs første udkast** (Claude-artifact "Bydr forside udkast"). Kasper: "den skal vi beholde". Den forrige forside ligger som `bydr/forside-gammel.html`. Eneste ændringer i udkastet: titlen, og "Log ind"/"Opret profil" peger på `log-ind.html#login`.

## Oprydning 31. dec. 2026
- Kasper bad om at slette alt andet end forsiden og den indloggede side. Tilbage er kun `bydr/` (index.html, log-ind.html, kom-ind.html, app/, forside/, img/), `404.html` og denne fil. Rod-`index.html` sender videre til `bydr/`.
- Alt slettet (gamle Hammerslag-sider, skitser, skærmbilleder, maskot-videoer, `bydr/forside-gammel.html`) kan hentes fra git-historikken.
