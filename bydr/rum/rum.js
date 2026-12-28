/* Live-rummet. Auktionerne koerer i log-ind.html; her tegnes rummet, chatten og publikum. */
(()=>{const B=window.Bydr,R=document.querySelector('#rum'),$=s=>R.querySelector(s),{f,kr,tal,esc,ro}=B,FRAGT=39;
const rnd=a=>a[Math.random()*a.length|0],mig=()=>B.bruger().navn;
let s,vist='chat',skift=0,chatT,vundetT,forsteBud=false,loftAaben=false,loftTal=0,sigTil=new Set(),PUB=['Dig','mads92','ida_k','sofie.v','retrolars','noor_7'];

/* ---- det, folk skriver ---- */
const SNAK={sko:[['Er de små i størrelsen?','De er normale. Tag din egen størrelse.'],['Må vi se sålen?','Ja, kig her. Næsten intet slid.'],['Er æsken med?','Ja, æsken følger med.']],
kort:[['Er hjørnerne pæne?','Jeg holder det helt tæt på nu.'],['Bliver de sendt i plast?','Altid. Plast og hård pap.'],['Er der flere af dem?','Kun det ene sæt i aften.']],
skoenhed:[['Er den uåbnet?','Ja, forseglingen er hel. Se her.'],['Hvornår udløber den?','Om to år, det står i bunden.']],
bolig:[['Tåler den opvaskemaskine?','Ja, men i hånden holder den længst.'],['Har du selv lavet den?','Ja, på værkstedet i sidste uge.']],
elektronik:[['Er den testet?','Ja, jeg tog billeder med den i går.'],['Følger remmen med?','Ja, remmen er med.']],
smykker:[['Er det ægte sølv?','Nej, det er forgyldt. Det står på varen.'],['Kan man se stemplet?','Ja, jeg går tæt på nu.']],
dame:[['Hvad er den i længden?','65 cm fra skulderen.'],['Er der pletter?','Nej, jeg har lige tjekket den.'],['Kan du holde den op i lyset?','Ja, se her.']],
herre:[['Er den stor i størrelsen?','Ja, lidt. Den er løs i ærmerne.'],['Virker lynlåsen?','Ja, den kører fint.']]};
const HEP=['Den er flot!','Hej fra Aarhus','Jeg er med','Uh, den vil jeg have','Første gang her, hyggeligt','Den her er god','Jeg venter på den næste','Hej alle','Godt show i aften','Jeg fik en i sidste uge, den er super'];
const SVAR=['Godt spørgsmål, {n}. Jeg viser det lige om lidt.','Det kigger jeg på nu, {n}.','Ja, det er rigtigt, {n}.'];
const LOG={};
function sig(id,navn,t,k){const l=LOG[id]=LOG[id]||[];l.push([navn,t,k||'']);if(l.length>60)l.shift();if(s&&s.id===id)linje(l[l.length-1])}
function linje([n,t,k]){const c=$('.chat'),ned=c.scrollHeight-c.scrollTop-c.clientHeight<60,e=document.createElement('p');e.className=k;
 e.innerHTML=k==='sys'?esc(t):`<b>${esc(n)}</b>${k==='salg'?'<i>Sælger</i>':''} ${esc(t)}`;c.append(e);while(c.children.length>60)c.firstChild.remove();if(ned)c.scrollTop=c.scrollHeight}
function snak(){clearTimeout(chatT);if(!B.aaben)return;const id=s.id,n=s.navn;
 if(!document.hidden){if(Math.random()<.38){const[q,a]=rnd(SNAK[s.kat]);sig(id,rnd(PUB.slice(1)),q);setTimeout(()=>sig(id,n,a,'salg'),1900)}else sig(id,rnd(PUB.slice(1)),rnd(HEP));if(Math.random()<.35)blomst()}
 chatT=setTimeout(snak,3200+Math.random()*3600)}

/* ---- rummet ---- */
const ikon={tilb:'<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.5 4 6.5 10l6 6"/></svg>',
pakke:'<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h16v11H3zM2 5h18v3H2zM11 5v14M11 5C9 1 5 2 6.500 5M11 5c2-4 6-3 4.500 0"/></svg>',
send:'<svg width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M2.500 3.200 18 10 2.500 16.800l2-5.600L11 10 4.500 8.800z"/></svg>'};
function aabn(nyt){const skal=s!==nyt;s=nyt;if(!skal&&!R.hidden)return;
 document.documentElement.classList.add('irum');document.title=s.t+' · Bydr';R.hidden=false;vist='chat';loftAaben=forsteBud=false;clearTimeout(vundetT);
 const bag=B.S.filter(x=>B.folger(x.id)),andre=B.S.filter(x=>!B.folger(x.id));
 R.className='';R.innerHTML=`<div class="rland" aria-hidden="true"><i></i><img src="img/bakker.webp" alt=""></div>
<nav class="rail" aria-label="Andre shows"><a class="hjem" href="#live" aria-label="Bydr, alle shows"></a><div>${[...bag,...andre].map(x=>`<a href="#show-${x.id}" aria-label="${x.navn}, ${x.t}"${x===s?' aria-current="page"':''}><i class="av" style="${B.avS(x)}"></i></a>`).join('')}</div></nav>
<header class="rtop"><a class="tilb" href="#live" aria-label="Alle shows">${ikon.tilb}<span>Alle shows</span></a>
<div class="rsael"><i class="av" style="${B.avS(s)}"></i><div><h1 tabindex="-1">${s.t}</h1><small><span>${s.navn} · </span><span class="num">${tal(s.s)}</span> ser med</small></div><button class="folg" type="button"></button></div>
<button class="pk" type="button" aria-expanded="false" aria-controls="pakke">${ikon.pakke}<span>Din pakke</span><b class="num"></b></button></header>
<div class="scene"><img class="rsid" src="koncepter/img/sidder.webp" alt=""><div class="rstage${s.bred?' bred':''}">${s.bred?B.medie(s,''):`<img class="bag" src="img/${s.img}.webp" alt="">`+B.medie(s,'frem')}<div class="skaer"></div><div class="tags"><span class="tag l">Live</span><span class="tag num">${tal(s.s)} ser med</span></div><div class="regn" aria-hidden="true"></div><div class="rs"></div></div>
<div class="publ" aria-hidden="true">${[1,2,3,4,5,6,7,8].map(i=>`<div class="p p${i}"><span></span><img src="rum/img/pub-${i}.webp" alt=""></div>`).join('')}</div></div>
<aside class="rkort" aria-label="Bud og chat">
<section class="auk" aria-label="Til salg nu"><div class="snor" aria-hidden="true"><i></i></div><div class="rlot"><div><h2></h2><p class="note"></p></div><div class="ur num"></div></div>
<div class="rpris"><div><small></small><strong class="num"></strong></div><div class="knap"></div></div><p class="hint" role="status"></p><div class="loft"></div></section>
<div class="faner" role="tablist"><button type="button" role="tab" data-f="chat">Chat</button><button type="button" role="tab" data-f="ting">Næste ting</button></div>
<div class="chat" role="log" aria-live="off" aria-label="Chat" tabindex="0"></div><div class="ting" hidden></div>
<form class="skriv"><label class="sr" for="besked">Skriv i chatten</label><input id="besked" maxlength="140" autocomplete="off" placeholder="Skriv til ${s.navn}"><button class="send" aria-label="Send">${ikon.send}</button><button class="kast" type="button" aria-label="Kast en blomst"><img src="rum/img/blomst.webp" alt=""></button><button class="vting" type="button">Næste ting</button></form></aside>
<div class="pakke" id="pakke" role="dialog" aria-label="Din pakke" tabindex="-1" hidden></div>`;
 if(!LOG[s.id]){LOG[s.id]=[['','Chatten er et eksempel','sys']];for(let i=0;i<4;i++)LOG[s.id].push([PUB[1+(i*2+s.navn.length)%5],HEP[(i*3+s.navn.length)%HEP.length],''])}
 LOG[s.id].forEach(linje);const c=$('.chat');c.scrollTop=c.scrollHeight;folg();tegn();ting();antal();fane('chat');clearTimeout(chatT);chatT=setTimeout(snak,2200);
 const nu=$('.rail [aria-current]');if(nu)nu.scrollIntoView({block:'nearest'});$('h1').focus({preventScroll:true})}
function ud(){clearTimeout(chatT);clearTimeout(vundetT);document.documentElement.classList.remove('irum');document.title='Bydr';R.hidden=true;R.innerHTML='';s=null}
const sat=(e,t)=>{if(e.textContent!==t)e.textContent=t},html=(e,t)=>{if(e._h!==t)e.innerHTML=e._h=t};
const folg=()=>{const b=$('.folg'),a=B.folger(s.id);b.textContent=a?'Følger':'Følg';b.setAttribute('aria-pressed',a)};
const naeste=()=>s.fo?s.pris+25:s.pris;

/* ---- buddene ---- */
function tegn(){if(!s||R.hidden)return;const jeg=s.fo===mig(),med=s.bud.some(x=>x[0]===mig()),p=naeste();
 sat($('.auk h2'),s.lot[0]);sat($('.note'),s.lot[1]);sat($('.auk .ur'),s.pause?'Slut':s.tid+' sek');$('.auk .ur').className='ur num'+(!s.pause&&s.tid<=3?' hot':'');
 $('.snor i').style.width=(s.pause?0:Math.min(s.tid,20)*5)+'%';
 sat($('.rpris small'),s.pause?(s.fo?'Hammerslag':'Ikke solgt'):jeg?'Du fører':s.fo?s.fo+(med?' overbød dig':' fører'):'Startbud');$('.rpris small').className=jeg||(med&&!s.pause)?'jeg':'';sat($('.rpris strong'),kr(s.pris));
 if(s.pause||jeg)forsteBud=false;
 html($('.knap'),s.pause?'<span class="byd vent">Næste ting om lidt</span>':jeg?'<span class="byd fo">Du fører</span>':`<button type="button" class="byd num" data-b>${forsteBud?'Ja, byd':'Byd'} ${kr(p)}</button>`);
 R.classList.toggle('sikker',forsteBud);
 if(forsteBud)html($('.loft'),`<p class="binder">Dit bud er bindende. Vinder du, betaler du <b class="num">${kr(p)}</b> og ${FRAGT} kr i fragt. Vi spørger kun første gang.</p><button type="button" class="lnk" data-nej>Fortryd</button>`);
 else if(s.loft)html($('.loft'),`<p>Vi byder for dig op til <b class="num">${kr(s.loft)}</b></p><button type="button" class="lnk" data-fjern>Stop</button>`);
 else if(loftAaben&&!s.pause){loftTal=Math.max(loftTal,p);html($('.loft'),`<div class="trin"><button type="button" data-l="-25" aria-label="25 kr mindre"${loftTal<=p?' disabled':''}>−</button><b class="num" aria-live="polite">${kr(loftTal)}</b><button type="button" data-l="25" aria-label="25 kr mere">+</button></div><button type="button" class="saet" data-saet>Sæt loft</button><p class="lille">Vi byder 25 kr ad gangen for dig, aldrig over dit loft. Dine bud er bindende.</p>`)}
 else html($('.loft'),s.pause?'<p>&nbsp;</p>':`<p>Fragt ${FRAGT} kr, kun én gang pr. show</p><button type="button" class="lnk" data-aabn>Sæt et loft</button>`)}
function hint(t){const h=$('.hint');h.textContent=t;clearTimeout(hint.t);hint.t=setTimeout(()=>{if($('.hint'))$('.hint').textContent=''},3200)}
function byd(){if(s.pause||s.fo===mig())return;
 if(!forsteBud&&!B.bruger().okbud){forsteBud=true;tegn();$('[data-b]').focus();return}
 /* aldrig et andet beloeb end det, der stod, da man trykkede */
 if(performance.now()-skift<450)return hint(`Prisen steg lige. Tryk igen, hvis du vil byde ${kr(naeste())}.`);
 B.bruger().okbud=true;B.gem();forsteBud=false;B.lagBud(s,mig());s.max=Math.max(s.max,s.pris+25);tegn()}

/* ---- publikum ---- */
function hop(i,t){const p=$('.p'+i);if(!p)return;if(!ro)p.lastChild.animate([{transform:'none'},{transform:'translateY(6px) scale(1.06,.9)',offset:.2},{transform:'translateY(-30px) scale(.96,1.06)',offset:.5},{transform:'translateY(3px) scale(1.04,.95)',offset:.82},{transform:'none'}],{duration:620,easing:'ease-out'});
 if(t){const b=p.firstChild;b.textContent=t;b.className='on';clearTimeout(p._t);p._t=setTimeout(()=>b.className='',1700)}}
const plads=n=>n===mig()?1:[0,3,4,5,6,8][Math.max(1,PUB.indexOf(n))]||2;
function blomst(){const r=R.hidden?null:$('.regn');if(!r||r.children.length>14||document.hidden)return;const e=new Image;e.src='rum/img/blomst.webp';e.alt='';const z=26+Math.random()*26;e.style.cssText=`width:${z}px;left:${innerWidth<1001?62+Math.random()*28:6+Math.random()*86}%`;r.append(e);
 if(ro){setTimeout(()=>e.remove(),900);return}const x=Math.random()*70-35,d=Math.random()*260-130;
 e.animate([{transform:'translate(0,40px) scale(.4)',opacity:0},{opacity:1,offset:.12},{transform:`translate(${x}px,-${r.clientHeight*.32}px) rotate(${d/2}deg)`,offset:.55},{transform:`translate(${-x/2}px,-${r.clientHeight*.62}px) rotate(${d}deg)`,opacity:0}],{duration:2600+Math.random()*900,easing:'cubic-bezier(.2,.6,.5,1)'}).onfinish=()=>e.remove()}

/* ---- varer og pakke ---- */
function ting(){const n=s.lots.length;$('.ting').innerHTML='<ol>'+s.lots.map((_,i)=>s.lots[(s.i+i)%n]).slice(1).map((l,i)=>`<li><i><img src="img/kat-${B.kn(s.kat)[2]}.webp" alt=""></i><div><b>${l[0]}</b><small>${l[1]} · fra <span class="num">${kr(l[2])}</span></small></div><button type="button" class="folg" data-sig="${esc(l[0])}" aria-pressed="${sigTil.has(s.id+l[0])}" aria-label="Sig til, når ${esc(l[0])} kommer">${sigTil.has(s.id+l[0])?'Vi siger til':'Sig til'}</button></li>`).join('')+'</ol>'}
function fane(k){vist=k;R.classList.toggle('visting',k==='ting');$('.ting').hidden=k!=='ting';R.querySelectorAll('.faner button').forEach(b=>b.setAttribute('aria-selected',b.dataset.f===k));$('.vting').setAttribute('aria-expanded',k==='ting');if(k==='chat'){const c=$('.chat');c.scrollTop=c.scrollHeight}}
const antal=()=>{const n=(B.bruger().pakke||[]).length,b=$('.pk b');b.textContent=n;b.hidden=!n;$('.pk').setAttribute('aria-label','Din pakke, '+n+(n===1?' ting':' ting'))};
function pakke(vis){const d=$('.pakke');d.hidden=!vis;$('.pk').setAttribute('aria-expanded',vis);if(!vis)return;const P=B.bruger().pakke||[],g={};P.forEach(x=>(g[x[0]]=g[x[0]]||[]).push(x));
 d.innerHTML=`<div class="ph"><h2>Din pakke</h2><button type="button" class="luk" aria-label="Luk">×</button></div>`+(P.length?Object.entries(g).map(([id,l])=>`<section><h3>Fra ${f(id).navn}</h3>${l.map(x=>`<p><span>${esc(x[1])}</span><b class="num">${kr(x[2])}</b></p>`).join('')}<p class="fr"><span>Fragt, én gang</span><b class="num">${FRAGT} kr</b></p></section>`).join('')+`<p class="alt"><span>I alt</span><b class="num">${kr(P.reduce((a,x)=>a+x[2],0)+FRAGT*Object.keys(g).length)}</b></p><p class="lille">Du betaler samlet, når showet slutter.</p>`:`<div class="ptom"><img src="img/maskot-kig.webp" alt=""><b>Her er plads til noget godt</b><p>Det, du vinder, lægger sig her. Du betaler samlet, når showet slutter.</p></div>`);d.focus()}

/* ---- beskeder fra motoren ---- */
Object.assign(B.paa,{rum:aabn,ud,tik:tegn,
bud(x,n){if(x!==s)return;if(n!==mig())skift=performance.now();hop(plads(n),(n===mig()?'Du byder ':n+' byder ')+kr(x.pris));if(n===mig())for(let i=0;i<3;i++)setTimeout(blomst,i*160);tegn()},
slut(x){if(!x.fo)return;const jeg=x.fo===mig();sig(x.id,'',jeg?`Du vandt ${x.lot[0]} for ${kr(x.pris)}`:`${x.fo} vandt ${x.lot[0]} for ${kr(x.pris)}`,'sys');if(x!==s)return;
 $('.rs').innerHTML=jeg?`<div class="vundet" role="status"><img src="rum/img/vinder.webp" alt=""><b>Den er din!</b><span>${esc(x.lot[0])} for <span class="num">${kr(x.pris)}</span></span><small>Den ligger i din pakke.</small></div>`:`<div class="solgt num">Solgt til ${esc(x.fo)} for ${kr(x.pris)}</div>`;
 [1,2,3,4,5,6,7,8].forEach(i=>setTimeout(()=>hop(i),Math.random()*260));for(let i=0;i<(jeg?12:3);i++)setTimeout(blomst,i*110);
 antal();if(jeg){const k=$('.pk');k.classList.remove('bump');void k.offsetWidth;k.classList.add('bump')}
 R.classList.toggle('vandt',jeg);clearTimeout(vundetT);vundetT=setTimeout(()=>{R.classList.remove('vandt');if($('.rs'))$('.rs').innerHTML=''},jeg?5200:3800)},
ny(x){if(sigTil.delete(x.id+x.lot[0]))B.toast(`Nu kommer ${x.lot[0]} hos ${x.navn}`);if(x!==s)return;loftAaben=forsteBud=false;loftTal=0;ting();tegn()}});

/* ---- klik ---- */
R.addEventListener('click',e=>{if(!s)return;const b=e.target.closest('button');if(!e.target.closest('.pakke,.pk')&&!$('.pakke').hidden)pakke(false);if(!b)return;const d=b.dataset;
 if('b'in d)byd();else if('nej'in d){forsteBud=false;tegn();$('[data-b]')&&$('[data-b]').focus()}
 else if('aabn'in d){loftAaben=true;loftTal=naeste()+100;tegn();$('[data-saet]').focus()}
 else if('l'in d){loftTal=Math.max(naeste(),loftTal+ +d.l);tegn();const n=$(`[data-l="${d.l}"]`);(n&&!n.disabled?n:$('[data-l="25"]')).focus()}
 else if('saet'in d){s.loft=loftTal;loftAaben=false;B.bruger().okbud=true;B.gem();tegn();$('[data-fjern]').focus()}
 else if('fjern'in d){s.loft=0;tegn();$('[data-aabn]')&&$('[data-aabn]').focus()}
 else if(d.f)fane(d.f);else if(b.matches('.vting'))fane(vist==='ting'?'chat':'ting');
 else if(d.sig){const k=s.id+d.sig;sigTil.has(k)?sigTil.delete(k):sigTil.add(k);ting();[...R.querySelectorAll('[data-sig]')].find(x=>x.dataset.sig===d.sig).focus()}
 else if(b.matches('.kast')){blomst();blomst();hop(1)}
 else if(b.matches('.pk'))pakke($('.pakke').hidden);else if(b.matches('.luk')){pakke(false);$('.pk').focus()}
 else if(b.matches('.rsael .folg')){const l=B.bruger().folg,i=l.indexOf(s.id);i<0?l.push(s.id):l.splice(i,1);B.gem();folg()}});
R.addEventListener('submit',e=>{e.preventDefault();const i=$('#besked'),t=i.value.trim();if(!t)return;i.value='';const id=s.id,n=s.navn;if(vist!=='chat')fane('chat');sig(id,mig(),t,'mig');const c=$('.chat');c.scrollTop=c.scrollHeight;hop(1);
 if(t.includes('?'))setTimeout(()=>sig(id,n,rnd(SVAR).replace('{n}',mig()),'salg'),2400)});
document.addEventListener('keydown',e=>{if(e.key!=='Escape'||!s)return;if(!$('.pakke').hidden){pakke(false);$('.pk').focus()}else if(vist==='ting'&&innerWidth<1001)fane('chat')});
if(B.aaben)aabn(B.aaben)})();
