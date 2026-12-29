/* Foelgere og privatbeskeder. Demo: beskederne bliver i browseren, og svarene er eksempler.
   Samtaler: u.pb=[{k:'s-maya' (saelger) eller 'p-mads92' (koeber), l:[[fra mig 0/1, tekst, tid]], set}] */
(()=>{const B=window.Bydr,K=document.querySelector('#kob'),{f,esc,tal}=B,G=B.G,IK=B.IK,b=()=>B.bruger(),$=(s,r=K)=>r.querySelector(s);
const FLG={maya:2140,laura:1486,nanna:968,freja:1215,elias:734,karla:1892,sara:587,jonas:1034,clara:412,oskar:1377,ida:653,alma:298},VN={mads92:1,ida_k:5,'sofie.v':8,retrolars:3,noor_7:2};
IK.besked=B.ik('<path d="M4 5.500h16v11H10.500L6 20v-3.500H4z"/><path d="M8 9.500h8M8 12.500h5"/>');

/* ---- foelgere ---- */
const holdt=()=>(b().shows||[]).filter(x=>x.st==='slut'),solgt=()=>holdt().reduce((a,x)=>a+x.lots.filter(l=>l.solgt).length,0);
B.foelgere=id=>id==='mig'?new Set(holdt().flatMap(x=>(x.pk||[]).map(p=>p.k))).size:(FLG[id]||0)+(B.folger(id)?1:0);
B.foelgT=id=>{const n=B.foelgere(id);return `<span class="p-flg num"><b>${tal(n)}</b> ${n===1?'følger':'følgere'}</span>`};
B.mineTal=()=>`<dl class="p-tal">${[['Følgere',B.foelgere('mig')],['Du følger',(b().folg||[]).length],['Varer solgt',solgt()]].map(([t,n])=>`<div><dt>${t}</dt><dd class="num">${tal(n)}</dd></div>`).join('')}</dl>`;

/* ---- samtaler ---- */
const pb=()=>b().pb=b().pb||[],find=k=>pb().find(x=>x.k===k),nogl=k=>k.replace('-','/'),
 hvem=k=>{const v=k.slice(2);return k[0]==='s'?{n:f(v).navn,bi:`<i class="av p-av" style="${B.avS(f(v))}"></i>`,u:'Sælger'}:{n:v,bi:B.vaesen(VN[v],'p-av'),u:'Køber hos dig'}},
 gyldig=k=>k[0]==='s'?!!f(k.slice(2)):VN[k.slice(2)]!==undefined&&!!b().butik,
 tid=d=>new Date(d).toDateString()===new Date().toDateString()?new Date(d).toLocaleTimeString('da-DK',{hour:'2-digit',minute:'2-digit'}):new Date(d).toLocaleDateString('da-DK',{day:'numeric',month:'short'});
/* eksempel: den foerste koeber i et show skriver til saelgeren */
const fra=()=>{const u=b(),s=u.pbs=u.pbs||[];holdt().forEach(x=>{if(s.includes(x.id)||!(x.pk||[]).length)return;s.push(x.id);const k='p-'+x.pk[0].k,t=[0,'Hej! Hvornår sender du min pakke?',Math.max(x.slut||0,Date.now()-36e5)];const c=find(k);if(c){c.l.push(t);c.set=0}else pb().push({k,l:[t],set:0})})};
B.pbNye=()=>{if(!b())return 0;fra();return pb().filter(x=>!x.set&&!B.blokeret(nogl(x.k))).length};
B.pbFan=a=>{const n=B.pbNye();return `<nav class="z-faner p-fan" aria-label="Beskeder">${[['beskeder','Nyt',IK.klokke],['privat','Privat',IK.besked]].map(([h,t,i])=>`<a href="#${h}"${h===a?' aria-current="page"':''}>${i}${t}${h==='privat'&&n?` <b class="num">${n}<span class="sr"> nye</span></b>`:''}</a>`).join('')}</nav>`};
B.pbKnap=()=>{const n=B.pbNye();return `<a class="btn x-lys p-kn" href="#privat">${IK.besked}Privatbeskeder${n?`<b class="num">${n}<span class="sr"> nye</span></b>`:''}</a>`};

function liste(){fra();B.gem();const l=[...pb()].filter(x=>x.l.length).sort((a,c)=>c.l.at(-1)[2]-a.l.at(-1)[2]);
 return B.sideH('Privatbeskeder','beskeder',`<div class="x-h"><h1 tabindex="-1">Beskeder</h1></div>${B.pbFan('privat')}${l.length?`<div class="x-kort x-besk p-liste">${l.map(x=>{const h=hvem(x.k),s=x.l.at(-1),ny=!x.set&&!B.blokeret(nogl(x.k));return `<a href="#privat-${x.k}"${ny?' class="ny"':''}>${h.bi}<span><b>${esc(h.n)}</b>${ny?'<em class="sr">Ny</em>':''}<small>${s[0]?'Dig: ':''}${esc(s[1])}</small></span><time>${tid(s[2])}</time></a>`}).join('')}</div>`
 :B.tom('Ingen privatbeskeder endnu','Gå ind på en sælgers side, og tryk på “Skriv besked”. Så ligger jeres samtale her.','folger','Find en sælger','konto/img/postkasse.webp')}`,'smal')}

const bobler=k=>{const c=find(k);return c&&c.l.length?c.l.map(([m,t,d])=>`<p class="${m?'mig':''}"><span class="sr">${m?'Dig':esc(hvem(k).n)}: </span>${esc(t)}<time>${tid(d)}</time></p>`).join(''):`<div class="p-start">${hvem(k).bi}<b>Skriv til ${esc(hvem(k).n)}</b><small>Spørg fx om størrelse, stand eller det næste show.</small></div>`};
const ned=()=>{const l=$('.p-log');if(l)l.scrollTop=l.scrollHeight};
function samtale(k){k=decodeURIComponent(k);if(!/^[sp]-/.test(k)||!gyldig(k))return B.skift('#privat');fra();const h=hvem(k),c=find(k),bl=B.blokeret(nogl(k));if(c)c.set=1;B.gem();setTimeout(()=>{ned();B.maerke()});
 const navn=`${h.bi}<span><b>${esc(h.n)}</b><small>${h.u}</small></span>`;
 return B.sideH(h.n,'beskeder',`${B.tilb('privat','Tilbage til beskeder')}<h1 class="sr" tabindex="-1">Samtale med ${esc(h.n)}</h1><section class="x-kort p-sam"><header>${k[0]==='s'?`<a href="#saelger-${k.slice(2)}">${navn}</a>`:`<div>${navn}</div>`}<button type="button" class="p-mere" data-g="pbmere" data-v="${esc(k)}" aria-label="Anmeld eller bloker ${esc(h.n)}"><i></i><i></i><i></i></button></header>
<p class="p-raad">${IK.skjold}<span>Betal kun på Bydr. Ellers er du ikke dækket, hvis noget går galt.</span></p><div class="p-log" role="log" aria-label="Beskeder" tabindex="0">${bobler(k)}</div>
${bl?`<div class="p-blok"><p>Du har blokeret ${esc(h.n)}.</p><button type="button" class="btn x-lys" data-g="ophaev" data-v="${esc(nogl(k))}">Fjern blokering</button></div>`:`<form id="pbf" data-k="${esc(k)}" autocomplete="off"><label class="sr" for="pbt">Besked til ${esc(h.n)}</label><input id="pbt" maxlength="500" placeholder="Skriv en besked" enterkeyhint="send"><button class="btn pink">Send</button></form>`}</section><p class="x-demo">Demo: beskeden bliver i din egen browser, og svaret er et eksempel.</p>`,'smal')}

const SVAR={s:['Hej! Tak for din besked. Jeg vender tilbage, så snart jeg har tid.','Det er helt fint. Skriv endelig, hvis der er mere.'],p:['Super, tak!','Tak for hjælpen.']};
const laeg=(u,k,m,t)=>{u.pb=u.pb||[];let c=u.pb.find(x=>x.k===k);if(!c)u.pb.push(c={k,l:[],set:1});c.l.push([m,t,Date.now()]);if(c.l.length>100)c.l.shift();
 const her=u===b()&&!K.hidden&&location.hash==='#privat-'+k;if(m||her)c.set=1;else c.set=0;B.gem();if(u!==b())return;if(her){$('.p-log').innerHTML=bobler(k);ned()}else if(!m&&location.hash==='#privat'&&!K.hidden)B.gen();B.maerke()};
K.addEventListener('submit',e=>{if(e.target.id!=='pbf')return;e.preventDefault();const i=$('#pbt'),t=i.value.trim(),k=e.target.dataset.k,u=b();if(!t)return i.focus();i.value='';laeg(u,k,1,t);i.focus();
 const n=find(k).l.filter(x=>x[0]).length;if(n<3)setTimeout(()=>{if(!(u.blok||[]).includes(nogl(k)))laeg(u,k,0,SVAR[k[0]][n-1])},1800)});
G.pbmere=k=>{const v=k.slice(2),h=hvem(k);if(k[0]==='p')return B.mere(v,(find(k)?.l.filter(x=>!x[0]).at(-1)||[0,'Samtalen med '+v])[1],'privat');
 B.dialog(`<h2>${esc(h.n)}</h2><button type="button" class="x-valg" data-g="anmS" data-v="${v}"><span><b>Anmeld ${esc(h.n)}</b><small>Hvis noget bryder reglerne</small></span>${IK.pil}</button><button type="button" class="x-valg" data-g="blok" data-v="s/${v}"><span><b>Bloker ${esc(h.n)}</b><small>Så kan I ikke skrive sammen</small></span>${IK.pil}</button>`)};
B.sider.push([/^#privat$/,liste],[/^#privat-(.+)/,samtale]);
})();
