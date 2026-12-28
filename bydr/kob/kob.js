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
/* Et bud er bindende: naar man vinder, traekkes pengene af sig selv. u.pakke er det, der ikke er betalt endnu (kun naar kortet bliver afvist).
   Vinder man mere fra samme saelger samme dag, lægges det i samme pakke uden ny fragt */
B.traek=()=>{const u=b(),l=u.pakke||[];if(!l.length||!B.klar())return null;
 if(u.kort.s==='0002'){u.afvist=1;B.udenLoft&&B.udenLoft();B.gem();return null}
 let sum=0,fr=0,nr,id;u.ordrer=u.ordrer||[];l.forEach(x=>{id=x[0];const g=fragt(id);
  let o=u.ordrer.find(o=>o.dele.length===1&&o.dele[0].id===id&&(o.dele[0].st||1)<2&&!o.dele[0].fort&&!o.dele[0].ref&&!o.dele[0].sag&&new Date(o.dato).toDateString()===new Date().toDateString());
  if(!o){o={nr:'B'+(10001+u.ordrer.length),ny:1,dato:Date.now(),dele:[{id,varer:[],fragt:g}],varer:0,fragt:g,ialt:g,kort:{...u.kort},adr:{...u.adr}};u.ordrer.unshift(o);sum+=g;fr+=g}
  o.dele[0].varer.push([x[1],x[2]]);o.varer+=x[2];o.ialt+=x[2];sum+=x[2];nr=o.nr});
 u.nyp=(u.nyp||0)+l.length;u.pakke=[];delete u.afvist;B.gem();return{sum,fragt:fr,nr,id}};
/* showet slutter, uden at der er betalt: koebet bortfalder */
B.bortfald=id=>{const u=b(),l=(u.pakke||[]).filter(x=>x[0]===id);if(!l.length)return l;u.pakke=u.pakke.filter(x=>x[0]!==id);if(!u.pakke.length)delete u.afvist;B.gem();return l};
/* de pakker, saelgerne er ved at pakke */
B.aabne=()=>(b().ordrer||[]).flatMap(o=>o.dele.filter(d=>(d.st||1)<2&&!d.fort&&!d.ref&&!d.tabt).map(d=>({o,d,sum:d.varer.reduce((a,v)=>a+v[1],0)+d.fragt})));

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
let vist='';const maalt=()=>JSON.stringify([(b().pakke||[]).length,B.aabne().map(x=>x.sum)]);
function pakke(){const r=B.regn(),u=b(),a=B.aabne(),n=a.reduce((x,y)=>x+y.d.varer.length,0),alt=n+r.antal,saelg=new Set([...a.map(x=>x.d.id),...r.dele.map(d=>d.id)]);vist=maalt();u.nyp=0;B.gem();document.title='Din pakke · Bydr';
 if(!alt){K.innerHTML=top(tilbage())+`<main class="kw x-w">${tilbage()}<div class="x-h"><h1 tabindex="-1">Din pakke</h1></div><section class="x-tom ktom"><img src="koncepter/img/laag.webp" alt=""><h2>Din pakke er tom</h2><p>Det, du vinder, lægger sig her.</p><a class="btn pink" href="#live">Se, hvem der er live</a>${(u.ordrer||[]).length?'<p class="kgl"><a class="lnk" href="#koeb">Se dine tidligere køb</a></p>':''}</section></main>`;return}
 const kt=a.length?a[0].o:{adr:u.adr,kort:u.kort},ba=a.reduce((x,y)=>x+y.sum,0);
 K.innerHTML=top(tilbage())+`<main class="kw">${tilbage()}<div class="kh"><h1 tabindex="-1">Din pakke</h1><p>${alt===1?'1 ting':alt+' ting'} fra ${saelg.size===1?f([...saelg][0]).navn:saelg.size+' sælgere'}</p></div>
<div class="kfejl" role="alert">${r.antal?afv(r):''}</div>
<div class="kto"><div>${r.dele.map(d=>`<section class="kd1"><h2><i class="av" style="${B.avS(f(d.id))}"></i>Fra ${f(d.id).navn}<em class="kst nej">Ikke betalt</em></h2>${linjer(d)}<p class="kfr kia"><span>I alt</span><span class="num">${kr(d.varer.reduce((x,v)=>x+v[1],0)+d.fragt)}</span></p></section>`).join('')}${a.map(({o,d,sum})=>`<section class="kd1"><h2><i class="av" style="${B.avS(f(d.id))}"></i>Fra ${f(d.id).navn}<em class="kst">${B.IK.tjek||''}Betalt</em></h2>${linjer(d)}<p class="kfr kia"><span>I alt</span><span class="num">${kr(sum)}</span></p><p class="kln"><a class="lnk" href="#koeb-${o.nr}-${d.id}">Følg pakken</a><a class="lnk" href="#kvit-${o.nr}">Se kvittering</a></p></section>`).join('')}</div>
<aside class="kbet" aria-label="Betaling">${a.length?`<div class="kbt"><h2>Betalt</h2><strong class="num">${kr(ba)}</strong><p>Trukket på Visa, der ender på ${kt.kort.s}. Du skal ikke gøre mere.</p></div>`:''}
<div class="kv"><div><h2>Sendes til</h2>${kt.adr?`<p>${esc(kt.adr.navn)}<br>${esc(kt.adr.vej)}<br>${esc(kt.adr.post)} ${esc(kt.adr.by)}</p>`:'<p>Vi mangler din adresse</p>'}</div></div>
<p class="t-dk">${B.IK.skjold}<a href="#beskyt">Dækket af køberbeskyttelsen</a></p><p class="kn">Vinder du mere fra samme sælger i dag, kommer det med i pakken uden ekstra fragt.</p><p class="kn">Demo: der trækkes ingen penge.</p></aside></div></main>`}
const afv=r=>{const m=B.mangler()[0],k=m||'kort';return m?`<b>${m==='mail'?'Bekræft din mail':m==='kort'?'Vi mangler dit kort':'Vi mangler din adresse'}</b><p>Så bliver ${kr(r.ialt)} trukket, og sælgeren kan pakke.</p><button type="button" data-ret="${k}">${m==='mail'?'Bekræft mail':m==='kort'?'Tilføj kort':'Tilføj adresse'}</button>`
 :`<b>Banken sagde nej til kortet</b><p>${kr(r.ialt)} er ikke betalt. Skift kort, eller prøv igen, før showet slutter. Ellers går varen videre. Du kan ikke byde imens.</p><span class="kf2"><button type="button" data-ret="kort">Skift kort</button><button type="button" class="lys" data-igen>Prøv igen</button></span>`};
function kvit(o){document.title='Kvittering · Bydr';const ny=o.ny;if(ny){delete o.ny;B.gem()}
 const en=o.dele.length===1,s0=f(o.dele[0].id),hvem=en?s0.navn:'Sælgerne',antal=o.dele.reduce((a,d)=>a+d.varer.length,0);
 K.innerHTML=top()+`<div class="kland" aria-hidden="true"></div>${ny?`<div class="kkonf" aria-hidden="true">${'<i></i>'.repeat(26)}</div>`:''}<main class="kw kkv"><div class="z-kvt">${B.til('koeb','Tilbage til mine køb')}</div>
<section class="ktak"><h1 tabindex="-1">${ny?`Tak, ${esc(b().navn)}`:'Din kvittering'}</h1><p>${ny?`Du har betalt ${kr(o.ialt)}. ${hvem} pakker nu ${antal===1?'din ting':'dine ting'}${en?'':' i hver sin pakke'}.`:`Du betalte ${kr(o.ialt)} den ${dag(o.dato)}.`}</p>
${B.trin(o,o.dele[0])}<p class="kfolg">${o.dele.map(d=>`<a class="lnk" href="#koeb-${o.nr}-${d.id}">${en?'Følg pakken':'Følg pakken fra '+f(d.id).navn}</a>`).join('')}</p></section>
<div class="kto"><section class="kvandt"><h2>${antal===1?'Du vandt den':`Du vandt ${antal} ting`}</h2><div class="kting${antal===1?' en':''}">${o.dele.map(d=>d.varer.map(v=>`<div>${foto(d.id,v[0])}<span><b>${esc(v[0])}</b><small>Fra ${f(d.id).navn}</small></span><strong class="num">${kr(v[1])}</strong></div>`).join('')).join('')}</div></section>
<section class="kbo"><h2>Kvittering</h2><p class="kfr"><span>Ordre</span><span class="num">${o.nr}</span></p><p class="kfr"><span>Dato</span><span>${dag(o.dato)}</span></p><p class="kfr"><span>Kort</span><span>Visa ${o.kort.s}</span></p><p class="kfr"><span>Sendes til</span><span>${esc(o.adr.navn)}<br>${esc(o.adr.vej)}<br>${esc(o.adr.post)} ${esc(o.adr.by)}</span></p>
<div class="ksum"><p class="kfr"><span>Varer</span><span class="num">${kr(o.varer)}</span></p><p class="kfr"><span>Fragt</span><span class="num">${o.fragt?kr(o.fragt):'Allerede betalt'}</span></p><p class="kfr kia"><span>I alt</span><span class="num">${kr(o.ialt)}</span></p></div></section></div>
<p class="kn">Demo: der er ikke trukket penge, og kvitteringen er et eksempel.</p></main>`}
function ret(hvad){B.klargoer(hvad,()=>{delete b().afvist;B.gem();const t=B.traek();B.visSide();t?B.toast(`${kr(t.sum)} er trukket på dit nye kort`):b().afvist&&B.toast('Banken sagde også nej til det kort');$('h1').focus({preventScroll:true});scrollTo({top:0,behavior:'instant'})})}
K.addEventListener('click',e=>{const x=e.target.closest('[data-ret]');if(x)return ret(x.dataset.ret);const i=e.target.closest('[data-igen]');if(!i)return;i.disabled=true;i.textContent='Prøver…';setTimeout(()=>{if(K.hidden||location.hash!=='#pakke')return;const t=B.traek();B.visSide();B.toast(t?`${kr(t.sum)} er trukket på dit kort`:'Banken sagde nej igen. Prøv et andet kort');($('[data-ret]')||$('h1')).focus({preventScroll:true})},900)});

/* ---- maerket ved pakken i toppen ---- */
B.maerke=()=>{const n=(b()?.pakke||[]).length+(b()?.nyp||0);document.querySelectorAll('.pklink').forEach(a=>{const e=a.querySelector('b');e.textContent=n;e.hidden=!n;a.removeAttribute('aria-label')});const u=(b()?.besk||[]).filter(x=>!x.set).length;document.querySelectorAll('.klokke,.klk').forEach(a=>{const e=a.querySelector('b');e.textContent=u;e.hidden=!u;if(a.matches('a'))a.removeAttribute('aria-label')})};
function aabn(h){if(D.open)luk();B.lukD();const m=/^#kvit-(.+)/.exec(h),o=m&&(b().ordrer||[]).find(x=>x.nr===m[1]);if(m&&!o)return location.replace('#pakke');B.forlad&&B.forlad(h);document.documentElement.classList.add('iside');K.hidden=false;B.visSide();const t=$('h1');t&&t.focus({preventScroll:true})}
B.visSide=()=>{const h=location.hash,x=B.sider.find(([r])=>r.test(h));if(x){const t=x[1](...x[0].exec(h).slice(1));if(typeof t==='string')K.innerHTML=t}else{const m=/^#kvit-(.+)/.exec(h),o=m&&(b().ordrer||[]).find(x=>x.nr===m[1]);o?kvit(o):pakke();if(1)K.insertAdjacentHTML('beforeend',B.bar(o?'koeb':''))}B.maerke()};
Object.assign(B.paa,{kob:aabn,kobud(){if(D.open)luk();B.forlad&&B.forlad('');B.lukD();document.documentElement.classList.remove('iside');K.hidden=true;K.innerHTML='';document.title='Bydr'},
 kobtik(){if(!b())return;if((b().pakke||[]).length&&!b().afvist&&!D.open)B.traek();if(!K.hidden&&!D.open&&location.hash==='#pakke'&&vist!==maalt()){const y=scrollY;pakke();K.insertAdjacentHTML('beforeend',B.bar(''));scrollTo({top:y,behavior:'instant'})}B.maerke()}});
})();
