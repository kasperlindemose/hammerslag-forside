/* BYDR EFTER LOGIN. Rammen (topbjaelke, sidebjaelke, bundmenu), Hjem, Gennemse, kategorier og soeg.
   Moenstrene er dem, folk kender fra Twitch og Whatnot. Alt vises kun, naar det findes i snart/data.js eller er brugerens eget. */
(()=>{const B=window.Bydr,DB=window.BYDR_DATA,{esc,tal,kr,f,G}=B,$=s=>document.querySelector(s),b=()=>B.bruger(),ik=B.ik,IK=B.IK;
document.body.classList.add('aegte');
Object.assign(IK,{hus:ik('<path d="M4 11 12 4.500 20 11M6 9.500V19.500h12V9.500M10 19.500v-5h4v5"/>'),gitter:ik('<rect x="4" y="4" width="7" height="9" rx="2"/><rect x="13" y="4" width="7" height="6" rx="2"/><rect x="4" y="15" width="7" height="5" rx="2"/><rect x="13" y="12" width="7" height="8" rx="2"/>'),soeg:ik('<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500"/>'),klap:ik('<path d="M14 7l-5 5 5 5M19 7l-5 5 5 5"/>'),kal:ik('<rect x="4" y="5.500" width="16" height="15" rx="3"/><path d="M4 10.500h16M8.500 3v4M15.500 3v4"/>'),seer:ik('<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/>',18),hammer:ik('<path d="m8.500 9.500 6 6M13.500 4.500l6 6M7 11l6-6M13 17l6-6M11 12.500 4 19.500"/>')});

/* ---- kategorierne: coverfarve, kort tekst og det, man finder der ---- */
const KD={dame:['#f6c3cd','Kjoler, jakker og fund fra klædeskabet.',['Kjoler','Jakker','Tasker'],'mode'],kort:['#cfc8f2','Enkeltkort, graderede kort og uåbnede pakker.',['Enkeltkort','Graderet','Pakker'],'saml'],sko:['#f7c9b0','Sneakers, støvler og par, der ikke bliver lavet mere.',['Sneakers','Støvler','Løb'],'mode'],skoenhed:['#f5dfae','Parfume, makeup og pleje.',['Parfume','Makeup','Pleje'],'mode'],herre:['#c9d6c0','Jakker, trøjer og det gode tøj.',['Jakker','Trøjer','Vintage'],'mode'],elektronik:['#bcd5e6','Lyd, kameraer og spil.',['Lyd','Kamera','Spil'],'hjem'],smykker:['#f2b9bd','Guld, sølv og ure med en historie.',['Guld','Sølv','Ure'],'saml'],bolig:['#d3dfc4','Lamper, keramik og ting til hjemmet.',['Lamper','Keramik','Tekstil'],'hjem'],andet:['#f9d3c4','Alt det, der ikke passer andre steder.',['Fund','Gaver','Overraskelser'],'hjem']};
const KAT=B.KAT,kn=B.kn,lille=t=>t[0].toLowerCase()+t.slice(1);
const cover=(k,kl='')=>`<span class="by-cov ${kl}" style="--k:${KD[k][0]}"><img src="nyt/img/${k}.webp" alt="" width="640" height="640" loading="lazy"></span>`;

/* ---- data: kun rigtige shows ---- */
const live=k=>B.iLuften().filter(s=>!k||s.kat===k),plan=k=>B.KOM.filter(x=>!k||x[5]===k);
const mine=()=>(b().shows||[]).filter(x=>x.st!=='slut').sort((a,c)=>a.dato-c.dato);
const oens=()=>b().onsk=b().onsk||[],saelgere=k=>DB.saelgere.filter(s=>!k||s.kat===k);
const bill=x=>x.img||(x.lots.find(l=>l.img)||{}).img;
const seere=n=>n>=5?`<span class="by-se num">${IK.seer}<span class="sr">Seere: </span>${tal(n)}</span>`:'';
const LIVE='<span class="by-live">Live</span>';

/* ---- kort ---- */
const strk=s=>`<a class="by-str" href="#show-${s.id}"><span class="by-pic">${B.medie(s,'')}${LIVE}${seere(s.s)}</span><span class="by-inf"><i class="av" style="${B.avS(s)}"></i><span><b>${esc(s.t)}</b><small>${esc(s.navn)}</small><small>${kn(s.kat)[1]}</small></span></span></a>`;
const komk=x=>{const s=f((DB.saelgere.find(s=>s.navn===x[4])||{}).id);return `<a class="by-sho" href="#snart-${x[0]}"><span class="by-pic h">${s?B.medie(s,''):cover(x[5])}<span class="by-tid">${IK.kal}${B.hvornaar(x)}</span></span><span class="by-inf"><span><b>${esc(x[3])}</b><small>${esc(x[4])} · ${kn(x[5])[1]}</small></span></span></a>`};
const mink=x=>`<a class="by-sho" href="#saelg-show-${x.id}"><span class="by-pic h">${bill(x)?`<img src="${bill(x)}" alt="">`:cover(x.kat)}<span class="by-tid">${IK.kal}${B.naar(x.dato)}</span></span><span class="by-inf"><span><b>${esc(x.t)}</b><small>Dit show · ${x.lots.length===1?'1 vare':x.lots.length+' varer'}</small></span></span></a>`;
const katk=([k,n])=>{const a=live(k).length,p=plan(k).length;return `<a class="by-kat" href="#kategori-${k}">${cover(k)}<b>${n}</b><small>${a?`<i class="by-prik"></i>${a} live nu`:p?p+' på programmet':KD[k][2].slice(0,2).join(' og ').replace(/ og (.)/,(m,c)=>' og '+c.toLowerCase())}</small></a>`};
/* ledige tider de naeste aftener: rigtige pladser, man kan tage */
const klok=d=>d.getHours()+'.'+B.plads(d.getMinutes()),dagn=d=>B.naar(d).split(' kl.')[0];
const tider=n=>{const l=[],nu=Date.now();for(let d=0;l.length<n&&d<8;d++)for(const[h,m]of[[19,0],[20,30]]){const t=new Date();t.setDate(t.getDate()+d);t.setHours(h,m,0,0);if(t-nu>36e5&&!mine().some(x=>Math.abs(x.dato-t)<36e5)&&l.length<n)l.push(t)}return l};
const FAR=['dame','kort','bolig','sko','elektronik','skoenhed'];
const ledig=(d,i,k)=>`<button type="button" class="by-sho by-led" data-g="ntid" data-v="${+d}" data-nk="${k||''}" style="--k:${KD[k||FAR[i%6]][0]}"><span class="by-pic h"><span class="by-dag">${dagn(d)}</span><strong class="num">${klok(d)}</strong><span class="by-tag">Ledig plads</span></span><span class="by-inf"><span><b>Tag pladsen</b><small>Planlæg dit show</small></span></span></button>`;
const raek=(id,t,h,x='',a='')=>`<section class="by-r" id="${id}"><div class="by-hd"><h2>${t}</h2>${x}</div>${a?`<p class="by-un">${a}</p>`:''}${h}</section>`;
const mere=(h,t='Vis mere')=>`<a class="by-mere" href="#${h}">${t}${IK.pil}</a>`;
const inv=(t,p,k,i='',kl='')=>`<div class="by-inv ${kl}">${i?`<img src="${i}" alt="" loading="lazy">`:''}<div><h2>${t}</h2><p>${p}</p>${k}</div></div>`;
const startK=(k,t='Gå live',kl='pink')=>`<button type="button" class="btn ${kl}" data-g="nstart" data-v="${k||''}">${t}</button>`;

/* ---- rammen ---- */
const krop=document.createElement('div');krop.id='ramme';krop.hidden=true;
krop.innerHTML=`<header class="by-top"><button type="button" class="by-spring">Spring menuen over</button><div class="by-v"><a class="by-logo" href="#live" aria-label="Bydr, hjem"><i></i><span>Bydr</span></a><nav aria-label="Hovedmenu"><a href="#folger" data-m="folger">Følger</a><a href="#gennemse" data-m="gennemse">Gennemse</a></nav></div>
<form class="by-soeg" role="search"><label class="sr" for="by-q">Søg på Bydr</label><input id="by-q" type="search" placeholder="Søg" autocomplete="off"><button aria-label="Søg">${IK.soeg}</button></form>
<div class="by-h"><a class="by-ik by-mob" href="#soeg" aria-label="Søg">${IK.soeg}</a><button type="button" class="btn pink by-gaa" data-g="nstart">${IK.kamera}<span>Gå live</span></button><a class="by-ik klokke" href="#beskeder" data-m="beskeder">${IK.klokke}<b class="num" hidden></b><span class="sr">Aktivitet</span></a><a class="by-ik by-desk pklink" href="#koeb" data-m="koeb">${IK.pose}<b class="num nkb" hidden></b><span class="sr">Mine køb</span></a><div class="by-me me" id="by-me"></div></div></header>
<aside class="by-side" aria-label="Følger og kategorier"><button type="button" class="by-klap" aria-expanded="true">${IK.klap}<span class="sr">Klap sidebjælken sammen</span></button><div id="by-liste"></div></aside>
<nav class="by-bund" aria-label="Menu i bunden"></nav>`;
document.body.prepend(krop);
$('.by-spring').onclick=()=>{const h=[...document.querySelectorAll('h1')].find(e=>e.checkVisibility());if(h){h.tabIndex=-1;h.focus()}};
$('#by-me').append($('#mig'),$('#menu')); /* kontomenuen er den samme som foer */
const smal=()=>{try{return localStorage.getItem('bydr-side')==='smal'}catch(e){return false}};
const klap=s=>{document.documentElement.classList.toggle('by-smal',s);const k=$('.by-klap');k.setAttribute('aria-expanded',!s);k.querySelector('.sr').textContent=s?'Fold sidebjælken ud':'Klap sidebjælken sammen'};
klap(smal());$('.by-klap').onclick=()=>{const s=!document.documentElement.classList.contains('by-smal');klap(s);try{localStorage.setItem('bydr-side',s?'smal':'bred')}catch(e){}};
$('.by-soeg').onsubmit=e=>{e.preventDefault();const q=$('#by-q').value.trim();if(q)location.hash='soeg-'+encodeURIComponent(q)};
const rs=(h,i,n,u,on='',p='')=>`<a class="by-ra" href="#${h}" title="${esc(n)}"${on}>${i}<span><b>${esc(n)}</b><small>${u}</small></span>${p}</a>`;
const side=()=>{const fo=DB.saelgere.filter(s=>B.folger(s.id)&&!B.skjult(s.id)).sort((a,c)=>!!c.live-!!a.live),an=live().filter(s=>!B.folger(s.id)).slice(0,5),o=oens(),m=mine().slice(0,3);
 const sr=s=>rs((s.live?'show-':'saelger-')+s.id,`<i class="av${s.live?' by-ring':' by-off'}" style="${B.avS(s)}"></i>`,s.navn,s.live?kn(s.kat)[1]:'Offline','',s.live?`<em class="num"><i class="by-prik"></i>${s.s>=5?tal(s.s):'Live'}</em>`:'');
 const kr2=k=>rs('kategori-'+k[0],cover(k[0],'mini'),k[1],live(k[0]).length?live(k[0]).length+' live nu':KD[k[0]][2][0],location.hash==='#kategori-'+k[0]?' aria-current="page"':'');
 $('#by-liste').innerHTML=(m.length?`<h2>Dine shows</h2>${m.map(x=>rs('saelg-show-'+x.id,bill(x)?`<i class="av" style="background:url(${bill(x)}) 50%/cover"></i>`:cover(x.kat,'mini'),x.t,B.naar(x.dato))).join('')}`:'')
 +`<h2>Følger</h2>${fo.length||o.length?fo.map(sr).join('')+o.map(k=>kr2(kn(k))).join(''):'<p class="by-tomt">Følg sælgere og kategorier, så står de her.</p>'}`+(an.length?`<h2>Anbefalet</h2>${an.map(sr).join('')}`:'')
 +`<h2>Kategorier</h2>${KAT.filter(k=>!o.includes(k[0])).map(kr2).join('')}`};
const BU=()=>[['live','Hjem',IK.hus],['gennemse','Gennemse',IK.gitter],['saelg','Sælg',IK.kamera],['beskeder','Aktivitet',IK.klokke],['profil','Profil',IK.bruger]];
const aktiv=()=>{const h=location.hash;return /^#(live|top)|^$/.test(h)?'live':/^#(gennemse|kategori|soeg|snart)/.test(h)?'gennemse':/^#(saelg|saelger-mig|bliv)/.test(h)?'saelg':/^#koeb/.test(h)?'koeb':/^#(beskeder)/.test(h)?'beskeder':/^#(folger|saelger)/.test(h)?'folger':/^#(profil|hjaelp|beskyt|regler|privat)/.test(h)?'profil':''};
const ramme=()=>{const ud=!b()||!B.M().nu||location.hash==='#login'||!$('#login').hidden||!$('#rum').hidden||/^#saelg-live-/.test(location.hash);krop.hidden=ud;document.documentElement.classList.toggle('by-paa',!ud);if(ud)return;
 const a=aktiv();side();$('.by-bund').innerHTML=BU().map(([h,t,i])=>`<a href="#${h}"${h===a?' aria-current="page"':''} class="${h==='saelg'?'by-plus':''}"><i${h==='beskeder'?' class="klk"':''}>${i}${h==='beskeder'?'<b class="num" hidden></b>':''}</i>${t}</a>`).join('');
 krop.querySelectorAll('.by-top [data-m]').forEach(e=>e.dataset.m===a?e.setAttribute('aria-current','page'):e.removeAttribute('aria-current'));
 $('#mig').innerHTML=B.vaesen(B.mitV());$('#mnavn').textContent=b().navn;$('#mmail').textContent=B.mail();$('#mlinks').innerHTML=B.menu();if(!/^#soeg-/.test(location.hash)&&document.activeElement!==$('#by-q'))$('#by-q').value='';B.maerke()};
const hoved0=B.hoved,bar0=B.bar;B.hoved=a=>b()?'':hoved0(a);B.bar=a=>b()?'':bar0(a);
new MutationObserver(ramme).observe($('#app'),{attributes:true,attributeFilter:['hidden']});['#kob','#rum','#login'].forEach(s=>new MutationObserver(ramme).observe($(s),{attributes:true,attributeFilter:['hidden']}));
addEventListener('hashchange',()=>setTimeout(ramme));

/* ---- Hjem ---- */
const chips=a=>`<nav class="by-chips" aria-label="Kategorier">${[['live','For dig'],['folger','Følger'],...KAT.map(k=>['kategori-'+k[0],k[1]])].map(([h,t])=>`<a href="#${h}"${h===a?' aria-current="page"':''}>${t}</a>`).join('')}</nav>`;
const hero=()=>{const l=live().sort((a,c)=>c.s-a.s).slice(0,5),x=mine()[0];if(l.length){const s=l[Math.min(hero.i||0,l.length-1)];return `<section class="by-hero by-har" aria-label="Fremhævet show"><a class="by-pic" href="#show-${s.id}">${B.medie(s,'')}${LIVE}${seere(s.s)}</a><div class="by-om"><a class="by-inf" href="#saelger-${s.id}"><i class="av by-ring" style="${B.avS(s)}"></i><span><b>${esc(s.navn)}</b><small>${kn(s.kat)[1]}</small></span></a><h1 tabindex="-1">${esc(s.t)}</h1><p>Lige nu: ${esc(s.lot[0])}</p><a class="btn pink" href="#show-${s.id}">Gå ind i salen</a>${l.length>1?`<div class="by-pr">${l.map((y,i)=>`<button type="button" data-g="nhero" data-v="${i}" aria-label="Vis ${esc(y.navn)}" aria-pressed="${y===s}"></button>`).join('')}</div>`:''}</div></section>`}
 return `<section class="by-hero by-scn"><img src="img/scene.webp" alt="" fetchpriority="high"><div><h1 tabindex="-1">Ingen er live lige nu. Men det kan du være.</h1><p>${x?`Dit næste show er ${lille(B.naar(x.dato))}.`:'Du skal bruge en telefon og noget, du vil sælge.'}</p><div class="by-kn">${x?`<a class="btn pink" href="#saelg-show-${x.id}">Åbn dit show</a>`:startK()}<a class="btn by-glas" href="#gennemse">Se kategorier</a></div></div></section>`};
G.nhero=v=>{hero.i=+v;hjem();$(`[data-g=nhero][data-v="${v}"]`).focus()};
const hjem=B.hjemUd=()=>{const l=live(),k=plan().slice(0,5),m=mine().filter(x=>x.st==='plan').slice(0,3),fo=l.filter(s=>B.folger(s.id)),n=Math.max(0,6-k.length-m.length);
 const R={kat:raek('by-kat','Hvad jagter du?',`<div class="by-kats">${KAT.map(katk).join('')}</div>`,mere('gennemse')),
 kom:raek('by-kom',k.length||m.length?'Kommende shows':'Tag en plads i programmet',`<div class="by-sk">${m.map(mink).join('')}${k.map(komk).join('')}${tider(n).map((d,i)=>ledig(d,i)).join('')}</div>`,k.length?mere('snart'):'',k.length?'':'Vælg en aften, og planlæg dit show. Du kan altid flytte det.'),
 live:raek('by-nu','Live nu',l.length?`<div class="by-gr">${l.slice(0,8).map(strk).join('')}</div>`:inv('Salen er tom. Lige nu.','Den første, der går live, står øverst på hele siden.',startK(),'img/trin/live.webp','by-bred'),l.length>8?mere('gennemse-live'):''),
 fo:raek('by-fo','Fra sælgere, du følger',fo.length?`<div class="by-gr">${fo.map(strk).join('')}</div>`:inv('Følg sælgere, så står de her.','Følg en kategori i mellemtiden, så ligger den altid klar i siden.',`<div class="by-fk">${KAT.filter(k=>!oens().includes(k[0])).slice(0,4).map(k=>`<button type="button" class="by-chip" data-g="nfk" data-v="${k[0]}" aria-pressed="false">${IK.plus}${k[1]}</button>`).join('')}</div>`,'','by-let')),
 sae:`<section class="by-sae"><div><h2>Sælg på Bydr. Gå live fra din telefon.</h2><p>Det er gratis at åbne en butik og holde shows.</p><ul><li><b class="num">0 kr</b>at starte</li><li><b class="num">${DB.gebyr} %</b>når du sælger</li><li><b class="num">${DB.fragt} kr</b>i fragt, som køberen betaler</li></ul><a class="btn pink" href="#saelg">${b().butik?'Åbn din butik':'Opret din butik'}</a></div><img src="img/trin/butik.webp" alt="" loading="lazy" width="1200" height="960"></section>`};
 $('#hjem').innerHTML=chips('live')+hero()+(l.length?[R.live,R.fo,R.kom,R.kat]:[R.kat,R.kom,R.live,R.fo]).join('')+R.sae+fod()};
const fod=()=>`<footer class="by-fod"><span>© ${new Date().getFullYear()} Bydr</span><nav aria-label="Hjælp og regler"><a href="#hjaelp">Hjælp</a><a href="#beskyt">Køberbeskyttelse</a><a href="#regler">Regler</a><a href="#privatliv">Privatliv</a></nav></footer>`;
/* de gamle felter paa hjem bliver ikke tegnet mere */
B.hjemScene=B.hjemKat=B.hjemSide=()=>{};

/* ---- valg, der huskes paa enheden ---- */
const videre=i=>{b().ide=i;B.nyPlan();B.gem();location.hash=b().butik?'saelg-nyt':'saelg'};
G.nstart=v=>{const x=mine()[0];if(!v&&x)return location.hash='saelg-'+(x.st==='live'?'live':x.lots.length?'klar':'show')+'-'+x.id;if(!v&&!b().butik)return location.hash='saelg';videre(v?{k:v}:{})};
G.ntid=(v,e)=>videre({d:+v,...(e.dataset.nk?{k:e.dataset.nk}:{})});
G.nfk=(v,e)=>{const o=oens(),i=o.indexOf(v),y=scrollY;i<0?o.push(v):o.splice(i,1);B.gem();ramme();location.hash.startsWith('#kategori')||location.hash.startsWith('#gennemse')?B.visSide():hjem();scrollTo({top:y,behavior:'instant'});B.toast(i<0?`Du følger ${lille(kn(v)[1])}`:`Du følger ikke ${lille(kn(v)[1])} mere`);const n=$(`[data-g=nfk][data-v="${v}"]`);n&&n.focus({preventScroll:true})};
[krop,$('#app')].forEach(e=>e.addEventListener('click',e=>{const g=e.target.closest('[data-g]');if(!g||!G[g.dataset.g]||g.closest('#kob'))return;e.preventDefault();G[g.dataset.g](g.dataset.v,g,e)}));

/* ---- Gennemse, kategori og soeg ---- */
const ud=(t,h)=>{document.title=t+' · Bydr';return `<main class="by-ind">${h}${fod()}</main>`};
const fane=(l,a)=>`<nav class="by-faner" aria-label="Visning">${l.map(([h,t])=>`<a href="#${h}"${h===a?' aria-current="page"':''}>${t}</a>`).join('')}</nav>`;
const GR=[['','Alle'],['mode','Mode og skønhed'],['saml','Samling'],['hjem','Hjem og teknik']];let gr='',so='az';
const gennemse=v=>{const l=live();return ud('Gennemse',`<h1 tabindex="-1" class="by-h1">Gennemse</h1>${fane([['gennemse','Kategorier'],['gennemse-live','Live nu']],v?'gennemse-live':'gennemse')}
 <div class="by-vaerk"><div class="by-chips" role="group" aria-label="Vis">${GR.map(([k,t])=>`<button type="button" data-g="ngr" data-v="${k}" aria-pressed="${gr===k}">${t}</button>`).join('')}</div><label class="by-sort">Sortér<select id="by-so"><option value="az"${so==='az'?' selected':''}>A til Å</option><option value="live"${so==='live'?' selected':''}>Flest live</option></select></label></div>
 ${v?(x=>x.length?`<div class="by-gr">${x.map(strk).join('')}</div>`:inv('Ingen er live lige nu. Men det kan du være.','Gå live, så står dit show her.',startK(),'img/trin/live.webp','by-bred')+raek('by-kom2','Tag en plads i programmet',`<div class="by-sk">${tider(6).map((d,i)=>ledig(d,i)).join('')}</div>`))(l.filter(s=>!gr||KD[s.kat][3]===gr).sort((a,c)=>so==='live'?c.s-a.s:a.navn.localeCompare(c.navn,'da')))
 :`<div class="by-kats stor">${KAT.filter(k=>!gr||KD[k[0]][3]===gr).sort((a,c)=>so==='live'?live(c[0]).length-live(a[0]).length||a[1].localeCompare(c[1],'da'):a[1].localeCompare(c[1],'da')).map(katk).join('')}</div>`}`)};
G.ngr=v=>{gr=v;B.gen(`[data-g=ngr][data-v="${v}"]`)};$('#kob').addEventListener('change',e=>{if(e.target.id==='by-so'){so=e.target.value;B.gen('#by-so')}});
const kategori=(k,v='live')=>{const x=kn(k);if(!x)return B.skift('#gennemse');const n=x[1],l=live(k),p=plan(k),m=mine().filter(s=>s.kat===k&&s.st==='plan'),s=saelgere(k),fo=oens().includes(k),h='kategori-'+k;
 const D={live:()=>l.length?`<div class="by-gr">${l.map(strk).join('')}</div>`:inv(`Vær den første live med ${lille(n)}.`,'Dit show får hele siden for sig selv.',startK(k,'Start et show her'),'img/trin/live.webp','by-bred'),
 kommende:()=>`<div class="by-sk">${m.map(mink).join('')}${p.map(komk).join('')}${tider(Math.max(0,6-p.length-m.length)).map((d,i)=>ledig(d,i,k)).join('')}</div>`,
 saelgere:()=>s.length?`<div class="by-sl">${s.map(s=>`<a href="#saelger-${s.id}"><i class="av" style="${B.avS(s)}"></i><b>${esc(s.navn)}</b></a>`).join('')}</div>`:inv(`Har du ${lille(n)}, du vil af med?`,'Åbn en butik, så kan købere finde dig her.',`<a class="btn pink" href="#saelg">${b()&&b().butik?'Åbn din butik':'Opret din butik'}</a>`,'img/trin/butik.webp','by-bred')};
 return ud(n,`<a class="by-sti" href="#gennemse">${IK.tilb}Gennemse</a><section class="by-ban" style="--k:${KD[k][0]}"><div><h1 tabindex="-1">${n}</h1><p>${KD[k][1]}</p><div class="by-tags">${KD[k][2].map(t=>`<span>${t}</span>`).join('')}</div><button type="button" class="btn by-fb" data-g="nfk" data-v="${k}" aria-pressed="${fo}">${fo?IK.ok+'Følger':IK.hjerte+'Følg kategori'}</button></div><img src="nyt/img/${k}.webp" alt="" width="640" height="640"></section>
 ${fane([[h,'Live'],[h+'-kommende','Kommende'],[h+'-saelgere','Sælgere']],v==='live'?h:h+'-'+v)}${D[v]()}${v==='live'?raek('by-kom3','Kommende shows',D.kommende()):''}${raek('by-fl','Andre kategorier',`<div class="by-kats">${KAT.filter(y=>y[0]!==k).map(katk).join('')}</div>`,mere('gennemse'))}`)};
const soeg=q0=>{let q='';try{q=decodeURIComponent(q0||'')}catch(e){}const s=q.toLowerCase(),ha=t=>t.toLowerCase().includes(s),ks=s?KAT.filter(k=>ha(k[1]+' '+KD[k[0]][1]+' '+KD[k[0]][2].join(' '))):[],l=s?live().filter(x=>ha(x.t+' '+x.navn+' '+x.lots.map(y=>y[0]).join(' '))):[],m=s?mine().filter(x=>ha(x.t+' '+x.lots.map(y=>y.n||y[0]||'').join(' '))):[];
 setTimeout(()=>{const i=innerWidth<=1000?$('#by-q2'):null;if(i&&!q)i.focus();if(q)$('#by-q').value=q});
 return ud(q?'Søg: '+q:'Søg',`<h1 tabindex="-1" class="by-h1">${q?`Søgning: ${esc(q)}`:'Søg'}</h1><form class="by-soeg by-s2" role="search"><label class="sr" for="by-q2">Søg på Bydr</label><input id="by-q2" type="search" placeholder="Fx sneakers eller kort" value="${esc(q)}" autocomplete="off"><button aria-label="Søg">${IK.soeg}</button></form>
 ${l.length?raek('s-l','Live nu',`<div class="by-gr">${l.map(strk).join('')}</div>`):''}${m.length?raek('s-m','Dine shows',`<div class="by-sk">${m.map(mink).join('')}</div>`):''}${ks.length?raek('s-k','Kategorier',`<div class="by-kats">${ks.map(katk).join('')}</div>`):''}
 ${q&&!l.length&&!m.length&&!ks.length?inv('Den er her ikke endnu.',`Ingen sælger ${esc(q)} lige nu. Måske er det dig, der skal?`,startK('','Sælg noget'),'img/maskot-kig.webp','by-let by-mas'):''}${ks.length&&q?'':raek('s-a',q?'Kig her i stedet':'Alle kategorier',`<div class="by-kats">${KAT.map(katk).join('')}</div>`)}`)};
$('#kob').addEventListener('submit',e=>{if(!e.target.classList.contains('by-s2'))return;e.preventDefault();const q=$('#by-q2').value.trim();if(q)location.hash='soeg-'+encodeURIComponent(q)});
B.sider.unshift([/^#gennemse(-live)?$/,gennemse],[/^#kategori-([a-z]+?)(?:-(kommende|saelgere))?$/,(k,v)=>kategori(k,v)],[/^#soeg(?:-(.*))?$/,soeg]);
})();
