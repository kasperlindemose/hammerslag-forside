/* Live-rummet: video, én linje med bud, og chat. Auktionerne koerer i log-ind.html. */
(()=>{const B=window.Bydr,R=document.querySelector('#rum'),$=s=>R.querySelector(s),{f,kr,tal,esc}=B,FRAGT=39;
const rnd=a=>a[Math.random()*a.length|0],mig=()=>B.bruger().navn,FOLK=['mads92','ida_k','sofie.v','retrolars','noor_7'];
let s,skift=0,chatT,visT,spoerg=false;

/* ---- eksempler til chatten ---- */
const SNAK={sko:[['Er de små i størrelsen?','De er normale. Tag din egen størrelse.'],['Må vi se sålen?','Ja, kig her. Næsten intet slid.'],['Er æsken med?','Ja, æsken følger med.']],
kort:[['Er hjørnerne pæne?','Jeg holder det helt tæt på nu.'],['Bliver de sendt i plast?','Altid. Plast og hård pap.']],
skoenhed:[['Er den uåbnet?','Ja, forseglingen er hel. Se her.'],['Hvornår udløber den?','Om to år, det står i bunden.']],
bolig:[['Tåler den opvaskemaskine?','Ja, men i hånden holder den længst.'],['Har du selv lavet den?','Ja, på værkstedet i sidste uge.']],
elektronik:[['Er den testet?','Ja, jeg prøvede den i går.'],['Følger der tilbehør med?','Kun det, du kan se her.']],
smykker:[['Er det ægte guld?','Nej. Materialet står på varen.'],['Kan man se stemplet?','Ja, jeg går tæt på nu.']],
dame:[['Er der pletter?','Nej, jeg har lige tjekket den.'],['Kan du holde den op i lyset?','Ja, se her.']],
herre:[['Er den stor i størrelsen?','Ja, lidt. Den er løs i ærmerne.'],['Virker lynlåsen?','Ja, den kører fint.']]};
const HEP=['Den er flot','Hej fra Aarhus','Jeg er med','Den vil jeg have','Første gang her','Jeg venter på den næste','Hej alle','Godt show i aften'],LOG={};
function sig(id,navn,t,k){const l=LOG[id]=LOG[id]||[];l.push([navn,t,k||'']);if(l.length>60)l.shift();if(s&&s.id===id)linje(l[l.length-1])}
function linje([n,t,k]){const c=$('.chat'),ned=c.scrollHeight-c.scrollTop-c.clientHeight<60,e=document.createElement('p');e.className=k;
 e.innerHTML=k==='sys'?esc(t):`<b>${esc(n)}</b>${k==='salg'?' <i>Sælger</i>':''} ${esc(t)}`;c.append(e);while(c.children.length>60)c.firstChild.remove();if(ned)c.scrollTop=c.scrollHeight}
function snak(){clearTimeout(chatT);if(!B.aaben)return;const id=s.id,n=s.navn;
 if(!document.hidden){if(Math.random()<.4){const[q,a]=rnd(SNAK[s.kat]);sig(id,rnd(FOLK),q);setTimeout(()=>sig(id,n,a,'salg'),2400)}else sig(id,rnd(FOLK),rnd(HEP))}
 chatT=setTimeout(snak,5500+Math.random()*4500)}

/* ---- rummet ---- */
const pil='<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.5 4 6.5 10l6 6"/></svg>';
function aabn(nyt){const skal=s!==nyt;s=nyt;if(!skal&&!R.hidden)return;
 document.documentElement.classList.add('irum');document.title=s.t+' · Bydr';R.hidden=false;spoerg=false;clearTimeout(visT);
 R.innerHTML=`<header class="rtop"><a class="tilb" href="#live" aria-label="Alle shows">${pil}<span>Alle shows</span></a>
<div class="rsael"><i class="av" style="${B.avS(s)}"></i><div><h1 tabindex="-1"><span class="lang">${s.t}</span><span class="kort">${s.navn}</span></h1><small><span class="num">${tal(s.s)}</span> ser med</small></div><button class="folg" type="button"></button></div>
<button class="pk" type="button" aria-expanded="false" aria-controls="pakke">Din pakke<b class="num"></b></button></header>
<div class="scene"><div class="rstage${s.bred?' bred':''}">${s.bred?B.medie(s,''):`<img class="bag" src="img/${s.img}.webp" alt="">`+B.medie(s,'frem')}<div class="skaer"></div><div class="rs"></div></div>
<section class="auk" aria-label="Til salg nu"><div class="vare"><h2></h2><p class="note"></p></div><div class="pris"><small></small><strong class="num"></strong></div><div class="tid num"></div><div class="knap"></div></section></div>
<aside class="rchat" aria-label="Chat"><p class="naeste"></p><div class="chat" role="log" aria-live="off" aria-label="Beskeder" tabindex="0"></div>
<form class="skriv"><label class="sr" for="besked">Skriv i chatten</label><input id="besked" maxlength="140" autocomplete="off" placeholder="Skriv en besked"><button class="send">Send</button></form></aside>
<div class="pakke" id="pakke" role="dialog" aria-label="Din pakke" tabindex="-1" hidden></div>`;
 if(!LOG[s.id]){LOG[s.id]=[['','Chatten er et eksempel','sys']];for(let i=0;i<3;i++)LOG[s.id].push([FOLK[(i*2+s.navn.length)%5],HEP[(i*3+s.navn.length)%HEP.length],''])}
 LOG[s.id].forEach(linje);const c=$('.chat');c.scrollTop=c.scrollHeight;folg();naeste();tegn();antal();clearTimeout(chatT);chatT=setTimeout(snak,4000);$('h1').focus({preventScroll:true})}
function ud(){clearTimeout(chatT);clearTimeout(visT);document.documentElement.classList.remove('irum');document.title='Bydr';R.hidden=true;R.innerHTML='';s=null}
const sat=(e,t)=>{if(e.textContent!==t)e.textContent=t},html=(e,t)=>{if(e._h!==t)e.innerHTML=e._h=t};
const folg=()=>{const b=$('.folg'),a=B.folger(s.id);b.textContent=a?'Følger':'Følg';b.setAttribute('aria-pressed',a)};
const naeste=()=>{const l=s.lots[(s.i+1)%s.lots.length];$('.naeste').innerHTML=`<span>Næste</span> ${l[0]}`};

/* ---- bud ---- */
const pris=()=>s.fo?s.pris+25:s.pris;let besked='',beskedT;
function tegn(){if(!s||R.hidden)return;const jeg=s.fo===mig(),med=s.bud.some(x=>x[0]===mig());if(s.pause||jeg)spoerg=false;
 sat($('.vare h2'),s.lot[0]);const n=$('.note');n.className='note'+(besked||spoerg?' vigtig':'');sat(n,besked||(spoerg?`Buddet er bindende. Fragt ${FRAGT} kr.`:`${s.lot[1]} · Fragt ${FRAGT} kr`));
 sat($('.auk .pris small'),s.pause?(s.fo?'Solgt':'Ikke solgt'):jeg?'Du fører':s.fo?s.fo+(med?' overbød dig':' fører'):'Startbud');$('.auk .pris small').className=!s.pause&&(jeg||med)?'jeg':'';sat($('.auk .pris strong'),kr(s.pris));
 sat($('.tid'),s.pause?'Slut':'0:'+String(s.tid).padStart(2,'0'));$('.tid').className='tid num'+(!s.pause&&s.tid<=5?' hot':'');$('.tid').setAttribute('aria-label',s.pause?'Slut':s.tid+' sekunder tilbage');
 html($('.knap'),s.pause?'<span class="byd vent">Næste ting om lidt</span>':jeg?'<span class="byd fo">Du fører</span>':(spoerg?'<button type="button" class="nejtak" data-nej>Fortryd</button>':'')+`<button type="button" class="byd num" data-b>${spoerg?'Ja, byd':'Byd'} ${kr(pris())}</button>`)}
function sigtil(t){besked=t;clearTimeout(beskedT);beskedT=setTimeout(()=>{besked='';tegn()},3000);tegn()}
function byd(){if(s.pause||s.fo===mig())return;
 if(!spoerg&&!B.bruger().okbud){spoerg=true;tegn();$('[data-b]').focus();return}
 /* aldrig et andet beloeb end det, der stod, da man trykkede */
 if(performance.now()-skift<450)return sigtil('Prisen steg lige. Tryk igen for at byde.');
 B.bruger().okbud=true;B.gem();spoerg=false;besked='';B.lagBud(s,mig());s.max=Math.max(s.max,s.pris+25);tegn()}

/* ---- pakken ---- */
const antal=()=>{const n=(B.bruger().pakke||[]).length,b=$('.pk b');b.textContent=n;b.hidden=!n};
function pakke(vis){const d=$('.pakke');d.hidden=!vis;$('.pk').setAttribute('aria-expanded',vis);if(!vis)return;const P=B.bruger().pakke||[],g={};P.forEach(x=>(g[x[0]]=g[x[0]]||[]).push(x));
 d.innerHTML=`<div class="ph"><h2>Din pakke</h2><button type="button" class="luk" aria-label="Luk">×</button></div>`+(P.length?Object.entries(g).map(([id,l])=>`<section><h3>Fra ${f(id).navn}</h3>${l.map(x=>`<p><span>${esc(x[1])}</span><b class="num">${kr(x[2])}</b></p>`).join('')}<p class="fr"><span>Fragt</span><b class="num">${FRAGT} kr</b></p></section>`).join('')+`<p class="alt"><span>I alt</span><b class="num">${kr(P.reduce((a,x)=>a+x[2],0)+FRAGT*Object.keys(g).length)}</b></p><p class="lille">Du betaler samlet, når showet slutter.</p>`:'<p class="lille">Den er tom endnu. Det, du vinder, lægger sig her.</p>');d.focus()}

/* ---- beskeder fra motoren ---- */
Object.assign(B.paa,{rum:aabn,ud,tik:tegn,
bud(x,n){if(x!==s)return;if(n!==mig())skift=performance.now();tegn()},
slut(x){if(!x.fo)return;const jeg=x.fo===mig();sig(x.id,'',jeg?`Du vandt ${x.lot[0]} for ${kr(x.pris)}`:`${x.fo} vandt ${x.lot[0]} for ${kr(x.pris)}`,'sys');if(x!==s)return;
 if(jeg)$('.rs').innerHTML=`<div class="vundet" role="status"><img src="rum/img/vinder.webp" alt=""><div><b>Den er din</b><span>${esc(x.lot[0])} for <span class="num">${kr(x.pris)}</span></span></div></div>`;
 antal();clearTimeout(visT);visT=setTimeout(()=>{if($('.rs'))$('.rs').innerHTML=''},4500);tegn()},
ny(x){if(x!==s)return;spoerg=false;besked='';naeste();tegn()}});

/* ---- klik ---- */
R.addEventListener('click',e=>{if(!s)return;const b=e.target.closest('button');if(!e.target.closest('.pakke,.pk')&&!$('.pakke').hidden)pakke(false);if(!b)return;
 if('b'in b.dataset)byd();else if('nej'in b.dataset){spoerg=false;tegn();$('[data-b]')&&$('[data-b]').focus()}
 else if(b.matches('.pk'))pakke($('.pakke').hidden);else if(b.matches('.luk')){pakke(false);$('.pk').focus()}
 else if(b.matches('.folg')){const l=B.bruger().folg,i=l.indexOf(s.id);i<0?l.push(s.id):l.splice(i,1);B.gem();folg()}});
R.addEventListener('submit',e=>{e.preventDefault();const i=$('#besked'),t=i.value.trim();if(!t)return;i.value='';const id=s.id,n=s.navn;sig(id,mig(),t,'mig');const c=$('.chat');c.scrollTop=c.scrollHeight;
 if(t.includes('?'))setTimeout(()=>sig(id,n,`Godt spørgsmål, ${mig()}. Jeg viser det om lidt.`,'salg'),2400)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&s&&!$('.pakke').hidden){pakke(false);$('.pk').focus()}});
if(B.aaben)aabn(B.aaben)})();
