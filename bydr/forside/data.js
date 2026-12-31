/* BYDRS DATA. Siden viser kun det, der staar her, og det, brugeren selv laver.
   Alt er tomt, indtil den rigtige database er koblet paa. Skriv aldrig opdigtede shows, saelgere, tal eller anmeldelser her. */
window.BYDR_DATA=Object.assign({
aaben:false,      /* false: kun oeverum, planlaegning og generalproeve. true: rigtige shows, bud, mails og betaling. Kraever databasen */
kontakt:'',       /* [UDFYLD] mailadresse til kundeservice. Er den tom, staar der, at vi svarer, naar Bydr aabner */
gebyr:6,          /* [BEKRAEFT] procent, Bydr tager af et salg */
fragt:39,         /* [BEKRAEFT] kr pr. saelger pr. dag. Koeberen betaler */
cvr:'',by:'',     /* [UDFYLD] vises nederst paa forsiden, naar de er skrevet */
sociale:[],       /* [UDFYLD] fx [['Instagram','https://...']] */
saelgere:[],      /* saelgere og deres shows */
kommende:[],      /* planlagte shows */
mere:{},om:{},top:{},banner:[],foelgere:{},anmeldelser:{}
},window.BYDR_DATA);
if(!window.BYDR_DATA.aaben)document.body?.classList.add('gp');
window.BydrKOM=window.BYDR_DATA.kommende;window.BydrMERE=window.BYDR_DATA.mere;
/* naeste gang showet starter. Den foerste time efter start er det i gang */
window.BydrTid=k=>{const n=new Date(),d=new Date(n);d.setHours(k[1],k[2],0,0);if(k[6]||n-d>36e5)d.setDate(d.getDate()+1);return{d,igang:n>=d}};
