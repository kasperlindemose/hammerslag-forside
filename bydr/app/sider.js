/* Bydr: siderne bag profilmenuen. Kanal, Sælg (oversigt), Mine køb, Påmindelser, Beskeder, Indstillinger, Tryg handel og Hjælp.
   Kun layout. Intet falsk indhold: lister er tomme, indtil data.js (eller en rigtig backend) fylder dem.
   Maskotten bruges højst én gang pr. skærm. */
window.BYDR_SIDER = function (U) {
  const {S, D, ik, esc, kr, av, tid, skift, kkort, skort, katNavn, katImg, mig} = U;
  const $ = s => document.querySelector(s);
  const hent = k => { try { return JSON.parse(localStorage.getItem(k) || '{}'); } catch (e) { return {}; } };
  const gem = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const butik = () => hent('bydr-butik');
  const ph = t => `<span class="ph">[UDFYLD ${t}]</span>`;
  const jur = t => `${t} <span class="ph">[SKAL GENNEMGÅS AF JURIST]</span>`;
  const toast = t => { const e = document.getElementById('toast') || document.body.appendChild(Object.assign(document.createElement('div'), {id: 'toast', className: 'toast', role: 'status'})); e.textContent = t; e.classList.add('vis'); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove('vis'), 1800); };

  /* ---------- Fælles ---------- */
  const GRUPPER = [
    [['kanal-mig', 'bruger', 'Kanal'], ['saelg', 'video', 'Sælg'], ['koeb', 'pose', 'Mine køb'], ['paamindelser', 'klokke', 'Påmindelser'], ['beskeder', 'post', 'Beskeder']],
    [['profil', 'tandhjul', 'Indstillinger']],
    [['beskyt', 'skjold', 'Tryg handel'], ['hjaelp', 'hjaelp', 'Hjælp']]
  ];
  const menuNav = a => `<nav class="ms-menu" aria-label="Din profil">${GRUPPER.map(g => `<div class="ms-gruppe">${g.map(([h, i, n]) => `<a href="#${h}"${h === a ? ' aria-current="page"' : ''}>${ik(i)}<span>${n}</span></a>`).join('')}</div>`).join('')}</nav>`;
  const side = ({a, titel, linje, handling, ind, kort, bred}) => `<div class="ms${kort ? ' med-kort' : ''}${bred ? ' bred' : ''}">${menuNav(a)}
    <div class="ms-ind"><header class="ms-top"><div><h1>${titel}</h1>${linje ? `<p>${linje}</p>` : ''}</div>${handling || ''}</header>${ind}</div>
    ${kort ? `<aside class="ms-kort" aria-label="Godt at vide">${kort}</aside>` : ''}</div>`;
  const faner = (base, F, aktiv, label) => `<nav class="faner ms-faner" aria-label="${label}">${F.map(([k, n, tal]) => `<a href="#${base}/${k}"${k === aktiv ? ' aria-current="page"' : ''}>${n}${tal ? ` <span class="tal-pille">${tal}</span>` : ''}</a>`).join('')}</nav>`;
  /* Tom tilstand: én maskot, én kæk overskrift, én sætning, én knap */
  const tm = (img, alt, h, p, knap) => `<div class="tm"><img src="${img}" alt="${alt}" width="220" height="220" loading="lazy"><h2>${h}</h2><p>${p}</p>${knap ? `<div class="knapper">${knap}</div>` : ''}</div>`;
  const hjKort = (ikon, h, p, link) => `<div class="hj-kort">${ikon}<h3>${h}</h3><p>${p}</p>${link || ''}</div>`;
  const ikonRund = n => `<span class="ik-rund">${ik(n)}</span>`;

  /* ---------- 1. Kanal ---------- */
  S.kanal = (b, fane) => {
    const egen = b === 'mig' || (mig.bruger && b === mig.bruger), B = egen ? butik() : {};
    const navn = egen ? (B.faerdig && B.navn) || mig.navn || 'Din kanal' : b;
    const om = egen ? (mig.om || (B.faerdig && B.om) || '') : '';
    const s = D.live.find(x => x.bruger === (egen ? mig.bruger : b));
    const plan = D.kommende.filter(x => x.bruger === (egen ? mig.bruger : b));
    const mine = egen && B.shows ? B.shows : [];
    const alle = plan.length + mine.length;
    fane = ['shows', 'anmeldelser', 'om'].includes(fane) ? fane : 'shows';
    const F = [['shows', 'Shows'], ['anmeldelser', 'Anmeldelser'], ['om', 'Om']];
    const banner = egen && B.banner ? B.banner : 'app/img/kanal.webp';
    const avatar = egen && (mig.avatar || B.avatar) ? `<img class="av xl" src="${mig.avatar || B.avatar}" alt="">` : av(navn, 'xl' + (s ? ' live' : ''));
    const showKort = x => `<div class="sk-kort"><div class="sk-cover"${x.cover ? ` style="background-image:url(${x.cover})"` : ''}>${x.cover ? '' : katImg(x.kat)}<span class="sk-tid">${x.tid ? tid(x.tid) : ''}</span></div><div class="skort-info"><div><h3>${esc(x.titel)}</h3><p>${esc(katNavn(x.kat) || '')}</p></div></div></div>`;
    const ind = {
      shows: (s ? `<section class="ms-sek"><h2 class="ms-h2">Live nu</h2><div class="grid-live">${skort(s)}</div></section>` : '')
        + (alle ? `<section class="ms-sek"><h2 class="ms-h2">Kommende shows</h2><div class="grid-live">${plan.map(kkort).join('')}${mine.map(showKort).join('')}</div></section>`
          : egen ? tm('app/img/saelg.webp', 'Maskotten sidder klar foran kameraet med en sko', 'Din kanal er klar. <span>Nu mangler den et show.</span>', 'Planlæg en aften, så kan dine følgere få en påmindelse.', `<a class="knap acc stor" href="${B.faerdig ? '#saelg-show' : '#saelg'}">${ik('kalender')}Planlæg show</a>`)
          : tm('img/bund.webp', 'Maskotten ligger og venter på bakkerne', 'Intet show lige nu.', `Følg ${esc(navn)}, så får du besked, når der er show.`, skift('Følg', 'Følger', 'hjerte', true))),
      anmeldelser: tm('img/maskot-kig.webp', 'Maskotten kigger nysgerrigt op over kanten', 'Ingen anmeldelser endnu.', egen ? 'Når en køber har fået sin vare, kan de anmelde handlen her.' : 'Anmeldelser kommer fra købere, der har fået deres vare.'),
      om: `<div class="ms-kortgrid"><div class="boks"><h3>Om ${esc(navn)}</h3><p class="mut">${esc(om) || (egen ? 'Fortæl, hvad du sælger, og hvornår du plejer at gå live.' : 'Sælgeren har ikke skrevet noget endnu.')}</p>${egen ? `<a class="link" href="#profil">Skriv om din kanal</a>` : ''}</div>
        <div class="boks"><h3>${ik('skjold')} Køb trygt</h3><p class="mut">Alt, du vinder her, er dækket af <a class="link" href="#beskyt">Tryg handel</a>.</p></div>
        ${egen && B.kat && B.kat.length ? `<div class="boks"><h3>Sælger</h3><div class="bk-kat">${B.kat.map(k => `<span>${esc(katNavn(k))}</span>`).join('')}</div></div>` : ''}</div>`
    }[fane];
    return `<div class="kanal2">
      <div class="k2-banner" style="background-image:url('${banner}')" role="img" aria-label="Kanalbanner">${egen ? `<a class="knap k2-skift" href="#profil">${ik('tandhjul')}Skift banner</a>` : ''}</div>
      <div class="k2-linje">${avatar}<div class="k2-navn"><h1>${esc(navn)}</h1><p>${s ? '<span class="maerke live">LIVE</span> ' + esc(s.titel) : egen ? `${esc((D.domaene || 'bydr.dk') + '/' + (mig.bruger || ''))}` : 'Offline'}</p></div>
        <div class="knapper">${egen ? `<a class="knap kant" href="#profil">${ik('tandhjul')}Rediger kanal</a><a class="knap acc" href="#saelg">${ik('video')}Gå live</a>` : skift('Følg', 'Følger', 'hjerte', true) + skift('Påmind mig', 'Påmindet', 'klokke')}</div></div>
      ${om && fane !== 'om' ? `<p class="k2-om">${esc(om)}</p>` : ''}
      ${faner('kanal-' + (egen ? 'mig' : esc(b)), F, fane, 'Kanal')}
      <div class="k2-ind">${ind}</div></div>`;
  };
  S.butik = fane => S.kanal('mig', fane);

  /* ---------- 2. Sælg (oversigten i rammen; oprettelsesflowet er uændret) ---------- */
  const saelgOrig = S.saelg;
  S.saelg = fane => {
    const html = saelgOrig(fane);
    if (!butik().faerdig) return side({a: 'saelg', titel: 'Sælg', linje: 'Gå live, og sælg det, du har derhjemme.', ind: html});
    return side({a: 'saelg', titel: 'Sælg', linje: 'Dine shows, varer, ordrer og penge samlet ét sted.', handling: `<a class="knap acc" href="#saelg-show">${ik('kalender')}Planlæg show</a>`, ind: html,
      kort: hjKort(`<img src="app/img/maskot-logo.webp" alt="Maskotten smiler" width="64" height="64">`, 'Øv dig først.', 'Prøv knapperne i øvetilstand. Kun du kan se det.', `<a class="link" href="#saelg-oev">Åbn øvetilstand</a>`)});
  };

  /* ---------- 3. Mine køb ---------- */
  const TRIN = ['Vundet', 'Betalt', 'Afsendt', 'Leveret'];
  const STATUS = {aktiv: ['Byder', 'pille-bud'], vundet: ['Vundet', 'pille-vundet'], betalt: ['Betalt', 'pille-vundet'], afsendt: ['Afsendt', 'pille-sendt'], leveret: ['Leveret', 'pille-ok']};
  const koebFane = k => k.status === 'aktiv' ? 'aktive' : k.status === 'afsendt' ? 'afsendt' : k.status === 'leveret' ? 'modtaget' : 'vundet';
  const koebKort = k => { const st = STATUS[k.status] || [esc(k.status || ''), '']; const n = {vundet: 0, betalt: 1, afsendt: 2, leveret: 3}[k.status];
    return `<article class="kk">${k.billede ? `<img src="${esc(k.billede)}" alt="">` : `<span class="kk-tom">${ik('pose')}</span>`}
      <div class="kk-info"><div class="kk-top"><h3>${esc(k.vare)}</h3><b>${kr(k.pris)}</b></div><p class="mut">Fra ${esc(k.saelger)}${k.dato ? ' · ' + esc(k.dato) : ''}</p><span class="pille ${st[1]}">${st[0]}</span>
      ${n != null ? `<ol class="tidslinje">${TRIN.map((t, i) => `<li class="${i <= n ? 'ok' : ''}">${t}</li>`).join('')}</ol>` : ''}
      <div class="knapper"><a class="link" href="#beskeder/${encodeURIComponent(k.saelger)}">Skriv til sælger</a><a class="link" href="#beskyt">Der er noget galt</a></div></div></article>`; };
  S.koeb = fane => {
    const K = D.koeb || [];
    fane = ['aktive', 'vundet', 'afsendt', 'modtaget'].includes(fane) ? fane : 'aktive';
    const tael = f => K.filter(k => koebFane(k) === f).length || '';
    const F = [['aktive', 'Aktive bud', tael('aktive')], ['vundet', 'Vundet', tael('vundet')], ['afsendt', 'Afsendt', tael('afsendt')], ['modtaget', 'Modtaget', tael('modtaget')]];
    const liste = K.filter(k => koebFane(k) === fane);
    const tekst = {aktive: 'Du byder ikke på noget lige nu.', vundet: 'Det, du vinder, lander her med det samme.', afsendt: 'Her følger du pakken, når sælgeren har sendt den.', modtaget: 'Her står alt det, du har fået hjem.'}[fane];
    return side({a: 'koeb', titel: 'Mine køb', linje: 'Dine bud, det du har vundet, og hvor pakken er.', ind: faner('koeb', F, fane, 'Mine køb')
      + (liste.length ? `<div class="kk-liste">${liste.map(koebKort).join('')}</div>`
        : tm('img/trin/find.webp', 'Maskotten går med en lygte og leder efter fund', 'Ingen køb endnu. <span>Der er noget, der venter på dit bud.</span>', tekst, `<a class="knap acc stor" href="#live">${ik('soeg')}Find shows</a>`)),
      kort: hjKort(ikonRund('skjold'), 'Alle køb er dækket.', 'Kommer varen ikke, eller ligner den ikke det, du så, hjælper vi.', `<a class="link" href="#beskyt">Læs om Tryg handel</a>`)});
  };

  /* ---------- 4. Påmindelser ---------- */
  const nedtael = t => { const m = Math.round((new Date(t) - Date.now()) / 60000); if (isNaN(m)) return ''; if (m <= 0) return 'Starter nu'; if (m < 60) return `om ${m} min`; if (m < 1440) return `om ${Math.floor(m / 60)} t ${m % 60} min`; const d = Math.round(m / 1440); return d === 1 ? 'i morgen' : `om ${d} dage`; };
  S.paamindelser = () => {
    const P = [...(D.paamindelser || [])].sort((a, b) => new Date(a.tid) - new Date(b.tid));
    const I = Object.assign({mail: true, push: true, foer: '15'}, hent('bydr-paamind'));
    const valg = `<section class="ms-kortsek"><h2 class="ms-h2">Sådan vil du have besked.</h2><form class="indst-kort" id="paamindform">
      <label class="vip"><span><b>Mail</b><small>Vi skriver, lige før showet starter.</small></span><input type="checkbox" role="switch" name="mail"${I.mail ? ' checked' : ''}><i></i></label>
      <label class="vip"><span><b>På telefonen</b><small>En notifikation, hvis du har slået det til.</small></span><input type="checkbox" role="switch" name="push"${I.push ? ' checked' : ''}><i></i></label>
      <div class="felt"><label for="pm-foer">Hvor lang tid før</label><select id="pm-foer" name="foer">${[['5', '5 minutter'], ['15', '15 minutter'], ['30', '30 minutter'], ['60', '1 time']].map(([v, n]) => `<option value="${v}"${v === I.foer ? ' selected' : ''}>${n}</option>`).join('')}</select></div></form></section>`;
    return side({a: 'paamindelser', titel: 'Påmindelser', linje: 'Shows, du har bedt os minde dig om.', ind: (P.length
      ? `<section class="ms-sek"><h2 class="ms-h2">Kommende.</h2><div class="pm-liste">${P.map(p => `<a class="pm" href="#kanal-${esc(p.bruger)}"><span class="pm-tid"><b>${nedtael(p.tid)}</b><small>${tid(p.tid)}</small></span>${av(p.navn, 'm')}<span class="pm-info"><b>${esc(p.titel)}</b><small>${esc(p.navn)}</small></span>${ik('hoejre')}</a>`).join('')}</div></section>`
      : tm('img/bund.webp', 'Maskotten ligger på bakkerne og venter', 'Du får aldrig et hammerslag galt i halsen.', 'Tryk <b>Påmind mig</b> på et show, så giver vi besked, lige før det starter.', `<a class="knap acc stor" href="#live">${ik('soeg')}Find shows</a>`)) + valg,
      kort: hjKort(ikonRund('klokke'), 'Følg dine sælgere.', 'Så får du besked, hver gang de går live, også uden en påmindelse.', `<a class="link" href="#foelger">Se, hvem du følger</a>`)});
  };

  /* ---------- 5. Beskeder ---------- */
  S.beskeder = valgt => {
    const M = D.beskeder || [];
    const traade = [...new Set(M.map(m => m.fra))];
    if (!traade.length) return side({a: 'beskeder', titel: 'Beskeder', linje: 'Samtaler med sælgere og købere.', ind: tm('img/maskot-kig.webp', 'Maskotten kigger op over kanten', 'Stille her.', 'Skriv til en sælger fra deres kanal, eller fra et køb under Mine køb.', `<a class="knap acc stor" href="#koeb">${ik('pose')}Gå til Mine køb</a>`),
      kort: hjKort(ikonRund('laas'), 'Betal altid på Bydr.', 'Beder nogen dig betale uden om Bydr, så skriv til os. Så er du ikke dækket.', `<a class="link" href="#beskyt">Læs om Tryg handel</a>`)});
    valgt = valgt && traade.includes(valgt) ? valgt : '';
    const aktiv = valgt || traade[0];
    const liste = `<ul class="bs-liste" aria-label="Samtaler">${traade.map(f => { const sidst = M.filter(m => m.fra === f).slice(-1)[0]; return `<li><a href="#beskeder/${encodeURIComponent(f)}"${f === aktiv ? ' aria-current="true"' : ''}>${av(f, 'm')}<span><b>${esc(f)}</b><small>${esc(sidst.tekst)}</small></span><time>${sidst.tid ? new Date(sidst.tid).toLocaleDateString('da-DK', {day: 'numeric', month: 'short'}) : ''}</time></a></li>`; }).join('')}</ul>`;
    const samtale = `<section class="bs-samtale" aria-label="Samtale med ${esc(aktiv)}"><header><a class="bs-tilbage" href="#beskeder" aria-label="Tilbage til samtaler">${ik('venstre')}</a>${av(aktiv, 'm')}<b>${esc(aktiv)}</b></header>
      ${(() => { const k = (D.koeb || []).find(x => x.saelger === aktiv); return k ? `<div class="bs-vare">${ik('pose')}<span><b>${esc(k.vare)}</b><small>${kr(k.pris)} · ${(STATUS[k.status] || [''])[0]}</small></span></div>` : ''; })()}
      <div class="bs-bobler">${M.filter(m => m.fra === aktiv || m.til === aktiv).map(m => `<div class="boble${m.fra === mig.navn ? ' min' : ''}"><p>${esc(m.tekst)}</p><time>${m.tid ? new Date(m.tid).toLocaleTimeString('da-DK', {hour: '2-digit', minute: '2-digit'}) : ''}</time></div>`).join('')}</div>
      <form class="chat-felt" data-besked><input placeholder="Skriv en besked" aria-label="Skriv en besked"><button class="knap acc" type="submit">Send</button></form></section>`;
    return side({a: 'beskeder', titel: 'Beskeder', linje: 'Samtaler med sælgere og købere.', bred: true, ind: `<div class="bs${valgt ? ' i-samtale' : ''}">${liste}${samtale}</div>`});
  };

  /* ---------- 6. Indstillinger ---------- */
  const vip = (navn, h, p, til) => `<label class="vip"><span><b>${h}</b><small>${p}</small></span><input type="checkbox" role="switch" name="${navn}"${til ? ' checked' : ''}><i></i></label>`;
  S.profil = () => {
    const I = Object.assign({live: true, overbudt: true, sendt: true, nyt: false}, hent('bydr-notif'));
    const A = hent('bydr-adresse'), B = butik();
    const billede = mig.avatar || B.avatar;
    const preview = `<div class="mini-kanal" aria-label="Forhåndsvisning af din kanal"><div class="mk-banner" style="background-image:url('${mig.banner || B.banner || 'app/img/kanal.webp'}')"></div><div class="mk-linje">${billede ? `<img class="av m" src="${billede}" alt="">` : av(mig.navn, 'm')}<div><b id="mk-navn">${esc(mig.navn || 'Dit navn')}</b><small id="mk-om">${esc(mig.om || 'Om din kanal står her.')}</small></div></div></div>`;
    const ind = `<form id="indst" class="indst" novalidate>
      <section class="ik-sek" id="i-profil"><h2 class="ms-h2">Profil.</h2><div class="ik-to"><div class="indst-kort">
        <div class="ik-billeder"><label class="ik-upload">${billede ? `<img class="av l" src="${billede}" alt="">` : av(mig.navn, 'l')}<span><b>Profilbillede</b><small>Skift billede</small></span><input class="sr" type="file" accept="image/*" data-ibillede="avatar"></label>
          <label class="ik-upload">${ikonRund('plus')}<span><b>Banner</b><small>Bredt billede, fx 1600 × 400</small></span><input class="sr" type="file" accept="image/*" data-ibillede="banner"></label></div>
        <div class="felt"><label for="i-navn">Navn</label><input id="i-navn" name="navn" value="${esc(mig.navn)}" maxlength="24" autocomplete="nickname"><p class="fejl" id="i-navn-f" hidden></p></div>
        <div class="felt"><label for="i-om">Om din kanal</label><textarea id="i-om" name="om" rows="3" maxlength="160" placeholder="Hvad sælger du, og hvornår går du live?">${esc(mig.om)}</textarea></div>
      </div><div class="ik-prev"><p class="lbl">Sådan ser andre din kanal</p>${preview}<a class="link" href="#kanal-mig">Se hele kanalen</a></div></div></section>
      <section class="ik-sek" id="i-konto"><h2 class="ms-h2">Konto.</h2><div class="indst-kort">
        <div class="felt"><label for="i-mail">Mail</label><input id="i-mail" name="mail" type="email" value="${esc(mig.mail)}" placeholder="dig@eksempel.dk" autocomplete="email"><p class="fejl" id="i-mail-f" hidden></p><small>Du logger ind med en kode, vi sender hertil. Ingen kodeord at huske.</small></div></div></section>
      <section class="ik-sek" id="i-levering"><h2 class="ms-h2">Levering.</h2><div class="indst-kort">
        <div class="felt"><label for="i-adr">Vej og nummer</label><input id="i-adr" name="adr" value="${esc(A.adr || '')}" autocomplete="street-address"></div>
        <div class="ik-pn"><div class="felt"><label for="i-post">Postnr.</label><input id="i-post" name="post" inputmode="numeric" maxlength="4" value="${esc(A.post || '')}" autocomplete="postal-code"><p class="fejl" id="i-post-f" hidden></p></div><div class="felt"><label for="i-by">By</label><input id="i-by" name="by" value="${esc(A.by || '')}" autocomplete="address-level2"></div></div>
        <small class="mut">Bruges kun til at sende det, du vinder.</small></div></section>
      <section class="ik-sek" id="i-betaling"><h2 class="ms-h2">Betaling.</h2>
        <button class="betalkort" type="button" data-kort><span class="bk-chip"></span>${ik('penge')}<b>Tilføj betalingskort</b><small>Så går det stærkt, når du vinder.</small></button></section>
      <section class="ik-sek" id="i-notif"><h2 class="ms-h2">Notifikationer.</h2><div class="indst-kort">
        ${vip('live', 'Når nogen, du følger, går live', 'Så du ikke går glip af showet.', I.live)}${vip('overbudt', 'Når du bliver overbudt', 'Så kan du nå at byde igen.', I.overbudt)}${vip('sendt', 'Når din pakke er sendt', 'Med link til at følge pakken.', I.sendt)}${vip('nyt', 'Nyt fra Bydr', 'Højst én mail om måneden.', I.nyt)}</div></section>
      <section class="ik-sek" id="i-sikker"><h2 class="ms-h2">Privatliv og sikkerhed.</h2><div class="indst-kort">
        <div class="ik-raekke"><span><b>Log ud på alle enheder</b><small>Hvis du har logget ind på en computer, der ikke er din.</small></span><button class="knap kant" type="button" data-alle-ud>Log ud overalt</button></div>
        <div class="ik-raekke"><span><b>Slet din konto</b><small>Dine køb og shows forsvinder. Det kan ikke fortrydes.</small></span><button class="knap kant" type="button" data-slet>Slet konto</button></div>
        <div class="slet-bekraeft" hidden><p><b>Er du sikker?</b> Skriv SLET for at bekræfte.</p><div class="ik-pn"><div class="felt"><label for="i-slet" class="sr">Skriv SLET</label><input id="i-slet" autocomplete="off"></div><button class="knap slet-knap" type="button" data-slet-ja>Slet min konto</button></div></div>
        <a class="link" href="#privatliv">Læs, hvordan vi passer på dine oplysninger</a></div></section>
      <div class="gem-bjaelke" hidden><span>Du har ændringer, der ikke er gemt.</span><div class="knapper"><button class="knap" type="button" data-fortryd>Fortryd</button><button class="knap acc" type="submit">Gem</button></div></div>
    </form>`;
    return side({a: 'profil', titel: 'Indstillinger', linje: 'Din profil, din konto og hvordan vi kontakter dig.', handling: `<a class="knap kant" href="#kanal-mig">Se din kanal</a>`, ind,
      kort: hjKort(`<img src="app/img/maskot-logo.webp" alt="Maskotten smiler" width="64" height="64">`, 'Din kanal er dit visitkort.', 'Et rigtigt billede og én linje om dig får flere til at følge dig.', `<a class="link" href="#i-profil">Ret din profil</a>`)});
  };

  /* ---------- 7. Tryg handel ---------- */
  S.beskyt = () => side({a: 'beskyt', titel: 'Tryg handel', linje: 'Sådan passer vi på dig, når du køber.', ind: `
    <section class="th-hero"><div class="th-mask"><img src="img/maskot.webp" alt="Maskotten står klar til at hjælpe" width="400" height="400"><span class="th-skjold">${ik('skjold')}</span></div>
      <div><p class="kicker">Køberbeskyttelse</p><h2 class="th-h">Du er beskyttet. <span>Hver gang.</span></h2><p class="mut">Når du betaler gennem Bydr, holder vi på pengene, indtil du har fået din vare. Går noget galt, hjælper vi dig.</p>
      <div class="knapper"><a class="knap acc stor" href="#koeb">Få hjælp med et køb</a></div></div></section>
    <section class="ms-sek"><h2 class="ms-h2 stor">Hvis noget går galt.</h2><ol class="th-trin">
      <li><b>Meld det.</b><p>Gå til Mine køb, vælg varen, og tryk "Der er noget galt". ${jur('Senest ' + ph('antal') + ' dage efter levering.')}</p></li>
      <li><b>Vi holder pengene.</b><p>Sælgeren får ikke pengene, så længe sagen er åben.</p></li>
      <li><b>Vi kigger på det.</b><p>Vi ser på dine billeder og showet og svarer dig. ${jur('Inden for ' + ph('antal') + ' hverdage.')}</p></li>
      <li><b>Du får dine penge.</b><p>Har du ret, får du pengene tilbage eller en løsning med sælgeren.</p></li></ol></section>
    <section class="ms-sek"><h2 class="ms-h2 stor">Det er du dækket af.</h2><div class="th-punkter">
      ${[['pakke', 'Varen kommer aldrig.', 'Så får du pengene tilbage.'], ['nej', 'Den er gået i stykker.', 'Skader fra forsendelsen er dækket.'], ['ja', 'Den ligner ikke det, du så.', 'Det, sælgeren viste og sagde, gælder.'], ['skjold', 'Den er en kopi.', 'Kopier må ikke sælges på Bydr.'], ['laas', 'Betal kun på Bydr.', 'Betaler du uden om, er du ikke dækket.'], ['penge', 'Pengene er sikre.', 'Sælgeren får dem først, når du har fået varen.']].map(([i, h, p]) => `<div class="th-p">${ikonRund(i)}<b>${h}</b><p>${p}</p></div>`).join('')}</div>
      <p class="mut lille-t">${jur('Du er ikke dækket, hvis du har betalt uden om Bydr, hvis fejlen blev vist i showet, eller hvis en privat sælger har sendt det rigtige, og du har skiftet mening.')}</p></section>
    <section class="th-bund"><h2>Har du et problem med et køb?</h2><p class="mut">Start under Mine køb, så har vi alle oplysninger med det samme.</p><a class="knap acc stor" href="#koeb">Få hjælp med et køb</a></section>`});

  /* ---------- 8. Hjælp ---------- */
  const EMNER = [['koeb', 'pose', 'Køb og bud'], ['saelg', 'video', 'Sælg og shows'], ['betaling', 'penge', 'Betaling'], ['fragt', 'pakke', 'Forsendelse'], ['konto', 'bruger', 'Konto'], ['tryg', 'skjold', 'Tryg handel']];
  const FAQ = [
    ['koeb', 'Hvordan byder jeg?', 'Gå ind i et show, og tryk Byd. Når uret rammer nul, vinder det højeste bud.'],
    ['koeb', 'Kan jeg fortryde et bud?', 'Et bud er et løfte om at købe. Har du budt forkert, så skriv til sælgeren med det samme.'],
    ['koeb', 'Hvad er "Sidste chance"?', 'Uret starter forfra, hver gang nogen byder i de sidste sekunder. Så vinder den, der virkelig vil have varen.'],
    ['saelg', 'Hvordan går jeg live?', 'Tryk Gå live øverst. Første gang opretter du din sælgerprofil. Det tager 3 minutter.'],
    ['saelg', 'Kan jeg øve mig først?', 'Ja. Øvetilstand viser knapperne, som de ser ud live, og kun du kan se det.'],
    ['saelg', 'Hvad koster det at sælge?', `Det er gratis at oprette en profil og gå live. Bydr tager ${D.gebyr} % af salgsprisen, når du sælger noget.`],
    ['betaling', 'Hvordan betaler jeg?', 'Med kort gennem Bydr, når du har vundet. Så er du dækket af Tryg handel.'],
    ['betaling', 'Hvornår får jeg mine penge som sælger?', `${D.udbetaling ? esc(D.udbetaling) : ph('hvornår pengene udbetales')}. MitID og bankkonto skal være på plads først.`],
    ['fragt', 'Hvad koster fragt?', `Køberen betaler ${kr(D.fragt)} pr. sælger pr. dag, uanset hvor mange ting man vinder hos den samme sælger.`],
    ['fragt', 'Hvornår bliver min vare sendt?', 'Sælgeren sender inden for få dage efter showet. Du kan følge pakken under Mine køb.'],
    ['konto', 'Hvordan logger jeg ind?', 'Med din mail. Vi sender en kode på 6 tal, så du ikke skal huske et kodeord.'],
    ['konto', 'Hvordan skifter jeg navn eller billede?', 'Under Indstillinger. Det vises med det samme på din kanal.'],
    ['tryg', 'Hvad hvis varen ikke kommer?', 'Så får du pengene tilbage. Gå til Mine køb, og tryk "Der er noget galt".'],
    ['tryg', 'Hvad hvis varen ikke ligner det, jeg så?', 'Det, sælgeren viste og sagde i showet, gælder. Meld det under Mine køb.']
  ];
  S.hjaelp = emne => {
    emne = EMNER.some(e => e[0] === emne) ? emne : '';
    const liste = FAQ.filter(f => !emne || f[0] === emne);
    return side({a: 'hjaelp', titel: 'Hjælp', linje: 'Svar på det, folk oftest spørger om.', ind: `
      <section class="hj-hero"><div class="kig-m hj-kig" aria-hidden="true"><img src="img/maskot-ojne.webp" alt="" width="800" height="483"><span class="p p1"></span><span class="p p2"></span></div>
        <h2>Hvad kan vi hjælpe med?</h2><label class="hj-soeg">${ik('soeg')}<span class="sr">Søg i hjælp</span><input type="search" id="hj-q" placeholder="Fx fragt, bud eller MitID" autocomplete="off"></label></section>
      <nav class="hj-emner" aria-label="Emner">${EMNER.map(([k, i, n]) => `<a href="#hjaelp${k === emne ? '' : '/' + k}"${k === emne ? ' aria-current="true"' : ''}>${ikonRund(i)}<b>${n}</b></a>`).join('')}</nav>
      <section class="ms-sek"><h2 class="ms-h2">${emne ? esc(EMNER.find(e => e[0] === emne)[2]) + '.' : 'Ofte stillede spørgsmål.'}</h2>
        <div class="faq" id="faq">${liste.map(([, q, a]) => `<details><summary>${q}${ik('hoejre')}</summary><p>${a}</p></details>`).join('')}</div>
        <p class="mut" id="faq-ingen" hidden>Vi fandt ikke noget. Prøv et andet ord, eller skriv til os.</p></section>
      <section class="th-bund"><h2>Fandt du ikke svaret?</h2><p class="mut">Skriv til os, så svarer et menneske.</p><a class="knap acc stor" href="${D.kontakt ? 'mailto:' + esc(D.kontakt) : '#hjaelp'}"${D.kontakt ? '' : ' data-ingen-mail'}>${ik('post')}Skriv til os</a>${D.kontakt ? '' : `<p class="lille-t">${ph('kontaktmail i data.js')}</p>`}</section>`});
  };

  /* ---------- Hændelser ---------- */
  const indstGemt = () => JSON.stringify([...new FormData($('#indst') || document.createElement('form')).entries()]);
  let start = '';
  document.addEventListener('input', e => {
    const f = e.target.closest('#indst');
    if (f) { if (e.target.name === 'navn') $('#mk-navn').textContent = e.target.value.trim() || 'Dit navn'; if (e.target.name === 'om') $('#mk-om').textContent = e.target.value.trim() || 'Om din kanal står her.'; $('.gem-bjaelke').hidden = indstGemt() === start; }
    if (e.target.id === 'hj-q') {
      const q = e.target.value.trim().toLowerCase(); let n = 0;
      document.querySelectorAll('#faq details').forEach(d => { const ok = !q || d.textContent.toLowerCase().includes(q); d.hidden = !ok; if (ok) n++; if (q && ok) d.open = true; });
      $('#faq-ingen').hidden = n > 0;
    }
  });
  document.addEventListener('change', async e => {
    if (e.target.closest('#paamindform')) { const f = new FormData($('#paamindform')); gem('bydr-paamind', {mail: f.has('mail'), push: f.has('push'), foer: f.get('foer')}); toast('Gemt'); }
    const b = e.target.dataset && e.target.dataset.ibillede;
    if (b && e.target.files[0]) {
      const fil = e.target.files[0], url = await new Promise(r => { const fr = new FileReader(); fr.onload = () => { const im = new Image(); im.onload = () => { const max = b === 'banner' ? 1600 : 320, k = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = im.width * k; c.height = im.height * k; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); r(c.toDataURL('image/jpeg', .82)); }; im.src = fr.result; }; fr.readAsDataURL(fil); });
      mig[b] = url; const g = hent('bydr-mig'); g[b] = url; gem('bydr-mig', g); toast('Gemt'); U.vis(true);
    }
  });
  document.addEventListener('click', e => {
    const t = e.target;
    if (t.closest('[data-kort]')) { toast('Kort kan først tilføjes, når betaling er koblet på.'); return; }
    if (t.closest('[data-alle-ud]')) { toast('Det kræver en rigtig konto at logge ud overalt.'); return; }
    if (t.closest('[data-slet]')) { const b = $('.slet-bekraeft'); b.hidden = !b.hidden; if (!b.hidden) $('#i-slet').focus(); return; }
    if (t.closest('[data-slet-ja]')) { if ($('#i-slet').value.trim().toUpperCase() !== 'SLET') { $('#i-slet').setAttribute('aria-invalid', 'true'); $('#i-slet').focus(); return; } toast('Kontoen kan først slettes, når der er en rigtig konto.'); return; }
    if (t.closest('[data-fortryd]')) { U.vis(true); return; }
    if (t.closest('[data-ingen-mail]')) { e.preventDefault(); toast('Kontaktmailen er ikke udfyldt endnu.'); return; }
  });
  document.addEventListener('submit', e => {
    if (e.target.matches('[data-besked]')) { e.preventDefault(); toast('Beskeder kan først sendes, når de er koblet på.'); return; }
    if (e.target.id !== 'indst') return;
    e.preventDefault();
    const f = new FormData(e.target), fejl = (id, t) => { const p = $('#' + id + '-f'), i = $('#' + id); p.hidden = !t; p.textContent = t || ''; i.setAttribute('aria-invalid', t ? 'true' : 'false'); return !!t; };
    const navn = (f.get('navn') || '').trim(), mail = (f.get('mail') || '').trim(), post = (f.get('post') || '').trim();
    const d = [fejl('i-navn', navn.length < 2 ? 'Skriv et navn på mindst 2 tegn.' : ''), fejl('i-mail', mail && !/^\S+@\S+\.\S+$/.test(mail) ? 'Mailen ser ikke rigtig ud. Tjek den igen.' : ''), fejl('i-post', post && !/^\d{4}$/.test(post) ? 'Et postnummer er 4 tal.' : '')];
    if (d.some(Boolean)) { (document.querySelector('#indst [aria-invalid="true"]') || {focus() {}}).focus(); return; }
    Object.assign(mig, {navn, om: (f.get('om') || '').trim(), mail});
    const g = hent('bydr-mig'); gem('bydr-mig', Object.assign(g, {navn: mig.navn, bruger: mig.bruger, om: mig.om, mail: mig.mail}));
    gem('bydr-adresse', {adr: f.get('adr'), post, by: f.get('by')});
    gem('bydr-notif', {live: f.has('live'), overbudt: f.has('overbudt'), sendt: f.has('sendt'), nyt: f.has('nyt')});
    U.opdaterMig(); U.vis(true); toast('Gemt');
  });
  return {efterVis: r => { if (r === 'profil' && $('#indst')) { start = indstGemt(); } }};
};
