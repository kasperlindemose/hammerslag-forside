/* Bydr efter login. Kun layout: ingen video, bud, login eller betaling. */
(function () {
  const D = window.BYDR_APP || {mig: {}, live: [], kommende: [], foelger: []};
  const $ = s => document.querySelector(s);
  const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

  /* Ikoner (Lucide) */
  const P = {
    hjem: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    kompas: '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36z"/>',
    hjerte: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    soeg: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    klokke: '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
    bruger: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    luk: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m16 15-3-3 3-3"/>',
    aaben: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m14 9 3 3-3 3"/>',
    video: '<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.47.47 0 0 0-.752-.4L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
    kalender: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    pose: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    samlerkort: '<rect x="3" y="5" width="11" height="15" rx="2" transform="rotate(-10 8.5 12.5)"/><rect x="10" y="3" width="11" height="15" rx="2"/>',
    sneakers: '<path d="M2 16h20v2a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z"/><path d="M2 16V9l4-3 3 3c1.5 1.5 3 2 5 2h3a5 5 0 0 1 5 5"/><path d="m9 12 1.5-1.5"/><path d="m12 13 1.5-1.5"/>',
    vintage: '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',
    smykker: '<path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/>',
    legetoej: '<path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"/>',
    kunst: '<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/>'
  };
  const ik = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;

  const KAT = [['samlerkort', 'Samlerkort', 'kort'], ['sneakers', 'Sneakers', 'sneaker'], ['toej', 'Tøj', 'jakke'], ['ure', 'Ure', 'ur'], ['skoenhed', 'Skønhed', 'skoenhed'], ['elektronik', 'Elektronik', 'elektronik'], ['bolig', 'Bolig', 'bolig'], ['legetoej', 'Legetøj', 'andet']];
  const katBillede = k => (KAT.find(x => x[0] === k) || [])[2];
  const katNavn = k => (KAT.find(x => x[0] === k) || [k, k])[1];
  const forbogstav = n => (n || '').trim() ? esc(n.trim().charAt(0).toUpperCase()) : ik('bruger');
  const mig = D.mig || {};
  const migNavn = mig.navn || 'Din kanal';

  /* Tid */
  const tid = s => {
    const d = new Date(s); if (isNaN(d)) return '';
    return d.toLocaleDateString('da-DK', {weekday: 'short', day: 'numeric', month: 'short'}) + ' · ' + d.toLocaleTimeString('da-DK', {hour: '2-digit', minute: '2-digit'});
  };

  /* Byggeklodser */
  const skort = s => `<a class="skort" href="#show-${esc(s.bruger)}">
    <div class="billede"${s.billede ? ` style="background-image:url('${esc(s.billede)}')"` : ''}><span class="live-maerke">LIVE</span><span class="seere">${Number(s.seere || 0).toLocaleString('da-DK')} ser med</span></div>
    <div class="skort-info"><span class="avatar">${forbogstav(s.navn)}</span><div><h3>${esc(s.titel)}</h3><p>${esc(s.navn)}</p><span class="kat-chip">${esc(katNavn(s.kategori))}</span></div></div></a>`;

  const kkort = s => `<article class="kkort"><time datetime="${esc(s.tid)}">${tid(s.tid)}</time><h3>${esc(s.titel)}</h3>
    <a class="hvem" href="#kanal-${esc(s.bruger)}"><span class="avatar">${forbogstav(s.navn)}</span>${esc(s.navn)}</a>
    <button class="knap lys" type="button" aria-pressed="false" data-skift="Påmindet">${ik('klokke')}<span>Påmind mig</span></button></article>`;

  const katGrid = () => `<div class="grid-kat">${KAT.map(([k, n, b]) => `<a class="katkort" href="#kategori-${k}"><div class="kat-flade"><img src="app/img/kat-${b}.webp" alt="" width="240" height="240" loading="lazy"></div><h3>${n}</h3></a>`).join('')}</div>`;

  const sektion = (titel, indhold, link) => `<section><div class="sek-top"><h2>${titel}</h2>${link || ''}</div>${indhold}</section>`;

  const tomBanner = () => `<section class="banner" aria-labelledby="b-h">
    <div class="banner-tekst"><h1 id="b-h">Ingen er live lige nu. <span>Men det kan du være.</span></h1>
      <p>Tænd kameraet, vis dine ting frem, og lad buddene komme.</p>
      <div class="knapper"><a class="knap acc stor" href="#saelg">${ik('video')}Gå live</a><a class="knap stor" href="#gennemse">Gennemse</a></div></div>
    <div class="scene"><img src="app/img/scene.webp" alt="Bydr-maskotten står klar på en scene med kamera og lys" width="1200" height="800"><span class="scene-prik"><i></i>Scenen er ledig</span></div>
    <ol class="trin" aria-label="Sådan går du live">
      <li><img src="app/img/trin-live.webp" alt="" width="600" height="480" loading="lazy"><div><b>1. Tænd kameraet</b><span>Telefonen er nok.</span></div></li>
      <li><img src="app/img/trin-varer.webp" alt="" width="600" height="480" loading="lazy"><div><b>2. Vis dine ting</b><span>Én ad gangen, tæt på.</span></div></li>
      <li><img src="app/img/trin-byd.webp" alt="" width="600" height="480" loading="lazy"><div><b>3. Hammeren falder</b><span>Højeste bud vinder.</span></div></li>
    </ol></section>`;

  const fremhaev = s => `<section class="fremhaev" aria-label="Største live-show">
    <a class="billede" href="#show-${esc(s.bruger)}"${s.billede ? ` style="background-image:url('${esc(s.billede)}')"` : ''}><span class="live-maerke">LIVE</span><span class="seere">${Number(s.seere || 0).toLocaleString('da-DK')} ser med</span></a>
    <div class="fremhaev-info"><div class="show-info" style="padding:0"><span class="avatar mellem live">${forbogstav(s.navn)}</span><div class="navn"><h2 style="font-size:16px">${esc(s.navn)}</h2><p>${esc(katNavn(s.kategori))}</p></div></div>
      <h2>${esc(s.titel)}</h2><div class="knapper"><a class="knap acc stor" href="#show-${esc(s.bruger)}">Se med</a></div></div></section>`;

  /* Sider */
  const sider = {
    hjem() {
      const live = [...(D.live || [])].sort((a, b) => (b.seere || 0) - (a.seere || 0));
      return [
        live.length ? fremhaev(live[0]) : tomBanner(),
        live.length ? sektion('Live nu', `<div class="grid-live">${live.map(skort).join('')}</div>`, '<a href="#gennemse">Vis alle</a>') : '',
        (D.kommende || []).length ? sektion('Kommende shows', `<div class="raekke">${D.kommende.map(kkort).join('')}</div>`) : '',
        sektion('Kategorier', katGrid(), '<a href="#gennemse">Gennemse</a>')
      ].join('');
    },
    gennemse() {
      const live = D.live || [];
      return `<h1 class="titel">Gennemse</h1>` + [
        live.length ? sektion('Live nu', `<div class="grid-live">${live.map(skort).join('')}</div>`) : '',
        sektion('Kategorier', katGrid())
      ].join('');
    },
    foelger() {
      const f = D.foelger || [];
      if (!f.length) return `<h1 class="titel">Følger</h1>` + `<div class="tom">${ik('hjerte')}<h2>Du følger ingen endnu</h2><p>Følg sælgere, så kan du se her, når de går live, og hvornår de er på næste gang.</p><div class="knapper"><a class="knap acc" href="#gennemse">Find sælgere</a></div></div>` + sektion('Kategorier', katGrid());
      const live = f.filter(x => x.live), off = f.filter(x => !x.live);
      return `<h1 class="titel">Følger</h1>` + [
        live.length ? sektion('Live nu', `<div class="grid-live">${(D.live || []).filter(s => live.some(x => x.bruger === s.bruger)).map(skort).join('')}</div>`) : '',
        sektion('Alle du følger', `<ul class="f-liste">${off.concat(live).map(fRad).join('')}</ul>`)
      ].join('');
    },
    aktivitet() {
      return `<h1 class="titel">Aktivitet</h1><div class="tom">${ik('klokke')}<h2>Her er stille endnu</h2><p>Dine bud, sejre og påmindelser lander her.</p><div class="knapper"><a class="knap" href="#gennemse">Gennemse</a></div></div>`;
    },
    saelg() {
      return `<h1 class="titel">Sælg på Bydr</h1><div class="valg">
        <img class="saelg-bill" src="app/img/saelg.webp" alt="Bydr-maskotten viser en sneaker frem foran sin telefon" width="700" height="700"><div class="boks">${ik('video')}<h2>Gå live nu</h2><p>Start et show med det samme, og sælg dine ting på auktion.</p><div><button class="knap acc stor" type="button">Gå live</button></div></div>
        <div class="boks">${ik('kalender')}<h2>Planlæg et show</h2><p>Vælg dag og tid, så kan købere få en påmindelse.</p><div><button class="knap stor" type="button">Planlæg</button></div></div></div>`;
    },
    kategori(k) {
      const n = katNavn(k), live = (D.live || []).filter(s => s.kategori === k);
      return `<h1 class="titel">${esc(n)}</h1>` + (live.length
        ? `<div class="grid-live">${live.map(skort).join('')}</div>`
        : `<div class="tom">${katBillede(k) ? `<img class="tom-bill" src="app/img/kat-${katBillede(k)}.webp" alt="" width="240" height="240">` : ik('kompas')}<h2>Ingen er live i ${esc(n)} lige nu</h2><p>Vær den første, eller kig forbi en anden kategori.</p><div class="knapper"><a class="knap acc" href="#saelg">Gå live</a><a class="knap" href="#gennemse">Alle kategorier</a></div></div>`);
    },
    show(b) {
      const egen = b === 'mig' || b === mig.bruger;
      const s = (D.live || []).find(x => x.bruger === b);
      const navn = s ? s.navn : egen ? migNavn : b;
      const avN = forbogstav(egen ? mig.navn : navn);
      const naeste = (D.kommende || []).find(x => x.bruger === b);
      const forh = egen ? `<p class="forhaand">${ik('bruger')}Sådan ser andre din kanal</p>` : '';
      const offKnapper = egen ? `<a class="knap acc" href="#saelg">${ik('video')}Gå live</a><button class="knap" type="button">${ik('kalender')}Planlæg et show</button>` : `<button class="knap acc" type="button" aria-pressed="false" data-skift="Følger">${ik('hjerte')}<span>Følg</span></button><button class="knap" type="button" aria-pressed="false" data-skift="Påmindet">${ik('klokke')}<span>Påmind mig</span></button>`;
      if (s) return `<div>` + forh + `<div class="show"><div><div class="spiller"${s.billede ? ` style="background:url('${esc(s.billede)}') center/cover"` : ''}><span class="live-maerke">LIVE</span></div>
          <div class="show-info"><span class="avatar mellem live">${avN}</span><div class="navn"><h2>${esc(s.titel)}</h2><p>${esc(navn)} · ${esc(katNavn(s.kategori))}</p></div><button class="knap acc" type="button" aria-pressed="false" data-skift="Følger">${ik('hjerte')}<span>Følg</span></button></div></div>
        <div class="panel"><div class="boks"><h3>Nuværende bud</h3><div class="bud"><b>${Number(s.bud || 0).toLocaleString('da-DK')} kr.</b><span>0:00</span></div><button class="knap acc stor" type="button" style="width:100%">Byd</button></div>
          <div class="boks"><h3>Chat</h3><div class="chat">Chatten er stille. Sig hej.</div></div></div></div></div>`;
      return `<div>` + forh + `<div class="show"><div><div class="spiller off"><div class="offline"><span class="avatar stor">${avN}</span><h1>${esc(navn)} er ikke live lige nu</h1>
          <p>${naeste ? 'Næste show: ' + tid(naeste.tid) : egen ? 'Dine følgere får besked, når du går live.' : 'Følg med, så får du besked, når der er show.'}</p>
          <div class="knapper">${offKnapper}</div></div></div>
        <div class="show-info"><span class="avatar mellem">${avN}</span><div class="navn"><h2>${esc(navn)}</h2><p>Offline</p></div><a class="knap lys" href="#kanal-${esc(b)}">Se kanal</a></div></div>
        <div class="panel"><div class="boks"><h3>Næste show</h3>${naeste ? `<p><b style="color:var(--tekst)">${esc(naeste.titel)}</b><br>${tid(naeste.tid)}</p>` : '<p>Intet show planlagt endnu.</p>'}</div>
          <div class="boks"><h3>Om</h3><p>${esc(egen ? (mig.om || 'Fortæl, hvad du sælger, og hvornår du plejer at gå live.') : '')}</p></div></div></div></div>`;
    },
    kanal(b, fane) {
      const egen = b === 'mig' || b === mig.bruger;
      const navn = egen ? migNavn : b;
      const avN = forbogstav(egen ? mig.navn : navn);
      const s = (D.live || []).find(x => x.bruger === b);
      const plan = (D.kommende || []).filter(x => x.bruger === b);
      fane = ['hjem', 'tidsplan', 'butik', 'om'].includes(fane) ? fane : 'hjem';
      const F = [['hjem', 'Hjem'], ['tidsplan', 'Tidsplan'], ['butik', 'Butik'], ['om', 'Om']];
      const om = egen ? (mig.om || 'Fortæl, hvad du sælger, og hvornår du plejer at gå live.') : '';
      const planListe = plan.length ? `<div class="raekke">${plan.map(kkort).join('')}</div>` : `<div class="tom">${ik('kalender')}<h2>Intet planlagt endnu</h2><p>Kommende shows står her, så følgere kan få en påmindelse.</p>${egen ? '<div class="knapper"><button class="knap acc" type="button">Planlæg et show</button></div>' : ''}</div>`;
      const indhold = {
        hjem: `<div class="to-kol"><div>${s ? skort(s) : `<div class="spiller off"><div class="offline"><h1>${esc(navn)} er ikke live lige nu</h1><p>${plan.length ? 'Næste show: ' + tid(plan[0].tid) : 'Intet show planlagt endnu.'}</p><div class="knapper">${egen ? `<a class="knap acc" href="#saelg">${ik('video')}Gå live</a>` : `<button class="knap" type="button" aria-pressed="false" data-skift="Påmindet">${ik('klokke')}<span>Påmind mig</span></button>`}</div></div></div>`}</div>
          <div class="panel"><div class="boks"><h3>Om</h3><p>${esc(om)}</p></div><div class="boks"><h3>Næste show</h3><p>${plan.length ? esc(plan[0].titel) + '<br>' + tid(plan[0].tid) : 'Intet planlagt endnu.'}</p></div></div></div>`,
        tidsplan: planListe,
        butik: `<div class="tom">${ik('pose')}<h2>Ingen varer endnu</h2><p>Varer, der skal under hammeren, kan ses her før showet.</p>${egen ? '<div class="knapper"><button class="knap acc" type="button">Tilføj vare</button></div>' : ''}</div>`,
        om: `<div class="boks" style="max-width:720px"><h3>Om ${esc(navn)}</h3><p>${esc(om)}</p></div>`
      }[fane];
      return `<div>` + (egen ? `<p class="forhaand">${ik('bruger')}Sådan ser andre din kanal</p>` : '') + `<div class="kanal-banner"></div>
        <div class="kanal-hoved"><span class="avatar stor${s ? ' live' : ''}">${avN}</span><div class="navn"><h1>${esc(navn)}</h1><p>${s ? 'Live nu' : 'Offline'}</p></div>
        ${egen ? '<a class="knap acc" href="#saelg">' + ik('video') + 'Gå live</a>' : `<button class="knap acc" type="button" aria-pressed="false" data-skift="Følger">${ik('hjerte')}<span>Følg</span></button>`}</div>
        <nav class="faner" aria-label="Kanal">${F.map(([k, n]) => `<a href="#kanal-${esc(b)}/${k}"${k === fane ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav>${indhold}</div>`;
    }
  };

  const fRad = f => `<li><a href="#${f.live ? 'show' : 'kanal'}-${esc(f.bruger)}" title="${esc(f.navn)}"><span class="avatar${f.live ? ' live' : ''}">${forbogstav(f.navn)}</span><span class="f-navn">${esc(f.navn)}<small>${f.live ? esc(katNavn(f.kategori)) : 'Offline'}</small></span>${f.live ? '<span class="f-prik" aria-label="Live"></span>' : ''}</a></li>`;

  /* Ramme */
  function ramme() {
    const f = D.foelger || [];
    $('#foelger').innerHTML = f.length ? `<ul class="f-liste">${[...f].sort((a, b) => b.live - a.live).map(fRad).join('')}</ul>` : '<p class="side-tom">Følg sælgere, så står de her.</p>';
    document.querySelectorAll('[data-ik]').forEach(e => { e.insertAdjacentHTML('afterbegin', ik(e.dataset.ik)); e.removeAttribute('data-ik'); });
    document.querySelectorAll('.avatar.mig').forEach(e => { e.innerHTML = mig.navn ? forbogstav(mig.navn) : ik('bruger'); });
  }

  /* Ruter */
  function vis() {
    const h = decodeURIComponent(location.hash.slice(1));
    let side = 'hjem', html;
    if (h.startsWith('kategori-')) { side = 'gennemse'; html = sider.kategori(h.slice(9)); }
    else if (h.startsWith('show-')) { side = ''; html = sider.show(h.slice(5)); }
    else if (h.startsWith('kanal-')) { const [b, fa] = h.slice(6).split('/'); side = b === 'mig' ? 'profil' : ''; html = sider.kanal(b, fa); }
    else if (['gennemse', 'foelger', 'aktivitet', 'saelg'].includes(h)) { side = h; html = sider[h](); }
    else html = sider.hjem();
    $('#v').innerHTML = `<div class="indhold">${html}</div>`;
    document.querySelectorAll('[data-side]').forEach(a => a.dataset.side === side ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    const t = {hjem: 'Hjem', gennemse: 'Gennemse', foelger: 'Følger', aktivitet: 'Aktivitet', saelg: 'Sælg', profil: 'Din kanal'}[side];
    document.title = (t ? t + ' · ' : '') + 'Bydr';
    window.scrollTo(0, 0);
  }

  /* Følg og påmind skifter udseende (ingen funktion endnu) */
  document.addEventListener('click', e => {
    const k = e.target.closest('[data-skift]'); if (!k) return;
    const span = k.querySelector('span'), til = k.dataset.skift;
    k.dataset.skift = span.textContent; span.textContent = til;
    k.setAttribute('aria-pressed', k.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
    if (k.dataset.acc == null) k.dataset.acc = k.classList.contains('acc') ? '1' : '';
    k.classList.toggle('acc', k.dataset.acc === '1' && k.getAttribute('aria-pressed') !== 'true');
  });

  /* Sidebjælke kan klappes sammen */
  const LS = 'bydr-side-lille';
  const saetLille = v => { document.body.classList.toggle('lille', v); const k = $('#klap'); k.innerHTML = ik(v ? 'aaben' : 'luk'); k.setAttribute('aria-label', v ? 'Fold sidebjælken ud' : 'Fold sidebjælken sammen'); k.setAttribute('aria-expanded', String(!v)); };
  $('#klap').addEventListener('click', () => { const v = !document.body.classList.contains('lille'); try { localStorage.setItem(LS, v ? '1' : ''); } catch (e) {} saetLille(v); });
  let start = false; try { start = localStorage.getItem(LS) === '1'; } catch (e) {}

  ramme(); saetLille(start); vis();
  addEventListener('hashchange', vis);
})();
