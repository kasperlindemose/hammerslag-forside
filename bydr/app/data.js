/* BYDR EFTER LOGIN: DATA
   Siden viser kun det, der står her. Alt er tomt, indtil den rigtige database er koblet på.
   Skriv aldrig opdigtede shows, sælgere, seertal, bud eller chat her.

   Format, når data findes:
   live:     [{bruger:'navn', navn:'Visningsnavn', titel:'...', kategori:'samlerkort', seere:123, billede:'sti.webp', bud:250, slut:'2027-01-05T19:30:00'}]
   kommende: [{bruger:'navn', navn:'Visningsnavn', titel:'...', kategori:'sneakers', tid:'2027-01-05T19:00:00'}]
   foelger:  [{bruger:'navn', navn:'Visningsnavn', kategori:'vintage', live:false}]
*/
window.BYDR_APP = {
  mig: {
    navn: '',   /* [UDFYLD] brugerens navn efter login */
    bruger: '', /* [UDFYLD] brugernavn, fx "sofie" */
    om: ''      /* [UDFYLD] brugerens egen tekst om sin kanal */
  },
  live: [],
  kommende: [],
  foelger: []
};
