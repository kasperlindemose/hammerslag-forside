/* Bydr: sælgerdelen. "Bliv sælger", Min profil, læg en vare op, planlæg et show, øvetilstand og sælgerprofilen.
   Kun layout og flow. Alt gemmes i browseren (localStorage), indtil der er en rigtig backend.
   Intet opdigtet indhold: alt, der vises, er det, sælgeren selv har skrevet. */
window.BYDR_SAELG = function (U) {
  const {S, D, ik, esc, kr, KAT, katImg, katNavn} = U;
  const $ = s => document.querySelector(s);
  const LS = 'bydr-butik';
  const ny = () => ({trin: 0, kat: [], navn: (D.mig && D.mig.navn) || '', om: '', avatar: '', banner: '', firma: '', pakker: [], faerdig: false, varer: [], shows: [], id: false, bank: false});
  let B; try { B = Object.assign(ny(), JSON.parse(localStorage.getItem(LS) || '{}')); } catch (e) { B = ny(); }
  let toastT;
  const gem = (stille) => {
    try { localStorage.setItem(LS, JSON.stringify(B)); } catch (e) { toast('Kunne ikke gemme. Billedet er måske for stort.'); return; }
    if (!stille) toast('Gemt');
  };
  const toast = t => {
    let el = $('#toast'); if (!el) { document.body.insertAdjacentHTML('beforeend', '<div id="toast" class="toast" role="status" aria-live="polite"></div>'); el = $('#toast'); }
    el.textContent = t; el.classList.add('vis'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('vis'), 1600);
  };
  const DOM = D.domaene || 'bydr.dk';
  const slug = n => (n || '').toLowerCase().replace(/æ/g, 'ae').replace(/ø/g, 'oe').replace(/å/g, 'aa').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  const RES = ['bydr', 'admin', 'hjaelp', 'support', 'butik', 'live', 'saelg', 'kundeservice'];
  const navnFejl = n => {
    n = (n || '').trim();
    if (!n) return 'Skriv et navn til din profil.';
    if (n.length < 3) return 'Navnet skal være mindst 3 tegn.';
    if (n.length > 24) return 'Navnet må højst være 24 tegn.';
    if (!/^[\wæøåÆØÅ .\-&']+$/.test(n)) return 'Brug kun bogstaver, tal, mellemrum og bindestreg.';
    if (RES.includes(slug(n))) return 'Det navn er reserveret. Prøv et andet.';
    return '';
  };
  const FIRMA = D.fragtfirmaer || [['postnord', 'PostNord'], ['gls', 'GLS'], ['dao', 'DAO']];
  const PAKKER = D.pakker || [['lille', 'Lille', 'Op til 1 kg, fx kort og smykker'], ['mellem', 'Mellem', 'Op til 5 kg, fx sko og tøj'], ['stor', 'Stor', 'Op til 10 kg, fx elektronik']];
  const pris = v => v == null || v === '' ? '<span class="ph">[UDFYLD] pris</span>' : kr(v);
  const ph = t => `<span class="ph">[UDFYLD] ${t}</span>`;
  const BILLEDE = {kategori: 'app/img/trin-varer.webp', vare: 'app/img/trin-varer.webp', show: 'app/img/trin-live.webp', ordre: 'img/kort-fragt.webp'};

  /* ---------- Fælles stykker ---------- */
  const trinBar = n => `<div class="trinbar" role="progressbar" aria-valuemin="1" aria-valuemax="4" aria-valuenow="${n}" aria-label="Trin ${n} af 4"><span style="width:${n * 25}%"></span></div><p class="trin-tal">Trin ${n} af 4</p>`;
  const avatar = (cls) => B.avatar ? `<img class="b-av ${cls || ''}" src="${B.avatar}" alt="">` : `<span class="b-av ${cls || ''}">${B.navn.trim() ? esc(B.navn.trim()[0].toUpperCase()) : ik('pose')}</span>`;
  const banner = () => B.banner ? `style="background-image:url(${B.banner})"` : '';
  const upload = (id, label, hint, flere) => `<label class="upload" for="${id}" data-drop="${id}">${ik('plus')}<b>${label}</b><small>${hint}</small><input id="${id}" type="file" accept="image/*"${flere ? ' multiple' : ''} class="sr"></label>`;
  const fejl = (id, t) => `<p class="fejl" id="${id}-f" ${t ? '' : 'hidden'}>${ik('nej')}<span>${esc(t || '')}</span></p>`;

  /* Billeder gøres mindre i browseren, før de gemmes */
  const lilleBillede = (fil, max) => new Promise((ok, nej) => {
    if (!fil || !/^image\//.test(fil.type)) return nej(new Error('type'));
    const r = new FileReader(); r.onerror = nej;
    r.onload = () => { const im = new Image(); im.onerror = nej; im.onload = () => {
      const k = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement('canvas');
      c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      ok(c.toDataURL('image/jpeg', .82));
    }; im.src = r.result; };
    r.readAsDataURL(fil);
  });

  /* ---------- Bliv sælger ---------- */
  const velkomst = () => `<div class="lobby">
    <p class="kicker">Sælg på Bydr</p>
    <h1 class="stor-h">Bliv sælger. <span>Det tager 3 minutter.</span></h1>
    <ul class="tjek3">
      <li>${ik('ja')}<span><b>Gratis at komme i gang.</b> Ingen ansøgning og ingen ventetid.</span></li>
      <li>${ik('ja')}<span><b>Du betaler kun, når du sælger.</b> Bydr tager ${D.gebyr} % af salget.</span></li>
      <li>${ik('ja')}<span><b>Du kan øve dig først.</b> I øvetilstand kan kun du se med.</span></li>
    </ul>
    <div class="knapper"><a class="knap acc stor xl" href="#saelg-start/1">Kom i gang</a></div>
    <p class="mut lille-t">MitID og bankkonto skal du først bruge, når du skal have penge udbetalt.</p>
  </div>`;

  const trin1 = () => `${trinBar(1)}<h1 class="trin-h">Hvad sælger du.</h1><p class="mut">Vælg 1 til 3 kategorier. Så finder de rigtige købere dig.</p>
    <div class="valg-grid" role="group" aria-label="Kategorier">${KAT.map(([k, n]) => `<button type="button" class="valgkort" data-kat="${k}" aria-pressed="${B.kat.includes(k)}">${katImg(k)}<span>${n}</span><i class="flueben">${ik('ja')}</i></button>`).join('')}</div>
    ${fejl('kat')}
    <div class="trin-knapper"><a class="knap stor" href="#saelg">${ik('venstre')}Tilbage</a><button class="knap acc stor" type="button" data-videre="1">Videre</button></div>`;

  const butikKort = () => `<div class="bk" aria-label="Forhåndsvisning af din profil">
    <div class="bk-banner" ${banner()}></div>
    <div class="bk-linje">${avatar('m')}<div><b id="bk-navn">${esc(B.navn.trim() || 'Dit navn')}</b><small id="bk-adr">${DOM}/${slug(B.navn) || 'dit-navn'}</small></div><span class="knap acc lille">${ik('hjerte')}Følg</span></div>
    <p class="bk-om" id="bk-om">${esc(B.om.trim() || 'Én linje om dig står her.')}</p>
    <div class="bk-kat">${B.kat.map(k => `<span>${katNavn(k)}</span>`).join('')}</div></div>`;

  const trin2 = () => { const f = B.navn ? navnFejl(B.navn) : ''; return `${trinBar(2)}<h1 class="trin-h">Din profil.</h1><p class="mut">Sådan ser købere dig. Du kan ændre det hele senere.</p>
    <div class="med-preview"><form class="form" data-trin="2" novalidate>
      <div class="felt"><label for="b-navn">Sælgernavn</label><input id="b-navn" maxlength="24" autocomplete="off" value="${esc(B.navn)}" placeholder="Fx Sofies Sneakers" aria-describedby="b-navn-h b-navn-f"${f ? ' aria-invalid="true"' : ''}>
        <small id="b-navn-h" class="adr">Din adresse: <b>${DOM}/<span id="b-slug">${slug(B.navn) || 'dit-navn'}</span></b> <span id="b-ok" class="ok"${B.navn && !f ? '' : ' hidden'}>${ik('ja')}Navnet kan bruges</span></small>${fejl('b-navn', f)}</div>
      <div class="to"><div class="felt"><span class="lbl">Profilbillede</span>${upload('b-avatar', B.avatar ? 'Skift billede' : 'Vælg billede', 'Kvadratisk virker bedst')}</div>
        <div class="felt"><span class="lbl">Bannerbillede</span>${upload('b-banner', B.banner ? 'Skift banner' : 'Vælg banner', 'Bredt billede, fx 1600 × 400')}</div></div>
      <div class="felt"><label for="b-om">Én linje om dig</label><input id="b-om" maxlength="90" value="${esc(B.om)}" placeholder="Fx Brugte sneakers i god stand. Live hver torsdag."><small>${90 - B.om.length} tegn tilbage</small></div>
    </form><div class="preview-kol"><p class="lbl">Forhåndsvisning</p><div id="bk">${butikKort()}</div></div></div>
    <div class="trin-knapper"><a class="knap stor" href="#saelg-start/1">${ik('venstre')}Tilbage</a><button class="knap acc stor" type="button" data-videre="2">Videre</button></div>`; };

  const trin3 = () => `${trinBar(3)}<h1 class="trin-h">Forsendelse.</h1><p class="mut">Hvordan sender du dine ting? Du kan ændre det senere.</p>
    <h2 class="lille-h">Fragtfirma</h2>
    <div class="valg-liste" role="radiogroup" aria-label="Fragtfirma">${FIRMA.map(([k, n]) => `<button type="button" class="valgrad" role="radio" data-firma="${k}" aria-checked="${B.firma === k}">${ik('pakke')}<b>${n}</b><i class="prik"></i></button>`).join('')}</div>
    ${fejl('firma')}
    <h2 class="lille-h">Pakkestørrelser, du sender</h2>
    <div class="valg-liste" role="group" aria-label="Pakkestørrelser">${PAKKER.map(([k, n, t, p]) => `<button type="button" class="valgrad" data-pakke="${k}" aria-pressed="${B.pakker.includes(k)}"><span><b>${n}</b><small>${t}</small></span><span class="pris">${pris(p)}</span><i class="flueben">${ik('ja')}</i></button>`).join('')}</div>
    ${fejl('pakke')}
    <p class="mut lille-t">Køberen betaler ${D.fragt} kr. i fragt pr. sælger pr. dag, uanset hvor mange ting de vinder hos dig.</p>
    <div class="trin-knapper"><a class="knap stor" href="#saelg-start/2">${ik('venstre')}Tilbage</a><button class="knap acc stor" type="button" data-videre="3">Videre</button></div>`;

  const trin4 = () => `<div class="lobby faerdig"><div class="konfetti" aria-hidden="true"></div>
    <img class="faerdig-img" src="img/maskot-hammer.webp" alt="" width="400" height="400">
    <h1 class="stor-h">Din profil er klar. <span>Nu mangler du bare et show.</span></h1>
    <p class="mut">${esc(B.navn)} ligger på ${DOM}/${slug(B.navn)}.</p>
    <div class="tre-knapper">
      <a class="stort-valg" href="#saelg-show">${ik('kalender')}<b>Planlæg dit første show</b></a>
      <a class="stort-valg" href="#saelg-vare">${ik('plus')}<b>Læg varer klar</b></a>
      <a class="stort-valg" href="#saelg-oev">${ik('video')}<b>Øv dig i øvetilstand</b></a>
    </div>
    <a class="link-knap" href="#saelg">Gå til Min profil</a></div>`;

  const konfetti = () => {
    const k = $('.konfetti'); if (!k || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const F = ['#d62f5a', '#f6b7c3', '#ffc9a8', '#14171a', '#ffe1e7'];
    k.innerHTML = Array.from({length: 46}, (_, i) => `<i style="left:${Math.random() * 100}%;background:${F[i % F.length]};animation-delay:${(Math.random() * .4).toFixed(2)}s;animation-duration:${(1.4 + Math.random()).toFixed(2)}s;transform:rotate(${Math.random() * 360}deg)"></i>`).join('');
  };

  S['saelg-start'] = n => {
    n = +n || 1;
    if (n === 2 && !B.kat.length) n = 1;
    if (n === 3 && navnFejl(B.navn)) n = B.kat.length ? 2 : 1;
    if (n === 4 && (!B.firma || !B.pakker.length)) n = 3;
    if (n < 4) { B.trin = n; gem(true); }
    return `<div class="flow">${[trin1, trin2, trin3, trin4][n - 1]()}</div>`;
  };
  const videre = n => {
    if (n === 1) { if (!B.kat.length) return visFejl('kat', 'Vælg mindst én kategori.'); }
    if (n === 2) { const f = navnFejl(B.navn); if (f) { visFejl('b-navn', f); const i = $('#b-navn'); i.setAttribute('aria-invalid', 'true'); i.focus(); return; } }
    if (n === 3) {
      if (!B.firma) return visFejl('firma', 'Vælg et fragtfirma.');
      if (!B.pakker.length) return visFejl('pakke', 'Vælg mindst én pakkestørrelse.');
      B.faerdig = true; gem(true);
    }
    location.hash = 'saelg-start/' + (n + 1);
  };
  const visFejl = (id, t) => { const e = $('#' + id + '-f'); if (!e) return; e.hidden = false; e.querySelector('span').textContent = t; };

  /* ---------- Min profil ---------- */
  const punkter = () => [
    ['Profil oprettet', true, '#saelg-start/2', 'Ret profil'],
    ['Første show planlagt', B.shows.length > 0, '#saelg-show', 'Planlæg dit første show'],
    ['Varer lagt klar', B.varer.length > 0, '#saelg-vare', 'Læg varer klar til showet'],
    ['Identitet bekræftet', B.id, '#saelg-papirer', 'Bekræft med MitID'],
    ['Bankkonto tilknyttet', B.bank, '#saelg-papirer', 'Tilknyt bankkonto']
  ];
  const varekort = v => `<div class="vk">${v.billeder && v.billeder[0] ? `<img src="${v.billeder[0]}" alt="">` : `<span class="vk-tom">${ik('pose')}</span>`}
    <div class="vk-info"><b>${esc(v.titel || 'Titel på varen')}</b><small>${esc(v.stand || 'Stand')} · ${esc(katNavn(v.kat) || 'Kategori')}</small>
    <span class="vk-pris">Startbud <b>${v.pris ? kr(v.pris) : '0 kr.'}</b></span>${v.auktion === 'sidste' ? `<span class="sidste">${ik('klokke')}Sidste chance</span>` : ''}</div></div>`;
  const showkort = s => `<div class="sk-kort"><div class="sk-cover" ${s.cover ? `style="background-image:url(${s.cover})"` : ''}>${s.cover ? '' : katImg(s.kat)}<span class="sk-tid">${s.tid ? U.tid(s.tid) : 'Dato og tid'}</span></div>
    <div class="skort-info">${avatar('s')}<div><h3>${esc(s.titel || 'Titel på showet')}</h3><p>${esc(B.navn || 'Dit navn')}</p><p>${esc(katNavn(s.kat) || '')}</p></div></div></div>`;
  const tomt = (img, h, p, knap, alt) => `<div class="tm"><img src="${img}" alt="${alt || ''}" width="200" height="200"><h2>${h}</h2><p>${p}</p>${knap ? `<div class="knapper">${knap}</div>` : ''}</div>`;

  S.saelg = fane => {
    if (!B.faerdig) return `<div class="flow">${velkomst()}</div>`;
    fane = ['shows', 'varer', 'ordrer', 'udbetalinger'].includes(fane) ? fane : 'shows';
    const P = punkter(), gjort = P.filter(p => p[1]).length, naeste = P.find(p => !p[1]);
    const F = [['shows', 'Shows'], ['varer', 'Varer til shows'], ['ordrer', 'Ordrer'], ['udbetalinger', 'Udbetalinger']];
    const ind = {
      shows: B.shows.length ? `<div class="grid-live">${B.shows.map(showkort).join('')}</div><div class="knapper"><a class="knap" href="#saelg-show">${ik('plus')}Planlæg et show</a></div>`
        : tomt('img/scene.webp', 'Scenen venter.', 'Vælg en aften, så kan købere få en påmindelse.', `<a class="knap acc stor" href="#saelg-show">${ik('kalender')}Planlæg et show</a>`, 'Maskotten står klar på en scene'),
      varer: B.varer.length ? `<div class="vare-grid">${B.varer.map(varekort).join('')}</div><div class="knapper"><a class="knap" href="#saelg-vare">${ik('plus')}Læg en vare op</a></div>`
        : tomt('img/trin/varer.webp', 'Ingen varer endnu.', 'Læg dine ting klar før showet, så går det hurtigt.', `<a class="knap acc stor" href="#saelg-vare">${ik('plus')}Læg din første vare op</a>`),
      ordrer: tomt('img/trin/send.webp', 'Ingen pakker at sende endnu.', 'Når nogen vinder noget i dit show, står ordren her med adresse og fragtlabel.', '', 'Maskotten trækker en vogn med pakker'),
      udbetalinger: (B.id && B.bank ? tomt('img/kort-saelg.webp', 'Ingen udbetalinger endnu.', 'Når du har solgt noget, kan du se her, hvornår pengene lander på din konto.', '')
        : `<div class="boks papir-kort">${ik('penge')}<div><h3>Sæt udbetaling op.</h3><p class="mut">MitID og bankkonto skal være på plads, før vi kan sende dig penge. Du kan planlægge shows uden.</p></div><a class="knap acc" href="#saelg-papirer">Sæt op</a></div>`) + gebyr()
    }[fane] || '';
    return `<div class="min-butik">
      <div class="mb-top">${avatar('l')}<div><p class="kicker">Min sælgerprofil</p><h1 class="titel">${esc(B.navn)}</h1><a class="link" href="#kanal-mig">${DOM}/${slug(B.navn)}</a></div>
        <div class="knapper"><a class="knap kant" href="#kanal-mig">Se din profil</a><a class="knap kant" href="#saelg-oev">${ik('video')}Øvetilstand</a></div></div>
      <section class="tjekliste" aria-label="Kom i gang">
        <div class="tl-top"><h2>${naeste ? 'Næste skridt.' : 'Alt er klar.'}</h2><span class="mut">${gjort} af ${P.length}</span></div>
        <div class="trinbar"><span style="width:${gjort / P.length * 100}%"></span></div>
        <ol>${P.map(([t, ok]) => `<li class="${ok ? 'ok' : ''}">${ik(ok ? 'ja' : 'cirkel')}<span>${t}</span></li>`).join('')}</ol>
        ${naeste ? `<a class="knap acc stor" href="${naeste[2]}">${naeste[3]}</a>` : `<a class="knap acc stor" href="#saelg-oev">${ik('video')}Øv dig, før du går live</a>`}
      </section>
      <nav class="faner" aria-label="Min profil">${F.map(([k, n]) => `<a href="#saelg/${k}"${k === fane ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav>
      <div class="mb-ind">${ind}</div>
    </div>`;
  };

  /* Gebyr med regneeksempel (som "Prisen, du ser, er den, du betaler.") */
  const gebyr = () => { const eks = D.eksempelpris || 200, g = Math.round(eks * D.gebyr) / 100; return `<section class="gebyr"><p class="kicker">Gebyr</p><h2>Du ser altid, hvad du får.</h2>
    <p class="mut">Bydr tager ${D.gebyr} % af salgsprisen. Det koster intet at oprette en profil, lægge varer klar eller gå live.</p>
    <div class="regne"><div><b>${kr(eks)}</b><small>en køber byder</small></div><i>−</i><div><b>${kr(g)}</b><small>gebyr til Bydr (${D.gebyr} %)</small></div><i>=</i><div class="du"><b>${kr(eks - g)}</b><small>du får udbetalt</small></div></div>
    <p class="mut lille-t">Betalingsgebyr: ${D.betalingsgebyr != null ? esc(D.betalingsgebyr) : ph('betalingsgebyr')}. Udbetaling: ${D.udbetaling ? esc(D.udbetaling) : ph('hvornår pengene udbetales')}.</p></section>`; };

  /* ---------- Papirer: MitID og bank ---------- */
  S['saelg-papirer'] = () => `<div class="flow smal"><a class="link" href="#saelg">${ik('venstre')}Min profil</a>
    <h1 class="trin-h">Papirer, før du får penge.</h1><p class="mut">Du kan oprette din profil og øve dig uden. Det her skal kun være på plads, før vi kan udbetale penge til dig.</p>
    <div class="papir ${B.id ? 'ok' : ''}">${ik('skjold')}<div><b>Bekræft din identitet</b><small>Med MitID. Det tager under et minut.</small></div>${B.id ? `<span class="ok">${ik('ja')}Bekræftet</span>` : `<button class="knap acc" type="button" data-papir="id">Bekræft med MitID</button>`}</div>
    <div class="papir ${B.bank ? 'ok' : ''}">${ik('penge')}<div><b>Tilknyt bankkonto</b><small>Reg.nr. og kontonummer. Pengene kommer her.</small></div>${B.bank ? `<span class="ok">${ik('ja')}Tilknyttet</span>` : `<button class="knap" type="button" data-papir="bank">Tilknyt bankkonto</button>`}</div>
    <form class="form bankform" id="bankform" hidden novalidate><div class="to"><div class="felt"><label for="reg">Reg.nr.</label><input id="reg" inputmode="numeric" maxlength="4" placeholder="1234" aria-describedby="reg-f">${fejl('reg')}</div>
      <div class="felt"><label for="konto">Kontonummer</label><input id="konto" inputmode="numeric" maxlength="10" placeholder="0012345678" aria-describedby="konto-f">${fejl('konto')}</div></div>
      <button class="knap acc stor" type="submit">Gem bankkonto</button></form>
    <p class="mut lille-t">MitID-tjek og bankoplysninger kræver en rigtig forbindelse. Indtil da gemmes intet ud over din browser.</p></div>`;

  /* ---------- Læg en vare op ---------- */
  let V = null;
  const nyVare = () => ({titel: '', kat: B.kat[0] || '', stand: '', type: 'auktion', pris: '', auktion: 'normal', billeder: []});
  S['saelg-vare'] = () => { V = V || nyVare(); return `<div class="flow bred"><a class="link" href="#saelg/varer">${ik('venstre')}Min profil</a>
    <h1 class="trin-h">Læg en vare op.</h1><p class="mut">Læg den klar til dit næste show.</p>
    <div class="med-preview"><form class="form" id="vareform" novalidate>
      <div class="felt"><span class="lbl">Billeder <small class="mut">(op til 8)</small></span>
        <div class="billed-raekke" id="v-bil">${V.billeder.map((b, i) => `<span class="bil"><img src="${b}" alt="Billede ${i + 1}"><button type="button" class="fjern" data-fjern="${i}" aria-label="Fjern billede ${i + 1}">${ik('luk')}</button></span>`).join('')}
        ${V.billeder.length < 8 ? upload('v-fil', 'Træk billeder hertil', 'eller klik for at vælge', true) : ''}</div>${fejl('v-fil')}</div>
      <div class="felt"><label for="v-titel">Titel</label><input id="v-titel" maxlength="60" value="${esc(V.titel)}" placeholder="Fx Nike Air Max 90, str. 42" aria-describedby="v-titel-f">${fejl('v-titel')}</div>
      <div class="to"><div class="felt"><label for="v-kat">Kategori</label><select id="v-kat">${KAT.map(([k, n]) => `<option value="${k}"${k === V.kat ? ' selected' : ''}>${n}</option>`).join('')}</select></div>
        <div class="felt"><label for="v-stand">Stand</label><select id="v-stand" aria-describedby="v-stand-f"><option value="">Vælg stand</option>${['Ny', 'Som ny', 'God', 'Brugt', 'Til reparation'].map(s => `<option${s === V.stand ? ' selected' : ''}>${s}</option>`).join('')}</select>${fejl('v-stand')}</div></div>
      <div class="felt"><label for="v-pris">Startbud i kr.</label><input id="v-pris" inputmode="numeric" value="${esc(V.pris)}" placeholder="Fx 1" aria-describedby="v-pris-f">${fejl('v-pris')}</div>
      <div class="felt"><span class="lbl">Auktionstype</span><div class="seg" role="radiogroup" aria-label="Auktionstype">
        <button type="button" role="radio" data-vauk="normal" aria-checked="${V.auktion === 'normal'}">Normal</button><button type="button" role="radio" data-vauk="sidste" aria-checked="${V.auktion === 'sidste'}">${ik('klokke')}Sidste chance</button></div>
        <small>${V.auktion === 'sidste' ? 'Uret starter forfra, hver gang nogen byder i de sidste sekunder.' : 'Hammeren falder, når uret når 0.'}</small></div>
      <p class="mut lille-t">Varen sælges på auktion i dit show. Den kan ikke købes uden for showet.</p>
      <div class="knapper"><button class="knap acc stor" type="submit">Læg varen op</button><a class="knap stor" href="#saelg/varer">Annuller</a></div>
    </form><div class="preview-kol"><p class="lbl">Sådan ser den ud i showet</p><div id="v-prev" class="vk-show">${varekort(V)}</div></div></div></div>`; };

  /* ---------- Planlæg et show ---------- */
  let SH = null;
  const nytShow = () => ({titel: '', dag: '', kl: '19:00', kat: B.kat[0] || '', cover: '', varer: []});
  S['saelg-show'] = () => { SH = SH || nytShow(); const t = SH.dag ? SH.dag + 'T' + (SH.kl || '19:00') : ''; return `<div class="flow bred"><a class="link" href="#saelg/shows">${ik('venstre')}Min profil</a>
    <h1 class="trin-h">Planlæg et show.</h1>
    <div class="med-preview"><form class="form" id="showform" novalidate>
      <div class="felt"><label for="s-titel">Titel</label><input id="s-titel" maxlength="60" value="${esc(SH.titel)}" placeholder="Fx Sneakers fra skabet" aria-describedby="s-titel-f">${fejl('s-titel')}</div>
      <div class="to"><div class="felt"><label for="s-dag">Dato</label><input id="s-dag" type="date" value="${esc(SH.dag)}" min="${new Date().toISOString().slice(0, 10)}" aria-describedby="s-dag-f">${fejl('s-dag')}</div>
        <div class="felt"><label for="s-kl">Klokken</label><input id="s-kl" type="time" value="${esc(SH.kl)}"></div></div>
      <div class="felt"><label for="s-kat">Kategori</label><select id="s-kat">${KAT.map(([k, n]) => `<option value="${k}"${k === SH.kat ? ' selected' : ''}>${n}</option>`).join('')}</select></div>
      <div class="felt"><span class="lbl">Coverbillede</span>${upload('s-cover', SH.cover ? 'Skift cover' : 'Vælg cover', 'Bredt billede, 16:9')}</div>
      <div class="felt"><span class="lbl">Varer i showet</span>${B.varer.length ? `<div class="vare-valg">${B.varer.map((v, i) => `<label class="vv"><input type="checkbox" data-svare="${i}"${SH.varer.includes(i) ? ' checked' : ''}><span>${esc(v.titel)}</span></label>`).join('')}</div>`
        : `<p class="mut">Du har ingen varer endnu. <a class="link" href="#saelg-vare">Læg en vare op</a>, eller vis dem frem i showet.</p>`}</div>
      <div class="knapper"><button class="knap acc stor" type="submit">${ik('kalender')}Planlæg show</button><a class="knap stor" href="#saelg/shows">Annuller</a></div>
    </form><div class="preview-kol"><p class="lbl">Sådan ser købere det på Hjem</p><div id="s-prev">${showkort(Object.assign({}, SH, {tid: t}))}</div></div></div></div>`; };

  S['saelg-delt'] = () => { const s = B.shows[B.shows.length - 1]; if (!s) return S.saelg(); const link = `https://${DOM}/${slug(B.navn)}`;
    return `<div class="lobby faerdig"><img class="faerdig-img" src="app/img/trin-live.webp" alt="" width="300" height="240"><h1 class="stor-h">Dit show er planlagt. <span>Fortæl det til nogen.</span></h1>
    <p class="mut">${esc(s.titel)} · ${U.tid(s.tid)}</p>
    <div class="del-felt"><input id="del-link" readonly value="${link}" aria-label="Link til dit show"><button class="knap acc" type="button" data-kopier>${ik('del')}Kopiér link</button></div>
    <div class="knapper"><a class="knap stor" href="#saelg/shows">Til Min profil</a><a class="knap kant stor" href="#saelg-oev">${ik('video')}Øv dig til showet</a></div></div>`; };

  /* ---------- Øvetilstand ---------- */
  S['saelg-oev'] = () => `<div class="oev"><div class="oev-bar">${ik('laas')}<b>Øvetilstand</b><span>Kun du kan se dette</span><a class="knap" href="#saelg">Afslut</a></div>
    <div class="oev-grid">
      <div class="oev-video"><div class="oev-tom">${ik('video')}<b>Her vises dit kamera</b><small>Når du går live, ser købere dig her.</small></div>
        <div class="oev-label l1"><span>1</span>Dit kamera</div></div>
      <aside class="oev-side">
        <div class="oev-bud"><div class="oev-label"><span>2</span>Budpanel</div><p class="mut">Nuværende bud</p><b class="oev-stor">0 kr.</b><div class="oev-ur">${ik('klokke')}<span>0:20</span></div>
          <div class="knapper"><button class="knap acc stor" type="button" data-oev="start">Start auktion</button><button class="knap stor" type="button" data-oev="sidste">Sidste chance</button></div><p class="mut lille-t" id="oev-hint">Tryk på en knap for at se, hvad den gør.</p></div>
        <div class="oev-koe"><div class="oev-label"><span>3</span>Varekø</div>${B.varer.length ? `<ol>${B.varer.map(v => `<li>${esc(v.titel)}</li>`).join('')}</ol>` : `<p class="mut">Dine varer står her i den rækkefølge, du sælger dem. <a class="link" href="#saelg-vare">Læg en vare op</a></p>`}</div>
        <div class="oev-chat"><div class="oev-label"><span>4</span>Chat</div><p class="mut">Købernes beskeder kommer her. I øvetilstand er der ingen købere.</p><div class="chat-felt"><input aria-label="Skriv en besked" placeholder="Skriv en besked"><button class="knap" type="button">Send</button></div></div>
      </aside></div></div>`;

  /* ---------- Sælgerprofilen (offentlig) ---------- */
  S.butik = fane => {
    if (!B.faerdig) return `<div class="flow">${velkomst()}</div>`;
    fane = fane || 'shows';
    const F = [['shows', 'Shows'], ['om', 'Om']];
    if (fane === 'butik') fane = 'shows';
    const ind = {
      shows: B.shows.length ? `<div class="grid-live">${B.shows.map(showkort).join('')}</div>` : tomt('app/img/trin-live.webp', 'Ingen shows planlagt.', `Følg ${esc(B.navn)}, så får du besked, når der er et show.`, ''),
      om: `<div class="tekst"><p>${esc(B.om || '')}</p><h3>Sælger</h3><div class="bk-kat">${B.kat.map(k => `<span>${katNavn(k)}</span>`).join('')}</div><h3>Sender med</h3><p>${esc((FIRMA.find(f => f[0] === B.firma) || [0, ''])[1])}</p></div>`
    }[fane];
    return `<section class="b-banner" ${banner()}></section>
      <div class="kanal-linje">${avatar('xl')}<div class="navn"><h2>${esc(B.navn)}</h2><p>${esc(B.om || DOM + '/' + slug(B.navn))}</p></div>${U.skift('Følg', 'Følger', 'hjerte', true)}</div>
      <nav class="faner kanal-faner" aria-label="Profil">${F.map(([k, n]) => `<a href="#kanal-mig/${k}"${k === fane ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav>
      <div class="kanal-ind">${ind}</div>`;
  };
  /* Din egen kanal er din sælgerprofil, når den er oprettet */
  const kanal = S.kanal;
  S.kanal = (b, fane) => (b === 'mig' && B.faerdig) ? `<div class="indhold">${S.butik(fane)}</div>` : kanal(b, fane);
  /* Gamle adresser fra før */
  ['saelg-nyt'].forEach(k => { S[k] = S['saelg-show']; });
  ['saelg-varer'].forEach(k => { S[k] = () => S.saelg('varer'); });
  ['saelg-proeve'].forEach(k => { S[k] = S['saelg-oev']; });
  ['saelg-penge', 'saelg-send'].forEach(k => { S[k] = () => S.saelg(); });

  /* ---------- Hændelser ---------- */
  const rerender = () => U.vis(true);
  const opdaterPreview = () => { const b = $('#bk'); if (b) b.innerHTML = butikKort(); };
  const felt = (id, v) => { const e = $('#' + id); return e ? e.value : v; };
  let gemT;
  const gemSnart = () => { clearTimeout(gemT); gemT = setTimeout(() => gem(), 600); };

  document.addEventListener('click', e => {
    const t = e.target;
    const k = t.closest('[data-kat]');
    if (k) {
      const id = k.dataset.kat, i = B.kat.indexOf(id);
      if (i > -1) B.kat.splice(i, 1); else if (B.kat.length < 3) B.kat.push(id); else { visFejl('kat', 'Du kan højst vælge 3. Fjern én først.'); return; }
      k.setAttribute('aria-pressed', String(B.kat.includes(id))); const f = $('#kat-f'); if (f) f.hidden = true; gem(); return;
    }
    const v = t.closest('[data-videre]'); if (v) { videre(+v.dataset.videre); return; }
    const fi = t.closest('[data-firma]');
    if (fi) { B.firma = fi.dataset.firma; document.querySelectorAll('[data-firma]').forEach(b => b.setAttribute('aria-checked', String(b === fi))); $('#firma-f').hidden = true; gem(); return; }
    const pa = t.closest('[data-pakke]');
    if (pa) { const id = pa.dataset.pakke, i = B.pakker.indexOf(id); if (i > -1) B.pakker.splice(i, 1); else B.pakker.push(id); pa.setAttribute('aria-pressed', String(i < 0)); $('#pakke-f').hidden = true; gem(); return; }
        const va = t.closest('[data-vauk]'); if (va) { lesVare(); V.auktion = va.dataset.vauk; rerender(); return; }
    const fj = t.closest('[data-fjern]'); if (fj) { lesVare(); V.billeder.splice(+fj.dataset.fjern, 1); rerender(); return; }
    const pp = t.closest('[data-papir]');
    if (pp) {
      if (pp.dataset.papir === 'bank') { $('#bankform').hidden = false; $('#reg').focus(); }
      else toast('MitID-tjek er ikke koblet på denne side.');
      return;
    }
    if (t.closest('[data-kopier]')) { const i = $('#del-link'); i.select(); (navigator.clipboard ? navigator.clipboard.writeText(i.value) : Promise.reject()).then(() => toast('Link kopieret'), () => { document.execCommand && document.execCommand('copy'); toast('Link kopieret'); }); return; }
    const oe = t.closest('[data-oev]');
    if (oe) { $('#oev-hint').textContent = oe.dataset.oev === 'start' ? 'Start auktion: uret går i gang, og købere kan byde. Når uret når 0, falder hammeren.' : 'Sidste chance: uret starter forfra, hver gang nogen byder i de sidste sekunder.'; return; }
  });

  const lesVare = () => { if (!V || !$('#vareform')) return; V.titel = felt('v-titel', V.titel); V.kat = felt('v-kat', V.kat); V.stand = felt('v-stand', V.stand); V.pris = felt('v-pris', V.pris).replace(/\D/g, ''); };
  const lesShow = () => { if (!SH || !$('#showform')) return; SH.titel = felt('s-titel', SH.titel); SH.dag = felt('s-dag', SH.dag); SH.kl = felt('s-kl', SH.kl); SH.kat = felt('s-kat', SH.kat); SH.varer = [...document.querySelectorAll('[data-svare]:checked')].map(c => +c.dataset.svare); };

  document.addEventListener('input', e => {
    const id = e.target.id;
    if (id === 'b-navn') {
      B.navn = e.target.value; const f = navnFejl(B.navn), fe = $('#b-navn-f');
      $('#b-slug').textContent = slug(B.navn) || 'dit-navn'; $('#b-ok').hidden = !!f;
      e.target.toggleAttribute('aria-invalid', !!f && B.navn.length > 2); if (fe) { fe.hidden = !(f && B.navn.length > 2); fe.querySelector('span').textContent = f; }
      opdaterPreview(); gemSnart();
    } else if (id === 'b-om') { B.om = e.target.value; e.target.nextElementSibling.textContent = (90 - B.om.length) + ' tegn tilbage'; opdaterPreview(); gemSnart(); }
    else if (e.target.closest('#vareform')) { lesVare(); const p = $('#v-prev'); if (p) p.innerHTML = varekort(V); const f = $('#' + id + '-f'); if (f) f.hidden = true; e.target.removeAttribute('aria-invalid'); }
    else if (e.target.closest('#showform')) { lesShow(); const p = $('#s-prev'); if (p) p.innerHTML = showkort(Object.assign({}, SH, {tid: SH.dag ? SH.dag + 'T' + SH.kl : ''})); const f = $('#' + id + '-f'); if (f) f.hidden = true; e.target.removeAttribute('aria-invalid'); }
  });
  document.addEventListener('change', async e => {
    const el = e.target; if (el.type !== 'file' || !el.files.length) return;
    await brugFiler(el.id, [...el.files]);
  });
  const brugFiler = async (id, filer) => {
    try {
      if (id === 'b-avatar') { B.avatar = await lilleBillede(filer[0], 320); gem(); rerender(); }
      else if (id === 'b-banner') { B.banner = await lilleBillede(filer[0], 1400); gem(); rerender(); }
      else if (id === 's-cover') { lesShow(); SH.cover = await lilleBillede(filer[0], 1000); rerender(); }
      else if (id === 'v-fil') { lesVare(); for (const f of filer.slice(0, 8 - V.billeder.length)) V.billeder.push(await lilleBillede(f, 900)); rerender(); }
    } catch (err) { toast('Det er ikke et billede. Prøv en JPG eller PNG.'); }
  };
  ['dragover', 'dragleave', 'drop'].forEach(ev => document.addEventListener(ev, e => {
    const z = e.target.closest && e.target.closest('[data-drop]'); if (!z) return;
    e.preventDefault(); z.classList.toggle('over', ev === 'dragover');
    if (ev === 'drop' && e.dataTransfer.files.length) brugFiler(z.dataset.drop, [...e.dataTransfer.files]);
  }));

  document.addEventListener('submit', e => {
    const f = e.target;
    if (f.id === 'vareform') {
      e.preventDefault(); lesVare(); let ok = true;
      const krav = (id, betingelse, t) => { if (betingelse) return; ok && $('#' + id).focus(); ok = false; visFejl(id, t); $('#' + id).setAttribute('aria-invalid', 'true'); };
      if (!V.billeder.length) { visFejl('v-fil', 'Tilføj mindst ét billede.'); ok = false; }
      krav('v-titel', V.titel.trim().length >= 3, 'Skriv en titel på mindst 3 tegn.');
      krav('v-stand', V.stand, 'Vælg varens stand.');
      krav('v-pris', +V.pris >= 1, 'Skriv et startbud på mindst 1 kr.');
      if (!ok) return;
      B.varer.push(V); V = null; gem(true); toast('Varen er lagt op'); location.hash = 'saelg/varer';
    } else if (f.id === 'showform') {
      e.preventDefault(); lesShow(); let ok = true;
      if (SH.titel.trim().length < 3) { visFejl('s-titel', 'Skriv en titel på mindst 3 tegn.'); $('#s-titel').setAttribute('aria-invalid', 'true'); $('#s-titel').focus(); ok = false; }
      if (!SH.dag) { visFejl('s-dag', 'Vælg en dato.'); $('#s-dag').setAttribute('aria-invalid', 'true'); if (ok) $('#s-dag').focus(); ok = false; }
      if (!ok) return;
      B.shows.push({titel: SH.titel, tid: SH.dag + 'T' + SH.kl, kat: SH.kat, cover: SH.cover, varer: SH.varer}); SH = null; gem(true); location.hash = 'saelg-delt';
    } else if (f.id === 'bankform') {
      e.preventDefault(); const r = $('#reg').value.replace(/\D/g, ''), k = $('#konto').value.replace(/\D/g, ''); let ok = true;
      if (r.length !== 4) { visFejl('reg', 'Reg.nr. er 4 tal.'); ok = false; }
      if (k.length < 6 || k.length > 10) { visFejl('konto', 'Kontonummeret er 6 til 10 tal.'); ok = false; }
      if (!ok) return;
      toast('Bankkontoen kan ikke gemmes på denne side. Den skal kobles til betaling.');
    }
  });

  return {efterVis: r => { if (r === 'saelg-start' && location.hash.endsWith('/4')) konfetti(); }};
};
