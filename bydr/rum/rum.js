/* Live-rummet: varer til venstre, video med bud i midten, chat til hoejre. Auktionerne koerer i log-ind.html. */
(()=>{const B=window.Bydr,R=document.querySelector('#rum'),$=s=>R.querySelector(s),{f,kr,tal,esc}=B,FRAGT=B.FRAGT;
const rnd=a=>a[Math.random()*a.length|0],mig=()=>B.bruger().navn,FOLK=['mads92','ida_k','sofie.v','retrolars','noor_7'];
let s,skift=0,chatT,visT,spoerg=false;

/* ---- eksempler til chatten ---- */
const SNAK={proev:[['Kan den holde til regn?','Kun hvis regnen også er af filt.'],['Hvor blød er den?','Så blød, at jeg selv sover på den.'],['Koster det noget at byde her?','Nej, det her er kun for at øve sig.']],andet:[['Kan du vise den fra alle sider?','Ja, kig her.'],['Fejler den noget?','Nej, den er i fin stand.']],
sko:[['Er de små i størrelsen?','De er normale. Tag din egen størrelse.'],['Må vi se sålen?','Ja, kig her. Næsten intet slid.'],['Er æsken med?','Ja, æsken følger med.']],
kort:[['Er hjørnerne pæne?','Jeg holder det helt tæt på nu.'],['Bliver de sendt i plast?','Altid. Plast og hård pap.']],
skoenhed:[['Er den uåbnet?','Ja, forseglingen er hel. Se her.'],['Hvornår udløber den?','Om to år, det står i bunden.']],
bolig:[['Tåler den opvaskemaskine?','Ja, men i hånden holder den længst.'],['Har du selv lavet den?','Ja, på værkstedet i sidste uge.']],
elektronik:[['Er den testet?','Ja, jeg prøvede den i går.'],['Følger der tilbehør med?','Kun det, du kan se her.']],
smykker:[['Er det ægte guld?','Nej. Materialet står på varen.'],['Kan man se stemplet?','Ja, jeg går tæt på nu.']],
dame:[['Er der pletter?','Nej, jeg har lige tjekket den.'],['Kan du holde den op i lyset?','Ja, se her.']],
herre:[['Er den stor i størrelsen?','Ja, lidt. Den er løs i ærmerne.'],['Virker lynlåsen?','Ja, den kører fint.']]};
const HEP=['Den er flot','Hej fra Aarhus','Jeg er med','Den vil jeg have','Første gang her','Jeg venter på den næste','Hej alle','Godt show i aften'],LOG={};
function sig(id,navn,t,k){const l=LOG[id]=LOG[id]||[];l.push([navn,t,k||'']);if(l.length>60)l.shift();if(s&&s.id===id)linje(l[l.length-1])}
/* hver person har et filtvaesen fra universet som ansigt */
const VAESEN={mads92:1,ida_k:5,'sofie.v':8,retrolars:3,noor_7:2},ansigt=(n,k)=>k==='salg'?`<i class="av" style="${B.avS(s)}"></i>`:`<i class="av bog" style="background-image:url(${B.vsrc(k==='mig'?B.mitV():B.figur(n))})" aria-hidden="true"></i>`;
function linje([n,t,k]){const c=$('.chat'),ned=c.scrollHeight-c.scrollTop-c.clientHeight<60,e=document.createElement('p');if(!k&&n&&B.blokeret('p/'+n))return;e.className=k;
 e.innerHTML=k==='sys'?esc(t):`${ansigt(n,k)}<span><b>${esc(n)}</b>${k==='salg'?' <em>Sælger</em>':''}<br>${esc(t)}</span>${k||s.proev?'':`<button type="button" class="t-prik" data-mere aria-label="Gå til profil, anmeld eller bloker ${esc(n)}">${T('<path d="M5 12h.01M12 12h.01M19 12h.01"/>')}</button>`}`;e._m=[n,t];if(k!=='mig'&&k!=='sys'&&!s.proev)e.classList.add('c-kan');c.append(e);while(c.children.length>60)c.firstChild.remove();if(ned)c.scrollTop=c.scrollHeight}
B.tegnChat=()=>{if(!s||R.hidden)return;const c=$('.chat');c.innerHTML='';LOG[s.id].forEach(linje);c.scrollTop=c.scrollHeight};
B.sletB=(n,t)=>{for(const i in LOG)LOG[i]=LOG[i].filter(x=>x[0]!==n||x[1]!==t);B.tegnChat()};
function snak(){clearTimeout(chatT);if(!B.aaben)return;const id=s.id,n=s.navn;
 if(!document.hidden){if(Math.random()<.4){const[q,a]=rnd(SNAK[s.proev?'proev':s.kat]);sig(id,rnd(FOLK),q);setTimeout(()=>sig(id,n,a,'salg'),2400)}else sig(id,rnd(FOLK),rnd(HEP))}
 chatT=setTimeout(snak,5500+Math.random()*4500)}

/* saelgerens banner. Eksempler for nogle af dem, resten har ikke lagt et op */
B.banner=id=>id==='mig'?(B.bruger().butik||{}).banner||'':/^(maya|laura|karla|elias|nanna|oskar|ida|clara|bydr)$/.test(id)?`rum/img/b/${id}.webp`:'';
/* ---- rummet: varer | video med bud | chat ---- */
const T=(d)=>`<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`,
 IK={pil:T('<path d="M15 5l-7 7 7 7"/>'),del:T('<path d="M12 15V3.5M7.5 8 12 3.5 16.5 8M5 13v6.5h14V13"/>'),pakke:T('<path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5zM3.5 7.5 12 12l8.5-4.5M12 12v9"/>'),varer:T('<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>')};
const SOLGT={},SIG={l:()=>B.bruger().sig=B.bruger().sig||[],has(k){return this.l().includes(k)},add(k){this.l().push(k);B.gem()},delete(k){const l=this.l(),i=l.indexOf(k);if(i<0)return false;l.splice(i,1);B.gem();return true}};let fane='salg';
const foto=(x,i)=>`<img src="rum/img/t/${x.id}-${i%x.lots.length}.webp" alt="" width="64" height="64">`;
function aabn(nyt){const skal=s!==nyt;s=nyt;if(!skal&&!R.hidden)return;
 document.documentElement.classList.add('irum');document.title=s.t+' · Bydr';R.hidden=false;spoerg=false;loftA=0;besked='';fane='salg';dia='';clearTimeout(visT);R.classList.remove('visvarer');R.classList.toggle('oeve',!!s.proev);R.classList.toggle('aegte',!window.BydrEKS);
 const andre=B.iLuften().filter(x=>x!==s).sort((a,b)=>(b.kat===s.kat)-(a.kat===s.kat)||b.s-a.s).slice(0,3);
 R.innerHTML=`<div class="bjaelke"><a class="logo" href="#live"><i></i><span>Bydr</span></a>${B.til('live','Alle shows').replace('x-til','x-til tilb')}<form class="soeg" role="search"><label class="sr" for="rq">Søg i alle shows</label>${T('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>')}<input id="rq" type="search" autocomplete="off" placeholder="Søg efter noget"></form><div class="kik">${B.genv('').replace('<a class="pklink" href="#koeb">','<button type="button" class="pklink pk" aria-expanded="false" aria-controls="pakke">').replace(/<\/a>$/,'</button>')}<a class="mig2" href="#profil" aria-label="Min profil">${ansigt(mig(),'mig')}</a></div></div>
<div class="tre"><aside class="varer${B.banner(s.id)?' medban':''}" aria-label="Varer i showet">${B.banner(s.id)?`<img class="ban" src="${B.banner(s.id)}" alt="">`:''}
<div class="om"><div class="hvem"><a href="#saelger-${s.id}" aria-label="Se ${s.navn}s side"><i class="av" style="${B.avS(s)}"></i></a><div><a class="hn" href="#saelger-${s.id}">${s.navn}</a><a class="t-sl" href="#saelger-${s.id}">${B.snit(s.id)}</a></div></div><h1 tabindex="-1">${s.t}</h1><p>${s.proev?'Prøv at byde. Det koster ikke noget.':`${B.kn(s.kat)[1]} · ${B.firma(s.id)?'Virksomhed':'Privat sælger'}`}</p><button type="button" class="luk lukv" aria-label="Luk varer"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
<div class="faner" role="group" aria-label="Vis varer"><button type="button" data-fane="salg">Til salg (${s.lots.length})</button><button type="button" data-fane="solgt">Solgt</button></div><ul class="ting"></ul>
<div class="andre">${andre.length?'<h2>Også live nu</h2>':''}${andre.map(x=>`<a href="#show-${x.id}"><i class="av" style="${B.avS(x)}"></i><span><b>${x.t}</b><small class="num">${tal(x.s)} ser med</small></span></a>`).join('')}${s.proev?'<div class="oe-kom"><b>Klar til at prøve selv?</b><p>Hold dit eget show med ting, du har derhjemme.</p><a class="btn pink" href="#saelg">Start et liveshow</a></div>':`<p class="n-demo">Demo: <a href="#slut-${s.id}">Afslut showet</a></p>`}</div></aside>
<section class="midt" aria-label="Live"><div class="rstage${s.bred?' bred':''}">${B.medie(s,'')}<div class="skaer"></div></div>
<header class="saelg"><a class="hjem" href="#live" aria-label="Alle shows">${IK.pil}</a><i class="av" style="${B.avS(s)}"></i><div><a href="#saelger-${s.id}"><b>${s.navn}</b></a><small class="num"><i></i><span class="sr">Live. </span>${s.proev?'Øverum':tal(s.s)+' ser med'}</small></div><button class="folg" type="button"></button></header>
<div class="rs" role="status"></div>
<div class="ikoner"><button type="button" data-del>${IK.del}Del</button><button type="button" class="pk" aria-expanded="false" aria-controls="pakke">${B.IK.pose}<b class="num"></b>Mine køb</button><button type="button" class="visv">${IK.varer}Varer</button><button type="button" data-anm>${B.IK.flag}Anmeld</button></div>
<div class="auk"><button type="button" class="foerer" aria-haspopup="dialog"></button><div class="vare"><div class="fo2"></div><div class="tx"><h2></h2><p class="note"></p></div><div class="pris"><strong class="num"></strong><span class="tid num"></span></div></div><div class="knap"></div></div></section>
<aside class="rchat" aria-label="Bud og chat"><div class="chattop"><h2>Bud og chat</h2><img class="laener" src="rum/img/laener.webp" alt=""></div><div class="budt"><div class="budh"><h3>Bud</h3><button type="button" data-bude></button></div><ol class="num"></ol></div><div class="chat" role="log" aria-live="off" aria-label="Beskeder" tabindex="0"></div>
<form class="skriv"><label class="sr" for="besked">Skriv i chatten</label><input id="besked" maxlength="140" autocomplete="off" placeholder="${innerWidth>1000?'Skriv en besked':'Skriv …'}"><button class="send">Send</button></form></aside></div>
<section class="flere" aria-label="Flere shows"${B.iLuften().some(x=>x!==s)?'':' hidden'}><h2>Flere shows lige nu</h2><div class="rk">${B.iLuften().filter(x=>x!==s).sort((a,b)=>(b.kat===s.kat)-(a.kat===s.kat)||b.s-a.s).map(x=>`<a href="#show-${x.id}"><span class="hv"><i class="av" style="${B.avS(x)}"></i>${x.navn}</span><span class="bi"><img src="img/${x.img}.webp" alt="" loading="lazy" style="object-position:${x.pos||'50% 50%'}"><em class="num">Live · ${tal(x.s)}</em></span><b>${x.t}</b><small>${B.kn(x.kat)[1]}</small></a>`).join('')}</div></section>
<div class="pakke" id="pakke" role="dialog" aria-label="Mine køb" tabindex="-1" hidden></div>`;
 if(!LOG[s.id]){LOG[s.id]=[['',s.proev?'Her øver du dig. De andre er computerstyrede, og det koster ikke noget.':'Chatten er et eksempel','sys']];for(let i=0;i<4;i++)LOG[s.id].push([FOLK[(i*2+s.navn.length)%5],HEP[(i*3+s.navn.length)%HEP.length],'']);const[q,a]=SNAK[s.proev?'proev':s.kat][0];LOG[s.id].splice(3,0,[FOLK[(s.navn.length+1)%5],q,''],[s.navn,a,'salg'])}
 LOG[s.id].forEach(linje);const c=$('.chat');folg();ting();tegn();antal();c.scrollTop=c.scrollHeight;R.scrollTop=0;clearTimeout(chatT);chatT=setTimeout(snak,4000);$('h1').focus({preventScroll:true})}
function ud(){clearTimeout(chatT);clearTimeout(visT);document.documentElement.classList.remove('irum');document.title='Bydr';R.hidden=true;R.innerHTML='';s=null}
const sat=(e,t)=>{if(e.textContent!==t)e.textContent=t},html=(e,t)=>{if(e._h!==t)e.innerHTML=e._h=t};
const folg=()=>{const b=$('.folg'),a=B.folger(s.id);b.textContent=a?'Følger':'Følg';b.setAttribute('aria-pressed',a)};
function ting(){R.querySelectorAll('[data-fane]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.fane===fane));$('[data-fane=salg]').textContent=`Til salg (${s.lots.filter((_,j)=>j===s.i%s.lots.length||!B.vaek(s,j)).length})`;const n=s.lots.length,so=SOLGT[s.id]||[];
 $('.ting').innerHTML=fane==='salg'?s.lots.map((_,k)=>{const j=s.i+k;if(k&&B.vaek(s,j))return '';const l=s.lots[j%n],noe=s.id+'-'+j%n;return `<li${k?'':' class="paanu"'}>${foto(s,j)}<div><b>${l[0]}</b><small>${l[1]}</small><small class="num">${k?'Startbud '+kr(l[2]):'<em>På nu</em>'}</small></div>${k?`<button type="button" class="sig" data-sig="${noe}" aria-pressed="${SIG.has(noe)}" aria-label="Sig til, når ${l[0]} kommer">${SIG.has(noe)?'Vi siger til':'Sig til'}</button>`:''}</li>`}).join('')
 :so.length?so.map(x=>`<li>${foto(s,x[0])}<div><b>${s.lots[x[0]][0]}</b><small class="num">Solgt for ${kr(x[2])}</small><small>${x[1]===mig()?'<em>Til dig</em>':'Til '+esc(x[1])}</small></div></li>`).join(''):'<li class="intet">Intet er solgt endnu, mens du har kigget med.</li>'}

/* ---- bud ---- */
const pris=()=>s.fo?s.pris+25:s.pris;let besked='',beskedT,loftA=0,dia='',aabner;
function tegn(){if(!s||R.hidden)return;const jeg=s.fo===mig(),med=s.bud.some(x=>x[0]===mig());if(s.pause||jeg)spoerg=false;if(s.pause)loftA=0;if(loftA&&loftA<pris())loftA=pris();
 html($('.fo2'),foto(s,s.i));sat($('.vare h2'),s.lot[0]);
 const n=$('.note');n.className='note'+(besked||spoerg||loftA?' vigtig':'');sat(n,besked||(loftA?'Vi byder for dig op til dit loft.'+(s.proev?'':' Det er bindende.'):spoerg?`Bindende bud. Vinder du, trækker vi beløbet og ${FRAGT} kr i fragt på dit kort.`:s.proev?`${s.lot[1]}`:`${s.lot[1]} · Fragt ${FRAGT} kr`));
 const w=s.pause?(s.fo?`<b>${jeg?'Du':esc(s.fo)}</b> vandt`:'Ikke solgt'):s.fo?`<b>${jeg?'Du':esc(s.fo)}</b> fører${med&&!jeg?', du er overbudt':''}`:'Ingen bud endnu';html($('.foerer'),(s.fo?ansigt(s.fo,jeg?'mig':''):'')+`<span>${w}</span>`+(s.bud.length?`<span class="antal num">${s.bud.length} bud</span>`:''));html($('.budt ol'),s.bud.length?budrk(s.bud.slice(0,3)):'<li>Ingen har budt endnu</li>');const ba=$('[data-bude]');sat(ba,`Se alle ${s.bud.length}`);ba.hidden=s.bud.length<4;if(dia==='bud')budliste();$('.foerer').classList.toggle('jeg',jeg);
 sat($('.auk .pris strong'),kr(s.pris));sat($('.tid'),s.pause?'Slut':'0:'+String(s.tid).padStart(2,'0'));$('.tid').className='tid num'+(!s.pause&&s.tid<=5?' hot':'');$('.tid').setAttribute('aria-label',s.pause?'Slut':s.tid+' sekunder tilbage');
 html($('.knap'),!navigator.onLine?'<span class="byd vent">Venter på nettet</span>':s.pause?'<span class="byd vent">Næste ting om lidt</span>'
 :loftA?`<button type="button" class="sek" data-nejl>Fortryd</button><div class="trin"><button type="button" data-l="-25" aria-label="25 kr mindre">−</button><b class="num" aria-live="polite">${kr(loftA)}</b><button type="button" data-l="25" aria-label="25 kr mere">+</button></div><button type="button" class="byd" data-saet>Sæt loft</button>`
 :spoerg?`<button type="button" class="sek" data-nej>Fortryd</button><button type="button" class="byd num" data-b>Ja, byd ${kr(pris())}</button>`
 :B.bruger().afvist&&!jeg&&!s.proev?`<a class="byd kortf" href="#koeb">${B.IK.kort}Skift kort for at byde</a>`
 :!B.klar()&&!jeg&&!s.proev?`<button type="button" class="byd kortf" data-b>${B.bruger().mailok===false?B.IK.mail+'Bekræft mail for at byde':B.bruger().kort?B.IK.pakke+'Tilføj adresse for at byde':B.IK.kort+'Tilføj kort for at byde'}</button>`
 :`<button type="button" class="sek num" data-aabnl>${s.loft?'Loft '+kr(s.loft):'Sæt loft'}</button>`+(jeg?'<span class="byd fo">Du har det højeste bud</span>':`<button type="button" class="byd num" data-b>Byd ${kr(pris())}</button>`))}
const budrk=l=>l.map(([n,p],k)=>`<li>${ansigt(n,n===mig()?'mig':'')}<span>${n===mig()?'Dig':esc(n)}</span><b>${kr(p)}</b></li>`).join('');
function budliste(){html($('.bl'),s.bud.length?budrk(s.bud):'<li>Ingen har budt endnu</li>');sat($('.bln'),s.lot[0])}
function bude(fra){aabner=fra;dia='bud';const d=$('.pakke');d.setAttribute('aria-label','Alle bud');d.innerHTML='<div class="ph"><h2>Alle bud</h2><button type="button" class="luk" aria-label="Luk"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><p class="lille bln"></p><ol class="bl num"></ol>';d.hidden=false;budliste();d.focus({preventScroll:true})}
function lukDia(){const v=dia==='bud'?aabner:'.pk';pakke(false);[...R.querySelectorAll(v)].find(x=>x.offsetWidth)?.focus()}
function sigtil(t){besked=t;clearTimeout(beskedT);beskedT=setTimeout(()=>{besked='';tegn()},3000);tegn()}
function byd(){if(s.pause||s.fo===mig()||B.bruger().afvist&&!s.proev)return;
 if(!B.klar()&&!s.proev){const x=s;return B.klargoer('begge',()=>{if(s!==x)return;spoerg=true;tegn();($('[data-b]')||$('.foerer')).focus()})}
 if(!spoerg&&!B.bruger().okbud&&!s.proev){spoerg=true;tegn();$('[data-b]').focus();return}
 /* aldrig et andet beloeb end det, der stod, da man trykkede */
 if(performance.now()-skift<450)return sigtil('Prisen steg lige. Tryk igen for at byde.');
 if(!s.proev)B.bruger().okbud=true;B.gem();spoerg=false;besked='';B.lagBud(s,mig());s.max=Math.max(s.max,s.pris+25);tegn()}
function saetLoft(){if(!B.klar()&&!s.proev){const x=s;return B.klargoer('begge',()=>{if(s===x)($('[data-saet]')||$('.foerer')).focus()})}
 s.loft=loftA;loftA=0;if(!s.proev)B.bruger().okbud=true;B.gem();if(s.fo!==mig()&&!s.pause&&pris()<=s.loft)B.lagBud(s,mig());sigtil(`Vi byder for dig op til ${kr(s.loft)}.`)}
function del(){const u=location.href;if(navigator.share)navigator.share({title:s.t,url:u}).catch(()=>{});else(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>B.toast('Linket er kopieret'),()=>B.toast('Kopiér linket fra adresselinjen'))}
function kig(t,ms){$('.rs').innerHTML=t;clearTimeout(visT);visT=setTimeout(()=>{if($('.rs'))$('.rs').innerHTML=''},ms)}

/* ---- pakken ---- */
const antal=()=>{const n=(B.bruger().pakke||[]).length+(B.bruger().nyp||0);R.querySelectorAll('.pk b').forEach(b=>{b.textContent=n;b.hidden=!n})};
function pakke(vis){const d=$('.pakke');d.hidden=!vis;dia=vis?'pakke':'';d.setAttribute('aria-label','Mine køb');R.querySelectorAll('.pk').forEach(x=>x.setAttribute('aria-expanded',vis));if(!vis)return;const r=B.regn(),a=B.aabne(),u=B.bruger(),sek=(g,x)=>`<section><h3>Fra ${f(g.id).navn}</h3>${g.varer.map(x=>`<p><span>${esc(x[0])}</span><b class="num">${kr(x[1])}</b></p>`).join('')}<p class="fr"><span>Fragt</span><b class="num">${g.fragt?kr(g.fragt):'Allerede betalt'}</b></p></section>`;u.nyp=0;B.gem();antal();
 d.innerHTML=`<div class="ph"><h2>${r.antal||a.length?'Du har vundet':'Mine køb'}</h2><button type="button" class="luk" aria-label="Luk"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>`+(r.antal?r.dele.map(sek).join('')+`<p class="alt"><span>Ikke betalt</span><b class="num">${kr(r.ialt)}</b></p><p class="lille">Banken sagde nej til dit kort.</p><a class="btn pink tilbet" href="#koeb">Skift kort</a>`:a.length?a.map(x=>sek(x.d)).join('')+`<p class="alt"><span>Betalt</span><b class="num">${kr(a.reduce((q,x)=>q+x.sum,0))}</b></p><p class="lille">Trukket på dit kort. Du skal ikke gøre mere.</p><a class="btn tilbet" href="#koeb">Følg pakken</a>`:`<p class="lille">Du har ikke vundet noget her endnu.</p>${(u.ordrer||[]).length?'<a class="btn tilbet" href="#koeb">Se dine tidligere køb</a>':''}`);d.focus({preventScroll:true})}

/* ---- beskeder fra motoren ---- */
Object.assign(B.paa,{rum:aabn,ud,tik:tegn,
bud(x,n){if(x!==s)return;if(n!==mig())skift=performance.now();tegn()},
slut(x){if(!x.fo)return;const jeg=x.fo===mig(),i=x.i%x.lots.length;(SOLGT[x.id]=SOLGT[x.id]||[]).unshift([i,x.fo,x.pris]);if(SOLGT[x.id].length>12)SOLGT[x.id].pop();if(x!==s)return;
 sig(x.id,'',jeg?`Du vandt ${x.lot[0]} for ${kr(x.pris)}`:`${x.fo} vandt ${x.lot[0]} for ${kr(x.pris)}`,'sys');if(fane==='solgt')ting();
 jeg&&x.proev?kig(`<div class="vundet"><div class="konf" aria-hidden="true">${'<i></i>'.repeat(18)}</div><img src="rum/img/vinder.webp" alt=""><b>Du vandt!</b><span>${esc(x.lot[0])} for <span class="num">${kr(x.pris)}</span></span><em>Det var en øvelse, så du skal ikke betale noget</em></div>`,4600)
 :jeg?kig(`<div class="vundet">${x.tr?`<div class="konf" aria-hidden="true">${'<i></i>'.repeat(18)}</div><img src="rum/img/vinder.webp" alt=""><b>Den er din!</b>`:'<b class="afv">Dit kort blev afvist</b>'}<span>${esc(x.lot[0])} for <span class="num">${kr(x.pris)}</span></span><em class="${x.tr?'':'nej'}">${x.tr?`${kr(x.tr.sum)}${x.tr.fragt?' med fragt':''} er trukket på dit kort`:'Skift kort under Mine køb, før showet slutter'}</em></div>`,4600)
 :kig(`<div class="koebt"><img src="rum/img/slag.webp" alt=""><span><b>${esc(x.fo)}</b> købte ${esc(x.lot[0])}</span></div>`,3200);antal();tegn()},
ny(x){const k=x.id+'-'+x.i%x.lots.length;if(SIG.delete(k)){B.toast(`Nu er ${x.lot[0]} på hos ${x.navn}`);B.besked('ting',`${x.lot[0]} er på nu`,`Hos ${x.navn}. Startbud ${kr(x.lot[2])}.`,'show-'+x.id,'t/'+k)}if(x!==s)return;spoerg=false;loftA=0;besked='';ting();tegn()}});

/* ---- klik ---- */
const visVarer=v=>{R.classList.toggle('visvarer',v);v?$(".lukv").focus({preventScroll:true}):$('.visv').focus()};
R.addEventListener('click',e=>{if(!s)return;const b=e.target.closest('button'),d=b?b.dataset:{};if(!e.target.closest('.pakke,.pk,.foerer,[data-bude]')&&!$('.pakke').hidden)pakke(false);
 const cp=!b&&e.target.closest('.chat .c-kan');if(cp){const[n,t]=cp._m;return cp.classList.contains('salg')?B.mere(n,'','',{saelger:s.id,blok:'s/'+s.id,img:B.avS(s).match(/url\(([^)]+)\)/)?.[1].replace(/['"]/g,'')}):B.mere(n,t,s.id)}
 if(!b){if(R.classList.contains('visvarer')&&!e.target.closest('.varer'))visVarer(false);return}
 if('b'in d)byd();else if('nej'in d){spoerg=false;tegn();const x=$('[data-b]');x&&x.focus()}
 else if('aabnl'in d){loftA=Math.max(s.loft,pris()+(s.fo===mig()?25:50));spoerg=false;besked='';tegn();$('[data-saet]').focus()}
 else if('nejl'in d){loftA=0;tegn();$('[data-aabnl]').focus()}
 else if(d.l){const f0=pris();loftA=Math.max(f0,loftA+ +d.l);tegn();$(`[data-l="${d.l}"]`).focus()}
 else if('saet'in d)saetLoft();else if('del'in d)del();else if('anm'in d)B.anmShow(s);else if('mere'in d)B.mere(...b.closest('p')._m,s.id);
 else if(d.fane){fane=d.fane;ting()}
 else if(d.sig){SIG.has(d.sig)?SIG.delete(d.sig):SIG.add(d.sig);ting();$(`[data-sig="${d.sig}"]`).focus({preventScroll:true})}
 else if(b.matches('.visv'))visVarer(true);else if(b.matches('.lukv'))visVarer(false);
 else if(b.matches('.pk'))pakke($('.pakke').hidden);else if(b.matches('.foerer'))bude('.foerer');else if('bude'in d)bude('[data-bude]');else if(b.matches('.luk'))lukDia()
 else if(b.matches('.folg')){const l=B.bruger().folg,i=l.indexOf(s.id);i<0?l.push(s.id):l.splice(i,1);B.gem();folg()}});
R.addEventListener('submit',e=>{e.preventDefault();if(e.target.matches('.soeg')){const v=$('#rq').value.trim();if(!v)return;location.hash='live';setTimeout(()=>{const q=document.querySelector('#q');q.value=v;q.dispatchEvent(new Event('input'))},60);return}const i=$('#besked'),t=i.value.trim();if(!t)return;i.value='';const id=s.id,n=s.navn;sig(id,mig(),t,'mig');const c=$('.chat');c.scrollTop=c.scrollHeight;
 if(t.includes('?'))setTimeout(()=>sig(id,n,s?.proev?`Hej ${mig()}. Prøv at trykke på Byd.`:`Godt spørgsmål, ${mig()}. Jeg viser det om lidt.`,'salg'),2400)});
document.addEventListener('keydown',e=>{if(e.key!=='Escape'||!s)return;if(!$('.pakke').hidden)lukDia();else if(R.classList.contains('visvarer'))visVarer(false)});
})();
