# Morgenrapport: 2. januar 2027

Natarbejdet sluttede kl. 08:20 UTC. Alt ligger på branchen `nat-bygning` (se punkt 8). `main` er ikke rørt.

## 1. Kort oversigt
- Alle sider efter login er bygget færdig i samme design, undtagen selve livestreamen.
- **Nyt i nat:** Mine køb, Påmindelser, Beskeder, Indstillinger, Tryg handel, Hjælp, Regler, Handelsbetingelser, Privatliv, Cookies, Søg/Gennemse, Kategori, Vare, 404, "Ingen forbindelse" og **Start liveshow (studiet)**.
- **Studiet:** tænd dit rigtige kamera, se hele din varekø, tilføj varer undervejs, vælg tid pr. vare og "Sidste chance", start nedtællingen og gå til næste vare.
- Din kanal har fået "Start show" og små billeder af varerne på hvert show.
- Alt, du skriver (adresse, mail, valg, varer, fulgte kategorier), bliver gemt og er der stadig efter genindlæsning.
- Ingen falske brugere, køb, bud, seere eller anmeldelser. Tomme lister viser pæne tomme tilstande.
- De låste sider er pixel-identiske før og efter (se punkt 5).
- Testet på 375, 768, 1024 og 1440 px: ingen fejl i konsollen, ingen vandret scroll, ingen døde links.


## Rettet i anden del af natten (efter din besked)
- **Studiet er lyst** som resten af Bydr. Intet mørkt tema.
- **"Sidste chance"** i studiet: auktionen slutter præcis ved 0 (som Whatnots "Sudden Death").
- **Ingen farveovergange** på de nye sider, kanalbanner og showkort (Noah).
- **Færre røde knapper:** kun den vigtigste handling er rød på hver skærm.
- **Show-siden for købere:** budpanel med varen, ur, "Byd X kr.", "Eget bud" og fragtpris. På din egen side står "Åbn studiet".
- **Kun én menu** på kontosiderne, også når du følger nogen.
- **Vare-siden:** pile mellem varer og en liste over alle varer i showet.
- **Følger → Kategorier** viser de kategorier, du følger, øverst.
- **Mobil:** større knapper og kortere lister.
- **Tilgængelighed:** 0 fejl i det automatiske tjek (axe) og kontrast på mindst 4,5:1.
- **Udbetaling:** Indstillinger → Betaling har nu "Tilføj bankkonto" til sælgere.
- **Studiet** viser tydeligt "Øvetilstand".
- **Mine køb:** knapperne "Betal", "Jeg har fået varen" og "Skriv til sælger" på hvert køb.
- **Show-siden på mobil:** Byd-knappen står altid i bunden.
- **Søg og kategori:** dine egne planlagte shows og din kanal kan findes.
- **"Gå til indhold"** (tastatur) virker igen og sender ikke længere til fejlsiden.
- **Hjem er uændret**, som du bad om.

## 2. Alle sider
Adresserne virker, når branchen er lagt over på `main` (se punkt 8). Skærmbilleder ligger i `screenshots/sider/`.

| Side | Adresse | Status |
|---|---|---|
| Forside | `index.html` | Låst, uændret |
| Log ind | `kom-ind.html` | Låst, uændret |
| Hjem | `log-ind.html#live` | Låst, uændret |
| Bliv sælger / Planlæg show | `#saelg` | Låst, uændret |
| Ret show (med varer) | `#saelg-ret/0` | Færdig |
| Din kanal | `#kanal-mig` | Færdig (+ Start show, varebilleder) |
| Andres kanal | `#kanal-<bruger>` | Færdig |
| **Start liveshow (studie)** | `#studie` og `#studie/0` | **Ny** |
| Vare | `#vare/0-0` | **Ny** |
| Rediger profil | `#profil` | Færdig (fra i går) |
| Indstillinger | `#indstillinger` | **Ny** (+ Udbetaling) |
| Mine køb | `#koeb` | **Ny design** (+ Betal, Skriv til sælger) |
| Påmindelser | `#paamindelser` | **Ny design** |
| Beskeder | `#beskeder` | **Ny design** |
| Følger | `#foelger` | Forbedret (fulgte kategorier øverst, store live-kort) |
| Søg / Gennemse | `#soeg` | **Ny** |
| Kategori | `#kategori-sneakers` | **Ny design** |
| Tryg handel | `#beskyt` | **Ny design** |
| Hjælp | `#hjaelp` | **Ny design** |
| Regler, Handelsbetingelser, Privatliv, Cookies | `#regler` `#handel` `#privatliv` `#cookies` | **Ny design** |
| 404 | fx `#findesikke` | **Ny** |
| Ingen forbindelse | vises af sig selv, når man er offline | **Ny** |

## 3. Vigtigste beslutninger
1. **Én fælles ramme** for alle kontosider: venstremenu i tre grupper (Dig, Konto, Hjælp) som profilmenuen. På mobil bliver den til vandrette knapper.
2. **Sider med lidt indhold får et hjælpekort** i højre side ("Sådan virker et køb", "Du er dækket" …), så de aldrig ser tomme ud.
3. **Ingen butik og ingen "Køb nu".** Du har besluttet, at man kun køber på auktion i shows. Varesiden viser derfor startbud og showet.
4. **Ingen separat Sælg-oversigt.** Din kanal er stedet, man sælger fra, som du besluttede.
5. **"Indstillinger" i profilmenuen peger nu på den nye side `#indstillinger`** (samme tekst, ikon og plads). Rediger profil er uændret og kan nås derfra.
6. **Studiet er lyst** som resten af Bydr (du skrev: ikke mørkt tema). Det er markeret "Øvetilstand", så man kan øve sig, før man går live. Kameraet er ægte (browserens kamera). Stream, bud og chat kræver en server og giver en ærlig besked.
7. **Knapper skal give mening:** hver skærm har én rød hovedhandling. Alt, der kræver en server, siger det ærligt ved tryk i stedet for at lade som om.
8. **Alle gem går gennem `app/lager.js`**, så I senere kan skifte localStorage ud med en rigtig database uden at røre siderne.

## 4. Skærmbilleder
`screenshots/sider/` har computer og mobil af (taget kl. 07:20, efter alle rettelser): Mine køb, Påmindelser, Beskeder, Indstillinger, Levering, Tryg handel, Hjælp, Regler, Søg, Søg uden resultater, Kategori, Vare, Vælg show, Studie, Din kanal og 404.

## 5. Bevis: låste sider er uændrede
`screenshots/foer/` og `screenshots/efter/`: forside, log ind, Hjem, Bliv sælger og Planlæg show på computer og mobil. **Alle 10 er ens.** (Ved enkelte kørsler står maskotten på log ind et andet sted i sin animation. Selve filen `kom-ind.html` er ikke ændret.)

## 6. Det, der mangler en server
- **Livestream** (video ud til købere), **bud i realtid** og **chat**. Studiet viser "Livestream er ikke slået til endnu."
- **Betaling**, betalingskort og "Betal" på Mine køb ("Betaling er ikke slået til endnu.")
- **Udbetaling** til bankkonto og MitID-tjek af sælgere
- **"Jeg har fået varen"** (bekræftelse af levering)
- **Login med rigtig konto**, log ud overalt og slet konto
- **Beskeder** mellem brugere
- **Upload af billeder** til en server (i dag gemmes de i browseren)
- **Kontaktformularen** i Hjælp
- **Følg, Påmind mig og notifikationer** sendt rigtigt ud (i dag gemmes valgene kun i browseren)
- **Søgning** i rigtige data (i dag søges i det, der ligger i `data.js`)

## 7. Pladsholdere, du skal udfylde
I `app/data.js`: `kontakt` (kundeservice-mail), `betalingsgebyr`, `udbetaling` (hvornår sælgeren får pengene), fragtpriser pr. pakke, og bekræft `gebyr` (6 %), `fragt` (39 kr.) og `domaene`.
I teksterne (markeret `[UDFYLD]` eller `[SKAL GENNEMGÅS AF JURIST]`):
- Virksomhedsnavn, CVR og adresse (Handelsbetingelser og Privatliv)
- Frist for at klage i Tryg handel (antal dage)
- Fortrydelsesret og reklamation
- Listen over ting, der ikke må sælges
- Om I bruger statistik-cookies
- Regler for brugernavn og hvor tit man må skifte (`app/sider.js`)

## Forslag, du selv skal tage stilling til
- **Live show-kort på Hjem:** Når nogen er live, vises showet i dag som en lille tekstlinje uden billedfelt, mens de tomme pladser ved siden af er store 16:9-felter. Jeg rettede det i nat, men tog det ud igen, fordi du skrev, at den indloggede side skal være som den er. Sig til, hvis det skal rettes. (På Følger, Søg og kategorisiderne er live-kortene allerede store.)

- **Sidefoden (Noah: "din footer er helt død"):** Sidefoden efter login er den samme som på Hjem, så jeg har ikke rørt den. Mit forslag: to-tre kolonner (Bydr, Hjælp, Juridisk) med links til Tryg handel, Hjælp, Regler, Handelsbetingelser, Privatliv og Cookies, og en kort linje om Bydr. Sig til, så laver jeg det.

## 8. Sådan ser du det og lægger det på `main`
Branchen kan ikke ses på dit link, før den er lagt over på `main`, fordi siden kun vises fra `main`.
1. Åbn https://github.com/kasperlindemose/hammerslag-forside/compare/main...nat-bygning
2. Tryk **Create pull request** og derefter **Merge pull request**.
3. Vent et par minutter, og åbn https://kasperlindemose.github.io/hammerslag-forside/bydr/log-ind.html#live (tryk Cmd + Shift + R).

Du kan også bare skrive "læg nat-bygning på main" til mig, så gør jeg det og tjekker det live.
