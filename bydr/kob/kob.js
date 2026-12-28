/* Kort og adresse, "Din pakke", betaling og kvittering. Kun kort. Demo: intet sendes, og kun testkort kan bruges. */
(()=>{const B=window.Bydr,K=document.querySelector('#kob'),$=(s,r=K)=>r.querySelector(s),{f,kr,esc}=B,b=()=>B.bruger();
const TEST={'4242424242424242':'ok','4000000000000002':'nej'};
const foto=(id,navn)=>{const i=f(id).lots.findIndex(l=>l[0]===navn);return `<img src="rum/img/t/${id}-${Math.max(i,0)}.webp" alt="" width="64" height="64">`};
const dag=d=>new Date(d).toLocaleDateString('da-DK',{day:'numeric',month:'long',year:'numeric'}),kl=d=>new Date(d).toLocaleString('da-DK',{weekday:'long',hour:'2-digit',minute:'2-digit'});

/* ---- regnestykket: én fragt pr. saelger. Er fragten betalt i dag, er resten fra samme saelger uden fragt ---- */
const fragt=id=>(b().ordrer||[]).some(o=>new Date(o.dato).toDateString()===new Date().toDateString()&&o.dele.some(d=>d.id===id&&(d.st||1)<2&&!d.fort))?0:B.FRAGT;
B.regn=()=>{const g={};(b().pakke||[]).forEach(x=>(g[x[0]]=g[x[0]]||[]).push(x));const dele=Object.entries(g).map(([id,v])=>({id,varer:v.map(x=>[x[1],x[2]]),fragt:fragt(id)}));
 const varer=dele.reduce((a,d)=>a+d.varer.reduce((x,v)=>x+v[1],0),0),fr=dele.reduce((a,d)=>a+d.fragt,0);return{dele,varer,fragt:fr,ialt:varer+fr,antal:dele.reduce((a,d)=>a+d.varer.length,0)}};
/* foer man kan byde: mail, kort og adresse, i den raekkefoelge */
B.mangler=()=>{const u=b();return[u.mailok===false&&'mail',!u.kort&&'kort',!(u.adr&&u.adr.tlf)&&'adr'].filter(Boolean)};
B.klar=()=>!B.mangler().length;

/* ---- vinduet med adresse og kort ---- */
const D=document.createElement('dialog');D.className='kd';D.setAttribute('aria-labelledby','kdt');document.body.append(D);let trin,ko,antal,kun,faerdig,fra;
const felt=(id,l,x='',h='')=>`<div class="fld"><label for="${id}">${l}</label><input class="inp" id="${id}" ${x} aria-describedby="${id}-e">${h}<p class="err" id="${id}-e" role="alert"></p></div>`;
/* hvad: 'begge' (alt, der mangler foer et bud), 'ny' (det hele, lige efter man har oprettet sig), 'mail', 'kort' eller 'adr' */
B.klargoer=(hvad,cb)=>{const m=B.mangler();D.ny=hvad==='ny';kun=!['begge','ny'].includes(hvad);ko=hvad==='begge'||D.ny?m:hvad==='kort'&&m[0]==='mail'?['mail','kort']:[hvad];if(!ko.length)return;
 fra=document.activeElement;faerdig=cb;antal=ko.length;trin=ko[0];D.aend=0;if(!D.open)D.showModal();vis()};
const demoK=(t,k)=>`<p class="kdemo"><b>Demo:</b> ${t} ${k}</p>`;
const TRIN={
mail:()=>['Bekræft din mail',`Vi har sendt 6 tal til<br><b>${esc(B.mail())}</b> <button type="button" class="lnk" data-retmail>Ret</button>`,
 felt('k-kode','Din kode','inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="6 tal"')+demoK('Koden er 123456.','<button type="button" data-kode>Udfyld</button>'),'Bekræft'],
retmail:()=>['Ret din mail','Så sender vi en ny kode.',felt('k-mail','Din mail','type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false"'),'Send ny kode'],
kort:()=>[kun&&b().kort?'Skift kort':'Tilføj dit kort',(b().kort?'':'<b class="kvig">Du kan ikke byde, før du har tilføjet dit kort.</b> ')+'Der trækkes først penge, når du har vundet.',
 /* ét samlet kortfelt: nummer oeverst, udloeb og kode under */
 `<div class="kfelt">${[['k-nr','Kortnummer',23,'0000 0000 0000 0000'],['k-ud','Udløb',5,'MM/ÅÅ'],['k-cvc','Kode',3,'3 tal']].map(([id,l,m,ph])=>`<label for="${id}"><span>${l}</span><input class="inp" id="${id}" inputmode="numeric" autocomplete="off" maxlength="${m}" placeholder="${ph}" aria-describedby="${id}-e"></label>`).join('')}</div>`+['k-nr','k-ud','k-cvc'].map(id=>`<p class="err" id="${id}-e" role="alert"></p>`).join('')
 +demoK('Brug ikke dit rigtige kort.',`<button type="button" data-test="4242424242424242">Brug testkort</button>${D.ny?'':'<button type="button" data-test="4000000000000002">Testkort, der afvises</button>'}`),'Gem kort'],
adr:()=>['Hvor skal pakken hen?',kun?'Vi bruger adressen til din næste pakke.':'Vi bruger den først, når du vinder noget.',
 felt('k-navn','Navn','autocomplete="name"')+felt('k-vej','Vej og nummer','autocomplete="street-address" placeholder="fx Vestergade 12, 2. th."')+`<div class="to">${felt('k-post','Postnummer','autocomplete="postal-code" inputmode="numeric" maxlength="4"')}${felt('k-by','By','autocomplete="address-level2"')}</div>`+felt('k-tlf','Mobilnummer','type="tel" autocomplete="tel-national" inputmode="numeric" maxlength="11" placeholder="12 34 56 78"','<p class="khj">Bruges kun til at give besked om din pakke.</p>'),'Gem adresse']};
function vis(){const a=b().adr||{},[t,p,felter,knap]=TRIN[trin](),nr=antal-ko.length+1;
 D.innerHTML=`<form novalidate>${D.ny?`<button type="button" class="kluk ks" id="senere">${trin==='kort'&&ko.length>1?'Spring over':'Senere'}</button>`:'<button type="button" class="kluk" aria-label="Luk">×</button>'}${antal>1?`<div class="kvej"><small>Trin ${nr} af ${antal}</small><i aria-hidden="true">${Array.from({length:antal},(_,i)=>`<b${i<nr?' class="ok"':''}></b>`).join('')}</i></div>`:''}<div class="kdt">${D.ny?'<img src="img/maskot.webp" alt="">':''}<div><h2 id="kdt" tabindex="-1">${t}</h2></div></div>
<p class="kdl">${p}</p>${felter}<button class="btn pink">${knap}</button></form>`;
 if(trin==='adr')[['navn',a.navn],['vej',a.vej],['post',a.post],['by',a.by],['tlf',a.tlf]].forEach(([k,v])=>$('#k-'+k,D).value=v||'');if(trin==='retmail')$('#k-mail',D).value=B.mail();$(trin==='mail'?'#k-kode':trin==='retmail'?'#k-mail':'#kdt',D).focus()}
const naeste=()=>{D.aend=1;B.gem();ko=ko.slice(1);if(ko.length){trin=ko[0];return vis()}D.ok=1;luk()};
const luk=()=>D.close();
/* bliver der lukket halvvejs, skal siden bagved stadig vise det, der er gjort */
const opfrisk=()=>{if(!/^#show-/.test(location.hash))dispatchEvent(new HashChangeEvent('hashchange'))};
D.addEventListener('close',()=>{D.innerHTML='';const x=faerdig;faerdig=null;if(D.ok){D.ok=0;x&&x()}else if(D.aend)opfrisk();else if(fra&&fra.isConnected)fra.focus();});
D.addEventListener('click',e=>{if(e.target.closest('#senere')&&trin==='kort'&&ko.length>1){ko=ko.slice(1);trin=ko[0];return vis()}if(e.target===D||e.target.closest('.kluk'))return luk();if(e.target.closest('[data-retmail]')){trin='retmail';vis()}if(e.target.closest('[data-kode]')){$('#k-kode',D).value='123456';D.querySelector('form').requestSubmit()}});
const bind=R=>{R.addEventListener('click',e=>{const t=e.target.closest('[data-test]');if(t){const n=t.dataset.test;$('#k-nr',R).value=n.replace(/(.{4})(?=.)/g,'$1 ');$('#k-ud',R).value='12/'+String((new Date().getFullYear()+3)%100).padStart(2,'0');$('#k-cvc',R).value='123';R.querySelectorAll('.inp').forEach(i=>fejl(i,''));$('.btn.pink',R).focus()}});
R.addEventListener('input',e=>{const i=e.target,v=i.value.replace(/\D/g,'');
 const skriv=t=>{const slut=i.selectionStart===i.value.length,p=i.value.slice(0,i.selectionStart).replace(/\D/g,'').length;if(t===i.value)return;i.value=t;if(!slut){let k=0,n=0;while(n<p&&k<t.length)if(/\d/.test(t[k++]))n++;i.setSelectionRange(k,k)}};
 if(i.id==='k-nr')skriv(v.slice(0,16).replace(/(.{4})(?=.)/g,'$1 '));if(i.id==='k-ud')skriv(v.length>2?v.slice(0,2)+'/'+v.slice(2,4):v);if(i.id==='k-tlf')skriv(v.slice(0,8).replace(/(..)(?=.)/g,'$1 '));if(['k-cvc','k-post','k-kode'].includes(i.id))skriv(v);if(i.getAttribute('aria-invalid')==='true')fejl(i,'');if(i.id==='k-kode'&&v.length===6)D.querySelector('form').requestSubmit()});
R.addEventListener('focusout',e=>{const i=e.target;if(i.matches('.inp')&&i.value.trim())fejl(i,TJEK[i.id](i.value.trim()))})};
const TJEK={'k-kode':v=>v==='123456'?'':v.length<6?'Koden er på 6 tal.':'Den kode passer ikke. Prøv igen.','k-mail':v=>!/^[^\s@]+@[^\s@]+\.[a-zæøå]{2,}$/i.test(v)?'Den skal ligne navn@mail.dk.':v.toLowerCase()!==B.mail()&&B.M().konti[v.toLowerCase()]?'Den mail er allerede i brug.':'','k-navn':v=>v.length>2?'':'Skriv dit navn.','k-vej':v=>/\S+\s+\d/.test(v)?'':v?'Husk husnummeret.':'Skriv vej og nummer.','k-post':v=>/^\d{4}$/.test(v)?'':'Postnummeret er på 4 tal.','k-by':v=>v.length>1?'':'Skriv en by.','k-tlf':v=>/^\d{8}$/.test(v.replace(/\s/g,''))?'':'Mobilnummeret er på 8 tal.',
 'k-nr':v=>{v=v.replace(/\D/g,'');return TEST[v]?'':v.length<16?'Kortnummeret er på 16 tal.':'Kun testkort virker i demoen. Tryk på "Brug testkort".'},
 'k-ud':v=>{const m=/^(\d\d)\/(\d\d)$/.exec(v);if(!m||+m[1]<1||+m[1]>12)return 'Skriv måned og år, fx 04/29.';return new Date(2000+ +m[2],+m[1],1)>new Date()?'':'Kortet er udløbet.'},'k-cvc':v=>/^\d{3}$/.test(v)?'':'De 3 tal på bagsiden.'};
function fejl(i,t){$('#'+i.id+'-e',document).textContent=t;i.setAttribute('aria-invalid',!!t);return t}
bind(D);
/* genvej til det, der mangler, fra resten af siden */
B.nyKonto=()=>B.klargoer('ny',()=>{B.toast(B.klar()?'Så er du klar til at byde':'Din adresse er gemt');opfrisk()});
document.addEventListener('click',e=>{if(e.target.closest('[data-kortm]'))B.nyKonto()});
const kortV=R=>{const n=$('#k-nr',R).value.replace(/\D/g,'');return{s:n.slice(-4),u:$('#k-ud',R).value.trim()}}; /* kun de sidste 4 tal gemmes */
D.addEventListener('submit',e=>{e.preventDefault();const F=[...D.querySelectorAll('.inp')].filter(i=>fejl(i,TJEK[i.id](i.value.trim())));if(F.length)return F[0].focus();const v=k=>$('#k-'+k,D).value.trim();
 if(trin==='retmail'){const M=B.M(),n=v('mail').toLowerCase(),g=M.nu;if(n!==g){M.konti[n]=M.konti[g];delete M.konti[g];M.nu=n;D.aend=1;B.gem()}trin='mail';return vis()}
 if(trin==='mail')b().mailok=true;if(trin==='kort')b().kort=kortV(D);
 if(trin==='adr')b().adr={navn:v('navn'),vej:v('vej'),post:v('post'),by:v('by'),tlf:v('tlf')};naeste()});

/* ---- siderne ---- */
const top=t=>B.hoved('pakke');
const tilbage=()=>{const s=B.fra&&f(B.fra);return s?B.til('show-'+s.id,'Tilbage til '+s.navn):B.til('live','Tilbage til shows')};
const linjer=d=>`<ul>${d.varer.map(v=>`<li>${foto(d.id,v[0])}<span>${esc(v[0])}</span><b class="num">${kr(v[1])}</b></li>`).join('')}</ul><p class="kfr"><span>Fragt</span><span class="num">${d.fragt?kr(d.fragt):'Allerede betalt'}</span></p>`;
const kortT=k=>`Visa, der ender på ${k.s}`;
let vist='';
function pakke(){const r=B.regn(),u=b(),n=r.antal,bet=u.ordrer||[];vist=n+'';document.title='Din pakke · Bydr';
 const gamle=bet.length?'<p class="kgl"><a class="lnk" href="#koeb">Se det, du har betalt, under Mine køb</a></p>':'';
 if(!n){K.innerHTML=top(tilbage())+`<main class="kw x-w">${tilbage()}<div class="x-h"><h1 tabindex="-1">Din pakke</h1></div><section class="x-tom ktom"><img src="koncepter/img/laag.webp" alt=""><h2>Din pakke er tom</h2><p>Det, du vinder, lægger sig her.</p><a class="btn pink" href="#live">Se, hvem der er live</a>${gamle}</section></main>`;return}
 if(!u.afvist)delete u.afvist;
 K.innerHTML=top(tilbage())+`<main class="kw">${tilbage()}<div class="kh"><h1 tabindex="-1">Din pakke</h1><p>${n===1?'1 ting':n+' ting'} fra ${r.dele.length===1?f(r.dele[0].id).navn:r.dele.length+' sælgere'}</p></div>
<div class="kfejl" role="alert">${u.afvist?afv():''}</div>
<div class="kto"><div>${r.dele.map(d=>`<section class="kd1"><h2><i class="av" style="${B.avS(f(d.id))}"></i>Fra ${f(d.id).navn}</h2>${linjer(d)}</section>`).join('')}${gamle}</div>
<aside class="kbet" aria-label="Betaling"><div class="kv"><div><h2>Sendes til</h2>${u.adr?`<p>${esc(u.adr.navn)}<br>${esc(u.adr.vej)}<br>${esc(u.adr.post)} ${esc(u.adr.by)}</p>`:'<p>Vi mangler din adresse</p>'}</div><button type="button" class="lnk" data-ret="adr" aria-label="${u.adr?'Ret adresse':'Tilføj adresse'}">${u.adr?'Ret':'Tilføj'}</button></div>
<div class="kv"><div><h2>Betales med</h2><p>${u.kort?kortT(u.kort):'Vi mangler dit kort'}</p></div><button type="button" class="lnk" data-ret="kort" aria-label="${u.kort?'Skift kort':'Tilføj kort'}">${u.kort?'Skift':'Tilføj'}</button></div>
<dl class="num"><div><dt>Varer</dt><dd>${kr(r.varer)}</dd></div><div><dt>Fragt</dt><dd>${r.fragt?kr(r.fragt):'0 kr'}</dd></div><div class="ks"><dt>I alt</dt><dd>${kr(r.ialt)}</dd></div></dl>
<div class="kknap"><button type="button" class="btn pink num" data-betal>${B.klar()?`Betal ${kr(r.ialt)}`:u.mailok===false?'Bekræft mail':!u.kort?'Tilføj kort':'Tilføj adresse'}</button></div>
<p class="t-dk">${B.IK.skjold}<a href="#beskyt">Dækket af køberbeskyttelsen</a></p><p class="kn">Vil du se mere først? Så trækker vi beløbet samlet, når showet slutter.</p><p class="kn">Demo: der trækkes ingen penge.</p></aside></div></main>`}
const afv=()=>`<b>Banken sagde nej til kortet</b><p>Der er ikke trukket penge. Dine ting er gemt til ${kl(b().afvist)}. Prøv et andet kort.</p><button type="button" data-ret="kort">Skift kort</button>`;
function kvit(o){document.title='Kvittering · Bydr';const ny=B.nyKvit===o.nr;B.nyKvit=0;
 const en=o.dele.length===1,s0=f(o.dele[0].id),hvem=en?s0.navn:'Sælgerne',antal=o.dele.reduce((a,d)=>a+d.varer.length,0);
 K.innerHTML=top()+`<div class="kland" aria-hidden="true"></div>${ny?`<div class="kkonf" aria-hidden="true">${'<i></i>'.repeat(26)}</div>`:''}<main class="kw kkv"><div class="z-kvt">${B.til('koeb','Tilbage til mine køb')}</div>
<section class="ktak"><h1 tabindex="-1">${ny?`Tak, ${esc(b().navn)}`:'Din kvittering'}</h1><p>${ny?`Du har betalt ${kr(o.ialt)}. ${hvem} pakker nu ${antal===1?'din ting':'dine ting'}${en?'':' i hver sin pakke'}.`:`Du betalte ${kr(o.ialt)} den ${dag(o.dato)}.`}</p>
${B.trin(o,o.dele[0])}<p class="kfolg">${o.dele.map(d=>`<a class="lnk" href="#koeb-${o.nr}-${d.id}">${en?'Følg pakken':'Følg pakken fra '+f(d.id).navn}</a>`).join('')}</p></section>
<div class="kto"><section class="kvandt"><h2>${antal===1?'Du vandt den':`Du vandt ${antal} ting`}</h2><div class="kting${antal===1?' en':''}">${o.dele.map(d=>d.varer.map(v=>`<div>${foto(d.id,v[0])}<span><b>${esc(v[0])}</b><small>Fra ${f(d.id).navn}</small></span><strong class="num">${kr(v[1])}</strong></div>`).join('')).join('')}</div></section>
<section class="kbo"><h2>Kvittering</h2><p class="kfr"><span>Ordre</span><span class="num">${o.nr}</span></p><p class="kfr"><span>Dato</span><span>${dag(o.dato)}</span></p><p class="kfr"><span>Kort</span><span>Visa ${o.kort.s}</span></p><p class="kfr"><span>Sendes til</span><span>${esc(o.adr.navn)}<br>${esc(o.adr.vej)}<br>${esc(o.adr.post)} ${esc(o.adr.by)}</span></p>
<div class="ksum"><p class="kfr"><span>Varer</span><span class="num">${kr(o.varer)}</span></p><p class="kfr"><span>Fragt</span><span class="num">${o.fragt?kr(o.fragt):'Allerede betalt'}</span></p><p class="kfr kia"><span>I alt</span><span class="num">${kr(o.ialt)}</span></p></div></section></div>
<p class="kn">Demo: der er ikke trukket penge, og kvitteringen er et eksempel.</p></main>`}
function ret(hvad){B.klargoer(hvad,()=>{if(hvad!=='adr')delete b().afvist;B.gem();pakke();$('[data-betal]')?.focus()})}
function betal(k){const u=b();if(!navigator.onLine){const e=$('.kfejl');e.innerHTML='<b>Du er uden net</b><p>Der er ikke trukket penge. Prøv igen, når nettet virker.</p>';e.scrollIntoView({block:'center'});return}if(!B.klar())return ret(u.adr?'kort':u.kort?'adr':'begge');const r=B.regn();
 k.disabled=true;k.textContent='Betaler…';K.querySelectorAll('[data-ret]').forEach(x=>x.disabled=true);K.laas=1;
 setTimeout(()=>{K.laas=0;if(B.bruger()!==u)return;
  if(u.kort.s==='0002'){u.afvist=u.afvist||Date.now()+864e5;B.gem();if(!K.hidden&&location.hash==='#pakke'){pakke();$('.kfejl [data-ret]').focus();scrollTo({top:0,behavior:'instant'})}return}
  const nr='B'+(10001+(u.ordrer||[]).length);u.ordrer=[{nr,dato:Date.now(),dele:r.dele,varer:r.varer,fragt:r.fragt,ialt:r.ialt,kort:{...u.kort},adr:{...u.adr}},...(u.ordrer||[])];
  /* er der vundet noget nyt, mens vi betalte, bliver det liggende */
  u.pakke=(u.pakke||[]).slice(r.antal);delete u.afvist;B.gem();B.nyKvit=nr;if(location.hash==='#pakke')location.replace('#kvit-'+nr);B.maerke()},1100)}
K.addEventListener('click',e=>{const x=e.target.closest('button');if(!x)return;if(x.dataset.ret)ret(x.dataset.ret);else if('betal'in x.dataset)betal(x)});

/* ---- maerket ved pakken i toppen ---- */
B.maerke=()=>{const n=(b()?.pakke||[]).length;document.querySelectorAll('.pklink').forEach(a=>{const e=a.querySelector('b');e.textContent=n;e.hidden=!n;a.removeAttribute('aria-label')});const u=(b()?.besk||[]).filter(x=>!x.set).length;document.querySelectorAll('.klokke,.klk').forEach(a=>{const e=a.querySelector('b');e.textContent=u;e.hidden=!u;if(a.matches('a'))a.removeAttribute('aria-label')})};
function aabn(h){if(D.open)luk();B.lukD();const m=/^#kvit-(.+)/.exec(h),o=m&&(b().ordrer||[]).find(x=>x.nr===m[1]);if(m&&!o)return location.replace('#pakke');B.forlad&&B.forlad(h);document.documentElement.classList.add('iside');K.hidden=false;B.visSide();const t=$('h1');t&&t.focus({preventScroll:true})}
B.visSide=()=>{const h=location.hash,x=B.sider.find(([r])=>r.test(h));if(x){const t=x[1](...x[0].exec(h).slice(1));if(typeof t==='string')K.innerHTML=t}else{const m=/^#kvit-(.+)/.exec(h),o=m&&(b().ordrer||[]).find(x=>x.nr===m[1]);o?kvit(o):pakke();if(o||!B.regn().antal)K.insertAdjacentHTML('beforeend',B.bar(o?'koeb':''))}B.maerke()};
Object.assign(B.paa,{kob:aabn,kobud(){if(D.open)luk();B.forlad&&B.forlad('');B.lukD();document.documentElement.classList.remove('iside');K.hidden=true;K.innerHTML='';document.title='Bydr'},
 kobtik(){if(!b())return;B.maerke();if(!K.hidden&&!K.laas&&!D.open&&location.hash==='#pakke'&&vist!==(b().pakke||[]).length+''){const y=scrollY;pakke();scrollTo({top:y,behavior:'instant'})}}});
})();
