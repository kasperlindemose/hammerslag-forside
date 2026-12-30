/* Kommende shows (eksempler). Bruges af baade forsiden og de indloggede sider, saa de altid passer sammen.
   [id, time, minut, titel, saelger, kategori, 1 = altid i morgen] */
/* Siden er aegte: ingen opdigtede shows eller saelgere. De gamle eksempler vises kun med ?eksempler=1 (og i testene) */
window.BydrEKS=/[?&]eksempler/.test(location.search)||(()=>{try{return !!localStorage.bydreks}catch(e){return false}})();
window.BydrKOM=!window.BydrEKS?[]:[['u1',19,30,'Uåbnede kortpakker fra 90’erne','Nanna','kort'],['u2',20,15,'Vinterjakker til hende','Laura','dame'],['u5',21,0,'Høretelefoner og højttalere','Oskar','elektronik'],['u6',18,0,'Parfumer og gaveæsker','Freja','skoenhed',1],['u4',20,0,'Sneakers i alle størrelser','Maya','sko',1],['u7',20,30,'Lamper og keramik','Karla','bolig',1]];
window.BydrMERE={
u1:{img:'img/live-kort.webp',pos:'50% 60%',om:'Jeg har fundet en kasse med pakker, der aldrig er blevet åbnet. Vi tager dem én ad gangen.',ting:[['Forseglet kortpakke','Uåbnet',100],['Kasse med pakker','Uåbnet, sælges samlet',400],['Holokort i hård plast','Near Mint',75]]},
u2:{img:'img/show-laura.webp',pos:'50% 40%',om:'Varme jakker og frakker, der har hængt for længe i skabet. Jeg viser for og lynlås på dem alle.',ting:[['Lang uldfrakke','Str. 38',150],['Parka med hætte','Str. M',150],['Teddyjakke','Str. S, som ny',75]]},
u5:{img:'snart/img/u5-0.webp',om:'Alt er testet, og du hører selv lyden, før du byder.',ting:[['Høretelefoner','Nye puder',150],['To højttalere i træ','Sælges som par',250],['Lille højttaler','Virker på batteri',75]]},
u6:{img:'snart/img/u6-1.webp',om:'Uåbnede parfumer og færdige gaver med bånd om.',ting:[['Parfume, 50 ml','Uåbnet',150],['Gaveæske med bånd','Klar til at give væk',100],['Tre små parfumer','Uåbnet sæt',75]]},
u4:{img:'img/live-sneakers.webp',pos:'60% 50%',om:'Fra str. 36 til 45. Skriv din størrelse i chatten, så finder jeg dem frem.',ting:[['Grønne ruskindssko','Str. 41',100],['Hvide lædersneakers','Str. 38, som nye',150],['Sorte løbesko','Str. 44',75]]},
u7:{img:'snart/img/u7-0.webp',om:'Ting, der gør et hjem lidt varmere. Jeg har selv drejet skålene.',ting:[['Bordlampe i keramik','Med ny ledning',150],['Blå skål','Håndlavet',75],['To lysestager','Uden skår',50]]}};
/* naeste gang showet starter. Den foerste time efter start er det i gang */
window.BydrTid=k=>{const n=new Date(),d=new Date(n);d.setHours(k[1],k[2],0,0);if(k[6]||n-d>36e5)d.setDate(d.getDate()+1);return{d,igang:n>=d}};
