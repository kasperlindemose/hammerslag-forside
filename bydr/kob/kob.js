/* Kort og adresse, "Din pakke", betaling og kvittering. Kun kort. Demo: intet sendes, og kun testkort kan bruges. */
(()=>{const B=window.Bydr,K=document.querySelector('#kob'),$=(s,r=K)=>r.querySelector(s),{f,kr,esc}=B,b=()=>B.bruger();
const TEST={'4242424242424242':'ok','4000000000000002':'nej'};
const foto=(id,navn)=>{const i=f(id).lots.findIndex(l=>l[0]===navn);return `<img src="rum/img/t/${id}-${Math.max(i,0)}.webp" alt="" width="64" height="64">`};
const dag=d=>new Date(d).toLocaleDateString('da-DK',{day:'numeric',month:'long',year:'numeric'}),kl=d=>new Date(d).toLocaleString('da-DK',{weekday:'long',hour:'2-digit',minute:'2-digit'});

/* ---- regnestykket: én fragt pr. saelger. Er fragten betalt i dag, er resten fra samme saelger uden fragt ---- */
const fragt=id=>(b().ordrer||[]).some(o=>o.sendt===undefined&&new Date(o.dato).toDateString()===new Date().toDateString()&&o.dele.some(d=>d.id===id))?0:B.FRAGT;
B.regn=()=>{const g={};(b().pakke||[]).forEach(x=>(g[x[0]]=g[x[0]]||[]).push(x));const dele=Object.entries(g).map(([id,v])=>({id,varer:v.map(x=>[x[1],x[2]]),fragt:fragt(id)}));
 const varer=dele.reduce((a,d)=>a+d.varer.reduce((x,v)=>x+v[1],0),0),fr=dele.reduce((a,d)=>a+d.fragt,0);return{dele,varer,fragt:fr,ialt:varer+fr,antal:dele.reduce((a,d)=>a+d.varer.length,0)}};
B.klar=()=>!!(b().adr&&b().kort);

/* ---- vinduet med adresse og kort ---- */
const D=document.createElement('dialog');D.className='kd';D.setAttribute('aria-labelledby','kdt');document.body.append(D);let trin,kun,faerdig,fra;
const felt=(id,l,x='',h='')=>`<div class="fld"><label for="${id}">${l}</label><input class="inp" id="${id}" ${x} aria-describedby="${id}-e">${h}<p class="err" id="${id}-e" role="alert"></p></div>`;
/* hvad: 'begge' (foer foerste bud), 'adr' eller 'kort' */
B.klargoer=(hvad,cb)=>{fra=document.activeElement;faerdig=cb;kun=hvad!=='begge';trin=hvad==='kort'||(!kun&&b().adr)?'kort':'adr';if(!D.open)D.showModal();vis()};
function vis(){const a=b().adr||{},adr=trin==='adr';
 D.innerHTML=`<form novalidate><div class="kdh"><p>${kun?'':b().adr&&!adr&&!D.beg?'Sidste trin før dit bud':adr?'Trin 1 af 2':'Trin 2 af 2'}</p><button type="button" class="kluk" aria-label="Luk">×</button></div>
<h2 id="kdt" tabindex="-1">${adr?'Hvor skal pakken hen?':'Hvilket kort vil du bruge?'}</h2>
<p class="kdl">${adr?kun?'Vi bruger adressen til din næste pakke.':'Så er vi klar, hvis du vinder. Det skal kun gøres én gang.':'Der trækkes først penge, når du har vundet noget.'}</p>`+
 (adr?felt('k-navn','Navn','autocomplete="name"')+felt('k-vej','Vej og nummer','autocomplete="street-address" placeholder="fx Vestergade 12, 2. th."')+`<div class="to">${felt('k-post','Postnummer','autocomplete="postal-code" inputmode="numeric" maxlength="4"')}${felt('k-by','By','autocomplete="address-level2"')}</div>`
 :`<div class="kdemo"><p><b>Skriv ikke dit rigtige kort.</b> Det her er en demo, og kun testkort virker.</p><div><button type="button" data-test="4242424242424242">Brug testkort</button><button type="button" data-test="4000000000000002">Testkort, der afvises</button></div></div>`
 +felt('k-nr','Kortnummer','inputmode="numeric" autocomplete="off" maxlength="23" placeholder="0000 0000 0000 0000"')+`<div class="to">${felt('k-ud','Udløb','inputmode="numeric" autocomplete="off" maxlength="5" placeholder="MM/ÅÅ"')}${felt('k-cvc','Sikkerhedskode','inputmode="numeric" autocomplete="off" maxlength="3" placeholder="3 tal"')}</div>`)
 +`<button class="btn pink">${adr&&!kun?'Videre til kort':adr?'Gem adresse':'Gem kort'}</button>${!kun?'<p class="kdf">Auktionen kører videre imens. Vi byder ikke, før du selv trykker.</p>':''}</form>`;
 if(adr)[['navn',a.navn],['vej',a.vej],['post',a.post],['by',a.by]].forEach(([k,v])=>$('#k-'+k,D).value=v||'');$('#kdt',D).focus()}
const luk=()=>D.close();
D.addEventListener('close',()=>{D.innerHTML='';D.beg=0;const x=faerdig;faerdig=null;if(D.ok){D.ok=0;x&&x()}else if(fra&&fra.isConnected)fra.focus();});
D.addEventListener('click',e=>{if(e.target===D||e.target.closest('.kluk'))return luk();const t=e.target.closest('[data-test]');if(t){const n=t.dataset.test;$('#k-nr',D).value=n.replace(/(.{4})(?=.)/g,'$1 ');$('#k-ud',D).value='12/'+String((new Date().getFullYear()+3)%100).padStart(2,'0');$('#k-cvc',D).value='123';D.querySelectorAll('.inp').forEach(i=>fejl(i,''));$('form>.btn',D).focus()}});
D.addEventListener('input',e=>{const i=e.target,v=i.value.replace(/\D/g,'');
 const skriv=t=>{const slut=i.selectionStart===i.value.length,p=i.value.slice(0,i.selectionStart).replace(/\D/g,'').length;if(t===i.value)return;i.value=t;if(!slut){let k=0,n=0;while(n<p&&k<t.length)if(/\d/.test(t[k++]))n++;i.setSelectionRange(k,k)}};
 if(i.id==='k-nr')skriv(v.slice(0,16).replace(/(.{4})(?=.)/g,'$1 '));if(i.id==='k-ud')skriv(v.length>2?v.slice(0,2)+'/'+v.slice(2,4):v);if(i.id==='k-cvc'||i.id==='k-post')skriv(v);if(i.getAttribute('aria-invalid')==='true')fejl(i,'')});
const TJEK={'k-navn':v=>v.length>2?'':'Skriv dit navn.','k-vej':v=>/\S+\s+\d/.test(v)?'':v?'Husk husnummeret.':'Skriv vej og nummer.','k-post':v=>/^\d{4}$/.test(v)?'':'Postnummeret er på 4 tal.','k-by':v=>v.length>1?'':'Skriv en by.',
 'k-nr':v=>{v=v.replace(/\D/g,'');return TEST[v]?'':v.length<16?'Kortnummeret er på 16 tal.':'Kun testkort virker i demoen. Tryk på "Brug testkort".'},
 'k-ud':v=>{const m=/^(\d\d)\/(\d\d)$/.exec(v);if(!m||+m[1]<1||+m[1]>12)return 'Skriv måned og år, fx 04/29.';return new Date(2000+ +m[2],+m[1],1)>new Date()?'':'Kortet er udløbet.'},'k-cvc':v=>/^\d{3}$/.test(v)?'':'De 3 tal på bagsiden.'};
function fejl(i,t){$('#'+i.id+'-e',D).textContent=t;i.setAttribute('aria-invalid',!!t);return t}
D.addEventListener('focusout',e=>{const i=e.target;if(i.matches('.inp')&&i.value.trim())fejl(i,TJEK[i.id](i.value.trim()))});
D.addEventListener('submit',e=>{e.preventDefault();const F=[...D.querySelectorAll('.inp')].filter(i=>fejl(i,TJEK[i.id](i.value.trim())));if(F.length)return F[0].focus();const v=k=>$('#k-'+k,D).value.trim();
 if(trin==='adr'){b().adr={navn:v('navn'),vej:v('vej'),post:v('post'),by:v('by')};B.gem();if(!kun&&!b().kort){D.beg=1;trin='kort';return vis()}}
 else{const n=v('nr').replace(/\D/g,'');b().kort={s:n.slice(-4),u:v('ud')};B.gem()} /* kun de sidste 4 tal gemmes */
 D.ok=1;luk()});

/* ---- siderne ---- */
const top=(t)=>`<header class="ktop"><a class="logo" href="#live"><i></i><span>Bydr</span></a>${t}</header>`;
const tilbage=()=>{const s=B.fra&&f(B.fra);return s?`<a class="ktil" href="#show-${s.id}">Tilbage til ${s.navn}</a>`:'<a class="ktil" href="#live">Alle shows</a>'};
const linjer=d=>`<ul>${d.varer.map(v=>`<li>${foto(d.id,v[0])}<span>${esc(v[0])}</span><b class="num">${kr(v[1])}</b></li>`).join('')}</ul><p class="kfr"><span>Fragt</span><span class="num">${d.fragt?kr(d.fragt):'Allerede betalt'}</span></p>`;
const kortT=k=>`Visa, der ender på ${k.s}`;
const bon=o=>`<a class="kbon" href="#kvit-${o.nr}"><span><b>${o.dele.map(d=>f(d.id).navn).join(' og ')}</b><small>${dag(o.dato)}</small></span><b class="num">${kr(o.ialt)}</b></a>`;
let vist='';
function pakke(){const r=B.regn(),u=b(),n=r.antal,bet=u.ordrer||[];vist=n+'';document.title='Din pakke · Bydr';
 const gamle=bet.length?`<section class="kgl"><h2>Betalt</h2>${bet.map(bon).join('')}</section>`:'';
 if(!n){K.innerHTML=top(tilbage())+`<main class="kw ktom"><img src="img/maskot-kig.webp" alt=""><h1 tabindex="-1">Din pakke er tom</h1><p>Det, du vinder, lægger sig her.</p><a class="btn pink" href="#live">Se, hvem der er live</a>${gamle}</main>`;return}
 if(!u.afvist)delete u.afvist;
 K.innerHTML=top(tilbage())+`<main class="kw"><div class="kh"><h1 tabindex="-1">Din pakke</h1><p>${n===1?'1 ting':n+' ting'} fra ${r.dele.length===1?f(r.dele[0].id).navn:r.dele.length+' sælgere'}</p></div>
<div class="kfejl" role="alert">${u.afvist?afv():''}</div>
<div class="kto"><div>${r.dele.map(d=>`<section class="kd1"><h2><i class="av" style="${B.avS(f(d.id))}"></i>Fra ${f(d.id).navn}</h2>${linjer(d)}</section>`).join('')}${gamle}</div>
<aside class="kbet" aria-label="Betaling"><div class="kv"><div><h2>Sendes til</h2>${u.adr?`<p>${esc(u.adr.navn)}<br>${esc(u.adr.vej)}<br>${esc(u.adr.post)} ${esc(u.adr.by)}</p>`:'<p>Vi mangler din adresse</p>'}</div><button type="button" class="lnk" data-ret="adr" aria-label="${u.adr?'Ret adresse':'Tilføj adresse'}">${u.adr?'Ret':'Tilføj'}</button></div>
<div class="kv"><div><h2>Betales med</h2><p>${u.kort?kortT(u.kort):'Vi mangler dit kort'}</p></div><button type="button" class="lnk" data-ret="kort" aria-label="${u.kort?'Skift kort':'Tilføj kort'}">${u.kort?'Skift':'Tilføj'}</button></div>
<dl class="num"><div><dt>Varer</dt><dd>${kr(r.varer)}</dd></div><div><dt>Fragt</dt><dd>${r.fragt?kr(r.fragt):'0 kr'}</dd></div><div class="ks"><dt>I alt</dt><dd>${kr(r.ialt)}</dd></div></dl>
<div class="kknap"><button type="button" class="btn pink num" data-betal>${B.klar()?`Betal ${kr(r.ialt)}`:u.adr?'Tilføj kort':u.kort?'Tilføj adresse':'Tilføj adresse og kort'}</button></div>
<p class="kn">Vil du se mere først? Så trækker vi beløbet samlet, når showet slutter.</p><p class="kn">Demo: der trækkes ingen penge.</p></aside></div></main>`}
const afv=()=>`<b>Banken sagde nej til kortet</b><p>Der er ikke trukket penge. Dine ting er gemt til ${kl(b().afvist)}. Prøv et andet kort.</p><button type="button" data-ret="kort">Skift kort</button>`;
function kvit(o){document.title='Kvittering · Bydr';const ny=B.nyKvit===o.nr;B.nyKvit=0;
 const en=o.dele.length===1,s0=f(o.dele[0].id),hvem=en?s0.navn:'Sælgerne',antal=o.dele.reduce((a,d)=>a+d.varer.length,0),mine=o.dele.map(d=>d.id);
 const trin=[['Betalt','I dag'],[`${hvem} pakker`,en?'Lige nu':'Hver sin pakke'],['På vej',`Til ${esc(o.adr.by)}`],['Hos dig',esc(o.adr.vej)]];if(!ny)trin[0][1]=dag(o.dato).replace(/ \d{4}$/,'');
 const shows=[...B.S].sort((a,b)=>mine.includes(b.id)-mine.includes(a.id)||(b.kat===s0.kat)-(a.kat===s0.kat)||b.s-a.s).slice(0,4);
 K.innerHTML=top('<a class="ktil" href="#pakke">Din pakke</a>')+`<div class="kland" aria-hidden="true"></div>${ny?`<div class="kkonf" aria-hidden="true">${'<i></i>'.repeat(26)}</div>`:''}<main class="kw kkv">
<section class="ktak"><h1 tabindex="-1">${ny?`Tak, ${esc(b().navn)}`:'Din kvittering'}</h1><p>${ny?`Du har betalt ${kr(o.ialt)}. ${hvem} pakker nu ${antal===1?'din ting':'dine ting'}.`:`Du betalte ${kr(o.ialt)} den ${dag(o.dato)}.`}</p>
<ol class="ktrin">${trin.map((t,i)=>`<li class="${['ok','igang'][i]||''}"${i===1?' aria-current="step"':''}><i aria-hidden="true">${i?'':'<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m3 8.5 3.4 3.4L13 4.8"/></svg>'}</i><div><b>${t[0]}</b><small>${t[1]}</small></div></li>`).join('')}</ol></section>
<div class="kto"><section class="kvandt"><h2>${antal===1?'Du vandt den':`Du vandt ${antal} ting`}</h2><div class="kting${antal===1?' en':''}">${o.dele.map(d=>d.varer.map(v=>`<div>${foto(d.id,v[0])}<span><b>${esc(v[0])}</b><small>Fra ${f(d.id).navn}</small></span><strong class="num">${kr(v[1])}</strong></div>`).join('')).join('')}</div></section>
<section class="kbo"><h2>Kvittering</h2><p class="kfr"><span>Ordre</span><span class="num">${o.nr}</span></p><p class="kfr"><span>Dato</span><span>${dag(o.dato)}</span></p><p class="kfr"><span>Kort</span><span>Visa ${o.kort.s}</span></p><p class="kfr"><span>Sendes til</span><span>${esc(o.adr.navn)}<br>${esc(o.adr.vej)}<br>${esc(o.adr.post)} ${esc(o.adr.by)}</span></p>
<div class="ksum"><p class="kfr"><span>Varer</span><span class="num">${kr(o.varer)}</span></p><p class="kfr"><span>Fragt</span><span class="num">${o.fragt?kr(o.fragt):'Allerede betalt'}</span></p><p class="kfr kia"><span>I alt</span><span class="num">${kr(o.ialt)}</span></p></div></section></div>
<section class="kvid"><div><h2>${s0.navn} er stadig live</h2><a class="ktil" href="#live">Alle shows</a></div><div class="krk">${shows.map(x=>`<a href="#show-${x.id}"><span><img src="img/${x.img}.webp" alt="" loading="lazy" style="object-position:${x.pos||'50% 50%'}"><em class="num">Live · ${B.tal(x.s)}</em></span><b>${x.navn}</b><small>${x.t}</small></a>`).join('')}</div></section>
<p class="kn">Demo: der er ikke trukket penge, og kvitteringen er et eksempel.</p></main>`}
function ret(hvad){B.klargoer(hvad,()=>{if(hvad!=='adr')delete b().afvist;B.gem();pakke();$('[data-betal]')?.focus()})}
function betal(k){const u=b();if(!B.klar())return ret(u.adr?'kort':u.kort?'adr':'begge');const r=B.regn();
 k.disabled=true;k.textContent='Betaler…';K.querySelectorAll('[data-ret]').forEach(x=>x.disabled=true);K.laas=1;
 setTimeout(()=>{K.laas=0;if(B.bruger()!==u)return;
  if(u.kort.s==='0002'){u.afvist=u.afvist||Date.now()+864e5;B.gem();if(!K.hidden&&location.hash==='#pakke'){pakke();$('.kfejl [data-ret]').focus();scrollTo({top:0,behavior:'instant'})}return}
  const nr='B'+(10001+(u.ordrer||[]).length);u.ordrer=[{nr,dato:Date.now(),dele:r.dele,varer:r.varer,fragt:r.fragt,ialt:r.ialt,kort:{...u.kort},adr:{...u.adr}},...(u.ordrer||[])];
  /* er der vundet noget nyt, mens vi betalte, bliver det liggende */
  u.pakke=(u.pakke||[]).slice(r.antal);delete u.afvist;B.gem();B.nyKvit=nr;if(location.hash==='#pakke')location.replace('#kvit-'+nr);B.maerke()},1100)}
K.addEventListener('click',e=>{const x=e.target.closest('button');if(!x)return;if(x.dataset.ret)ret(x.dataset.ret);else if('betal'in x.dataset)betal(x)});

/* ---- maerket ved pakken i toppen ---- */
B.maerke=()=>{const n=(b()?.pakke||[]).length;document.querySelectorAll('.pklink').forEach(a=>{const e=a.querySelector('b');e.textContent=n;e.hidden=!n;a.setAttribute('aria-label',n?`Din pakke, ${n} ting`:'Din pakke')})};
function aabn(h){if(D.open)luk();const m=/^#kvit-(.+)/.exec(h),o=m&&(b().ordrer||[]).find(x=>x.nr===m[1]);if(m&&!o)return location.replace('#pakke');K.hidden=false;o?kvit(o):pakke();$('h1').focus({preventScroll:true})}
Object.assign(B.paa,{kob:aabn,kobud(){if(D.open)luk();K.hidden=true;K.innerHTML='';document.title='Bydr'},
 kobtik(){if(!b())return;B.maerke();if(!K.hidden&&!K.laas&&!D.open&&location.hash==='#pakke'&&vist!==(b().pakke||[]).length+''){const y=scrollY;pakke();scrollTo({top:y,behavior:'instant'})}}});
if(B.side)aabn(B.side);if(b())B.maerke()})();
