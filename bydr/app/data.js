/* BYDR EFTER LOGIN: DATA
   Siden viser kun det, der står her. Alt er tomt, indtil den rigtige database er koblet på.
   Skriv aldrig opdigtede shows, sælgere, seertal, bud, beskeder eller chat her.

   Format, når data findes:
   live:        [{bruger:'navn', navn:'Visningsnavn', titel:'...', kategori:'samlerkort', seere:123, billede:'sti.webp', bud:250}]
   kommende:    [{bruger:'navn', navn:'Visningsnavn', titel:'...', kategori:'sneakers', tid:'2027-01-05T19:00:00'}]
   foelger:     [{bruger:'navn', navn:'Visningsnavn', kategori:'toej', live:false}]   (dem, du følger)
   foelgere:    [{bruger:'navn', navn:'Visningsnavn'}]   (dem, der følger dig)
   saelgere:    [{bruger:'navn', navn:'Visningsnavn', avatar:'sti.webp', banner:'sti.webp', om:'...', kat:['sneakers'], foelgere:120}]   (vises på deres kanal)
   koeb:        [{vare:'...', saelger:'navn', pris:250, dato:'2027-01-05', status:'På vej'}]
   beskeder:    [{fra:'navn', tekst:'...', tid:'2027-01-05T19:00:00'}]
   paamindelser:[{bruger:'navn', navn:'Visningsnavn', titel:'...', tid:'2027-01-05T19:00:00'}]
*/
window.BYDR_APP = {
  mig: {
    navn: 'Kasper',   /* vises, som om Kasper er logget ind. Log ind-siden og Indstillinger skriver navnet over */
    bruger: 'kasper',
    mail: '',    /* [UDFYLD] brugerens mail */
    om: ''       /* [UDFYLD] brugerens egen tekst om sin kanal */
  },
  gebyr: 6,      /* [BEKRÆFT] procent, Bydr tager af et salg (samme tal som forsiden) */
  fragt: 39,     /* [BEKRÆFT] kr. pr. sælger pr. dag, køberen betaler (samme tal som forsiden) */
  kontakt: '',   /* [UDFYLD] mail til kundeservice */
  domaene: 'bydr.dk',        /* [BEKRÆFT] butiksadressen vises som bydr.dk/butiksnavn */
  eksempelpris: 200,         /* regneeksemplet i Min butik: en køber byder 200 kr. */
  betalingsgebyr: null,      /* [UDFYLD] fx '1,5 % + 1,80 kr. pr. betaling' */
  udbetaling: '',            /* [UDFYLD] fx '2 hverdage efter, at køberen har fået varen' */
  fragtfirmaer: [['postnord', 'PostNord'], ['gls', 'GLS'], ['dao', 'DAO']],   /* [BEKRÆFT] hvilke fragtfirmaer I tilbyder */
  pakker: [                  /* [UDFYLD] pris i kr. som sidste tal (null = ikke udfyldt) */
    ['lille', 'Lille', 'Op til 1 kg, fx kort og smykker', null],
    ['mellem', 'Mellem', 'Op til 5 kg, fx sko og tøj', null],
    ['stor', 'Stor', 'Op til 10 kg, fx elektronik', null]
  ],
  live: [],
  kommende: [],
  foelger: [],
  foelgere: [],
  saelgere: [],
  koeb: [],
  beskeder: [],
  paamindelser: []
};
