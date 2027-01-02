/* BYDR: Sider efter login, bygget i nat
   Mine køb, Påmindelser, Beskeder, Indstillinger, Tryg handel, Hjælp, juridiske sider,
   Søg, Kategori, Vare, Start liveshow (studie), 404 og "ingen forbindelse".
   Alt, hvad der gemmes, går gennem BYDR_LAGER (app/lager.js). */
window.BYDR_KONTO = function (U) {
  const {S, D, ik, esc, kr, av, tid, skift, kkort, skort, katNavn, katImg, KAT, mig, vis} = U;
  const L = window.BYDR_LAGER;
  const $ = s => document.querySelector(s);
  const DOM = D.domaene || 'bydr.dk';
  const KONTAKT = D.kontakt || '';
  const toast = t => { const e = document.getElementById('toast') || document.body.appendChild(Object.assign(document.createElement('div'), {id: 'toast', className: 'toast', role: 'status'})); e.textContent = t; e.classList.add('vis'); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove('vis'), 2400); };
  const tal = n => Number(n).toLocaleString('da-DK');

  /* ---------- Fælles byggeklodser ---------- */
  const MENU = [
    ['Dig', [['kanal-mig', 'bruger', 'Din kanal'], ['koeb', 'pose', 'Mine køb'], ['paamindelser', 'klokke', 'Påmindelser'], ['beskeder', 'post', 'Beskeder']]],
    ['Konto', [['indstillinger', 'tandhjul', 'Indstillinger'], ['profil', 'blyant', 'Rediger profil']]],
    ['Hjælp', [['beskyt', 'skjold', 'Tryg handel'], ['hjaelp', 'hjaelp', 'Hjælp'], ['regler', 'regler', 'Regler og vilkår']]]
  ];
  const JUR = ['regler', 'handel', 'privatliv', 'cookies'];
  const menu = aktiv => `<nav class="kt-menu" aria-label="Din konto">${MENU.map(([g, punkter]) => `<div class="kt-mg"><p>${g}</p>${punkter.map(([h, i, n]) => `<a href="#${h}"${h === aktiv || (h === 'regler' && JUR.includes(aktiv)) ? ' aria-current="page"' : ''}>${ik(i)}<span>${n}</span></a>`).join('')}</div>`).join('')}</nav>`;
  const side = (aktiv, hoved, ind, hjaelp) => `<div class="kt${hjaelp ? ' med-hj' : ''}">${menu(aktiv)}<div class="kt-ind">${hoved}${ind}</div>${hjaelp ? `<aside class="kt-hj">${hjaelp}</aside>` : ''}</div>`;
  const hoved = (titel, linje, knap) => `<header class="kt-hoved"><div><h1>${titel}</h1>${linje ? `<p>${linje}</p>` : ''}</div>${knap || ''}</header>`;
  const faner = (base, aktiv, F) => `<nav class="faner kt-faner" aria-label="Faner">${F.map(([k, n, t]) => `<a href="#${base}/${k}"${k === aktiv ? ' aria-current="page"' : ''}>${n}${t ? ` <span class="kt-tal">${t}</span>` : ''}</a>`).join('')}</nav>`;
  const tom = (ikon, h, p, knap) => `<div class="kt-tom"><span class="kt-tom-ik">${ik(ikon)}</span><h2>${h}</h2><p>${p}</p>${knap || ''}</div>`;
  const hjKort = (ikon, h, p, link) => `<section class="kt-hjk"><span class="kt-hjk-ik">${ik(ikon)}</span><h3>${h}</h3><p>${p}</p>${link || ''}</section>`;
  const trin = T => `<ol class="kt-trin">${T.map(([h, p], i) => `<li><span>${i + 1}</span><div><b>${h}</b><p>${p}</p></div></li>`).join('')}</ol>`;
  const kontakt = () => KONTAKT ? `<a class="link" href="mailto:${esc(KONTAKT)}">${esc(KONTAKT)}</a>` : '<span class="ph">[UDFYLD kontaktmail]</span>';
  const kontakt2 = () => KONTAKT || '[UDFYLD kontaktmail]';
  const vippe = (id, paa, label, hint) => `<label class="kt-vip"><span><b>${label}</b>${hint ? `<small>${hint}</small>` : ''}</span><input type="checkbox" role="switch" id="${id}"${paa ? ' checked' : ''}><i aria-hidden="true"></i></label>`;

  /* "Gå til indhold": flyt fokus til indholdet uden at skifte side */
  document.addEventListener('click', e => { const sp = e.target.closest('a.spring'); if (!sp) return; e.preventDefault(); const v = document.getElementById('v'); if (v) { if (!v.hasAttribute('tabindex')) v.setAttribute('tabindex', '-1'); v.focus(); v.scrollIntoView({block: 'start'}); } }, true);

  /* ---------- Mine køb ---------- */
  const KOEB_F = [['aktive', 'Aktive bud', ['byder']], ['vundet', 'Vundet', ['vundet', 'betalt']], ['afsendt', 'Afsendt', ['afsendt', 'på vej']], ['modtaget', 'Modtaget', ['modtaget', 'leveret']]];
  const TRIN_K = ['Vundet', 'Betalt', 'Afsendt', 'Leveret'];
  const koebTrin = st => { const s = String(st || '').toLowerCase(); return s.includes('lever') || s.includes('modtag') ? 3 : s.includes('afsend') || s.includes('vej') ? 2 : s.includes('betal') ? 1 : 0; };
  const koebKort = k => { const n = koebTrin(k.status); return `<article class="kt-koeb">
      <div class="kt-koeb-bil"${k.billede ? ` style="background-image:url('${esc(k.billede)}')"` : ''}>${k.billede ? '' : ik('pakke')}</div>
      <div class="kt-koeb-ind"><div class="kt-koeb-top"><h3>${esc(k.vare || k.titel || 'Vare')}</h3><span class="kt-pille s${n}">${esc(k.status || TRIN_K[n])}</span></div>
        <p>Fra <a class="link" href="#kanal-${esc(k.saelger)}">${esc(k.saelger)}</a> ${k.dato || k.tid ? ` · ${esc(new Date(k.dato || k.tid).toLocaleDateString('da-DK', {day: 'numeric', month: 'short', year: 'numeric'}))}` : ''}</p>
        <ol class="kt-tl">${TRIN_K.map((t, i) => `<li class="${i <= n ? 'ok' : ''}"><i></i><span>${t}</span></li>`).join('')}</ol>
        <div class="kt-koeb-knap">${n === 0 ? `<button class="knap acc" type="button" data-kt-betal>${ik('penge')}Betal ${kr(k.pris)}</button>` : ''}${n === 2 ? `<button class="knap acc" type="button" data-kt-modtaget>${ik('tjek')}Jeg har fået varen</button>` : ''}<a class="knap kant" href="#beskeder/${esc(k.saelger)}">${ik('post')}Skriv til sælger</a>${n >= 1 && n < 3 ? `<a class="link" href="#beskyt">Noget galt?</a>` : ''}</div></div>
      <b class="kt-koeb-pris">${kr(k.pris)}</b></article>`; };
  S.koeb = fane => {
    fane = KOEB_F.some(f => f[0] === fane) ? fane : 'aktive';
    const del = k => (KOEB_F.find(f => f[2].some(s => String(k.status || '').toLowerCase().includes(s))) || KOEB_F[1])[0];
    const liste = D.koeb.filter(k => del(k) === fane);
    const TOM = {
      aktive: ['hammer', 'Ingen aktive bud.', 'Når du byder i et show, kan du følge dine bud her.'],
      vundet: ['pose', 'Ingen vundne varer endnu.', 'Det, du vinder, lander her, så du kan betale og følge det.'],
      afsendt: ['pakke', 'Intet på vej lige nu.', 'Når sælgeren har sendt din vare, kan du følge den her.'],
      modtaget: ['ja', 'Intet modtaget endnu.', 'Når en vare er fremme, står den her.']
    }[fane];
    return side('koeb', hoved('Mine køb.', 'Alt, du byder på og vinder, samlet ét sted.'),
      faner('koeb', fane, KOEB_F.map(([k, n]) => [k, n, D.koeb.filter(x => del(x) === k).length || ''])) +
      `<div class="kt-liste">${liste.length ? liste.map(koebKort).join('') : tom(TOM[0], TOM[1], TOM[2], '<a class="knap acc stor" href="#live">Find et show</a>')}</div>`,
      `<section class="kt-hjk"><h3>Sådan virker et køb</h3>${trin([['Byd', 'Tryk Byd i et show.'], ['Vind', 'Højeste bud, når uret rammer nul.'], ['Betal', 'Du betaler gennem Bydr.'], ['Få leveret', 'Sælgeren sender inden for få dage.']])}</section>` +
      hjKort('skjold', 'Du er dækket.', 'Alle køb er omfattet af Tryg handel.', '<a class="link" href="#beskyt">Læs om Tryg handel</a>'));
  };

  /* ---------- Påmindelser ---------- */
  const omTid = t => { const ms = new Date(t) - Date.now(); if (ms <= 0) return 'Nu'; const m = Math.round(ms / 6e4), h = Math.floor(m / 60), d = Math.floor(h / 24); return d ? `om ${d} ${d === 1 ? 'dag' : 'dage'}` : h ? `om ${h} t. ${m % 60} min.` : `om ${m} min.`; };
  S.paamindelser = () => {
    const P = D.paamindelser.filter(x => x.tid).sort((a, b) => a.tid.localeCompare(b.tid)), st = L.getSettings();
    const rad = x => `<li class="kt-pm"><div class="kt-pm-tid"><b>${esc(omTid(x.tid))}</b><span>${esc(tid(x.tid))}</span></div><div class="kt-pm-ind"><h3>${esc(x.titel)}</h3><p><a class="link" href="#kanal-${esc(x.bruger)}">${esc(x.navn || x.bruger)}</a></p></div>${skift('Påmindet', 'Påmind mig', 'klokke')}</li>`;
    return side('paamindelser', hoved('Påmindelser.', 'Shows, du har bedt om besked om. Vi siger til, lige før de starter.'),
      `<section class="kt-sek"><h2>Kommende</h2>${P.length ? `<ul class="kt-pm-liste">${P.map(rad).join('')}</ul>` : tom('klokke', 'Ingen påmindelser endnu.', 'Tryk "Påmind mig" på et kommende show, så får du besked, før det går i gang.', '<a class="knap acc stor" href="#live">Find shows</a>')}</section>
      <section class="kt-kort"><h2>Sådan får du besked</h2><form class="kt-form" data-kt-form="paamind">
        ${vippe('pm-push', st.kanal.push, 'Push-besked', 'På din telefon eller computer')}
        ${vippe('pm-mail', st.kanal.mail, 'Mail', st.mail ? esc(st.mail) : 'Til den mail, du logger ind med')}
        <div class="felt"><label for="pm-foer">Hvor lang tid før?</label><select id="pm-foer">${[[5, '5 minutter før'], [15, '15 minutter før'], [60, '1 time før'], [1440, 'Dagen før']].map(([v, n]) => `<option value="${v}"${+st.foer === v ? ' selected' : ''}>${n}</option>`).join('')}</select></div>
        <div class="kt-fod"><button class="knap acc stor" type="submit">${ik('tjek')}Gem valg</button></div></form></section>`,
      hjKort('klokke', 'Følg en sælger.', 'Så får du besked, hver gang de går live, uden at trykke Påmind mig hver gang.', '<a class="link" href="#foelger">Se, hvem du følger</a>'));
  };

  /* ---------- Beskeder ---------- */
  S.beskeder = valgt => {
    const tråde = [];
    D.beskeder.forEach(m => { let t = tråde.find(x => x.fra === m.fra); if (!t) tråde.push(t = {fra: m.fra, navn: m.navn || m.fra, beskeder: [], vare: null}); t.beskeder.push(m); if (m.vare) t.vare = m.vare; });
    const t = tråde.find(x => x.fra === valgt) || (!valgt && matchMedia('(min-width: 861px)').matches ? tråde[0] : null);
    const liste = tråde.length ? `<ul class="kt-tr-liste">${tråde.map(x => { const sidste = x.beskeder[x.beskeder.length - 1]; return `<li><a href="#beskeder/${esc(x.fra)}"${x === t ? ' aria-current="page"' : ''}>${av(x.navn, 'm')}<span><b>${esc(x.navn)}</b><small>${esc(sidste.tekst)}</small></span><time>${esc(sidste.tid ? tid(sidste.tid).split(' kl.')[0] : '')}</time></a></li>`; }).join('')}</ul>` : '';
    const samtale = t ? `<div class="kt-samtale"><header><a class="kt-tilbage" href="#beskeder" aria-label="Tilbage til beskeder">${ik('venstre')}</a>${av(t.navn, 'm')}<b>${esc(t.navn)}</b></header>
        ${t.vare ? `<div class="kt-tr-vare">${ik('pose')}<span><b>${esc(t.vare.titel || t.vare)}</b>${t.vare.pris ? `<small>${kr(t.vare.pris)}</small>` : ''}</span></div>` : ''}
        <div class="kt-bobler">${t.beskeder.map(m => `<p class="${m.mig ? 'mig' : ''}">${esc(m.tekst)}<time>${esc(m.tid ? tid(m.tid) : '')}</time></p>`).join('')}</div>
        <form class="kt-skriv" data-kt-form="besked"><label class="sr" for="b-tekst">Skriv en besked</label><input id="b-tekst" placeholder="Skriv en besked" autocomplete="off"><button class="knap acc" type="submit" aria-label="Send">${ik('send')}</button></form></div>` : '';
    const ind = tråde.length
      ? `<div class="kt-beskeder${t ? ' valgt' : ''}"><div class="kt-tr">${liste}</div>${t ? samtale : `<div class="kt-samtale kt-vaelg">${tom('chat', 'Vælg en samtale.', 'Tryk på en samtale til venstre for at læse den.')}</div>`}</div>`
      : tom('post', 'Stille her.', 'Når du har købt noget, kan du skrive med sælgeren her. Du kan også skrive til en sælger fra deres kanal.', '<a class="knap acc stor" href="#foelger">Se sælgere, du følger</a>');
    return side('beskeder', hoved('Beskeder.', 'Snak med sælgere og købere om dine handler.'), ind,
      tråde.length ? '' : hjKort('skjold', 'Hold handlen på Bydr.', 'Betal aldrig uden om Bydr. Så er du dækket af Tryg handel, hvis noget går galt.', '<a class="link" href="#beskyt">Læs om Tryg handel</a>'));
  };

  /* ---------- Indstillinger ---------- */
  const IND_F = [['konto', 'Konto'], ['levering', 'Levering'], ['betaling', 'Betaling'], ['notifikationer', 'Notifikationer'], ['privatliv', 'Privatliv og sikkerhed']];
  S.indstillinger = sek => {
    sek = IND_F.some(f => f[0] === sek) ? sek : 'konto';
    const st = L.getSettings(), a = st.adresse, p = L.getProfile();
    const kort = {
      konto: `<section class="kt-kort"><h2>Konto</h2><p class="kt-kort-p">Din mail bruges, når du logger ind, og når vi sender kvitteringer.</p>
        <form class="kt-form" data-kt-form="konto" novalidate><div class="felt"><label for="i-mail">Mail</label><input id="i-mail" type="email" autocomplete="email" value="${esc(st.mail || p.mail || '')}" placeholder="dig@eksempel.dk" aria-describedby="i-mail-f"><p class="fejl" id="i-mail-f" hidden>${ik('nej')}<span></span></p></div>
        <div class="kt-fod"><button class="knap acc stor" type="submit">${ik('tjek')}Gem mail</button></div></form></section>
        <section class="kt-kort kt-rad"><div><h2>Profil</h2><p class="kt-kort-p">Navn, brugernavn, billeder og bio.</p></div><a class="knap kant stor" href="#profil">${ik('blyant')}Rediger profil</a></section>`,
      levering: `<section class="kt-kort"><h2>Levering</h2><p class="kt-kort-p">Hertil sender sælgeren det, du vinder. Vi viser kun adressen til den sælger, du har købt af.</p>
        <form class="kt-form" data-kt-form="levering" novalidate>
          <div class="felt"><label for="a-navn">Fulde navn</label><input id="a-navn" autocomplete="name" value="${esc(a.navn)}" aria-describedby="a-navn-f"><p class="fejl" id="a-navn-f" hidden>${ik('nej')}<span></span></p></div>
          <div class="felt"><label for="a-vej">Vej og nummer</label><input id="a-vej" autocomplete="street-address" value="${esc(a.vej)}" placeholder="Fx Nørregade 12, 2. th." aria-describedby="a-vej-f"><p class="fejl" id="a-vej-f" hidden>${ik('nej')}<span></span></p></div>
          <div class="kt-to"><div class="felt"><label for="a-postnr">Postnummer</label><input id="a-postnr" inputmode="numeric" autocomplete="postal-code" maxlength="4" value="${esc(a.postnr)}" aria-describedby="a-postnr-f"><p class="fejl" id="a-postnr-f" hidden>${ik('nej')}<span></span></p></div>
            <div class="felt"><label for="a-by">By</label><input id="a-by" autocomplete="address-level2" value="${esc(a.by)}" aria-describedby="a-by-f"><p class="fejl" id="a-by-f" hidden>${ik('nej')}<span></span></p></div></div>
          <div class="kt-fod"><button class="knap acc stor" type="submit">${ik('tjek')}Gem adresse</button></div></form></section>`,
      betaling: `<section class="kt-kort"><h2>Betaling</h2><p class="kt-kort-p">Når du vinder en vare, betaler du med dit kort. Sælgeren får først pengene, når du har fået varen.</p>
        <button class="kt-tilfkort" type="button" data-kt-kort><span class="kt-kortik">${ik('penge')}</span><span><b>Tilføj betalingskort</b><small>Visa, Mastercard og Dankort</small></span>${ik('plus')}</button>
        <p class="kt-lille">${ik('laas')}Kortoplysninger gemmes hos vores betalingsudbyder, aldrig hos Bydr.</p></section>
        <section class="kt-kort"><h2>Udbetaling</h2><p class="kt-kort-p">Når du sælger, sender vi pengene til din bankkonto${D.udbetaling ? ', ' + esc(D.udbetaling) : ''}. Vi tjekker, at det er dig, med MitID, første gang.</p>
        <button class="kt-tilfkort" type="button" data-kt-bank><span class="kt-kortik">${ik('skjold')}</span><span><b>Tilføj bankkonto</b><small>Reg.nr. og kontonummer</small></span>${ik('plus')}</button>
        ${D.udbetaling ? '' : `<p class="kt-lille">${ik('kalender')}Hvornår pengene kommer: <span class="ph">[UDFYLD udbetalingstid]</span></p>`}</section>`,
      notifikationer: `<section class="kt-kort"><h2>Notifikationer</h2><p class="kt-kort-p">Vælg, hvad vi må give dig besked om.</p>
        <form class="kt-form" data-kt-form="notif">
          ${vippe('n-live', st.notif.live, 'Når en sælger, du følger, går live')}
          ${vippe('n-paamind', st.notif.paamind, 'Påmindelser om shows', 'Lige før et show, du har bedt om besked om')}
          ${vippe('n-bud', st.notif.bud, 'Bud og køb', 'Når du bliver overbudt, vinder eller får en vare sendt')}
          ${vippe('n-nyheder', st.notif.nyheder, 'Nyt fra Bydr', 'Højst én mail om måneden')}
          <div class="kt-fod"><button class="knap acc stor" type="submit">${ik('tjek')}Gem valg</button></div></form></section>`,
      privatliv: `<section class="kt-kort kt-rad"><div><h2>Log ud overalt</h2><p class="kt-kort-p">Log ud på alle telefoner og computere, hvor du er logget ind.</p></div><button class="knap kant stor" type="button" data-kt-alle-ud>${ik('ud')}Log ud overalt</button></section>
        <section class="kt-kort kt-rad"><div><h2>Dine data</h2><p class="kt-kort-p">Læs, hvad vi gemmer, og hvorfor.</p></div><a class="knap kant stor" href="#privatliv">${ik('laas')}Privatlivspolitik</a></section>
        <section class="kt-kort kt-fare"><h2>Slet din konto</h2><p class="kt-kort-p">Din kanal, dine shows og dine oplysninger bliver slettet. Det kan ikke fortrydes.</p><button class="knap kant stor kt-slet-konto" type="button" data-kt-slet-konto>${ik('skrald')}Slet konto</button></section>`
    }[sek];
    return side('indstillinger', hoved('Indstillinger.', 'Din konto, levering, betaling, udbetaling og beskeder.'),
      `<nav class="kt-chips" aria-label="Indstillinger">${IND_F.map(([k, n]) => `<a href="#indstillinger/${k}"${k === sek ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav>${kort}`);
  };

  /* ---------- Tryg handel ---------- */
  S.beskyt = () => side('beskyt', '', `<section class="kt-hero"><span class="kt-hero-ik">${ik('skjold')}</span><div><p class="kt-kicker">Tryg handel</p><h1>Du er beskyttet. <span>Hver gang.</span></h1><p>Når du køber på Bydr, holder vi på pengene, indtil du har fået din vare. Går noget galt, hjælper vi dig.</p><div class="knapper"><a class="knap acc stor" href="#hjaelp/skriv">${ik('hjaelp')}Få hjælp med et køb</a><a class="knap kant stor" href="#handel">Læs betingelserne</a></div></div></section>
    <section class="kt-sek"><h2>Hvis noget går galt.</h2>${trin([['Fortæl os det', 'Gå til Mine køb, vælg varen, og tryk "Der er noget galt". Gør det inden for [UDFYLD] dage.'], ['Vi holder på pengene', 'Sælgeren får ikke pengene, mens vi kigger på sagen.'], ['Vi taler med begge', 'Vi ser på billeder, showet og beskeder og hører begge sider.'], ['Du får svar', 'Er du dækket, får du pengene tilbage. [SKAL GENNEMGÅS AF JURIST]']])}</section>
    <section class="kt-sek"><h2>Det er du dækket af.</h2><div class="kt-punkter">${[['pakke', 'Varen kom aldrig', 'Du får pengene tilbage, hvis varen ikke når frem.'], ['nej', 'Den er i stykker', 'Gik den i stykker på vejen, hjælper vi dig.'], ['billede', 'Den ligner ikke', 'Passer den ikke til det, sælgeren viste og sagde.'], ['laas', 'Sikker betaling', 'Du betaler gennem Bydr, aldrig direkte til sælgeren.'], ['bruger', 'Rigtige sælgere', 'Alle sælgere bekræfter, hvem de er, før de får udbetalt.'], ['chat', 'Hjælp fra mennesker', 'Du skriver med en fra Bydr, ikke en robot.']].map(([i, h, p]) => `<div class="kt-punkt"><span>${ik(i)}</span><h3>${h}</h3><p>${p}</p></div>`).join('')}</div></section>
    <section class="kt-sek kt-ikke"><h2>Her er du ikke dækket.</h2><ul>${['Hvis du har betalt uden om Bydr.', 'Hvis fejlen blev vist eller nævnt i showet.', 'Hvis du har fortrudt et køb, som sælgeren har sendt korrekt.'].map(x => `<li>${ik('nej')}${x}</li>`).join('')}</ul><p class="ph">[SKAL GENNEMGÅS AF JURIST]</p></section>`);

  /* ---------- Hjælp ---------- */
  const EMNER = [['bud', 'pose', 'Køb og bud'], ['saelg', 'video', 'Sælg og shows'], ['betaling', 'penge', 'Betaling'], ['fragt', 'pakke', 'Forsendelse'], ['konto', 'bruger', 'Konto'], ['tryg', 'skjold', 'Tryg handel']];
  const FAQ = [
    ['bud', 'Hvordan byder jeg?', 'Gå ind i et show, og tryk på Byd. Dit bud gælder med det samme. Når uret rammer nul, vinder det højeste bud.'],
    ['bud', 'Kan jeg trække et bud tilbage?', 'Nej. Et bud er et løfte om at købe. Tænk dig om, før du trykker.'],
    ['bud', 'Hvad er "Sidste chance"?', 'Når uret er ved at løbe ud, forlænges det lidt, hver gang nogen byder. Så kan ingen snuppe varen i sidste sekund.'],
    ['saelg', 'Hvordan går jeg live?', 'Tryk Gå live, opret din kanal, og planlæg et show. Når det er tid, trykker du Start show på din kanal.'],
    ['saelg', 'Hvad koster det at sælge?', `Det er gratis at oprette en kanal og planlægge shows. Bydr tager ${D.gebyr ? D.gebyr + ' %' : '[UDFYLD] %'} af det, du sælger.`],
    ['saelg', 'Kan jeg tilføje varer under showet?', 'Ja. I studiet kan du lægge nye varer i køen, mens du er live.'],
    ['betaling', 'Hvornår betaler jeg?', 'Med det samme, når du vinder. Pengene bliver hos os, indtil du har fået varen.'],
    ['betaling', 'Hvornår får jeg mine penge som sælger?', D.udbetaling || 'Når køberen har fået varen. [UDFYLD antal dage]'],
    ['fragt', 'Hvad koster fragt?', `Du betaler ${D.fragt ? D.fragt + ' kr.' : '[UDFYLD] kr.'} i fragt pr. sælger pr. dag, uanset hvor mange ting du vinder.`],
    ['fragt', 'Hvornår sender sælgeren?', 'Inden for få dage efter showet. Du kan følge pakken i Mine køb.'],
    ['konto', 'Hvordan skifter jeg brugernavn?', 'Gå til Rediger profil, og skriv et nyt brugernavn.'],
    ['konto', 'Hvordan sletter jeg min konto?', 'Gå til Indstillinger, Privatliv og sikkerhed, og tryk Slet konto.'],
    ['tryg', 'Hvad hvis varen aldrig kommer?', 'Så får du pengene tilbage. Skriv til os fra Mine køb.'],
    ['tryg', 'Hvad hvis varen er i stykker?', 'Tag billeder, og skriv til os fra Mine køb inden for [UDFYLD] dage.']
  ];
  S.hjaelp = valgt => {
    const emne = EMNER.some(e => e[0] === valgt) ? valgt : '';
    return side('hjaelp', '', `<section class="kt-hjhero"><h1>Hvad kan vi hjælpe med?</h1><label class="kt-hjsoeg">${ik('soeg')}<span class="sr">Søg i hjælp</span><input id="hj-soeg" type="search" placeholder="Fx fragt, bud eller betaling" autocomplete="off"></label></section>
      <nav class="kt-emner" aria-label="Emner">${EMNER.map(([k, i, n]) => `<a href="#hjaelp/${k}"${k === emne ? ' aria-current="page"' : ''}><span>${ik(i)}</span>${n}</a>`).join('')}</nav>
      <section class="kt-sek"><div class="kt-sek-top"><h2 id="faq-h">${emne ? esc(EMNER.find(e => e[0] === emne)[2]) : 'Ofte stillede spørgsmål'}</h2>${emne ? '<a class="link" href="#hjaelp">Vis alle</a>' : ''}</div>
        <div class="kt-faq" id="faq">${FAQ.filter(f => !emne || f[0] === emne).map(([e, q, a]) => `<details data-emne="${e}"><summary>${q}${ik('plus')}</summary><p>${esc(a)}</p></details>`).join('')}</div>
        <p class="kt-ingen" id="faq-ingen" hidden>Vi fandt ikke noget. Prøv et andet ord, eller skriv til os herunder.</p></section>
      <section class="kt-kort" id="skriv"><h2>Fandt du ikke svaret?</h2><p class="kt-kort-p">Skriv til os, så svarer et menneske. Du kan også skrive til ${kontakt()}.</p>
        <form class="kt-form" data-kt-form="kontakt" novalidate>
          <div class="kt-to"><div class="felt"><label for="k-emne">Emne</label><select id="k-emne">${EMNER.map(([k, , n]) => `<option value="${k}"${k === emne ? ' selected' : ''}>${n}</option>`).join('')}</select></div>
            <div class="felt"><label for="k-mail">Din mail</label><input id="k-mail" type="email" autocomplete="email" value="${esc(L.getSettings().mail || '')}" aria-describedby="k-mail-f"><p class="fejl" id="k-mail-f" hidden>${ik('nej')}<span></span></p></div></div>
          <div class="felt"><label for="k-tekst">Hvad drejer det sig om?</label><textarea id="k-tekst" rows="5" placeholder="Skriv så meget, du kan. Har det med et køb at gøre, så skriv varens navn." aria-describedby="k-tekst-f"></textarea><p class="fejl" id="k-tekst-f" hidden>${ik('nej')}<span></span></p></div>
          <div class="kt-fod"><button class="knap acc stor" type="submit">${ik('send')}Send besked</button></div></form></section>`);
  };

  /* ---------- Regler, handelsbetingelser, privatliv og cookies ---------- */
  const JTEKST = {
    regler: ['Regler på Bydr.', 'Sådan holder vi Bydr rart og ærligt for alle.', [
      ['Når du byder', ['Et bud er et løfte om at købe.', 'Når uret rammer nul, vinder det højeste bud.', 'Betal altid gennem Bydr, så er du dækket.']],
      ['Når du sælger', ['Vis og fortæl ærligt om fejl og mangler.', 'Send varen inden for [UDFYLD] dage efter showet.', 'Du må ikke byde på dine egne varer eller få andre til det.']],
      ['I chatten', ['Vær venlig. Ingen chikane, trusler eller hadefulde ord.', 'Ingen reklame for andre sider.']],
      ['Det må ikke sælges', ['Våben, stoffer, medicin og alkohol.', 'Kopivarer og stjålne ting.', 'Dyr. [UDFYLD resten af listen]']],
      ['Hvis reglerne brydes', ['Vi kan fjerne shows, varer og beskeder.', 'Vi kan lukke kontoen ved grove eller gentagne brud.']]]],
    handel: ['Handelsbetingelser.', 'Det, der gælder, når du køber og sælger på Bydr.', [
      ['Hvem handler du med', ['Du køber af sælgeren, ikke af Bydr. Bydr formidler handlen og betalingen.', 'Virksomhed: [UDFYLD navn], CVR [UDFYLD], [UDFYLD adresse].']],
      ['Pris og betaling', ['Prisen er dit vindende bud plus fragt.', `Fragt: ${D.fragt ? D.fragt + ' kr.' : '[UDFYLD]'} pr. sælger pr. dag.`, 'Du betaler med det samme, når du vinder.']],
      ['Fortrydelsesret', ['[UDFYLD] Regler for fortrydelse ved køb fra private og erhvervssælgere.']],
      ['Reklamation', ['Du kan klage over fejl og mangler gennem Tryg handel.', '[UDFYLD] frister og fremgangsmåde.']],
      ['Gebyrer for sælgere', [`Bydr tager ${D.gebyr ? D.gebyr + ' %' : '[UDFYLD] %'} af salgsprisen.`, 'Betalingsgebyr: ' + (D.betalingsgebyr || '[UDFYLD]') + '.']]]],
    privatliv: ['Dit privatliv.', 'Hvad vi gemmer om dig, og hvorfor.', [
      ['Hvad vi gemmer', ['Navn, mail og adresse.', 'Dine bud, køb og salg.', 'Beskeder, du sender på Bydr.']],
      ['Hvorfor', ['For at du kan byde, købe og sælge.', 'For at sende dine varer.', 'For at hjælpe, hvis noget går galt.']],
      ['Hvem ser det', ['Sælgeren ser kun din adresse, når du har købt af dem.', 'Vi sælger aldrig dine oplysninger.']],
      ['Dine rettigheder', ['Du kan se, rette og slette dine oplysninger.', `Skriv til ${kontakt2()}.`]],
      ['Dataansvarlig', ['[UDFYLD navn, CVR og adresse].']]]],
    cookies: ['Cookies.', 'Hvilke små filer vi gemmer i din browser.', [
      ['Nødvendige', ['Husker, at du er logget ind, og dine valg. De kan ikke slås fra.']],
      ['Statistik', ['[UDFYLD] Bruger vi statistik? Hvis ja, hvilken, og hvordan slår man den fra.']],
      ['Sådan sletter du dem', ['Du kan slette cookies i din browsers indstillinger.']]]]
  };
  const JNAVN = {regler: 'Regler', handel: 'Handelsbetingelser', privatliv: 'Privatliv', cookies: 'Cookies'};
  JUR.forEach(k => { S[k] = () => { const [h, p, afsnit] = JTEKST[k]; const id = i => `${k}-${i}`;
    return side(k, hoved(h, p), `<nav class="kt-chips" aria-label="Regler og vilkår">${JUR.map(j => `<a href="#${j}"${j === k ? ' aria-current="page"' : ''}>${JNAVN[j]}</a>`).join('')}</nav>
      <p class="kt-jurist">${ik('regler')}<span>[SKAL GENNEMGÅS AF JURIST] Teksten her er et udkast.</span></p>
      <div class="kt-jur"><nav class="kt-toc" aria-label="Indhold"><p>Indhold</p>${afsnit.map(([t], i) => `<a href="#${k}" data-kt-til="${id(i)}">${t}</a>`).join('')}</nav>
      <article class="kt-tekst">${afsnit.map(([t, L2], i) => `<section id="${id(i)}"><h2>${t}</h2><ul>${L2.map(x => `<li>${esc(x).replace(/\[([^\]]+)\]/g, '<span class="ph">[$1]</span>')}</li>`).join('')}</ul></section>`).join('')}</article></div>`); }; });

  /* ---------- Søg og gennemse ---------- */
  let sFilter = 'alle', sSort = 'relevant';
  /* Dine egne planlagte shows tæller med i søgning og kategorier (det er rigtige data) */
  const egne = () => { const B = L.getShop(); if (!B.faerdig) return []; return (B.shows || []).map((x, i) => ({i, titel: x.titel, tid: x.tid, kategori: x.kat, navn: B.navn || mig.navn, bruger: mig.bruger, n: (x.varer || []).length})).filter(x => x.tid && new Date(x.tid) > new Date(Date.now() - 6 * 36e5)).sort((a, b) => a.tid.localeCompare(b.tid)); };
  const egenKort = x => `<a class="boks kt-egen" href="#studie/${x.i}"><p class="link" style="font-size:13px;margin-bottom:4px">${tid(x.tid)}</p><h3>${esc(x.titel)}</h3><p class="kt-egen-m">${esc(katNavn(x.kategori))} · ${x.n} ${x.n === 1 ? 'vare' : 'varer'}</p><span class="kt-egen-tag">${ik('video')}Dit show · Åbn studiet</span></a>`;
  const egenSl = () => { const B = L.getShop(); return B.faerdig ? [{bruger: mig.bruger, navn: B.navn || mig.navn, kat: B.kat || [], mig: true}] : []; };
  const saelgere = () => { const m = new Map(); [...(D.saelgere || []), ...D.live, ...D.kommende].forEach(x => { if (!m.has(x.bruger)) m.set(x.bruger, {bruger: x.bruger, navn: x.navn || x.bruger, kat: x.kat || (x.kategori ? [x.kategori] : [])}); }); egenSl().forEach(x => { if (!m.has(x.bruger)) m.set(x.bruger, x); }); return [...m.values()]; };
  const soegRes = q => {
    const n = q.trim().toLowerCase(), pas = (...f) => !n || f.some(x => String(x || '').toLowerCase().includes(n));
    const kat = KAT.filter(([k, nv]) => n && nv.toLowerCase().includes(n));
    let live = D.live.filter(s => pas(s.titel, s.navn, s.bruger, katNavn(s.kategori)));
    let kom = D.kommende.filter(s => pas(s.titel, s.navn, s.bruger, katNavn(s.kategori)));
    const sl = saelgere().filter(s => pas(s.navn, s.bruger));
    const eg = egne().filter(s => pas(s.titel, s.navn, s.bruger, katNavn(s.kategori)));
    if (sSort === 'tid') kom = kom.slice().sort((a, b) => a.tid.localeCompare(b.tid));
    if (sSort === 'seere') live = live.slice().sort((a, b) => (b.seere || 0) - (a.seere || 0));
    return {kat, live, kom, sl, eg};
  };
  const soegInd = q => {
    const r = soegRes(q), vis2 = f => sFilter === 'alle' || sFilter === f;
    const dele = [];
    if (r.kat.length && sFilter === 'alle') dele.push(`<section class="kt-sek"><h2>Kategorier</h2><div class="kt-katgrid">${r.kat.map(([k, n]) => `<a href="#kategori-${k}">${katImg(k)}<span>${n}</span></a>`).join('')}</div></section>`);
    if (vis2('live') && r.live.length) dele.push(`<section class="kt-sek"><h2>Live nu</h2><div class="grid-live skort-stor">${r.live.map(skort).join('')}</div></section>`);
    if (vis2('kommende') && (r.kom.length || r.eg.length)) dele.push(`<section class="kt-sek"><h2>Kommende shows</h2><div class="grid-live">${r.eg.map(egenKort).join('')}${r.kom.map(kkort).join('')}</div></section>`);
    if (vis2('saelgere') && r.sl.length) dele.push(`<section class="kt-sek"><h2>Sælgere</h2><ul class="kt-sl">${r.sl.map(s => `<li><a href="#kanal-${s.mig ? 'mig' : esc(s.bruger)}">${av(s.navn, 'm')}<span><b>${esc(s.navn)}${s.mig ? ' <em class="kt-dig">Dig</em>' : ''}</b><small>@${esc(s.bruger)}</small></span></a></li>`).join('')}</ul></section>`);
    if (dele.length) return dele.join('');
    return q.trim()
      ? `${tom('soeg', `Ingen resultater for "${esc(q.trim())}".`, 'Prøv et kortere ord, tjek stavningen, eller kig i en kategori herunder.')}<section class="kt-sek"><h2>Kig i en kategori</h2><div class="kt-katgrid">${KAT.map(([k, n]) => `<a href="#kategori-${k}">${katImg(k)}<span>${n}</span></a>`).join('')}</div></section>`
      : `<section class="kt-sek"><h2>Gennemse kategorier</h2><div class="kt-katgrid">${KAT.map(([k, n]) => `<a href="#kategori-${k}">${katImg(k)}<span>${n}</span></a>`).join('')}</div></section>
         ${D.live.length || D.kommende.length ? '' : `<p class="kt-ingen-live">${ik('video')}Ingen er live lige nu. Følg en kategori, så får du besked, når der sker noget.</p>`}`;
  };
  S.soeg = q => {
    q = q || '';
    return `<div class="kt-soegside"><header class="kt-hoved"><div><h1>${q ? 'Søg.' : 'Gennemse.'}</h1><p>Find shows, sælgere og kategorier.</p></div></header>
      <form class="kt-stor-soeg" data-kt-form="soeg" role="search"><label class="sr" for="s-q">Søg</label>${ik('soeg')}<input id="s-q" type="search" value="${esc(q)}" placeholder="Søg efter sælgere, shows og ting" autocomplete="off"><button class="knap acc stor" type="submit">Søg</button></form>
      <div class="kt-filtre"><div class="kt-chips" role="group" aria-label="Vis">${[['alle', 'Alt'], ['live', 'Live nu'], ['kommende', 'Kommende'], ['saelgere', 'Sælgere']].map(([k, n]) => `<button type="button" data-kt-filter="${k}" aria-pressed="${k === sFilter}">${n}</button>`).join('')}</div>
        <label class="kt-sort"><span>Sortér</span><select id="s-sort">${[['relevant', 'Mest relevant'], ['tid', 'Starter snart'], ['seere', 'Flest seere']].map(([k, n]) => `<option value="${k}"${k === sSort ? ' selected' : ''}>${n}</option>`).join('')}</select></label></div>
      <div id="s-res">${soegInd(q)}</div></div>`;
  };

  /* ---------- Kategori ---------- */
  S.kategori = k => {
    const kat = KAT.find(x => x[0] === k); if (!kat) return S.ikkefundet();
    const [, navn] = kat, fane = (location.hash.split('/')[1] || 'live');
    const live = D.live.filter(s => s.kategori === k), kom = D.kommende.filter(s => s.kategori === k), eg = egne().filter(s => s.kategori === k), sl = saelgere().filter(s => (s.kat || []).includes(k));
    const f = L.getFollowedCategories().includes(k);
    const ind = fane === 'kommende'
      ? (kom.length || eg.length ? `<div class="grid-live">${eg.map(egenKort).join('')}${kom.map(kkort).join('')}</div>` : tom('kalender', `Ingen kommende shows i ${esc(navn)}.`, 'Følg kategorien, så får du besked, når nogen planlægger et show.'))
      : fane === 'saelgere'
        ? (sl.length ? `<ul class="kt-sl">${sl.map(s => `<li><a href="#kanal-${s.mig ? 'mig' : esc(s.bruger)}">${av(s.navn, 'm')}<span><b>${esc(s.navn)}${s.mig ? ' <em class="kt-dig">Dig</em>' : ''}</b><small>@${esc(s.bruger)}</small></span></a></li>`).join('')}</ul>` : tom('bruger', `Ingen sælgere i ${esc(navn)} endnu.`, 'Sælger du selv den slags? Så er pladsen din.', '<a class="knap acc stor" href="#kanal-mig">Gå live</a>'))
        : (live.length ? `<div class="grid-live skort-stor">${live.map(skort).join('')}</div>` : tom('video', `Ingen er live i ${esc(navn)} lige nu.`, 'Vær den første, eller kig forbi en anden kategori.', '<div class="knapper"><a class="knap acc stor" href="#kanal-mig">Gå live</a><a class="knap kant stor" href="#soeg">Alle kategorier</a></div>'));
    return `<section class="kt-kathero"><div class="kt-kathero-bil">${katImg(k)}</div><div><p class="kt-kicker">Kategori</p><h1>${esc(navn)}</h1><p>${tal(live.length)} live · ${tal(kom.length + eg.length)} kommende</p>
      <div class="knapper"><button class="knap stor${f ? '' : ' acc'}" type="button" data-kt-kat-foelg="${k}" aria-pressed="${f}">${ik(f ? 'tjek' : 'plus')}<span>${f ? 'Følger kategori' : 'Følg kategori'}</span></button></div></div></section>
      ${faner('kategori-' + k, fane, [['live', 'Live', live.length || ''], ['kommende', 'Kommende', kom.length || ''], ['saelgere', 'Sælgere', sl.length || '']])}<div class="kt-katind">${ind}</div>`;
  };

  /* ---------- Vare ---------- */
  S.vare = id => {
    const [si, vi] = String(id || '').split('-').map(Number), B = L.getShop(), s = (B.shows || [])[si], v = s && (s.varer || [])[vi];
    if (!v) return side('', '', tom('pose', 'Varen findes ikke længere.', 'Den er måske fjernet fra showet.', '<a class="knap acc stor" href="#kanal-mig">Til din kanal</a>'));
    const andre = s.varer.map((x, i) => ({x, i})).filter(o => o.i !== vi);
    return `<div class="kt-vare"><a class="tilbage-knap" href="#kanal-mig">${ik('venstre')}Din kanal</a>
      <div class="kt-vare-grid"><div class="kt-galleri"><div class="kt-gal-stor"${v.billede ? ` style="background-image:url('${v.billede}')"` : ''}>${v.billede ? '' : katImg(s.kat)}</div>
        ${andre.length ? `<div class="kt-vliste"><p>Alle varer i showet</p><ol>${s.varer.map((x, i) => `<li><a href="#vare/${si}-${i}"${i === vi ? ' aria-current="page"' : ''}><span class="kt-vl-nr">${i + 1}</span><span class="kt-vl-bil"${x.billede ? ` style="background-image:url('${x.billede}')"` : ''}>${x.billede ? '' : ik('billede')}</span><span class="kt-vl-navn">${esc(x.navn)}</span><b>${kr(x.pris)}</b></a></li>`).join('')}</ol></div>` : ''}</div>
      <div class="kt-vare-info"><div class="kt-vnav"><p class="kt-kicker">${esc(katNavn(s.kat))} · Vare ${vi + 1} af ${s.varer.length}</p>${s.varer.length > 1 ? `<span><a class="ikon-knap" href="#vare/${si}-${(vi - 1 + s.varer.length) % s.varer.length}" aria-label="Forrige vare">${ik('venstre')}</a><a class="ikon-knap" href="#vare/${si}-${(vi + 1) % s.varer.length}" aria-label="Næste vare">${ik('hoejre')}</a></span>` : ''}</div><h1>${esc(v.navn)}</h1>
        <div class="kt-startbud"><span>Startbud</span><b>${kr(v.pris)}</b></div>
        <div class="kt-vare-show">${ik('kalender')}<span>På auktion i <b>${esc(s.titel)}</b><small>${esc(tid(s.tid))}</small></span></div>
        <div class="knapper"><a class="knap acc stor" href="#studie/${si}">${ik('video')}Åbn studiet</a><a class="knap kant stor" href="#saelg-ret/${si}">${ik('blyant')}Ret varen</a></div>
        <div class="kt-saelgerkort">${av(mig.navn, 'm')}<span><b>${esc(mig.navn || 'Dig')}</b><small>@${esc(mig.bruger || '')}</small></span><a class="link" href="#kanal-mig">Se kanal</a></div>
        <ul class="kt-fakta"><li>${ik('pakke')}<span><b>Fragt ${D.fragt ? kr(D.fragt) : '[UDFYLD]'}</b> pr. sælger pr. dag, uanset antal varer.</span></li><li>${ik('skjold')}<span><b>Tryg handel.</b> Køberen får pengene tilbage, hvis noget går galt.</span></li></ul></div></div></div>`;
  };

  /* ---------- Start liveshow: studiet ---------- */
  let studie = {show: null, aktiv: 0, tilbage: 0, t: null, strøm: null, sek: 30, slut: false, sidste: false};
  const stopKamera = () => { if (studie.strøm) { studie.strøm.getTracks().forEach(t => t.stop()); studie.strøm = null; } };
  const stopUr = () => { clearInterval(studie.t); studie.t = null; studie.tilbage = 0; };
  S.studie = id => {
    const B = L.getShop(), shows = (B.shows || []).map((s, i) => Object.assign({}, s, {i})).filter(s => s.tid && new Date(s.tid) > new Date(Date.now() - 6 * 36e5)).sort((a, b) => a.tid.localeCompare(b.tid));
    if (!B.faerdig) return `<div class="indhold">${side('', '', tom('video', 'Opret din kanal først.', 'Det tager 3 minutter. Så kan du planlægge og starte shows.', '<a class="knap acc stor" href="#saelg">Opret kanal</a>'))}</div>`;
    const si = id === undefined || id === '' ? null : Number(id), s = si != null ? (B.shows || [])[si] : null;
    if (!s) return `<div class="indhold"><div class="kt-vaelgshow"><a class="tilbage-knap" href="#kanal-mig">${ik('venstre')}Din kanal</a>${hoved('Start et show.', 'Vælg det show, du vil starte.')}
      ${shows.length ? `<ul class="kt-showvalg">${shows.map(x => `<li><a href="#studie/${x.i}"><span class="kt-sv-bil"${x.cover ? ` style="background-image:url('${x.cover}')"` : ''}>${x.cover ? '' : katImg(x.kat)}</span><span><b>${esc(x.titel)}</b><small>${esc(tid(x.tid))} · ${(x.varer || []).length} varer</small></span>${ik('hoejre')}</a></li>`).join('')}</ul>` : tom('kalender', 'Intet show planlagt.', 'Planlæg et show og læg dine varer ind. Så kan du starte det herfra.', '<a class="knap acc stor" href="#saelg">Planlæg show</a>')}</div></div>`;
    if (studie.show !== si) { stopUr(); Object.assign(studie, {show: si, aktiv: 0, slut: false}); }
    const V = s.varer || [], a = Math.min(studie.aktiv, Math.max(V.length - 1, 0)), nu = V[a];
    return `<div class="st">
      <header class="st-top"><a class="st-ud" href="#kanal-mig">${ik('venstre')}<span>Forlad studiet</span></a><div class="st-titel"><b>${esc(s.titel)}</b><small>${esc(tid(s.tid))}</small></div>
        <span class="st-status" id="st-status">${ik('cirkel')}Ikke live</span><button class="knap acc stor st-live" type="button" data-st-live>${ik('video')}Gå live</button></header>
      <p class="st-oeve">${ik('laas')}<span><b>Øvetilstand.</b> Kun du kan se det her. Prøv kamera, ur og varekø i ro og mag, før du går live.</span></p>
      <div class="st-grid">
        <section class="st-scene" aria-label="Kamera"><video id="st-video" playsinline muted autoplay></video>
          <div class="st-kam" id="st-kam"><span class="st-kam-ik">${ik('kamera')}</span><h2>Tjek dit kamera.</h2><p>Se, hvordan du og dine varer ser ud, før du går live.</p><button class="knap kant stor" type="button" data-st-kamera>${ik('kamera')}Tænd kamera</button></div>
          ${nu ? `<div class="st-overlay"><span class="st-nu">På auktion</span><b>${esc(nu.navn)}</b><span id="st-ur-lille">Start ${kr(nu.pris)}</span></div>` : ''}</section>
        <aside class="st-panel">
          <section class="st-auk"><p class="st-lbl">Nu på auktion</p>${nu ? `<div class="st-vare"><span class="st-vbil"${nu.billede ? ` style="background-image:url('${nu.billede}')"` : ''}>${nu.billede ? '' : ik('billede')}</span><div><b>${esc(nu.navn)}</b><small>Vare ${a + 1} af ${V.length} · start ${kr(nu.pris)}</small></div></div>
            <div class="st-ur" id="st-ur" aria-live="polite"><b>${studie.tilbage || studie.sek}</b><span>sek.</span></div>
            <div class="st-sek" role="group" aria-label="Tid pr. vare">${[15, 30, 60].map(x => `<button type="button" data-st-sek="${x}" aria-pressed="${x === studie.sek}">${x} sek.</button>`).join('')}</div>
            <label class="st-sidste"><input type="checkbox" data-st-sidste${studie.sidste ? ' checked' : ''}><i aria-hidden="true"></i><span><b>${ik('hammer')}Sidste chance</b><small>Slutter præcis ved 0. Sene bud giver ikke ekstra tid.</small></span></label>
            <p class="st-bud" id="st-bud">Ingen bud endnu.</p>
            <div class="st-knapper"><button class="knap acc stor" type="button" data-st-start>${ik('hammer')}<span>Start auktion</span></button><button class="knap kant stor" type="button" data-st-naeste${a >= V.length - 1 ? ' disabled' : ''}>Næste vare${ik('hoejre')}</button></div>`
            : `<p class="st-tomt">Ingen varer i køen endnu. Læg den første ind herunder.</p>`}</section>
          <section class="st-koe"><div class="st-koe-top"><p class="st-lbl">Varekø</p><span>${V.length ? `${a + 1} af ${V.length}` : '0 varer'}</span></div>
            ${V.length ? `<ol>${V.map((v, i) => `<li class="${i === a ? 'nu' : i < a ? 'solgt' : ''}"><button type="button" data-st-vaelg="${i}"><span class="st-nr">${i + 1}</span><span class="st-kbil"${v.billede ? ` style="background-image:url('${v.billede}')"` : ''}>${v.billede ? '' : ik('billede')}</span><span class="st-knavn">${esc(v.navn)}<small>${kr(v.pris)}</small></span></button></li>`).join('')}</ol>${V.length > 5 ? `<p class="st-koe-mere">Scroll for at se hele køen</p>` : ''}` : ''}
            <form class="st-ny" data-kt-form="st-vare" novalidate><p class="st-lbl">Tilføj vare</p>
              <label class="st-nbil" for="st-bil" id="st-nbil">${ik('kamera')}<span class="sr">Billede af varen</span><input id="st-bil" type="file" accept="image/*" class="sr"></label>
              <div class="st-nfelt"><label class="sr" for="st-navn">Varens navn</label><input id="st-navn" maxlength="60" placeholder="Varens navn" autocomplete="off"><label class="sr" for="st-pris">Startpris i kr.</label><input id="st-pris" inputmode="numeric" placeholder="Startpris, kr." autocomplete="off"></div>
              <p class="st-fejl" id="st-fejl" hidden></p>
              <button class="knap kant stor st-tilf" type="submit">${ik('plus')}Tilføj til køen</button></form></section>
          <section class="st-chat"><p class="st-lbl">Chat</p><p class="st-tomt">${ik('chat')}Chatten åbner, når du går live.</p></section>
        </aside></div></div>`;
  };
  let nyBil = '';
  const lilleBil = (fil, max) => new Promise((ok, nej) => { if (!fil || !/^image\//.test(fil.type)) return nej(); const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => { const k = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); ok(c.toDataURL('image/jpeg', .85)); }; im.onerror = nej; im.src = r.result; }; r.onerror = nej; r.readAsDataURL(fil); });
  const tegnUr = () => {
    const ur = $('#st-ur'), bud = $('#st-bud'), knap = $('[data-st-start]'), l = $('#st-ur-lille');
    const n = studie.t ? studie.tilbage : studie.slut ? 0 : studie.sek;
    if (ur) { ur.querySelector('b').textContent = n; ur.classList.toggle('snart', !!studie.t && n <= 5); }
    if (l && studie.t) l.textContent = `${n} sek. tilbage`;
    if (bud) bud.textContent = studie.t ? 'Auktionen kører. Ingen bud endnu.' : studie.slut ? 'Tiden er gået. Ingen bød, så varen er ikke solgt.' : 'Ingen bud endnu.';
    if (knap) { knap.disabled = !!studie.t; knap.querySelector('span').textContent = studie.slut ? 'Start igen' : 'Start auktion'; }
  };
  const startUr = () => {
    const B = L.getShop(), s = (B.shows || [])[studie.show], v = s && (s.varer || [])[studie.aktiv]; if (!v) return;
    stopUr(); studie.slut = false; studie.tilbage = studie.sek; tegnUr();
    studie.t = setInterval(() => { studie.tilbage--; if (studie.tilbage <= 0) { clearInterval(studie.t); studie.t = null; studie.slut = true; } tegnUr(); }, 1000);
  };

  /* ---------- 404 og ingen forbindelse ---------- */
  S.ikkefundet = () => `<div class="kt-fejlside"><span class="kt-tom-ik">${ik('kompas')}</span><p class="kt-kicker">Fejl 404</p><h1>Siden findes ikke.</h1><p>Linket er måske forkert, eller siden er flyttet.</p><div class="knapper"><a class="knap acc stor" href="#live">${ik('hjem')}Til Hjem</a><a class="knap kant stor" href="#hjaelp">Få hjælp</a></div></div>`;
  const offline = () => { let o = document.getElementById('kt-offline'); if (navigator.onLine) { if (o) o.remove(); return; }
    if (!o) { o = document.body.appendChild(Object.assign(document.createElement('div'), {id: 'kt-offline', className: 'kt-offline'})); o.setAttribute('role', 'alert'); }
    o.innerHTML = `<div class="kt-fejlside"><span class="kt-tom-ik">${ik('cirkel')}</span><p class="kt-kicker">Ingen forbindelse</p><h1>Du er offline.</h1><p>Tjek dit wifi eller mobilnet. Siden prøver igen af sig selv.</p><div class="knapper"><button class="knap acc stor" type="button" data-kt-igen>Prøv igen</button></div></div>`; };
  addEventListener('online', offline); addEventListener('offline', offline);

  /* ---------- Hændelser ---------- */
  const fejlVis = (id, t) => { const f = document.getElementById(id + '-f'), i = document.getElementById(id); if (f) { f.hidden = !t; f.querySelector('span').textContent = t || ''; } if (i) i.setAttribute('aria-invalid', t ? 'true' : 'false'); return !t; };
  const mailOk = m => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m);
  document.addEventListener('submit', async e => {
    if (e.target.closest('[data-chat]')) { e.preventDefault(); return toast('Chatten er ikke slået til endnu.'); }
    const f = e.target.closest('[data-kt-form]'); if (!f) return; e.preventDefault();
    const v = id => (document.getElementById(id) || {}).value || '', c = id => !!(document.getElementById(id) || {}).checked;
    const type = f.dataset.ktForm;
    if (type === 'konto') { const m = v('i-mail').trim(); if (!fejlVis('i-mail', m && !mailOk(m) ? 'Skriv en gyldig mail, fx navn@eksempel.dk.' : !m ? 'Skriv din mail.' : '')) return document.getElementById('i-mail').focus(); L.saveSettings({mail: m}); L.saveProfile({mail: m}); mig.mail = m; U.opdaterMig && U.opdaterMig(); toast('✓ Mail gemt'); }
    else if (type === 'levering') {
      const a = {navn: v('a-navn').trim(), vej: v('a-vej').trim(), postnr: v('a-postnr').trim(), by: v('a-by').trim()};
      const ok = [fejlVis('a-navn', a.navn.length < 2 ? 'Skriv dit fulde navn.' : ''), fejlVis('a-vej', a.vej.length < 3 ? 'Skriv vej og husnummer.' : ''), fejlVis('a-postnr', !/^\d{4}$/.test(a.postnr) ? 'Postnummeret skal være 4 cifre.' : ''), fejlVis('a-by', a.by.length < 2 ? 'Skriv din by.' : '')];
      if (ok.includes(false)) return f.querySelector('[aria-invalid="true"]').focus();
      L.saveSettings({adresse: a}); toast('✓ Adresse gemt');
    }
    else if (type === 'notif') { L.saveSettings({notif: {live: c('n-live'), paamind: c('n-paamind'), bud: c('n-bud'), nyheder: c('n-nyheder')}}); toast('✓ Dine valg er gemt'); }
    else if (type === 'paamind') { L.saveSettings({kanal: {push: c('pm-push'), mail: c('pm-mail')}, foer: +v('pm-foer')}); toast('✓ Dine valg er gemt'); }
    else if (type === 'kontakt') {
      const m = v('k-mail').trim(), t = v('k-tekst').trim();
      const ok = [fejlVis('k-mail', !mailOk(m) ? 'Skriv din mail, så vi kan svare dig.' : ''), fejlVis('k-tekst', t.length < 10 ? 'Skriv lidt mere, så vi kan hjælpe.' : '')];
      if (ok.includes(false)) return f.querySelector('[aria-invalid="true"]').focus();
      toast(KONTAKT ? `Formularen er ikke koblet på endnu. Skriv til ${KONTAKT}.` : 'Formularen er ikke koblet på endnu.');
    }
    else if (type === 'besked') { if (v('b-tekst').trim()) toast('Beskeder mellem brugere er ikke slået til endnu.'); }
    else if (type === 'soeg') { location.hash = 'soeg/' + encodeURIComponent(v('s-q').trim()); }
    else if (type === 'st-vare') {
      const navn = v('st-navn').trim(), pris = Number(v('st-pris').replace(/\D/g, '')), fe = $('#st-fejl');
      const fejl = navn.length < 2 ? 'Skriv hvad varen er.' : !pris ? 'Skriv en startpris i hele kroner.' : '';
      if (fejl) { fe.hidden = false; fe.textContent = fejl; (navn.length < 2 ? $('#st-navn') : $('#st-pris')).focus(); return; }
      const B = L.getShop(), s = B.shows[studie.show]; s.varer = s.varer || []; s.varer.push({navn, pris, billede: nyBil}); nyBil = ''; L.saveShop(B);
      const kørte = studie.t; vis(true); toast('✓ Varen er lagt i køen'); if (!kørte) setTimeout(() => { const i = $('#st-navn'); if (i) i.focus(); }, 0);
    }
  });
  document.addEventListener('change', async e => {
    const t = e.target;
    if (t.id === 's-sort') { sSort = t.value; const r = $('#s-res'); if (r) r.innerHTML = soegInd(($('#s-q') || {}).value || ''); }
    if (t.id === 'st-bil' && t.files[0]) { try { nyBil = await lilleBil(t.files[0], 600); const l = $('#st-nbil'); if (l) { l.style.backgroundImage = `url('${nyBil}')`; l.classList.add('har'); } } catch (err) { toast('Det er ikke et billede. Prøv en JPG eller PNG.'); } }
  });
  document.addEventListener('input', e => {
    if (e.target.id === 'hj-soeg') {
      const q = e.target.value.trim().toLowerCase(); let n = 0;
      document.querySelectorAll('#faq details').forEach(d => { const m = !q || d.textContent.toLowerCase().includes(q); d.hidden = !m; if (m) n++; if (q && m) d.open = true; });
      const i = $('#faq-ingen'); if (i) i.hidden = n > 0;
    }
  });
  document.addEventListener('click', async e => {
    if (e.target.closest('[data-byd],[data-byd-eget]')) return toast('Bud er ikke slået til endnu.');
    const t = e.target;
    if (t.closest('[data-kt-kort]')) return toast('Betaling er ikke slået til endnu.');
    if (t.closest('[data-kt-betal]')) return toast('Betaling er ikke slået til endnu.');
    if (t.closest('[data-kt-modtaget]')) return toast('Bekræftelse af levering er ikke slået til endnu.');
    if (t.closest('[data-kt-bank]')) return toast('Udbetaling til bankkonto er ikke slået til endnu.');
    if (t.closest('[data-kt-alle-ud]')) return toast('Log ud overalt kræver en rigtig konto. Det er ikke slået til endnu.');
    if (t.closest('[data-kt-slet-konto]')) { if (confirm('Vil du slette din konto? Det kan ikke fortrydes.')) toast('Sletning af konti er ikke slået til endnu. Skriv til os, så hjælper vi.'); return; }
    if (t.closest('[data-kt-igen]')) return offline();
    const til = t.closest('[data-kt-til]'); if (til) { e.preventDefault(); const s = document.getElementById(til.dataset.ktTil); if (s) s.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'}); return; }
    const fl = t.closest('[data-kt-filter]'); if (fl) { sFilter = fl.dataset.ktFilter; document.querySelectorAll('[data-kt-filter]').forEach(b => b.setAttribute('aria-pressed', String(b === fl))); const r = $('#s-res'); if (r) r.innerHTML = soegInd(($('#s-q') || {}).value || ''); return; }
    const kf = t.closest('[data-kt-kat-foelg]'); if (kf) { const k = kf.dataset.ktKatFoelg, a = L.getFollowedCategories(), i = a.indexOf(k); if (i > -1) a.splice(i, 1); else a.push(k); L.saveFollowedCategories(a); vis(true); toast(i > -1 ? 'Du følger ikke længere kategorien' : '✓ Du følger kategorien'); return; }
    if (t.closest('.mobil-soeg')) { location.hash = 'soeg'; return; }
    /* Studiet */
    if (t.closest('[data-st-live]')) return toast('Livestream er ikke slået til endnu. Du kan øve dig her i studiet.');
    if (t.closest('[data-st-kamera]')) {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return toast('Din browser kan ikke vise kameraet.');
      try { stopKamera(); studie.strøm = await navigator.mediaDevices.getUserMedia({video: {facingMode: 'user'}, audio: false}); const vd = $('#st-video'); if (vd) { vd.srcObject = studie.strøm; vd.classList.add('paa'); } const k = $('#st-kam'); if (k) k.hidden = true; }
      catch (err) { toast('Vi fik ikke lov til at bruge kameraet. Tjek din browsers indstillinger.'); }
      return;
    }
    const sk = t.closest('[data-st-sek]'); if (sk) { if (studie.t) return toast('Vent, til auktionen er slut.'); studie.sek = +sk.dataset.stSek; document.querySelectorAll('[data-st-sek]').forEach(b => b.setAttribute('aria-pressed', String(b === sk))); const u = $('#st-ur b'); if (u) u.textContent = studie.sek; return; }
    const sc = t.closest('[data-st-sidste]'); if (sc) { studie.sidste = sc.checked; vis(true); return; }
    if (t.closest('[data-st-start]')) return startUr();
    if (t.closest('[data-st-naeste]')) { if (studie.t) return toast('Vent, til auktionen er slut.'); studie.aktiv++; studie.slut = false; vis(true); return; }
    const vg = t.closest('[data-st-vaelg]'); if (vg) { if (studie.t) return toast('Vent, til auktionen er slut.'); studie.aktiv = +vg.dataset.stVaelg; studie.slut = false; vis(true); return; }
  });
  /* Søgefeltet i topbjælken fører til søgesiden */
  document.addEventListener('submit', e => { const f = e.target.closest('form.soeg'); if (!f) return; const q = (f.querySelector('input') || {}).value || ''; location.hash = 'soeg/' + encodeURIComponent(q.trim()); });

  const TITLER = {koeb: 'Mine køb', paamindelser: 'Påmindelser', beskeder: 'Beskeder', indstillinger: 'Indstillinger', beskyt: 'Tryg handel', hjaelp: 'Hjælp', regler: 'Regler', handel: 'Handelsbetingelser', privatliv: 'Privatliv', cookies: 'Cookies', soeg: 'Søg', studie: 'Studie', vare: 'Vare', profil: 'Rediger profil'};
  return {
    titel: r => TITLER[r] || (r.startsWith('kategori-') ? (KAT.find(k => k[0] === r.slice(9)) || [, 'Kategori'])[1] : r.startsWith('kanal-') ? (r === 'kanal-mig' ? 'Din kanal' : 'Kanal') : ''),
    efterVis: r => { document.body.classList.toggle('kt-uden-side', ['koeb', 'paamindelser', 'aktivitet', 'beskeder', 'indstillinger', 'profil', 'beskyt', 'hjaelp', 'regler', 'handel', 'privatliv', 'cookies', 'studie'].includes(r)); if (r !== 'studie') { stopKamera(); stopUr(); studie.show = null; } else { tegnUr(); const ol = $('.st-koe ol'), nu = ol && ol.querySelector('li.nu'); if (nu) ol.scrollTop = Math.max(0, nu.offsetTop - ol.offsetTop - 60); if (studie.strøm) { const vd = $('#st-video'); if (vd) { vd.srcObject = studie.strøm; vd.classList.add('paa'); } const k = $('#st-kam'); if (k) k.hidden = true; } } const mb = $('.rum-mbyd'), bk = $('.bud-knapper'); if (mb && bk && 'IntersectionObserver' in window) { const io = new IntersectionObserver(e => mb.classList.toggle('skjult', e[0].isIntersecting)); io.observe(bk); } offline(); }
  };
};
