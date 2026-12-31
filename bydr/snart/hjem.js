/* Den indloggede side, foer der er rigtige shows: scenen er ledig, programmet er aabent, og man kan oeve sig.
   Alt her er aegte: brugerens egne shows, ledige tider og oenske-kategorier. */
(()=>{const B=window.Bydr;if(window.BYDR_DATA.saelgere.length)return;const $=s=>document.querySelector(s),{esc,G,IK}=B,b=()=>B.bruger(),
 klok=d=>d.getHours()+'.'+B.plads(d.getMinutes()),stor=t=>t[0].toUpperCase()+t.slice(1),dag=d=>stor(B.naar(d).split(' kl.')[0]);
document.body.classList.add('aegte');IK.hammer=B.ik('<path d="m8.500 9.500 6 6M13.500 4.500l6 6M7 11l6-6M13 17l6-6M11 12.500 4 19.500"/>');IK.hus=B.ik('<path d="M4 11 12 4.500 20 11M6 9.500V19.500h12V9.500M10 19.500v-5h4v5"/>');
const mine=()=>(b().shows||[]).filter(x=>x.st!=='slut').sort((a,c)=>a.dato-c.dato),
 billede=x=>x.img||(x.lots.find(l=>l.img)||{}).img||`img/kat-${B.kn(x.kat)[2]}.webp`,start=()=>b().butik?'#saelg-nyt':'#saelg';
const IDE=[['Tøjet, du aldrig går med','dame','snart/img/u2-2.webp'],['Kortene fra skuffen','kort','snart/img/u1-2.webp'],['Sko, der fortjener nye fødder','sko','snart/img/u4-1.webp'],['Lamper og ting til hjemmet','bolig','snart/img/u7-0.webp']];

/* knapper oeverst og i siden */
$('.srch').hidden=true;
$('.srch').insertAdjacentHTML('afterend','<a class="btn h-live" data-g="hstart" href="#saelg">'+IK.kamera+'<span>Nyt show</span></a>');
$('#kommende').hidden=true;$('#livenu').hidden=true;
$('#storskaerm').insertAdjacentHTML('afterend','<section class="sec" id="h-prog"></section><section class="sec" id="h-ide"></section><section class="sec" id="h-trin"></section>');
$('#kategorier h2').textContent='Hvad vil du gerne se?';$('#kategorier .hd').insertAdjacentHTML('afterend','<p class="h-un">Vælg det, du kan lide, så husker vi det, til Bydr åbner.</p>');
$('#kategorier .wrap').insertAdjacentHTML('beforeend','<p class="h-un h-svar" id="h-svar" role="status"></p>');

/* ---- den store skaerm ---- */
const om=t=>{let m=Math.max(0,Math.ceil((t-Date.now())/6e4));const d=m/1440|0,h=(m%1440)/60|0;m%=60;return [[d,d===1?'dag':'dage'],[h,h===1?'time':'timer'],[m,'min.']].filter((x,i)=>i===2&&!d||i<2&&x[0]).map(x=>`<span><b class="num">${x[0]}</b>${x[1]}</span>`).join('')};
B.hjemScene=()=>{const l=mine(),x=l.find(x=>x.st==='live')||l[0],n=x&&x.lots.length;$('.vindue').className='vindue h-vin';
 $('#stage').onclick=null;$('#stage').innerHTML=x&&x.st!=='live'&&(x.img||x.lots.some(l=>l.img))?`<img class="bag" src="${billede(x)}" alt=""><img class="frem" src="${billede(x)}" alt=""><div class="tags"><span class="tag num">Dit show</span></div>`:'<img src="img/scene.webp" alt="Maskotten står på en scene og peger på en ledig plads i lyset">';
 $('#panel').innerHTML=x&&x.st==='live'?`<h2 tabindex="-1">${B.GP?'Din generalprøve kører':'Du er live nu'}</h2><p>${esc(x.t)} er i gang.</p><a class="btn pink" href="#saelg-live-${x.id}">Tilbage til dit show</a>`
 :x?`<p class="h-lille">${B.naar(x.dato)}</p><h2 tabindex="-1">${esc(x.t)}</h2><div class="h-ur" id="h-ur">${om(x.dato)}</div><a class="btn pink" href="#saelg-${n?'klar':'show'}-${x.id}">${n?B.liveT:'Læg varer i'}</a><a class="btn x-lys" href="#saelg-show-${x.id}">Åbn dit show</a><small>${n?`${n===1?'1 vare ligger':n+' varer ligger'} klar.`:'Showet mangler varer.'} Kun du kan se det, til Bydr åbner.</small>`
 :`<h2 tabindex="-1">Scenen er din</h2><p>Bydr åbner snart. Gør dit første show klar nu, og øv dig i ro og mag.</p><a class="btn pink" data-g="hstart" href="#saelg">Start et liveshow</a><a class="btn x-lys" href="#show-bydr">Prøv at byde</a><small>Det er gratis at starte. Vi tager ${B.GEBYR*100} %, når du sælger noget.</small>`};
setInterval(()=>{const u=$('#h-ur'),x=u&&b()&&mine().find(x=>x.st==='plan');if(!x)return;const t=om(x.dato);if(u._h!==t)u.innerHTML=u._h=t},5000);

/* ---- programmet: ens egne shows og de naeste ledige aftener ---- */
const tider=()=>{const l=[],n=Date.now();for(let d=0;l.length<8&&d<6;d++)for(const[h,m]of[[17,0],[19,0],[20,30]]){const t=new Date();t.setDate(t.getDate()+d);t.setHours(h,m,0,0);if(t-n>36e5&&(h!==17||[0,6].includes(t.getDay())))l.push(t)}return l};
const prog=()=>{const e=mine().filter(x=>x.st==='plan').slice(0,3),t=tider().filter(t=>!e.some(x=>Math.abs(x.dato-t)<36e5)).slice(0,6-e.length);
 $('#h-prog').innerHTML=`<div class="wrap"><div class="hd"><h2>Vælg en aften</h2></div><p class="h-un">Så er dit første show halvt klar. Kun du kan se det, til Bydr åbner.</p><div class="h-tid">${e.map(x=>`<a class="h-t h-min" href="#saelg-show-${x.id}"><img src="${billede(x)}" alt=""><span><small>${dag(new Date(x.dato))}</small><b class="num">${klok(new Date(x.dato))}</b><em>${esc(x.t)}</em></span><i class="h-k">Åbn</i></a>`).join('')}${t.map(d=>`<button type="button" class="h-t" data-g="htid" data-v="${+d}"><span><small>${dag(d)}</small><b class="num">${klok(d)}</b><em>Dit show?</em></span><i class="h-k">Tag tiden</i></button>`).join('')}</div></div>`};
const ide=()=>{$('#h-ide').innerHTML=`<div class="wrap"><div class="hd"><h2>Hvad ligger der derhjemme?</h2></div><p class="h-un">Tryk på en idé, så udfylder vi det første for dig.</p><div class="n-g fire h-i">${IDE.map(([t,k,i],n)=>`<button type="button" class="n-k" data-g="hide" data-v="${n}"><span class="n-b"><img src="${i}" alt="" loading="lazy"></span><b>${t}</b><small>${B.kn(k)[1]}</small></button>`).join('')}</div></div>`};
/* ---- kom godt i gang: krydser sig selv af ---- */
const trin=()=>{const u=b(),T=[['Opret din profil','Det har du gjort.',1],['Prøv at byde','Øv dig hos maskotten. Det koster ikke noget.',u.proevet,'<a class="btn" href="#show-bydr">Gå til øverummet</a>'],['Åbn din butik','Et navn og et par spørgsmål. Det tager to minutter.',!!u.butik,'<a class="btn" href="#saelg">Åbn din butik</a>'],['Planlæg dit første show','Vælg en dag, og læg varerne i bagefter.',!!(u.shows||[]).length,`<a class="btn" href="${start()}">Planlæg et show</a>`],['Hold en generalprøve','Tænd kameraet, og øv dig med computere, der byder.',u.oevet,`<a class="btn" href="#saelg">Gå til din butik</a>`]],nu=T.findIndex(t=>!t[2]),n=T.filter(t=>t[2]).length;
 $('#h-trin').hidden=nu<0;$('#h-trin').innerHTML=nu<0?'':`<div class="wrap h-to"><div><h2>Kom godt i gang</h2><p class="h-un">Du er ${n} af ${T.length} trin på vej.</p><div class="h-lin" aria-hidden="true"><i style="width:${n/T.length*100}%"></i></div><img src="konto/img/saelg.webp" alt="" loading="lazy"></div><ol class="h-kort">${T.map(([t,x,ok,k],i)=>`<li class="${ok?'ok':i===nu?'aktu':''}"><i aria-hidden="true">${ok?IK.tjek:i+1}</i><div><b>${t}${ok?'<span class="sr">, klaret</span>':''}</b><p>${ok&&i?'Klaret.':x}</p>${i===nu?k:''}</div></li>`).join('')}</ol></div>`};
B.hjemUd=()=>{prog();ide();trin();$('.h-live').hidden=mine().some(x=>x.st==='live')};

/* ---- kategorierne er oensker ---- */
B.hjemKat=()=>{const o=b().onsk=b().onsk||[];$('#kats').innerHTML=B.KAT.map(k=>`<button type="button" class="kat" data-g="honsk" data-v="${k[0]}" aria-pressed="${o.includes(k[0])}"><i><img src="img/kat-${k[2]}.webp" alt=""></i>${k[1]}</button>`).join('');
 const n=o.map(k=>B.kn(k)[1].toLowerCase());$('#h-svar').textContent=n.length?`Gemt på denne enhed: ${n.length>1?n.slice(0,-1).join(', ')+' og ':''}${n.at(-1)}. Vi kan ikke sende besked endnu.`:''};
G.honsk=v=>{const o=b().onsk,i=o.indexOf(v);i<0?o.push(v):o.splice(i,1);B.gem();B.hjemKat();$(`[data-g=honsk][data-v="${v}"]`).focus({preventScroll:true})};

/* ---- siden til venstre ---- */
B.hjemSide=()=>{const l=mine();$('#sideliste').innerHTML=`<nav class="h-nav" aria-label="Genveje"><a href="#live" aria-current="page">${IK.hus}Hjem</a><a href="#show-bydr">${IK.hammer}Prøv at byde</a><a data-g="hstart" href="#saelg">${IK.kamera}Start et show</a><a href="#hjaelp">${IK.skjold}Hjælp</a></nav>${l.length?`<h2>Dine shows</h2>${l.slice(0,3).map(x=>`<a class="row" href="#saelg-show-${x.id}"><i class="av" style="background:#ffe3dc url(${billede(x)}) 50%/cover"></i><span><b>${esc(x.t)}</b><small>${B.naar(x.dato)}</small></span></a>`).join('')}`:''}`;$('#fstrip').hidden=true};

/* har man ingen butik endnu, husker vi valget, til den er aabnet */
const videre=i=>{if(i)b().ide=i;B.nyPlan();B.gem();location.hash=start()};
G.hstart=()=>videre();G.htid=v=>videre({d:+v});G.hide=v=>videre({t:IDE[v][0],k:IDE[v][1]});
document.querySelector('#app').addEventListener('click',e=>{const g=e.target.closest('[data-g]');if(!g||!/^h/.test(g.dataset.g))return;e.preventDefault();G[g.dataset.g](g.dataset.v)});
})();
