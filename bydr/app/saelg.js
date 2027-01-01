/* Bydr: sælgerdelen. "Bliv sælger" (opret profil) og planlæg et show.
   Kun layout og flow. Alt gemmes i browseren (localStorage), indtil der er en rigtig backend.
   Intet opdigtet indhold: alt, der vises, er det, sælgeren selv har skrevet. */
window.BYDR_SAELG = function (U) {
  const {S, D, ik, esc, kr, KAT, katImg, katNavn} = U;
  const $ = s => document.querySelector(s);
  const LS = 'bydr-butik';
  const ny = () => ({trin: 0, kat: [], navn: (D.mig && D.mig.navn) || '', om: '', avatar: '', banner: '', firma: '', pakker: [], faerdig: false, varer: [], shows: [], id: false, bank: false});
  let B; try { B = Object.assign(ny(), JSON.parse(localStorage.getItem(LS) || '{}')); } catch (e) { B = ny(); }
  const frisk = () => { try { Object.assign(B, JSON.parse(localStorage.getItem(LS) || '{}')); } catch (e) {} };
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
  const tilbage = (href, tekst) => `<a class="tilbage-knap" href="${href}">${ik('venstre')}${tekst}</a>`;
  const velkomst = () => `${tilbage('#kanal-mig', 'Din kanal')}<div class="lobby">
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
    <div class="tre-knapper en">
      <a class="stort-valg" href="#saelg-show">${ik('kalender')}<b>Planlæg dit første show</b></a>
    </div>
    <a class="link-knap" href="#profil">Ret din profil</a></div>`;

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
    return `<div class="flow">${n < 4 ? tilbage(n === 1 ? '#saelg' : '#saelg-start/' + (n - 1), 'Tilbage') : ''}${[trin1, trin2, trin3, trin4][n - 1]()}</div>`;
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

  /* ---------- Sælg: opret profil første gang, derefter planlæg et show ---------- */
  const showkort = s => `<div class="sk-kort"><div class="sk-cover" ${s.cover ? `style="background-image:url(${s.cover})"` : ''}>${s.cover ? '' : katImg(s.kat)}<span class="sk-tid">${s.tid ? U.tid(s.tid) : 'Dato og tid'}</span></div>
    <div class="skort-info">${avatar('s')}<div><h3>${esc(s.titel || 'Titel på showet')}</h3><p>${esc(B.navn || 'Dit navn')}</p><p>${esc(katNavn(s.kat) || '')}</p></div></div></div>`;
  S.saelg = () => B.faerdig ? S['saelg-show']() : `<div class="flow">${velkomst()}</div>`;

  /* ---------- Planlæg et show ---------- */
  let SH = null;
  const nytShow = () => ({titel: '', dag: '', kl: '19:00', kat: B.kat[0] || '', cover: '', varer: []});
  const vareSek = () => { const V = SH.varer || [];
    return `<section class="vs" aria-labelledby="vs-h"><div class="vs-top"><h2 id="vs-h">Varer i showet</h2><span class="vs-tal">${V.length} ${V.length === 1 ? 'vare' : 'varer'}</span></div>
      <p class="vs-hj">Læg de ting ind, du vil sælge. De kommer på auktion i den rækkefølge, du lægger dem ind.</p>
      ${V.length ? `<ol class="vs-liste">${V.map((v, i) => `<li><span class="vs-nr">${i + 1}</span><span class="vs-bil"${v.billede ? ` style="background-image:url('${v.billede}')"` : ''}>${v.billede ? '' : ik('billede')}</span><span class="vs-navn">${esc(v.navn)}<small>Start ${kr(v.pris)}</small></span><button class="vs-x" type="button" data-vare-fjern="${i}" aria-label="Fjern ${esc(v.navn)}">${ik('skrald')}</button></li>`).join('')}</ol>` : ''}
      <div class="vs-ny">
        <label class="vs-nbil" for="v-billede"${SH._vb ? ` style="background-image:url('${SH._vb}')"` : ''}>${SH._vb ? '' : ik('kamera')}<span class="sr">Billede af varen</span><input id="v-billede" type="file" accept="image/*" class="sr"></label>
        <div class="felt"><label for="v-navn">Varens navn</label><input id="v-navn" maxlength="60" value="${esc(SH._vn || '')}" placeholder="Fx Nike Air Max 90, str. 42" aria-describedby="v-navn-f">${fejl('v-navn')}</div>
        <div class="felt vs-pris"><label for="v-pris">Startpris</label><div class="vs-kr"><input id="v-pris" inputmode="numeric" value="${esc(SH._vp || '')}" placeholder="50" aria-describedby="v-pris-f"><span>kr.</span></div>${fejl('v-pris')}</div>
        <button class="knap acc vs-tilf" type="button" data-vare-tilfoej>${ik('plus')}Tilføj vare</button>
      </div></section>`; };
  const tilfoejVare = () => {
    lesShow(); const navn = (SH._vn || '').trim(), pris = Number(String(SH._vp || '').replace(/\D/g, ''));
    let ok = true;
    if (navn.length < 2) { visFejl('v-navn', 'Skriv hvad varen er.'); ok = false; }
    if (!pris) { visFejl('v-pris', 'Skriv en startpris i hele kroner.'); ok = false; }
    if (!ok) return;
    SH.varer = SH.varer || []; SH.varer.push({navn, pris, billede: SH._vb || ''}); SH._vn = ''; SH._vp = ''; SH._vb = '';
    rerender(); setTimeout(() => { const f = $('#v-navn'); if (f) f.focus(); }, 0);
  };
  const showForm = ret => { const t = SH.dag ? SH.dag + 'T' + (SH.kl || '19:00') : ''; return `<div class="flow bred">${tilbage('#kanal-mig', 'Din kanal')}
    <h1 class="trin-h">${ret ? 'Ret dit show.' : 'Planlæg et show.'}</h1>
    <div class="med-preview"><form class="form" id="showform" novalidate>
      <div class="felt"><label for="s-titel">Titel</label><input id="s-titel" maxlength="60" value="${esc(SH.titel)}" placeholder="Fx Sneakers fra skabet" aria-describedby="s-titel-f">${fejl('s-titel')}</div>
      <div class="to"><div class="felt"><label for="s-dag">Dato</label><input id="s-dag" type="date" value="${esc(SH.dag)}" min="${new Date().toISOString().slice(0, 10)}" aria-describedby="s-dag-f">${fejl('s-dag')}</div>
        <div class="felt"><label for="s-kl">Klokken</label><input id="s-kl" type="time" value="${esc(SH.kl)}"></div></div>
      <div class="felt"><label for="s-kat">Kategori</label><select id="s-kat">${KAT.map(([k, n]) => `<option value="${k}"${k === SH.kat ? ' selected' : ''}>${n}</option>`).join('')}</select></div>
      <div class="felt"><span class="lbl">Coverbillede</span>${upload('s-cover', SH.cover ? 'Skift cover' : 'Vælg cover', 'Bredt billede, 16:9')}</div>
      ${vareSek()}
      <div class="knapper">${ret ? `<button class="knap acc stor" type="submit">${ik('tjek')}Gem ændringer</button><a class="knap stor" href="#kanal-mig" data-annuller-ret>Annuller</a>` : `<button class="knap acc stor" type="submit">${ik('kalender')}Planlæg show</button><a class="knap stor" href="#live">Annuller</a>`}</div>
    </form><div class="preview-kol"><p class="lbl">Sådan ser købere det på Hjem</p><div id="s-prev">${showkort(Object.assign({}, SH, {tid: t}))}</div></div></div></div>`; };
  S['saelg-show'] = () => { frisk(); if (!SH || SH.ret != null) SH = nytShow(); return showForm(false); };
  S['saelg-ret'] = i => { frisk(); const n = Number(i), s = B.shows[n];
    if (!s) return `<div class="flow">${tilbage('#kanal-mig', 'Din kanal')}<h1 class="trin-h">Showet findes ikke længere.</h1><p class="mut">Det er måske blevet slettet.</p></div>`;
    if (!SH || SH.ret !== n) { const [dag, kl] = (s.tid || '').split('T'); SH = {titel: s.titel || '', dag: dag || '', kl: (kl || '19:00').slice(0, 5), kat: s.kat || '', cover: s.cover || '', varer: s.varer || [], ret: n}; }
    return showForm(true); };

  S['saelg-delt'] = () => { frisk(); const s = B.shows[B.shows.length - 1]; if (!s) return S['saelg-show'](); const link = `https://${DOM}/${slug(B.navn)}`;
    return `${tilbage('#kanal-mig', 'Din kanal')}<div class="lobby faerdig"><img class="faerdig-img" src="app/img/trin-live.webp" alt="" width="300" height="240"><h1 class="stor-h">Dit show er planlagt. <span>Fortæl det til nogen.</span></h1>
    <p class="mut">${esc(s.titel)} · ${U.tid(s.tid)}</p>
    <div class="del-felt"><input id="del-link" readonly value="${link}" aria-label="Link til dit show"><button class="knap acc" type="button" data-kopier>${ik('del')}Kopiér link</button></div>
    <div class="knapper"><a class="knap stor" href="#kanal-mig">${ik('bruger')}Se din kanal</a><a class="knap kant stor" href="#saelg-show">${ik('kalender')}Planlæg et show mere</a></div></div>`; };

  S['saelg-nyt'] = S['saelg-show'];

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
    if (t.closest('[data-vare-tilfoej]')) { tilfoejVare(); return; }
    const vf = t.closest('[data-vare-fjern]'); if (vf) { lesShow(); SH.varer.splice(+vf.dataset.vareFjern, 1); rerender(); return; }
    const v = t.closest('[data-videre]'); if (v) { videre(+v.dataset.videre); return; }
    const fi = t.closest('[data-firma]');
    if (fi) { B.firma = fi.dataset.firma; document.querySelectorAll('[data-firma]').forEach(b => b.setAttribute('aria-checked', String(b === fi))); $('#firma-f').hidden = true; gem(); return; }
    const pa = t.closest('[data-pakke]');
    if (pa) { const id = pa.dataset.pakke, i = B.pakker.indexOf(id); if (i > -1) B.pakker.splice(i, 1); else B.pakker.push(id); pa.setAttribute('aria-pressed', String(i < 0)); $('#pakke-f').hidden = true; gem(); return; }
    if (t.closest('[data-kopier]')) { const i = $('#del-link'); i.select(); (navigator.clipboard ? navigator.clipboard.writeText(i.value) : Promise.reject()).then(() => toast('Link kopieret'), () => { document.execCommand && document.execCommand('copy'); toast('Link kopieret'); }); return; }
  });

  const lesShow = () => { if (!SH || !$('#showform')) return; SH.titel = felt('s-titel', SH.titel); SH.dag = felt('s-dag', SH.dag); SH.kl = felt('s-kl', SH.kl); SH.kat = felt('s-kat', SH.kat); SH._vn = felt('v-navn', SH._vn); SH._vp = felt('v-pris', SH._vp); };

  document.addEventListener('input', e => {
    const id = e.target.id;
    if (id === 'b-navn') {
      B.navn = e.target.value; const f = navnFejl(B.navn), fe = $('#b-navn-f');
      $('#b-slug').textContent = slug(B.navn) || 'dit-navn'; $('#b-ok').hidden = !!f;
      e.target.toggleAttribute('aria-invalid', !!f && B.navn.length > 2); if (fe) { fe.hidden = !(f && B.navn.length > 2); fe.querySelector('span').textContent = f; }
      opdaterPreview(); gemSnart();
    } else if (id === 'b-om') { B.om = e.target.value; e.target.nextElementSibling.textContent = (90 - B.om.length) + ' tegn tilbage'; opdaterPreview(); gemSnart(); }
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
      else if (id === 'v-billede') { lesShow(); SH._vb = await lilleBillede(filer[0], 600); rerender(); }
    } catch (err) { toast('Det er ikke et billede. Prøv en JPG eller PNG.'); }
  };
  ['dragover', 'dragleave', 'drop'].forEach(ev => document.addEventListener(ev, e => {
    const z = e.target.closest && e.target.closest('[data-drop]'); if (!z) return;
    e.preventDefault(); z.classList.toggle('over', ev === 'dragover');
    if (ev === 'drop' && e.dataTransfer.files.length) brugFiler(z.dataset.drop, [...e.dataTransfer.files]);
  }));

  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.closest && e.target.closest('.vs-ny input')) { e.preventDefault(); tilfoejVare(); } });
  document.addEventListener('submit', e => {
    const f = e.target;
    if (f.id === 'showform') {
      e.preventDefault(); lesShow(); let ok = true;
      if (SH.titel.trim().length < 3) { visFejl('s-titel', 'Skriv en titel på mindst 3 tegn.'); $('#s-titel').setAttribute('aria-invalid', 'true'); $('#s-titel').focus(); ok = false; }
      if (!SH.dag) { visFejl('s-dag', 'Vælg en dato.'); $('#s-dag').setAttribute('aria-invalid', 'true'); if (ok) $('#s-dag').focus(); ok = false; }
      if (!ok) return;
      frisk(); B.shows = B.shows || [];
      if (SH.ret != null && B.shows[SH.ret]) { B.shows[SH.ret] = Object.assign({}, B.shows[SH.ret], {titel: SH.titel, tid: SH.dag + 'T' + SH.kl, kat: SH.kat, cover: SH.cover, varer: SH.varer || []}); SH = null; gem(true); toast('✓ Showet er gemt'); location.hash = 'kanal-mig'; return; }
      B.shows.push({titel: SH.titel, tid: SH.dag + 'T' + SH.kl, kat: SH.kat, cover: SH.cover, varer: SH.varer || []}); SH = null; gem(true); location.hash = 'saelg-delt';
    }
  });

  return {efterVis: r => { if (r === 'saelg-start' && location.hash.endsWith('/4')) konfetti(); }};
};
