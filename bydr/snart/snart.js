/* Kommende shows, "Saelg paa Bydr", showet er slut, sider der ikke findes, og naar nettet ryger. Alt starter med n- */
(()=>{const B=window.Bydr,K=document.querySelector('#kob'),{f,kr,tal,esc,G,IK}=B,b=()=>B.bruger(),$=(s,r=K)=>r.querySelector(s),TID=window.BydrTid,MERE=window.BydrMERE,plads=B.plads;
IK.kal=B.ik('<rect x="4" y="5.500" width="16" height="15" rx="3"/><path d="M4 10.500h16M8.500 3.500v4M15.500 3.500v4"/>',22);IK.del=B.ik('<path d="M12 15V3.500M7.500 8 12 3.500 16.500 8M5 13v6.500h14V13"/>',22);
const side=(t,h,k='',a='live')=>B.ude(t,a,h,'n-s '+k),stor=t=>t[0].toUpperCase()+t.slice(1);

/* et show til visning: enten et af eksemplerne eller et, man selv har planlagt */
const hent=id=>{const k=B.KOM.find(x=>x[0]===id);if(k){if(B.skjultN(k[4]))return;const m=MERE[id],s=B.S.find(s=>s.navn===k[4]);return{id,t:k[3],navn:k[4],kat:k[5],...TID(k),img:m.img,pos:m.pos,om:m.om,s,ting:m.ting.map(([n,x,p],i)=>[n,x,p,`snart/img/${id}-${i}.webp`])}}
 const x=b()&&(b().shows||[]).find(x=>x.id===id&&x.st!=='slut'),u=x&&b().butik;if(!u)return;const ki=`img/kat-${B.kn(x.kat)[2]}.webp`;return{id,mig:1,t:esc(x.t),navn:esc(u.navn),kat:x.kat,d:new Date(x.dato),igang:x.st==='live',img:x.img||(x.lots.find(l=>l.img)||{}).img||ki,om:u.om?esc(u.om):'',ting:x.lots.map(l=>[esc(l.n),[l.s,l.b].filter(Boolean).map(esc).join(' · '),l.p,l.img||ki])}};
const alle=()=>[...B.KOM.map(k=>k[0]),...(b()&&b().shows||[]).filter(x=>x.st==='plan').map(x=>x.id)].map(hent).filter(Boolean).sort((a,c)=>a.d-c.d);
const om=x=>{const m=Math.ceil((x.d-Date.now())/6e4),t=m/60|0;return x.igang?'I gang nu':m<1?'Starter nu':m<60?`Om ${m} min.`:t<24?`Om ${t} ${t===1?'time':'timer'}${m%60?` og ${m%60} min.`:''}`:`Om ${Math.round(m/1440)===1?'1 dag':Math.round(m/1440)+' dage'}`};
const mind=(x,k='x-folg')=>{const a=b()&&b().mind.includes(x.id);return x.mig?`<a class="${k} n-gk" href="#saelg-${x.igang?'live':'show'}-${x.id}">Åbn</a>`:x.igang?`<a class="${k}" href="#show-${x.s.id}">Gå ind</a>`:`<button type="button" class="${k}" data-g="nmind" data-v="${x.id}" aria-pressed="${!!a}" aria-label="${a?'Du får besked':'Påmind mig'} om ${x.t}">${a?IK.tjek+'Du får besked':IK.klokke+'Påmind mig'}</button>`};
/* er man ikke logget ind, husker vi oensket, til man er */
G.nmind=v=>{if(!b()){B.mindEfter=v;B.efter=location.hash;location.hash='login';return}G.mind(v);$(`[data-g="nmind"][data-v="${v}"]`).focus({preventScroll:true});if(b().mind.includes(v))B.toast('Vi siger til, når showet starter')};
const kort=x=>`<article class="n-k"><a href="#snart-${x.id}"><span class="n-b"><img src="${x.img}" alt="" loading="lazy"${x.pos?` style="object-position:${x.pos}"`:''}><em class="num">${x.igang?'I gang nu':'kl. '+x.d.getHours()+'.'+plads(x.d.getMinutes())}</em></span><b>${x.t}</b><small>${x.mig?'Dit show':x.navn} · ${B.kn(x.kat)[1]}</small></a>${mind(x)}</article>`;

/* ---- alle kommende shows ---- */
function liste(){const l=alle(),dage=[...new Set(l.map(x=>x.d.toDateString()))],navn=d=>B.naar(d).split(' kl.')[0];
 return side('Kommende shows',`${b()?B.tilb('live','Tilbage til shows'):`<a class="x-til" href="index.html">${IK.tilb}<span>Tilbage til forsiden</span></a>`}<section class="t-top"><div><h1 tabindex="-1">Snart live</h1><p>${B.GP?'Her kommer alle planlagte shows, når Bydr åbner.':'Se, hvad der kommer, og bed om besked, så du er med fra start.'}</p></div><img src="koncepter/img/popcorn.webp" alt=""></section>${l.length?dage.map(d=>`<h2 class="x-o">${navn(d)}</h2><div class="n-g">${l.filter(x=>x.d.toDateString()===d).map(kort).join('')}</div>`).join(''):B.tom('Ingen shows endnu','Bydr åbner snart. Det første show kan blive dit.','saelg','Start et liveshow','konto/img/show.webp')}`)}

/* ---- et show, foer det starter ---- */
function et(id){const x=hent(id);if(!x)return fejl('snart');const andre=alle().filter(y=>y.id!==id&&!y.mig).slice(0,3),s=x.s;setTimeout(()=>dato(x));
 return side(x.t.replace(/&#39;/g,"'"),`${x.mig?B.tilb('saelg-show-'+id,'Tilbage til dit show'):B.tilb('snart','Alle kommende shows')}${x.mig?`<p class="x-hint z-ses">${x.igang?'Du er live lige nu.':'Sådan ser køberne dit show, før det starter.'}</p>`:''}
<section class="n-top"><div class="n-bi"><img src="${x.img}" alt=""${x.pos?` style="object-position:${x.pos}"`:''}><em class="num" data-om>${om(x)}</em></div>
<div class="n-tx"><p class="n-naar">${B.naar(x.d)}</p><h1 tabindex="-1">${x.t}</h1>${x.om?`<p class="n-om">${x.om}</p>`:''}
<div class="n-sa">${s?B.av(s):B.vaesen(B.mitV())}<div>${s&&b()?`<a href="#saelger-${s.id}"><b>${x.navn}</b></a>`:`<b>${x.navn}</b>`}<small>${s?(B.firma(s.id)?'Virksomhed':'Privat sælger')+' · '+B.snit(s.id):'Dig'}</small></div>${s&&b()?B.folgK(s.id):''}</div>
<div class="n-kn">${mind(x,'btn pink')}<a class="btn x-lys" data-kal download="bydr-show.ics">${IK.kal}Læg i kalender</a>${B.GP?'':`<button type="button" class="btn x-lys" data-g="ndel" data-v="${id}">${IK.del}Del</button>`}</div></div></section>
<h2 class="x-o">Det kan du byde på</h2>${x.ting.length?`<div class="n-ti">${x.ting.map(([n,t,p,i])=>`<div><img src="${i}" alt="" loading="lazy"><b>${n}</b><small>${t}</small><small class="num">Startbud ${kr(p)}</small></div>`).join('')}</div>`:'<div class="x-kort"><p class="x-ingen">Der er ikke lagt varer i endnu.</p></div>'}
<a class="x-kort n-tryg" href="#beskyt">${IK.skjold}<span><b>Du er dækket, når du handler her</b><small>Sælgeren får først pengene, når din vare er god</small></span>${IK.pil}</a>
${andre.length&&!x.mig?`<h2 class="x-o">Andre shows, der er på vej</h2><div class="n-g">${andre.map(kort).join('')}</div>`:''}`)}
/* rigtig kalenderfil, som telefonen selv kan laese */
let kalU;function dato(x){const a=$('[data-kal]');if(!a)return;const z=d=>d.toISOString().replace(/[-:]|\.\d+/g,''),t=x.t.replace(/&#(\d+);/g,(_,c)=>String.fromCharCode(c)).replace(/([,;\\])/g,'\\$1'),u=location.href.split('#')[0].split('?')[0]+'#snart-'+x.id;
 if(kalU)URL.revokeObjectURL(kalU);a.href=kalU=URL.createObjectURL(new Blob([['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Bydr//Shows//DA','BEGIN:VEVENT','UID:'+x.id+'-'+z(x.d)+'@bydr','DTSTAMP:'+z(new Date()),'DTSTART:'+z(x.d),'DTEND:'+z(new Date(+x.d+36e5)),'SUMMARY:'+t+' på Bydr','URL:'+u,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Showet starter om 10 minutter','TRIGGER:-PT10M','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n')],{type:'text/calendar'}))}
G.ndel=v=>{const x=hent(v),u=location.href.split('?')[0].split('#')[0]+'#snart-'+v;if(navigator.share)navigator.share({title:x.t,url:u}).catch(()=>{});else(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>B.toast('Linket er kopieret'),()=>B.toast('Kopiér linket fra adresselinjen'))};
setInterval(()=>{const m=/^#snart-(\w+)$/.exec(location.hash),e=m&&$('[data-om]'),x=e&&hent(m[1]);if(!x)return;const t=om(x);if(e.textContent!==t){if(x.igang&&!$('.n-kn a.pink'))return B.gen();e.textContent=t}},5000);

/* ---- saelg paa Bydr: samme side, om man er logget ind eller ej ---- */
const PROC=B.GEBYR*100,regn=n=>[n,Math.round(n*B.GEBYR),n-Math.round(n*B.GEBYR)];
B.blivH=knap=>`<section class="z-velk"><div><h1 tabindex="-1">Sælg fra dit eget spisebord</h1><p>Du viser tingene på video, folk byder, og vi klarer betalingen. Du skal bare bruge en telefon.</p>${knap}<small>Det tager et par minutter og er gratis.</small></div><img src="konto/img/saelg.webp" alt=""></section>
<ol class="z-tre"><li><b>Læg varerne klar</b><span>Tag et billede, og vælg et startbud.</span></li><li><b>Gå live</b><span>Vis én ting ad gangen, mens folk byder.</span></li><li><b>Send pakkerne</b><span>Du får pengene, når køberen har fået varen.</span></li></ol>
<section class="x-kort n-pris" id="n-pris"><div><h2 tabindex="-1">Hvad får du ud af det?</h2><p class="x-hint">Vi tager ${PROC} % af det, du sælger for. Sælger du ikke noget, koster det ikke noget. Køberen betaler fragten.</p><label for="n-r">Du sælger for</label><input type="range" id="n-r" min="100" max="10000" step="100" value="2000"></div>
<div class="n-ud num" aria-live="polite"><p><span>Solgt for</span><span data-n="0"></span></p><p><span>Bydr, ${PROC} %</span><span data-n="1"></span></p><p class="n-dig"><span>Til dig</span><b data-n="2"></b></p></div></section>
<section class="x-kort x-hj"><h2>Godt at vide, før du starter</h2><a class="x-valg" href="#hjaelp-saelg"><span><b>Hvornår får jeg mine penge?</b><small>Og andre spørgsmål om at sælge</small></span>${IK.pil}</a><a class="x-valg" href="#regler-salg"><span><b>Hvad må jeg sælge?</b><small>Reglerne er korte</small></span>${IK.pil}</a></section>`;
const vispris=()=>{const r=$('#n-r');if(!r)return;regn(+r.value).forEach((n,i)=>$(`[data-n="${i}"]`).textContent=(i===1?'− ':'')+kr(n));r.style.setProperty('--f',(r.value-100)/99+'%');r.setAttribute('aria-valuetext',kr(+r.value))};
K.addEventListener('input',e=>{if(e.target.id==='n-r')vispris()});new MutationObserver(vispris).observe(K,{childList:true});
function bliv(p){if(p)setTimeout(()=>{const e=$('#n-pris');if(e){e.scrollIntoView({block:'start',behavior:'instant'});$('h2',e).focus({preventScroll:true})}},30);const har=b()&&b().butik;
 return side('Sælg på Bydr',B.blivH(`<a class="btn pink" href="#saelg">${har?'Gå til din butik':'Åbn din butik'}</a>`),'','saelg')}

/* ---- showet er slut ---- */
function slut(id){const s=f(id);if(!s||B.skjult(id))return fejl('show');const mine=B.bortfald(id),kb=B.aabne().find(x=>x.d.id===id),nx=alle().find(x=>x.s===s),an=B.iLuften().filter(x=>x!==s).sort((a,c)=>(c.kat===s.kat)-(a.kat===s.kat)||c.s-a.s).slice(0,4);
 return side('Showet er slut',`${B.tilb('live','Tilbage til shows')}<section class="n-slut"><img src="koncepter/img/slut-scene.webp" alt=""><div><h1 tabindex="-1">Tak for i dag</h1><p>${s.navn} har afsluttet showet.</p></div></section>
${mine.length?`<div class="x-husk"><span><b>${mine.length===1?esc(mine[0][1])+' gik videre':mine.length+' ting gik videre'}</b><small>Dit kort blev afvist, og showet er slut. Der er ikke trukket penge.</small></span></div>`:kb?`<a class="x-husk" href="#koeb-${kb.o.nr}-${id}"><span><b>Du vandt ${kb.d.varer.length===1?esc(kb.d.varer[0][0]):kb.d.varer.length+' ting'}</b><small>${kr(kb.sum)} er betalt. ${s.navn} pakker nu.</small></span><em>Følg pakken</em></a>`:''}
<section class="x-kort n-nx"><div class="n-sa">${B.av(s)}<div><a href="#saelger-${id}"><b>${s.navn}</b></a><small>${B.snit(id)}</small></div>${B.folgK(id)}</div>${nx?`<a class="n-na" href="#snart-${nx.id}"><img src="${nx.img}" alt=""><span><small>Næste show</small><b>${nx.t}</b><small>${B.naar(nx.d)}</small></span></a>${mind(nx)}`:`<p class="x-hint">${B.folger(id)?`Vi siger til, når ${s.navn} går live igen.`:`Følg ${s.navn}, så siger vi til næste gang.`}</p>`}</section>
${an.length?`<h2 class="x-o">Live lige nu</h2><div class="n-g fire">${an.map(x=>`<article class="n-k"><a href="#show-${x.id}"><span class="n-b"><img src="img/${x.img}.webp" alt="" style="object-position:${x.pos||'50% 50%'}"><em class="num n-l">Live · ${tal(x.s)}</em></span><b>${x.t}</b><small>${x.navn}</small></a></article>`).join('')}</div>`:''}`)}

/* ---- siden findes ikke ---- */
const FE={show:['Det show kan vi ikke finde','Det kan være slut, eller også er linket forkert.'],snart:['Det show kan vi ikke finde','Det kan være aflyst eller allerede holdt.']};
function fejl(h){const[t,p]=FE[h]||['Her er ikke noget','Linket er forkert, eller også er siden flyttet.'];
 return side('Siden findes ikke',`<section class="n-fejl"><img src="snart/img/kort.webp" alt=""><h1 tabindex="-1">${t}</h1><p>${p}</p><div class="n-kn"><a class="btn pink" href="${b()?'#live':'index.html'}">${b()?(B.KOM.length?'Se, hvem der er live':'Til shows'):'Gå til forsiden'}</a><a class="btn x-lys" href="#snart">Kommende shows</a></div></section>`)}

/* ---- naar nettet ryger ---- */
const N=document.createElement('div');N.id='net';N.setAttribute('role','status');document.body.append(N);
const net=()=>{const ude=!navigator.onLine;document.documentElement.classList.toggle('udennet',ude);if(ude)N.innerHTML='<img src="snart/img/stik.webp" alt=""><span><b>Du er uden net</b>Du kan ikke byde lige nu. Vi fortsætter, så snart det virker.</span>';else if(N.innerHTML){N.innerHTML='';B.toast('Du er på nettet igen')}};
addEventListener('online',net);addEventListener('offline',net);new Image().src='snart/img/stik.webp';if(!navigator.onLine)net();

B.sider.unshift([/^#snart$/,()=>liste()],[/^#snart-(\w+)$/,et],[/^#bliv(-pris)?$/,bliv],[/^#slut-(\w+)$/,slut],[/^#fejl$/,()=>fejl()]);B.fejlside=fejl;
B.sider.push([/^#(?!pakke$|kvit-)/,()=>fejl(/^#show-/.test(location.hash)?'show':'')]);
})();
