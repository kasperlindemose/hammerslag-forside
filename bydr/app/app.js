/* Bydr efter login. Twitch-opbygning med funktionerne fra den gamle side.
   Kun layout: ingen video, rigtige bud, login, betaling eller backend. */
(function () {
  const D = window.BYDR_APP || {};
  ['live', 'kommende', 'foelger', 'koeb', 'beskeder', 'paamindelser'].forEach(k => { D[k] = D[k] || []; });
  const mig = D.mig || {};
  const $ = s => document.querySelector(s);
  const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const kr = n => Number(n || 0).toLocaleString('da-DK') + ' kr.';

  /* Ikoner (Lucide, ISC-licens) */
  const P = {
    hjem: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    kompas: '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36z"/>',
    hjerte: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    soeg: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    klokke: '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
    bruger: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    luk: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    venstre: '<path d="m15 18-6-6 6-6"/>',
    hoejre: '<path d="m9 18 6-6-6-6"/>',
    ind: '<path d="M16 3h5v5"/><path d="M8 3H3v5"/><path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3"/><path d="m15 9 6-6"/>',
    klap: '<path d="M11 17l-5-5 5-5"/><path d="M18 17l-5-5 5-5"/>',
    video: '<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.47.47 0 0 0-.752-.4L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
    kalender: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    pose: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    post: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    skjold: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    hjaelp: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    tandhjul: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    ud: '<path d="m16 17 5-5-5-5"/><path d="M21 12H9"/><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>',
    regler: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    laas: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    ja: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    nej: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
    penge: '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
    del: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98"/><path d="m15.41 6.51-6.82 3.98"/>',
    pakke: '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"/>'
  };
  const ik = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;

  const KAT = [['samlerkort', 'Samlerkort', 'kort'], ['sneakers', 'Sneakers', 'sneaker'], ['toej', 'Tøj', 'jakke'], ['ure', 'Ure', 'ur'], ['skoenhed', 'Skønhed', 'skoenhed'], ['elektronik', 'Elektronik', 'elektronik'], ['bolig', 'Bolig', 'bolig'], ['legetoej', 'Legetøj', 'andet']];
  const kat = k => KAT.find(x => x[0] === k);
  const katNavn = k => (kat(k) || [k, k])[1];
  const katImg = (k, cls) => kat(k) ? `<img${cls ? ` class="${cls}"` : ''} src="app/img/kat-${kat(k)[2]}.webp" alt="" width="240" height="240" loading="lazy">` : '';
  const av = (navn, cls) => `<span class="av${cls ? ' ' + cls : ''}">${(navn || '').trim() ? esc(navn.trim()[0].toUpperCase()) : ik('bruger')}</span>`;
  const migNavn = mig.navn || 'Din kanal';
  const erMig = b => b === 'mig' || (mig.bruger && b === mig.bruger);
  const tid = s => { const d = new Date(s); if (isNaN(d)) return ''; return d.toLocaleDateString('da-DK', {weekday: 'short', day: 'numeric', month: 'short'}) + ' kl. ' + d.toLocaleTimeString('da-DK', {hour: '2-digit', minute: '2-digit'}); };
  const seere = n => Number(n || 0).toLocaleString('da-DK') + ' seere';
  const skift = (tekst, til, ikon, acc) => `<button class="knap${acc ? ' acc' : ''}" type="button" aria-pressed="false" data-skift="${til}"${acc ? ' data-acc="1"' : ''}>${ik(ikon)}<span>${tekst}</span></button>`;
  const tom = (billede, titel, tekst, knapper) => `<div class="tom">${billede}<h2>${titel}</h2><p>${tekst}</p>${knapper ? `<div class="knapper">${knapper}</div>` : ''}</div>`;
  const sek = (titel, indhold, ekstra) => `<section><div class="sek-top"><h2>${titel}</h2>${ekstra || ''}</div>${indhold}</section>`;

  /* ---------- Byggeklodser ---------- */
  const skort = s => `<a class="skort" href="#show-${esc(s.bruger)}">
    <div class="billede"${s.billede ? ` style="background-image:url('${esc(s.billede)}')"` : ''}><span class="maerke live">LIVE</span><span class="seere">${seere(s.seere)}</span></div>
    <div class="skort-info">${av(s.navn, 'm')}<div><h3>${esc(s.titel)}</h3><p>${esc(s.navn)}</p><p>${esc(katNavn(s.kategori))}</p></div></div></a>`;
  const kkort = s => `<div class="boks"><p class="link" style="font-size:13px;margin-bottom:4px">${tid(s.tid)}</p><h3>${esc(s.titel)}</h3>
    <a class="skort-info" href="#kanal-${esc(s.bruger)}" style="padding:0 0 12px">${av(s.navn)}<p style="align-self:center">${esc(s.navn)}</p></a>${skift('Påmind mig', 'Påmindet', 'klokke')}</div>`;
  const katGrid = () => `<div class="grid-kat">${KAT.map(([k, n]) => `<a class="katkort" href="#kategori-${k}"><div class="kat-flade">${katImg(k)}</div><h3>${n}</h3><p>${(D.live.filter(s => s.kategori === k).length || 'Ingen')} live</p></a>`).join('')}</div>`;


  /* Fremhævet felt øverst på Hjem, bygget som Twitch' karrusel */
  const karrusel = () => {
    const live = [...D.live].sort((a, b) => (b.seere || 0) - (a.seere || 0));
    const s = live[0];
    const midt = s
      ? `<a class="k-scene" href="#show-${esc(s.bruger)}"${s.billede ? ` style="background:url('${esc(s.billede)}') center/cover"` : ''}><span class="maerke live">LIVE</span><span class="seere">${seere(s.seere)}</span></a>
         <div class="k-info"><div class="skort-info" style="padding:0">${av(s.navn, 'm live')}<div><h3>${esc(s.navn)}</h3><p>${esc(katNavn(s.kategori))}</p></div></div><h2>${esc(s.titel)}</h2><div class="knapper"><a class="knap acc stor" href="#show-${esc(s.bruger)}">Se med</a></div></div>`
      : `<div class="k-scene"><img src="app/img/scene.webp" alt="Bydr-maskotten står klar på en scene med kamera og lys" width="1200" height="800"><span class="maerke off">SCENEN ER LEDIG</span></div>
         <div class="k-info"><h2>Ingen er live lige nu. <span>Men det kan du være.</span></h2><p>Tænd kameraet, vis dine ting frem, og lad buddene komme.</p><div class="knapper"><a class="knap acc stor" href="#saelg">${ik('video')}Gå live</a><a class="knap stor" href="#saelg-nyt">Planlæg et show</a></div></div>`;
    return `<section class="karrusel" aria-label="Fremhævet">
      <button class="ikon-knap k-pil" type="button" aria-label="Forrige">${ik('venstre')}</button>
      <div class="k-side" style="background-image:url(app/img/trin-varer.webp)" aria-hidden="true"></div>
      <div class="k-midt">${midt}</div>
      <div class="k-side" style="background-image:url(app/img/trin-byd.webp)" aria-hidden="true"></div>
      <button class="ikon-knap k-pil" type="button" aria-label="Næste">${ik('hoejre')}</button></section>`;
  };

  /* ---------- Sider ---------- */
  const S = {};

  /* Grå skeletkort: viser kun, hvor streams kommer til at stå. Ingen tekst, ingen tal. */
  const skelet = n => Array.from({length: n}, () => `<div class="skelet" aria-hidden="true"><i class="sk-bil"></i><div class="sk-info"><i class="sk-av"></i><div><i class="sk-l"></i><i class="sk-l k"></i></div></div></div>`).join('');
  let filt = ''; /* valgt kategorichip på Hjem */
  const liveGrid = () => {
    const live = [...D.live].filter(s => !filt || s.kategori === filt).sort((a, b) => (b.seere || 0) - (a.seere || 0));
    return live.length ? `<div class="grid-live">${live.slice(0, 12).map(skort).join('')}</div>${live.length > 12 ? '<div class="vis-flere"><a href="#gennemse/live">Vis flere</a></div>' : ''}`
      : `<p class="mut">Ingen er live i ${esc(katNavn(filt))} lige nu. <button class="link-knap" type="button" data-chip="">Vis alle</button></p>`;
  };
  const chips = () => {
    const k = KAT.filter(([id]) => D.live.some(s => s.kategori === id));
    return `<div class="chips" role="group" aria-label="Filtrér efter kategori">${[['', 'Alle']].concat(k).map(([id, n]) => `<button class="chip-k" type="button" data-chip="${id}" aria-pressed="${filt === id}">${n}</button>`).join('')}</div>`;
  };
  const KIG = `<div class="kig-m" aria-hidden="true"><img src="img/maskot-ojne.webp" alt="" width="800" height="483"><span class="p p1"></span><span class="p p2"></span></div>`;
  /* Få streams: de fylder firkanterne én efter én, og maskotten kigger op over den næste ledige plads */
  const faa = live => {
    const n = live.length, tomme = 3 - n, kigPaa = n ? 0 : 1; /* ingen live: maskotten i midten */
    const status = n ? `${n} er live lige nu. <a href="#saelg">Der er plads til flere</a>` : 'Ingen er live lige nu.';
    return `<section><div class="sek-top"><h2>Live nu <span class="status">· ${status}</span></h2></div>
      <div class="grid-live faa">${live.map(skort).join('')}${Array.from({length: tomme}, (_, i) => (i === kigPaa ? `<a class="skelet med-kig" href="#saelg">${KIG}<span class="sk-bil scene-cta"><b>Scenen er ledig</b><span>Hop op og vis dine ting frem.</span><span class="knap acc lille">Gå live</span></span>` : `<div class="skelet" aria-hidden="true"><i class="sk-bil"></i>`)+`<div class="sk-info" aria-hidden="true"><i class="sk-av"></i><div><i class="sk-l"></i><i class="sk-l k"></i></div></div>${i === kigPaa ? '</a>' : '</div>'}`).join('')}</div></section>`;
  };
  S.hjem = () => {
    const n = D.live.length;
    const live = [...D.live].sort((a, b) => (b.seere || 0) - (a.seere || 0));
    if (!n) return [karrusel(), sek('<a href="#gennemse">Kategorier</a>, vi tror, du vil kunne lide', katGrid()), faa([])].join('');
    const fulgt = D.live.filter(s => D.foelger.some(f => f.bruger === s.bruger));
    return [
      karrusel(),
      n < 3 ? faa(live) : sek('<a href="#gennemse/live">Live</a> nu', `${chips()}<div id="live-grid">${liveGrid()}</div>`),
      fulgt.length ? sek('Fra sælgere, du følger', `<div class="grid-live">${fulgt.slice(0, 4).map(skort).join('')}</div>`) : '',
      D.kommende.length ? sek('Kommende shows', `<div class="grid-live">${D.kommende.slice(0, 4).map(kkort).join('')}</div>`) : '',
      `<div class="kat-lille">${sek('<a href="#gennemse">Kategorier</a>', katGrid())}</div>`
    ].join('');
  };

  S.gennemse = fane => {
    fane = fane === 'live' ? 'live' : 'kat';
    return `<h1 class="stor-titel">Gennemse</h1>
      <div class="baand">${KAT.slice(0, 5).map(([k, n]) => `<a href="#kategori-${k}">${n}${katImg(k)}</a>`).join('')}</div>
      <nav class="faner" aria-label="Gennemse"><a href="#gennemse"${fane === 'kat' ? ' aria-current="page"' : ''}>Kategorier</a><a href="#gennemse/live"${fane === 'live' ? ' aria-current="page"' : ''}>Livekanaler</a></nav>
      <div class="filter"><input type="search" placeholder="Søg i kategorier" aria-label="Søg i kategorier"><label>Sortér efter <select><option>Anbefalet til dig</option><option>Flest seere</option><option>Nyeste</option></select></label></div>
      ${fane === 'kat' ? katGrid() : D.live.length ? `<div class="grid-live">${D.live.map(skort).join('')}</div>` : tom('<img src="app/img/trin-live.webp" alt="" width="96" height="96" style="border-radius:10px;object-fit:cover">', 'Ingen er live lige nu', 'Når nogen går live, står de her. Det kunne være dig.', `<a class="knap acc" href="#saelg">${ik('video')}Gå live</a>`)}`;
  };

  S.kategori = k => {
    const n = katNavn(k), live = D.live.filter(s => s.kategori === k), komm = D.kommende.filter(s => s.kategori === k);
    return `<div style="display:flex;gap:24px;align-items:center">${kat(k) ? `<div class="kat-flade" style="width:120px;flex:none">${katImg(k)}</div>` : ''}<div><h1 class="titel" style="font-size:32px">${esc(n)}</h1><p class="mut">${live.length ? live.length + ' live nu' : 'Ingen live lige nu'}</p><div class="knapper" style="margin-top:12px">${skift('Følg', 'Følger', 'hjerte', true)}</div></div></div>
      <nav class="faner"><a href="#kategori-${k}" aria-current="page">Livekanaler</a></nav>
      ${live.length ? `<div class="grid-live">${live.map(skort).join('')}</div>` : tom(katImg(k), `Ingen er live i ${esc(n)} lige nu`, 'Vær den første, eller kig forbi en anden kategori.', `<a class="knap acc" href="#saelg">${ik('video')}Gå live</a><a class="knap" href="#gennemse">Alle kategorier</a>`)}
      ${komm.length ? sek('Kommende shows', `<div class="grid-live">${komm.map(kkort).join('')}</div>`) : ''}`;
  };

  S.foelger = fane => {
    fane = ['oversigt', 'live', 'kanaler', 'kategorier'].includes(fane) ? fane : 'oversigt';
    const F = [['oversigt', 'Oversigt'], ['live', 'Live'], ['kanaler', 'Kanaler'], ['kategorier', 'Kategorier']];
    const liveF = D.live.filter(s => D.foelger.some(f => f.bruger === s.bruger));
    const ingen = tom('<img src="app/img/kat-andet.webp" alt="" width="96" height="96">', 'Du følger ingen endnu', 'Følg sælgere, så kan du se her, når de går live, og hvornår de er på næste gang.', '<a class="knap acc" href="#gennemse">Find nogen at følge</a>');
    let ind;
    if (fane === 'kategorier') ind = katGrid();
    else if (!D.foelger.length) ind = ingen;
    else if (fane === 'live') ind = liveF.length ? `<div class="grid-live">${liveF.map(skort).join('')}</div>` : tom(ik('video'), 'Ingen du følger er live', 'Vi giver besked, når de går live.');
    else if (fane === 'kanaler') ind = `<ul class="kliste" style="max-width:520px">${D.foelger.map(fRad).join('')}</ul>`;
    else ind = (liveF.length ? sek('Live', `<div class="grid-live">${liveF.map(skort).join('')}</div>`) : '') + sek('Kanaler', `<ul class="kliste" style="max-width:520px">${D.foelger.map(fRad).join('')}</ul>`);
    return `<h1 class="stor-titel">Følger</h1><nav class="faner" aria-label="Følger">${F.map(([k, n]) => `<a href="#foelger/${k}"${k === fane ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav>${ind}`;
  };

  /* Showrum: video, bud og chat. Offline: banner i stedet for tom afspiller */
  S.show = b => {
    const egen = erMig(b), s = D.live.find(x => x.bruger === b);
    const navn = s ? s.navn : egen ? migNavn : b;
    const avN = egen ? mig.navn : navn;
    const naeste = D.kommende.find(x => x.bruger === b);
    const ogsaa = D.live.filter(x => x.bruger !== b);
    const video = s
      ? `<div class="spiller"${s.billede ? ` style="background-image:url('${esc(s.billede)}')"` : ''}><span class="maerke live">LIVE</span></div>`
      : `<div class="spiller off"><div class="offline-kort"><span class="off-tag">OFFLINE</span><h1>${esc(navn)} er ikke live lige nu</h1><p>${naeste ? 'Næste show: ' + tid(naeste.tid) : egen ? 'Dine følgere får besked, når du går live.' : 'Følg med, så får du besked, når der er show.'}</p>
         <div class="knapper">${egen ? `<a class="knap acc" href="#saelg">${ik('video')}Gå live</a><a class="knap" href="#saelg-nyt">${ik('kalender')}Planlæg et show</a>` : skift('Følg', 'Følger', 'hjerte', true) + skift('Påmind mig', 'Påmindet', 'klokke')}</div></div></div>`;
    return `<div class="rum"><div>
        ${video}
        <div class="rum-info">${av(avN, 'l' + (s ? ' live' : ''))}<div class="navn"><h2>${esc(navn)}</h2><h3>${s ? esc(s.titel) : 'Offline'}</h3><p>${s ? esc(katNavn(s.kategori)) : ''}</p></div>
          <div class="knapper">${egen ? `<a class="knap kant" href="#kanal-${esc(b)}">Se kanal</a>` : skift('Følg', 'Følger', 'hjerte', true)}<button class="ikon-knap" type="button" aria-label="Del">${ik('del')}</button></div></div>
        <div class="rum-under">${ogsaa.length ? sek('Også live nu', `<div class="grid-live">${ogsaa.slice(0, 3).map(skort).join('')}</div>`) : `<div class="boks"><h3>Om ${esc(navn)}</h3><p class="mut">${esc(egen ? (mig.om || 'Fortæl, hvad du sælger, og hvornår du plejer at gå live.') : '')}</p></div>`}</div>
      </div>
      <aside class="panel" aria-label="Bud og chat"><div class="panel-top">Bud og chat</div>
        <div class="bud"><div class="bud-linje"><div><small>${s ? 'Nuværende bud' : 'Ingen vare under hammeren'}</small><b>${s ? kr(s.bud) : '–'}</b></div><span>${s ? '0:00' : ''}</span></div>
          <button class="knap acc stor fuld" type="button"${s ? '' : ' disabled style="opacity:.5;cursor:default"'}>Byd</button></div>
        <div class="chat">${s ? 'Chatten er stille. Sig hej.' : 'Chatten åbner, når showet starter.'}</div>
        <form class="chat-felt" onsubmit="return false"><input placeholder="Send en besked" aria-label="Send en besked"${s ? '' : ' disabled'}><button class="knap acc" type="submit"${s ? '' : ' disabled style="opacity:.5"'}>Chat</button></form>
      </aside></div>`;
  };

  /* Kanal (sælgerprofil), som en Twitch-kanal */
  S.kanal = (b, fane) => {
    const egen = erMig(b), navn = egen ? migNavn : b, avN = egen ? mig.navn : navn;
    const s = D.live.find(x => x.bruger === b), plan = D.kommende.filter(x => x.bruger === b);
    fane = ['hjem', 'om', 'tidsplan', 'butik', 'anmeldelser'].includes(fane) ? fane : 'hjem';
    const F = [['hjem', 'Hjem'], ['om', 'Om'], ['tidsplan', 'Streamingplan'], ['butik', 'Butik'], ['anmeldelser', 'Anmeldelser']];
    const om = egen ? (mig.om || 'Fortæl, hvad du sælger, og hvornår du plejer at gå live.') : '';
    const planListe = plan.length ? `<div class="grid-live">${plan.map(kkort).join('')}</div>` : tom('<img src="app/img/trin-live.webp" alt="" width="96" height="96" style="border-radius:10px;object-fit:cover">', 'Intet planlagt endnu', 'Kommende shows står her, så følgere kan få en påmindelse.', egen ? `<a class="knap acc" href="#saelg-nyt">${ik('kalender')}Planlæg et show</a>` : '');
    const ind = {
      hjem: (s ? sek('Live nu', `<div class="grid-live">${skort(s)}</div>`) : '') + sek('Streamingplan', planListe),
      om: `<div class="to-kol"><div class="boks"><h3>Om ${esc(navn)}</h3><p class="mut">${esc(om)}</p></div><div class="boks"><h3>Køb trygt</h3><p class="mut">Alle køb på Bydr er dækket af <a class="link" href="#beskyt">Tryg handel</a>.</p></div></div>`,
      tidsplan: planListe,
      butik: tom('<img src="app/img/kat-andet.webp" alt="" width="96" height="96">', 'Ingen varer endnu', 'Varer, der skal under hammeren, kan ses her før showet.', egen ? `<a class="knap acc" href="#saelg-varer">${ik('plus')}Tilføj en vare</a>` : ''),
      anmeldelser: tom(ik('chat'), 'Ingen anmeldelser endnu', 'Når nogen har købt og fået deres vare, kan de anmelde handlen her.')
    }[fane];
    return `<section class="kanal-hero" aria-label="Kanalbanner">
        <div class="offline-kort"><span class="off-tag">${s ? 'LIVE' : 'OFFLINE'}</span><h1>${s ? esc(s.titel) : egen && !mig.navn ? 'Det her er din kanal' : 'Hils på ' + esc(navn) + '!'}</h1><p>${esc(om) || 'Følg kanalen, så får du besked, når der er show.'}</p>
          ${egen ? `<a class="knap acc" href="#saelg">${ik('video')}Gå live</a>` : skift('Slå notifikationer til', 'Notifikationer er slået til', 'klokke')}</div>
        <div class="off-scene"><img src="app/img/scene.webp" alt="" width="1200" height="800"><div class="ny"><b>${plan.length ? esc(plan[0].titel) : 'Intet show planlagt'}</b>${plan.length ? tid(plan[0].tid) : 'Næste show står her, når det er planlagt.'}</div></div>
      </section>
      <div class="kanal-linje">${av(avN, 'l' + (s ? ' live' : ''))}<div class="navn"><h2>${esc(navn)}</h2><p>${s ? 'Live nu' : 'Offline'}</p></div>
        ${egen ? `<a class="knap kant" href="#profil">${ik('tandhjul')}Rediger kanal</a>` : skift('Følg', 'Følger', 'hjerte', true)}</div>
      <nav class="faner kanal-faner" aria-label="Kanal">${F.map(([k, n]) => `<a href="#kanal-${esc(b)}/${k}"${k === fane ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav>
      <div class="kanal-ind">${ind}</div>`;
  };

  /* Sælg: sælgerens oversigt (Gå live, planlæg, varer, penge) */
  const saelgMenu = a => `<nav class="sidemenu" aria-label="Sælg">${[['saelg', 'Oversigt'], ['saelg-nyt', 'Planlæg et show'], ['saelg-varer', 'Varer'], ['saelg-penge', 'Dine penge'], ['saelg-proeve', 'Generalprøve'], ['saelg-send', 'Forsendelse']].map(([h, n]) => `<a href="#${h}"${h === a ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav>`;
  const saelgSide = (a, titel, ind) => `<h1 class="titel">${titel}</h1><div class="side-layout">${saelgMenu(a)}<div>${ind}</div></div>`;
  S.saelg = () => saelgSide('saelg', 'Sælg på Bydr', `<div class="dash">
      <div class="boks"><img src="app/img/scene.webp" alt="" width="1200" height="800"><h3>Gå live nu</h3><p class="mut">Start et show med det samme, og sælg dine ting på auktion.</p><div class="knapper"><button class="knap acc" type="button">${ik('video')}Gå live</button></div></div>
      <div class="boks"><img src="app/img/trin-live.webp" alt="" width="600" height="480"><h3>Planlæg et show</h3><p class="mut">Vælg en aften, så kan købere få en påmindelse.</p><div class="knapper"><a class="knap" href="#saelg-nyt">${ik('kalender')}Planlæg</a></div></div>
      <div class="boks"><img src="app/img/trin-varer.webp" alt="" width="600" height="480"><h3>Læg varer klar</h3><p class="mut">Tilføj billede, startbud og en kort tekst til hver ting.</p><div class="knapper"><a class="knap" href="#saelg-varer">${ik('plus')}Tilføj en vare</a></div></div>
      <div class="boks"><img src="app/img/saelg.webp" alt="" width="700" height="700"><h3>Prøv det først</h3><p class="mut">Kør en generalprøve, hvor kun du kan se med.</p><div class="knapper"><a class="knap" href="#saelg-proeve">Start generalprøve</a></div></div>
      <div class="boks tal-boks"><h3>Dine penge</h3><b>${kr(0)}</b><p class="mut">Bydr tager ${D.gebyr} % af et salg. Resten udbetales til din konto.</p><div class="knapper"><a class="knap" href="#saelg-penge">${ik('penge')}Se udbetalinger</a></div></div>
      <div class="boks"><h3>Dine shows</h3><p class="mut">${D.kommende.filter(x => erMig(x.bruger)).length ? '' : 'Du har ingen planlagte shows.'}</p><div class="knapper"><a class="knap" href="#kanal-mig/tidsplan">Se streamingplan</a></div></div></div>`);
  S['saelg-nyt'] = () => saelgSide('saelg-nyt', 'Planlæg et show', `<form class="form" onsubmit="return false">
      <div class="felt"><label for="pl-t">Titel</label><input id="pl-t" placeholder="Fx Sneakers fra skabet"></div>
      <div class="to"><div class="felt"><label for="pl-d">Dag</label><input id="pl-d" type="date"></div><div class="felt"><label for="pl-k">Klokken</label><input id="pl-k" type="time" value="19:00"></div></div>
      <div class="felt"><label for="pl-kat">Kategori</label><select id="pl-kat">${KAT.map(([k, n]) => `<option value="${k}">${n}</option>`).join('')}</select></div>
      <div class="felt"><label for="pl-om">Kort tekst</label><textarea id="pl-om" rows="3" placeholder="Hvad kan folk byde på?"></textarea></div>
      <div class="felt"><span class="lbl">Forsidebillede</span><button class="knap kant stor" type="button">${ik('plus')}Vælg billede</button></div>
      <div class="knapper"><button class="knap acc stor" type="submit">Planlæg show</button><a class="knap stor" href="#saelg">Annuller</a></div></form>`);
  S['saelg-varer'] = () => saelgSide('saelg-varer', 'Varer', tom('<img src="app/img/trin-varer.webp" alt="" width="96" height="96" style="border-radius:10px;object-fit:cover">', 'Ingen varer endnu', 'Læg dine ting klar før showet: billede, startbud og et par ord om stand og størrelse.', `<button class="knap acc" type="button">${ik('plus')}Tilføj en vare</button>`));
  S['saelg-penge'] = () => saelgSide('saelg-penge', 'Dine penge', `<div class="dash"><div class="boks tal-boks"><h3>Klar til udbetaling</h3><b>${kr(0)}</b></div><div class="boks tal-boks"><h3>På vej</h3><b>${kr(0)}</b></div><div class="boks"><h3>Gebyr</h3><p class="mut">Bydr tager ${D.gebyr} % af et salg.</p></div></div>
      ${tom(ik('penge'), 'Ingen udbetalinger endnu', 'Når du har solgt noget, og køberen har fået det, kommer pengene her.', '<button class="knap" type="button">Tilføj bankkonto</button>')}`);
  S['saelg-proeve'] = () => saelgSide('saelg-proeve', 'Generalprøve', `<div class="to-kol"><div class="spiller off" style="border-radius:10px"><div class="offline-kort"><span class="off-tag">KUN DIG</span><h1>Er alt klar?</h1><p>En generalprøve er et show, hvor kun du kan se med. Tjek lys, lyd og dine varer.</p><div class="knapper"><button class="knap acc" type="button">${ik('video')}Start generalprøve</button></div></div></div>
      <div class="boks"><h3>Det kan hjælpe</h3><ul class="mut" style="margin:0;padding-left:18px;display:grid;gap:4px"><li>Stil telefonen fast, så den ikke ryster.</li><li>Sid med lyset foran dig, ikke bag dig.</li><li>Læg varerne klar i den rækkefølge, du vil sælge dem.</li></ul></div></div>`);
  S['saelg-send'] = () => saelgSide('saelg-send', 'Forsendelse', `<div class="tekst"><p>Køberen betaler ${D.fragt} kr. i fragt pr. sælger pr. dag, uanset hvor mange ting de vinder hos dig.</p>${tom(ik('pakke'), 'Intet at sende endnu', 'Når du har solgt noget, står pakkerne her med adresse og label.')}</div>`);

  /* Konto: køb, påmindelser, beskeder, profil */
  const kontoMenu = a => `<nav class="sidemenu" aria-label="Konto">${[['koeb', 'Mine køb'], ['paamindelser', 'Påmindelser'], ['beskeder', 'Beskeder'], ['profil', 'Profil og indstillinger']].map(([h, n]) => `<a href="#${h}"${h === a ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav>`;
  const kontoSide = (a, titel, ind) => `<h1 class="titel">${titel}</h1><div class="side-layout">${kontoMenu(a)}<div>${ind}</div></div>`;
  S.koeb = () => kontoSide('koeb', 'Mine køb', D.koeb.length
    ? `<div class="grid-live" style="grid-template-columns:1fr">${D.koeb.map(k => `<div class="boks" style="display:flex;justify-content:space-between;gap:12px"><div><h3>${esc(k.vare)}</h3><p class="mut">Fra ${esc(k.saelger)} · ${esc(k.dato)}</p></div><div style="text-align:right"><b>${kr(k.pris)}</b><p class="chip">${esc(k.status)}</p></div></div>`).join('')}</div>`
    : tom('<img src="app/img/kat-andet.webp" alt="" width="96" height="96">', 'Du har ikke købt noget endnu', 'Det, du vinder i et show, står her, også mens det er på vej til dig.', '<a class="knap acc" href="#gennemse">Find noget at byde på</a>'));
  S.paamindelser = () => kontoSide('paamindelser', 'Påmindelser', D.paamindelser.length
    ? `<div class="grid-live">${D.paamindelser.map(kkort).join('')}</div>`
    : tom(ik('klokke'), 'Ingen påmindelser', 'Tryk på "Påmind mig" ved et kommende show, så giver vi besked, lige før det starter.'));
  S.beskeder = () => kontoSide('beskeder', 'Beskeder', D.beskeder.length
    ? D.beskeder.map(m => `<div class="boks" style="display:flex;gap:12px">${av(m.fra, 'm')}<div><h3>${esc(m.fra)}</h3><p class="mut">${esc(m.tekst)}</p></div></div>`).join('')
    : tom(ik('post'), 'Ingen beskeder', 'Beskeder mellem dig og sælgere, du har købt af, lander her.'));
  S.profil = () => kontoSide('profil', 'Profil og indstillinger', `<form class="form" onsubmit="return false">
      <div class="boks" style="display:flex;align-items:center;gap:16px">${av(mig.navn, 'l')}<div><h3>Profilbillede</h3><p class="mut">Vises ved dine bud og på din kanal.</p></div><button class="knap" type="button" style="margin-left:auto">Skift</button></div>
      <div class="felt"><label for="p-navn">Navn</label><input id="p-navn" value="${esc(mig.navn)}" placeholder="Dit navn"></div>
      <div class="felt"><label for="p-bio">Om din kanal</label><textarea id="p-bio" rows="3" placeholder="Hvad sælger du, og hvornår går du live?">${esc(mig.om)}</textarea></div>
      <div class="felt"><label for="p-mail">Mail</label><input id="p-mail" type="email" value="${esc(mig.mail)}" placeholder="dig@eksempel.dk"><small>Vi sender en kode hertil, når du logger ind.</small></div>
      <div class="felt"><label for="p-adr">Adresse</label><input id="p-adr" placeholder="Vej, nummer, postnummer og by"><small>Bruges kun til at sende det, du vinder.</small></div>
      <div class="felt"><span class="lbl">Betalingskort</span><button class="knap kant stor" type="button">${ik('penge')}Tilføj kort</button></div>
      <div class="knapper"><button class="knap acc stor" type="submit">Gem</button><a class="knap stor" href="index.html">${ik('ud')}Log ud</a></div></form>`);

  /* Hjælp, tryg handel, regler og privatliv (tekster fra den gamle side) */
  const infoMenu = a => `<nav class="sidemenu" aria-label="Hjælp">${[['hjaelp', 'Hjælp'], ['beskyt', 'Tryg handel'], ['regler', 'Regler på Bydr'], ['privatliv', 'Dit privatliv']].map(([h, n]) => `<a href="#${h}"${h === a ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav>`;
  const infoSide = (a, titel, ind) => `<h1 class="titel">${titel}</h1><div class="side-layout">${infoMenu(a)}<div class="tekst">${ind}</div></div>`;
  const li = a => a.map(x => `<li>${x}</li>`).join('');
  S.hjaelp = () => infoSide('hjaelp', 'Hvad kan vi hjælpe med?', `
      <div class="dash" style="grid-template-columns:1fr 1fr"><a class="boks" href="#beskyt"><h3>Noget gik galt med et køb</h3><p class="mut">Varen kom ikke, er i stykker eller ligner ikke det, du så.</p></a><a class="boks" href="#saelg"><h3>Jeg vil sælge</h3><p class="mut">Sådan planlægger du et show og går live.</p></a><a class="boks" href="#profil"><h3>Min konto</h3><p class="mut">Navn, mail, adresse og betalingskort.</p></a><a class="boks" href="#regler"><h3>Regler</h3><p class="mut">Hvad må man sælge, og hvordan byder man?</p></a></div>
      <h2>Fandt du ikke svaret?</h2><p>${D.kontakt ? `Skriv til <a class="link" href="mailto:${esc(D.kontakt)}">${esc(D.kontakt)}</a>.` : 'Skriv til os på <span class="ph">[UDFYLD kontaktmail]</span>.'}</p>`);
  S.beskyt = () => infoSide('beskyt', 'Tryg handel', `
      <p>Når du køber på Bydr, holder vi på pengene, indtil du har fået din vare. Går noget galt, hjælper vi dig.</p>
      <div class="daekket"><div class="boks ja"><h3>${ik('ja')}Du er dækket, hvis</h3><ul class="mut" style="margin:0;padding-left:18px">${li(['varen aldrig kommer', 'den er gået i stykker på vejen', 'den ikke passer til det, sælgeren viste og sagde', 'den er en kopi', 'der mangler noget'])}</ul></div>
        <div class="boks nej"><h3>${ik('nej')}Du er ikke dækket, hvis</h3><ul class="mut" style="margin:0;padding-left:18px">${li(['du har betalt uden om Bydr', 'fejlen blev vist eller nævnt i showet', 'en privat sælger har sendt det rigtige, men du har skiftet mening'])}</ul></div></div>
      <h2>Hvis noget går galt</h2><p>Gå til <a class="link" href="#koeb">Mine køb</a>, vælg varen, og tryk på "Der er noget galt". Så kigger vi på det.</p>`);
  S.regler = () => infoSide('regler', 'Regler på Bydr', `
      <h2>Når du byder</h2><ul>${li(['Et bud er et løfte om at købe.', 'Når uret rammer nul, vinder det højeste bud.', 'Betal altid gennem Bydr, så er du dækket.'])}</ul>
      <h2>Når du sælger</h2><ul>${li(['Vis og fortæl ærligt om fejl og mangler.', 'Send varen inden for få dage efter showet.', 'Du må ikke byde på dine egne varer.'])}</ul>
      <p><span class="ph">[UDFYLD] De endelige regler skal godkendes af en jurist.</span></p>`);
  S.privatliv = () => infoSide('privatliv', 'Dit privatliv', `
      <p>Vi gemmer kun det, der skal til for at du kan byde, købe og sælge: dit navn, din mail, din adresse og dine handler.</p>
      <p><span class="ph">[UDFYLD] Privatlivspolitikken skal skrives færdig og godkendes af en jurist.</span></p>`);

  /* ---------- Sidebjælke, menu og log ind ---------- */
  const fRad = f => { const s = D.live.find(x => x.bruger === f.bruger); return `<li><a href="#${s ? 'show' : 'kanal'}-${esc(f.bruger)}" title="${esc(f.navn)}">${av(f.navn, s ? 'live' : '')}<span class="navn">${esc(f.navn)}<small>${s ? esc(katNavn(s.kategori)) : 'Offline'}</small></span>${s ? `<span class="tal"><i></i>${Number(s.seere || 0).toLocaleString('da-DK')}</span>` : ''}</a></li>`; };
  function sidebjaelke() {
    const fol = D.foelger, live = D.live.filter(s => !fol.some(f => f.bruger === s.bruger));
    /* Sidebjælken vises først, når man følger mindst én sælger */
    document.body.classList.toggle('uden-side', !fol.length);
    $('#side-ind').innerHTML = `<h3>Kanaler, du følger</h3>${fol.length ? `<ul class="kliste">${fol.map(fRad).join('')}</ul>` : '<p class="side-tom">Følg sælgere, så står de her.</p>'}
      ${live.length ? `<h3>Livekanaler</h3><ul class="kliste">${live.slice(0, 10).map(s => fRad(s)).join('')}</ul>` : ''}
      <h3>Kategorier</h3>${KAT.map(([k, n]) => `<a class="kat-link" href="#kategori-${k}" title="${n}">${katImg(k)}<span>${n}</span></a>`).join('')}`;
  }
  function menu() {
    $('#menu').innerHTML = `<div class="menu-hoved">${av(mig.navn, 'm')}<div><b>${esc(mig.navn || 'Din profil')}</b><small>${esc(mig.mail || '')}</small></div></div><hr>
      <a href="#kanal-mig">${ik('bruger')}Kanal</a><a href="#saelg">${ik('video')}Sælg</a><a href="#koeb">${ik('pose')}Mine køb</a><a href="#paamindelser">${ik('klokke')}Påmindelser</a><a href="#beskeder">${ik('post')}Beskeder</a><hr>
      <a href="#profil">${ik('tandhjul')}Indstillinger</a><a href="#beskyt">${ik('skjold')}Tryg handel</a><a href="#hjaelp">${ik('hjaelp')}Hjælp</a><hr>
      <a href="index.html">${ik('ud')}Log ud</a>`;
  }
  let loginTrin = 0;
  function login() {
    const T = [
      `<h2>Kom indenfor</h2><nav class="faner"><a href="#" aria-current="page" data-ltab>Log ind</a><a href="#" data-ltab>Tilmeld</a></nav><form class="form" data-lnext><div class="felt"><label for="l-mail">Mail</label><input id="l-mail" type="email" autocomplete="email" placeholder="dig@eksempel.dk"></div><button class="knap acc stor fuld" type="submit">Send kode</button></form><p class="smaat">Vi sender en kode på 6 tal. Ingen kodeord at huske.</p>`,
      `<h2>Skriv koden</h2><form class="form" data-lnext><div class="kode felt">${'<input inputmode="numeric" maxlength="1" aria-label="Tal">'.repeat(6)}</div><button class="knap acc stor fuld" type="submit">Fortsæt</button><button class="knap stor fuld" type="button" data-lback>Send en ny kode</button></form>`,
      `<h2>Hvad skal vi kalde dig?</h2><form class="form" data-lnext><div class="felt"><label for="l-navn">Navn</label><input id="l-navn" autocomplete="name" placeholder="Dit navn"><small>Vises ved dine bud og på din kanal.</small></div><button class="knap acc stor fuld" type="submit">Kom i gang</button></form>`
    ];
    $('#login-ind').innerHTML = `<div class="modal-logo"><i></i>Bydr</div>${T[loginTrin]}`;
  }
  const aabnLogin = () => { loginTrin = 0; login(); $('#login').classList.add('aaben'); setTimeout(() => { const i = $('#login input'); if (i) i.focus(); }, 30); };
  const lukLogin = () => $('#login').classList.remove('aaben');

  /* ---------- Ruter ---------- */
  function vis() {
    const h = decodeURIComponent(location.hash.slice(1)) || 'live';
    const [r, ekstra] = h.split('/');
    let side = '', html, fuld = false;
    if (r === 'live' || r === 'hjem' || r === '') { side = 'hjem'; html = S.hjem(); }
    else if (r === 'gennemse') { side = 'gennemse'; html = S.gennemse(ekstra); }
    else if (r === 'foelger') { side = 'foelger'; html = S.foelger(ekstra); }
    else if (r.startsWith('kategori-')) { side = 'gennemse'; html = S.kategori(r.slice(9)); }
    else if (r.startsWith('show-')) { html = S.show(r.slice(5)); fuld = true; }
    else if (r.startsWith('kanal-')) { side = erMig(r.slice(6)) ? 'profilside' : ''; html = S.kanal(r.slice(6), ekstra); fuld = true; }
    else if (r === 'aktivitet') { side = 'aktivitet'; html = S.paamindelser(); }
    else if (S[r]) { side = r.startsWith('saelg') ? 'saelg' : r; html = S[r](); }
    else if (r === 'login' || r === 'snart' || r === 'ud') { location.replace('kom-ind.html'); return; }
    else { side = 'hjem'; html = S.hjem(); }
    const fod = `<footer class="fod"><nav aria-label="Hjælp og regler"><a href="#hjaelp">Hjælp</a><a href="#beskyt">Tryg handel</a><a href="#regler">Regler</a><a href="#privatliv">Privatliv</a></nav><span>© ${new Date().getFullYear()} Bydr</span></footer>`;
    $('#v').innerHTML = (fuld ? html : `<div class="indhold">${html}</div>`) + fod;
    document.querySelectorAll('[data-side]').forEach(a => a.dataset.side === side ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    const navne = {hjem: 'Hjem', gennemse: 'Gennemse', foelger: 'Følger', saelg: 'Sælg', koeb: 'Mine køb', beskeder: 'Beskeder', paamindelser: 'Påmindelser', profil: 'Indstillinger', hjaelp: 'Hjælp', beskyt: 'Tryg handel', regler: 'Regler', privatliv: 'Privatliv'};
    document.title = (navne[side] ? navne[side] + ' · ' : '') + 'Bydr';
    $('#menu').classList.remove('aaben'); $('#av-knap').setAttribute('aria-expanded', 'false');
    window.scrollTo(0, 0);
  }

  /* ---------- Klik ---------- */
  /* Maskotten i Live nu kigger efter musen */
  document.addEventListener('pointermove', e => {
    const m = document.querySelector('.kig-m'); if (!m) return;
    const r = m.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), d = Math.hypot(dx, dy) || 1, k = Math.min(d / 160, 1) * 34;
    m.style.setProperty('--x', (dx / d * k) + '%'); m.style.setProperty('--y', (dy / d * k) + '%');
  });
  document.addEventListener('click', e => {
    const t = e.target;
    const c = t.closest('[data-chip]');
    if (c) { filt = c.dataset.chip; const g = $('#live-grid'); if (g) g.innerHTML = liveGrid(); document.querySelectorAll('.chip-k').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.chip === filt))); return; }
    const k = t.closest('[data-skift]');
    if (k) {
      const span = k.querySelector('span'), til = k.dataset.skift;
      k.dataset.skift = span.textContent; span.textContent = til;
      const paa = k.getAttribute('aria-pressed') !== 'true';
      k.setAttribute('aria-pressed', String(paa));
      if (k.dataset.acc) k.classList.toggle('acc', !paa);
      return;
    }
    if (t.closest('#av-knap')) { const m = $('#menu'), aab = !m.classList.contains('aaben'); m.classList.toggle('aaben', aab); $('#av-knap').setAttribute('aria-expanded', String(aab)); return; }
    if (!t.closest('#menu')) { $('#menu').classList.remove('aaben'); $('#av-knap').setAttribute('aria-expanded', 'false'); }
    if (t.closest('[data-login]')) { e.preventDefault(); location.href = 'kom-ind.html'; return; }
    if (t.closest('#login .luk') || t.id === 'login') { lukLogin(); return; }
    if (t.closest('[data-ltab]')) { e.preventDefault(); document.querySelectorAll('[data-ltab]').forEach(a => a.removeAttribute('aria-current')); t.closest('[data-ltab]').setAttribute('aria-current', 'page'); return; }
    if (t.closest('[data-lback]')) { loginTrin = 0; login(); }
  });
  document.addEventListener('submit', e => {
    if (!e.target.matches('[data-lnext]')) return;
    e.preventDefault();
    if (loginTrin < 2) { loginTrin++; login(); const i = $('#login input'); if (i) i.focus(); } else lukLogin();
  });
  document.addEventListener('input', e => { if (e.target.closest('.kode') && e.target.value && e.target.nextElementSibling) e.target.nextElementSibling.focus(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { lukLogin(); $('#menu').classList.remove('aaben'); } });

  /* Sidebjælken kan klappes sammen */
  const LS = 'bydr-side-lille';
  const saetLille = v => { document.body.classList.toggle('lille', v); const b = $('#klap'); b.style.transform = v ? 'rotate(180deg)' : ''; b.setAttribute('aria-label', v ? 'Fold sidebjælken ud' : 'Fold sidebjælken sammen'); b.setAttribute('aria-expanded', String(!v)); };
  $('#klap').addEventListener('click', () => { const v = !document.body.classList.contains('lille'); try { localStorage.setItem(LS, v ? '1' : ''); } catch (e) {} saetLille(v); });
  let start = false; try { start = localStorage.getItem(LS) === '1'; } catch (e) {}

  /* Ikoner i den faste ramme */
  document.querySelectorAll('[data-ik]').forEach(e => { e.insertAdjacentHTML('afterbegin', ik(e.dataset.ik)); e.removeAttribute('data-ik'); });
  $('#av-knap').innerHTML = av(mig.navn);
  const ul = D.beskeder.length; if (ul) $('#post-knap').insertAdjacentHTML('beforeend', `<span class="prik-tal">${ul}</span>`);

  sidebjaelke(); menu(); saetLille(start); vis();
  addEventListener('hashchange', vis);
})();
