# Natlog: 1.–2. januar 2027 (branch `nat-bygning`)

## Første del, ca. 22:30–23:40 UTC

| Nr. | Hvad | Beslutning og hvorfor |
|---|---|---|
| 1 | Branch `nat-bygning` oprettet fra `main` | Alt arbejde foregår her. `main` er ikke rørt. |
| 2 | Før-billeder af de låste sider (forside, log ind, Hjem, Bliv sælger, Planlæg show) på computer og mobil | Så det kan bevises, at de er uændrede. Ligger i `screenshots/foer`. |
| 3 | Datalag `app/lager.js` | Alt, brugeren selv skriver, går gennem `BYDR_LAGER` (`getProfile`, `saveProfile`, `getSettings`, `saveSettings`, `getShop`, `saveShop`, `getFollowedCategories` …). Når der kommer en server, skiftes kun denne fil. |
| 4 | Fælles sideramme i `app/konto.js` + `app/konto.css` | Venstremenu i tre grupper (Dig, Konto, Hjælp), samme som profilmenuen. Hjælpekort i højre side på sider med lidt indhold. På mobil bliver menuen til vandrette knapper. |
| 5 | Mine køb, Påmindelser, Beskeder | Faneblade, kort med statuspille og tidslinje, tomme tilstande med ikon i pink cirkel. Ingen maskot. |
| 6 | Indstillinger (ny side `#indstillinger`) | Konto, Levering, Betaling, Notifikationer, Privatliv og sikkerhed som chips og kort med hver sin Gem-knap. Menupunktet "Indstillinger" peger nu hertil (samme tekst, ikon og plads). Rediger profil er uændret. |
| 7 | Tryg handel, Hjælp, Regler, Handelsbetingelser, Privatliv, Cookies | Homehold-tone: korte overskrifter med punktum, trin, punkter. Juridisk tekst markeret `[SKAL GENNEMGÅS AF JURIST]`. |
| 8 | Søg/Gennemse, Kategori, Vare | Søgefeltet i topbjælken fører til `#soeg/…` (markup er ikke ændret, kun en lytter). Filtre og sortering virker. |
| 9 | **Start liveshow (studiet)** `#studie/<show>` | Kasper bad om det i nat. Mørkt scenetema, rigtigt kamera via browseren, varekø, tilføj vare undervejs, tid pr. vare (15/30/60 s), nedtælling, næste vare. "Gå live" giver en ærlig besked, fordi selve streamen kræver en server. Ingen falske bud eller seere. |
| 10 | "Start show" og varebilleder på showkortene på Din kanal | Så man kan komme ind i studiet og til varesiden. |
| 11 | 404 og "Ingen forbindelse" | Ukendte adresser viser en pæn 404 i stedet for Hjem. Offline viser en skærm med "Prøv igen". |
| 12 | Test på 375/768/1024/1440 | Ingen fejl i konsollen, ingen vandret scroll. Funktionstest af gem, validering, søgning, kategorifølg, studie. |
| 13 | Rettelser | Profilbilledet blev strakt til en oval på vare-siden og i beskedlisten (rettet). Studiet på mobil fik stående kamera (3:4). |
| 14 | Efter-billeder | Sidefoden var ændret (to nye links), så Bliv sælger-billedet var ikke identisk. Linkene er fjernet igen. Nu er alle 10 billeder pixel-identiske. |
| 15 | Link-tjek | Alle 76 sider/adresser, man kan klikke sig til, er besøgt. Ingen døde links. |

## Bevidste fravalg (og hvorfor)
- **Ingen "Butik" og ingen "Køb nu".** Kasper har tidligere besluttet, at man kun køber på auktion i et live show. Derfor har kanalen faneblade Shows og Om, og varesiden viser startbud og showet, varen sælges i.
- **Ingen separat "Sælg-oversigt".** Kasper besluttede, at "Din kanal" er stedet, man sælger fra ("du kommer jo bare ind på din kanal alligevel"). Din kanal har Planlæg show, Start show, Ret og Slet.
- **Ingen anmeldelser-fane.** Der er ingen rigtige anmeldelser endnu, og vi viser intet falsk indhold.
- **Ingen maskot i nat**, som bedt om. (Maskotten på de låste sider er ikke rørt.)
- **Mørkt tema kun i studiet.** Resten af siden efter login er lyst, som Kasper har besluttet.
| 16 | Finpudsning på tablet | Varebilledet var for stort på 768 px (nu 4:3 og højst 420 px højt). Resten så pænt ud på 768 og 1024. |
| 17 | Kontrol af låste sider igen | Én kørsel viste en forskel på log ind (mobil). Filen er ikke ændret, og næste kørsel var pixel-identisk, så det var maskottens øjne, der bevægede sig under billedet. |

## Anden del af natten, ca. 23:50–00:10 UTC (efter Kaspers besked: "ikke noget natte tema", "det skal give mening med layout og design og knapper")
| Nr. | Hvad | Beslutning og hvorfor |
|---|---|---|
| 1 | Læst hele chatten igennem igen | Faste ønsker: hvid side (ikke mørk), Noah: "fjern gradients", "ingen tom plads", "footer ikke død", ikke AI-look. Ingen butik. Din kanal er stedet, man sælger fra. |
| 2 | **Studiet er nu lyst** som resten af Bydr | Kasper har sagt "ikke mørkt tema". Alle mørke farver er skiftet til hvid, lyserød og grå. |
| 3 | "Sidste chance" i studiet | Research: Whatnot har "Sudden Death", hvor auktionen slutter præcis ved 0 (help.whatnot.com). "Sidste chance" er allerede Bydrs ord for det, så det er et valg ved uret. |
| 4 | Færre røde knapper i studiet | Kun "Gå live" og "Start auktion" er røde. "Tænd kamera" og "Tilføj til køen" er hvide med kant, så det er tydeligt, hvad der er vigtigst. Nyt hammer-ikon på "Start auktion" og "Aktive bud" (klokken betyder påmindelser). |
| 5 | Alle farveovergange fjernet | Tryg handel, Hjælp, kategori, tomme tilstande, kanalbanner og showkort bruger nu flade farver (Noah). |
| 6 | Din kanal | Varetallet på et show ("2 varer") linker til varerne. Små varebilleder vises kun, når der er billeder (tomme billedbokse lignede fejl). |
| 7 | Søg | Kategorierne står 8 på række (før stod "Legetøj" alene på en ny linje). |
| 8 | Kun én menu på kontosiderne | Når man følger nogen, kom den store sidebjælke frem ved siden af kontomenuen: to menuer. Nu skjules sidebjælken på kontosider, i studiet og på Rediger profil. |
| 9 | **Fejl rettet: live show-kort manglede billedfelt** | Et live show så ud som en lille tekstlinje ved siden af de store tomme pladser. Nu har det et 16:9-felt med LIVE og seertal, samme størrelse som pladserne. Kasper skrev "den indloggede side skal være som den er", så ændringen er taget ud igen. Står som forslag i morgenrapporten. |
| 10 | Test | Alle sider på 375/768/1024/1440: ingen fejl, ingen vandret scroll. Låste sider: 8 af 10 pixel-identiske; de 2 andre er log ind, hvor kun maskottens animation er forskellig (filen er uændret, se billedsammenligning). |
| 11 | Show-siden for købere | Research (Whatnot hjælpecenter): uret vises altid, der er en Byd-knap med beløb og "Eget bud", og fragt står før man byder. Budpanelet viser nu varen på auktion, startbud eller højeste bud, ur, "Sidste chance", "Byd X kr." og "Eget bud", og fragtprisen. Knapper uden server giver en ærlig besked. "Om"-boksen viser sælgerens bio og "Se kanal". Din egen offline show-side har "Åbn studiet" i stedet for grå knapper. Del-knappen kopierer linket. |

| 12 | Andres kanal, Om-fanen | "Sælger" hedder nu "Sælger i", og kategorierne er links til kategorisiden (Twitch: vigtigste info først i About). |
| 13 | Følger | Fanen Kategorier viste alle kategorier, også dem man ikke følger. Nu står "Kategorier, du følger" øverst (fra knappen Følg kategori) og "Flere kategorier" under. Uden fulgte kategorier står en kort forklaring. "Find nogen at følge" fører til Søg i stedet for Hjem. |
| 14 | Vare-siden | Pile til forrige og næste vare og en liste over alle varer i showet med nummer, navn og startbud (før: små billedbokse uden navn). På mobil står listen under varen. |
| 15 | Mobil: trykflader | Målt alle knapper på 375 px. Tidsknapperne i studiet, følgerknapperne på kanalen og knapperne på Rediger profil er nu mindst 42–44 px høje på mobil. Sidefodens links deles med Hjem og er ikke rørt. |
| 16 | Tilgængelighed | Automatisk tjek med axe (WCAG 2 A og AA) på alle 16 nye sider: 0 fejl. Rosa tekst på lys rosa baggrund er skiftet til den mørkere rosa, så kontrasten er mindst 4,5:1. |
| 17 | Tekster | Ledt efter "kommer snart", "på vej", "venteliste", "prototype": ingen forbudte vendinger på de nye sider. Fjernet "Så kan du også anmelde handlen" (anmeldelser findes ikke endnu, og vi lover ikke noget, der ikke virker). |
| 18 | Mobil: kompakte lister | Tryg handels 6 punkter har ikon til venstre og tekst til højre, og Hjælps 6 emner står 2 på række. Siden er kortere at scrolle. |
| 19 | Runde kl. 01:15: tablet og studiet | Gennemgået 8 sider på 768 px: ingen fejl. Studiet har fået linjen "Øvetilstand. Kun du kan se det her.", så det er tydeligt, at man øver sig, før man går live (Whatnot har samme idé: Rehearsal Mode). Test: 4 bredder, ingen fejl, axe 0 fejl. |
| 20 | Runde kl. 02:15: udbetaling | Indstillinger → Betaling manglede sælgerens side: hvor pengene skal hen. Nyt kort "Udbetaling" med "Tilføj bankkonto" (ærlig besked ved tryk) og pladsholder for udbetalingstid. Whatnot og Vinted beder om bankkonto først, når man skal have penge ud, så den står her og ikke i oprettelsen. Test: 4 bredder 0 fejl, axe 0, funktionstest 0. |
| 21 | Runde kl. 03:15: dine egne shows kan findes | Dit planlagte show kom ikke frem i Søg eller under Kategori → Kommende, og din kanal stod ikke under Kategori → Sælgere. Nu gør de (det er rigtige data, ikke opdigtet), markeret "Dit show · Åbn studiet" og "Dig". Tallet "1 kommende" tæller med. Mere luft mellem afsnit i søgeresultater. |
| 22 | Runde kl. 04:15: studiet med mange varer | Testet med 9 varer, lange varenavne og lang showtitel: intet bryder layoutet. Varekøen viste kun de første 4 uden tegn på, at der var flere. Nu er den højere, viser "8 af 9", hopper automatisk til den aktuelle vare og skriver "Scroll for at se hele køen". |
| 23 | Runde kl. 05:15: tastatur og sider med indhold | Tastatur: alt på studiet, indstillinger, hjælp og vare kan nås med Tab og har synlig fokusring. Med testdata (kun i testen): live-shows på Følger, Søg og Kategori var en lille tekstlinje uden billedfelt. Nu er de rigtige kort (16:9 med LIVE og seertal), kun på de sider, Hjem er uændret. Beskeder åbner den nyeste samtale med det samme på computer. Låste sider: 10 af 10 ens. |
| 24 | Runde kl. 06:15: knapper der giver mening | Mine køb: et vundet køb har nu "Betal X kr." og "Skriv til sælger", et afsendt køb har "Jeg har fået varen" og "Noget galt?" (ærlige beskeder ved tryk). Show-siden på mobil: Byd-knappen står fast i bunden med vare, pris og ur (som Whatnot) og gemmer sig, når budpanelet selv er synligt, så der aldrig er to. Låste sider: 9 af 10 ens, forskellen er kun maskottens animation på log ind (filen er uændret). |
| 25 | Runde kl. 07:15: slutrunde | Nye skærmbilleder af alle 16 sider på computer og mobil i `screenshots/sider/`. Morgenrapporten er gennemgået og rettet (den sagde stadig, at studiet var mørkt). |
| 26 | Slutrunde kl. 08:15 | Alt testet igen: 4 bredder 0 fejl, axe 0 fejl, funktionstest 0 fejl, Hjem 16/16, ingen døde links. Fundet og rettet en fejl fra i nat: linket "Gå til indhold" (til tastatur og skærmlæsere) sendte til "Siden findes ikke". Nu flytter det fokus til indholdet. Låste sider: 9 af 10 ens, forskellen er kun maskottens animation på log ind (filen er uændret). Den planlagte opgave er slettet, så natarbejdet stopper her. |

## Næste runder (en pr. time; streg ud, når den er lavet)
1. ~~Andres kanal (køber)~~ (lavet): research Twitch "About"-paneler og Whatnot-profiler; gør Om-fanen og showkort fyldige uden falsk indhold.
2. ~~Følger-siden~~ (lavet): tom tilstand og fyldt tilstand, knapper der giver mening.
3. ~~Vare-siden~~ (lavet): flere varer i showet, pil til næste/forrige vare, tydelig handling for ejer og køber.
4. ~~Mobil-gennemgang~~ (lavet) af alle sider på 375 px: afstande, knapstørrelser (min. 44 px), lange ord.
5. ~~Tilgængelighed~~ (lavet): kontrast 4,5:1 på grå tekst, fokusringe, labels, tastatur i studiet.
6. ~~Tekster~~ (lavet): kortere, danske og kække på alle nye sider.
7. Sidefod og tomme flader (Noah: "footer helt død"): **tomme flader er rettet** (hjælpekort, store live-kort, ingen tomme højresider). **Sidefoden er ikke ændret**, fordi den er den samme som på Hjem, og Hjem er låst. Står som forslag i morgenrapporten.
8. ~~Slutrunde~~ (lavet): nye skærmbilleder, låste sider, MORGENRAPPORT.
