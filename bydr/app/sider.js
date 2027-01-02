/* Bydr: Rediger profil (profilside med visningsnavn, brugernavn, bio og billeder) 
   Kun layout. Intet falsk indhold: lister er tomme, indtil data.js (eller en rigtig backend) fylder dem.
*/
window.BYDR_SIDER = function (U) {
  const {S, D, ik, esc, av, mig, tid, katNavn} = U;
  const $ = s => document.querySelector(s);
  const hent = k => { try { return JSON.parse(localStorage.getItem(k) || '{}'); } catch (e) { return {}; } };
  const gem = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const butik = () => hent('bydr-butik');
  const toast = t => { const e = document.getElementById('toast') || document.body.appendChild(Object.assign(document.createElement('div'), {id: 'toast', className: 'toast', role: 'status'})); e.textContent = t; e.classList.add('vis'); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove('vis'), 1800); };

  /* ---------- Rediger profil ---------- */
  const DOMAENE = (U.D && U.D.domaene) || 'bydr.dk';
  const BN_MIN = 3, BN_MAX = 20;           /* [UDFYLD] regler for brugernavn: bekræft 3-20 tegn, a-z, 0-9, . og _ */
  const BN_DAGE = null;                    /* [UDFYLD] hvor mange dage der skal gå mellem to skift af brugernavn */
  const BIO_MAX = 300;
  const initialer = n => (n || '').trim().split(/\s+/).filter(Boolean).slice(0, 2).map(o => o[0].toUpperCase()).join('') || '?';
  const avatarH = (src, navn, cls) => src ? `<img class="rp-av ${cls}" src="${src}" alt="Dit profilbillede">` : `<span class="rp-av rp-ini ${cls}" aria-hidden="true">${esc(initialer(navn))}</span>`;
  const bannerStil = src => src ? ` style="background-image:url('${src}')"` : '';

  /* Tjek af brugernavn. Nu kun formatet; senere kobles det til backend, som svarer ledigt/optaget. */
  const tjekBrugernavn = async navn => {
    if (!navn) return {ok: false, tekst: 'Skriv et brugernavn.'};
    if (/[^a-z0-9._]/.test(navn)) return {ok: false, tekst: 'Kun a-z, 0-9, . og _'};
    if (navn.length < BN_MIN) return {ok: false, tekst: `Mindst ${BN_MIN} tegn.`};
    if (navn.length > BN_MAX) return {ok: false, tekst: `Højst ${BN_MAX} tegn.`};
    if (/^[._]|[._]$/.test(navn)) return {ok: false, tekst: 'Må ikke starte eller slutte med . eller _'};
    if (navn === (mig.bruger || '')) return {ok: true, tekst: 'Det er dit nuværende brugernavn.'};
    return {ok: true, tekst: 'Brugernavnet kan bruges.'};
  };

  let K = null; /* kladde af profilen, til den er gemt */
  const nyKladde = () => { const B = butik(); return {navn: mig.navn || '', bruger: mig.bruger || '', om: mig.om || '', avatar: mig.avatar || B.avatar || '', banner: mig.banner || B.banner || ''}; };
  const kladdeStr = () => JSON.stringify(K);
  let start = '';
  const aendret = () => !!K && kladdeStr() !== start;

  const preview = () => `<div class="rp-kanal">
      <div class="rp-kb"${bannerStil(K.banner)}></div>
      <div class="rp-kl">${avatarH(K.avatar, K.navn, 'm')}
        <div class="rp-kn"><b>${esc(K.navn || 'Dit visningsnavn')}</b><span>@${esc(K.bruger || 'brugernavn')}</span></div>
        <span class="knap acc lille rp-foelg" aria-hidden="true">${ik('hjerte')}Følg</span></div>
      <p class="rp-kbio${K.om ? '' : ' rp-tombio'}">${esc(K.om || 'Din bio står her. Skriv, hvad du sælger, og hvornår du går live.')}</p>
      <div class="rp-kf"><span aria-current="page">Shows</span><span>Om</span></div>
    </div>`;


  S.profil = () => {
    K = nyKladde();
    return `<div class="rp">
      <a class="tilbage-knap" href="#kanal-mig">${ik('venstre')}Din kanal</a>
      <header class="rp-top"><div><h1>Rediger profil.</h1><p>Sådan ser andre dig på Bydr.</p></div><a class="knap kant" href="#kanal-mig">${ik('bruger')}Se din kanal</a></header>
      <div class="rp-grid">
        <aside class="rp-prev" aria-label="Forhåndsvisning af din kanal"><p class="rp-lbl"><span class="rp-prik"></span>Forhåndsvisning</p><div id="rp-prev">${preview()}</div>
          <p class="rp-adr">${ik('del')}<span>${DOMAENE}/@<b id="rp-adr">${esc(K.bruger || 'brugernavn')}</b></span></p></aside>
        <form id="rp-form" class="rp-form" novalidate>
          <section class="rp-kort rp-tw" aria-labelledby="rp-h-prof"><h2 id="rp-h-prof" class="sr">Profil</h2>
            <div class="rp-rad"><div class="rp-rl">Profilbillede</div><div class="rp-rf">
              <div class="rp-avrad">${avatarH(K.avatar, K.navn, 'l')}
                <div class="rp-avknap"><label class="knap rp-skift">${ik('billede')}<span>Skift profilbillede</span><input class="sr" type="file" accept="image/jpeg,image/png,image/webp" data-rp="avatar"></label>
                  ${K.avatar ? `<button class="knap rp-fjern" type="button" data-rp-fjern="avatar">Fjern</button>` : ''}</div></div>
              <small>Kvadratisk, mindst 400 × 400 px. JPG, PNG eller WebP, højst 5 MB.</small></div></div>
            <div class="rp-rad"><div class="rp-rl">Profilbanner</div><div class="rp-rf">
              <div class="rp-banner" id="rp-banner"${bannerStil(K.banner)}>
                <label class="knap rp-bknap">${ik('billede')}<span>${K.banner ? 'Skift banner' : 'Tilføj banner'}</span><input class="sr" type="file" accept="image/jpeg,image/png,image/webp" data-rp="banner"></label>
                ${K.banner ? `<button class="rp-x" type="button" data-rp-fjern="banner" aria-label="Fjern banner">${ik('luk')}</button>` : ''}
              </div>
              <small>1600 × 400 px. JPG, PNG eller WebP, højst 5 MB.</small></div></div>
            <div class="rp-rad"><label class="rp-rl" for="rp-bruger">Brugernavn</label><div class="rp-rf">
              <div class="rp-at"><span aria-hidden="true">@</span><input id="rp-bruger" name="bruger" value="${esc(K.bruger)}" maxlength="${BN_MAX + 5}" autocomplete="username" autocapitalize="none" spellcheck="false" aria-describedby="rp-bn-status rp-bn-regler"></div>
              <p class="rp-status" id="rp-bn-status" aria-live="polite"></p>
              <small id="rp-bn-regler">${BN_MIN}–${BN_MAX} tegn: små bogstaver, tal, punktum og understreg. Din kanal: ${DOMAENE}/@<b id="rp-adr2">${esc(K.bruger || 'brugernavn')}</b>.
                ${BN_DAGE ? `Du kan skifte brugernavn hver ${BN_DAGE}. dag.` : `Du kan skifte brugernavn hver <span class="ph">[UDFYLD] antal</span> dag.`}</small></div></div>
            <div class="rp-rad"><label class="rp-rl" for="rp-navn">Vist navn</label><div class="rp-rf">
              <input id="rp-navn" class="rp-in" name="navn" value="${esc(K.navn)}" maxlength="30" autocomplete="nickname" aria-describedby="rp-navn-h rp-navn-f">
              <p class="fejl" id="rp-navn-f" hidden></p><small id="rp-navn-h">Det står stort på din kanal.</small></div></div>
            <div class="rp-rad"><label class="rp-rl" for="rp-om">Profiltekst</label><div class="rp-rf">
              <textarea id="rp-om" class="rp-in" name="om" rows="3" maxlength="${BIO_MAX}" placeholder="Hvad sælger du, og hvornår går du live?" aria-describedby="rp-om-h">${esc(K.om)}</textarea>
              <div class="rp-lblrad"><small id="rp-om-h">Står under Om på din kanal.</small><span class="rp-tael" id="rp-tael">${K.om.length}/${BIO_MAX}</span></div></div></div>
            <div class="rp-fod"><span class="rp-fod-t" id="rp-fod-t"></span><button class="knap" type="button" data-rp-fortryd disabled>Fortryd</button><button class="knap acc" type="button" data-rp-gem disabled>${ik('ja')}Gem ændringer</button></div>
          </section>
          <section class="rp-kort rp-tw" aria-labelledby="rp-h-slet"><h2 id="rp-h-slet" class="rp-h2">Slet din konto</h2>
            <div class="rp-rad rp-slet"><div class="rp-rl">Slet din Bydr-konto</div><div class="rp-rf rp-slet-f"><p>Din kanal og dine shows forsvinder. Det kan ikke fortrydes.</p><button class="knap kant" type="button" data-rp-slet>Slet konto</button></div></div>
          </section>
        </form>
      </div>

    </div>`;
  };


  /* ---------- Din kanal (din egen) ---------- */
  const mineShows = () => (butik().shows || []).map((x, i) => Object.assign({}, x, {i})).filter(x => x.tid && new Date(x.tid) > new Date(Date.now() - 3 * 36e5)).sort((a, b) => a.tid.localeCompare(b.tid));
  const showKort = x => `<article class="dk-show">
      <div class="dk-cover${x.cover ? '' : ' rp-kb'}"${x.cover ? ` style="background-image:url('${x.cover}')"` : ''}>${x.cover ? '' : ik('kalender')}<span class="dk-dato">${esc(tid(x.tid))}</span></div>
      <div class="dk-show-ind"><div><h3>${esc(x.titel)}</h3><p>${esc(katNavn(x.kat))}${x.varer && x.varer.length ? ` · <a class="dk-vlink" href="#vare/${x.i}-0">${x.varer.length} ${x.varer.length === 1 ? 'vare' : 'varer'}</a>` : ''}</p>
        ${x.varer && x.varer.some(v => v.billede) ? `<div class="dk-vthumbs">${x.varer.map((v, j) => [v, j]).filter(([v]) => v.billede).slice(0, 5).map(([v, j]) => `<a href="#vare/${x.i}-${j}" title="${esc(v.navn)}" style="background-image:url('${v.billede}')"><span class="sr">${esc(v.navn)}</span></a>`).join('')}${x.varer.filter(v => v.billede).length > 5 ? `<span>+${x.varer.filter(v => v.billede).length - 5}</span>` : ''}</div>` : ''}</div>
        <div class="dk-show-knap"><a class="dk-start" href="#studie/${x.i}">${ik('video')}<span>Start show</span></a><a class="dk-ret" href="#saelg-ret/${x.i}" aria-label="Ret showet ${esc(x.titel)}">${ik('blyant')}<span>Ret</span></a>
        <button class="dk-slet" type="button" data-dk-slet="${esc(x.tid)}|${esc(x.titel)}" aria-label="Slet showet ${esc(x.titel)}">${ik('skrald')}<span>Slet</span></button></div></div></article>`;
  const tal = n => Number(n).toLocaleString('da-DK');
  const flRad = f => `<li><a href="#kanal-${esc(f.bruger)}">${av(f.navn)}<span class="navn">${esc(f.navn)}<small>@${esc(f.bruger)}</small></span></a></li>`;
  const flIndhold = fane => {
    const liste = D[fane];
    if (liste.length) return `<ul class="kliste dk-fl-liste">${liste.map(flRad).join('')}</ul>`;
    return fane === 'foelgere'
      ? `<div class="dk-fl-tom">${ik('bruger')}<h3>Ingen følgere endnu.</h3><p>Del din kanal, så folk kan følge dig og få besked, når du går live.</p><button class="knap acc" type="button" data-dk-del>${ik('del')}Del din kanal</button></div>`
      : `<div class="dk-fl-tom">${ik('hjerte')}<h3>Du følger ingen endnu.</h3><p>Følg sælgere, du kan lide, så står de her.</p><a class="knap acc" href="#live">Find sælgere</a></div>`;
  };
  const visFl = fane => {
    let d = document.getElementById('dk-fl-dialog');
    if (!d) { d = document.body.appendChild(Object.assign(document.createElement('dialog'), {id: 'dk-fl-dialog', className: 'dk-fl-dialog'})); d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-dk-fl-luk]') || e.target.closest('a')) d.close(); }); }
    d.innerHTML = `<div class="dk-fl-boks"><header><h2>${esc(mig.navn || 'Din kanal')}</h2><button class="dk-fl-x" type="button" data-dk-fl-luk aria-label="Luk">${ik('luk')}</button></header>
      <nav class="faner dk-fl-faner" aria-label="Følgere"><button type="button" data-dk-fl="foelgere"${fane === 'foelgere' ? ' aria-current="page"' : ''}>Følgere <span class="dk-tal">${tal(D.foelgere.length)}</span></button><button type="button" data-dk-fl="foelger"${fane === 'foelger' ? ' aria-current="page"' : ''}>Følger <span class="dk-tal">${tal(D.foelger.length)}</span></button></nav>
      <div class="dk-fl-ind">${flIndhold(fane)}</div></div>`;
    if (!d.open) d.showModal();
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-dk-fl]'); if (b) visFl(b.dataset.dkFl); });
  /* En anden sælgers kanal, set som køber */
  const saelger = b => {
    const fra = [...(D.saelgere || []), ...D.live, ...D.kommende, ...D.foelger].filter(x => x.bruger === b);
    const p = Object.assign({bruger: b, navn: b}, ...fra.slice().reverse());
    if (!p.kat) p.kat = [...new Set(fra.map(x => x.kategori || x.kat).filter(Boolean))];
    return p;
  };
  const koeberShow = x => `<article class="dk-show">
      <div class="dk-cover${x.cover ? '' : ' rp-kb'}"${x.cover ? ` style="background-image:url('${esc(x.cover)}')"` : ''}>${x.cover ? '' : ik('kalender')}<span class="dk-dato">${esc(tid(x.tid))}</span></div>
      <div class="dk-show-ind"><div><h3>${esc(x.titel)}</h3><p>${esc(katNavn(x.kategori || x.kat))}</p></div>
        <div class="dk-show-knap">${U.skift('Påmind mig', 'Påmindet', 'klokke')}</div></div></article>`;
  const kanalKoeber = (b, fane) => {
    const p = saelger(b), live = D.live.find(x => x.bruger === b);
    const shows = D.kommende.filter(x => x.bruger === b && x.tid).sort((x, y) => x.tid.localeCompare(y.tid));
    const foelges = D.foelger.some(f => f.bruger === b);
    fane = fane === 'om' ? 'om' : 'shows';
    const liveKort = live ? `<a class="dk-live" href="#show-${esc(b)}"><span class="dk-live-tag"><i></i>LIVE NU</span><b>${esc(live.titel || 'Live nu')}</b><span class="dk-live-se">Se med ${ik('hoejre')}</span></a>` : '';
    const ind = fane === 'shows'
      ? liveKort + (shows.length
        ? `<div class="dk-sek-top"><h2>Kommende shows</h2></div><div class="dk-grid">${shows.map(koeberShow).join('')}</div>`
        : (live ? '' : `<div class="dk-tom"><span class="dk-tom-ik">${ik('kalender')}</span><h2>Intet show planlagt lige nu.</h2><p>Følg ${esc(p.navn)}, så får du besked, når der kommer et show.</p></div>`))
      : `<div class="dk-om"><section class="dk-om-kort"><h2>Om ${esc(p.navn)}</h2><p class="${p.om ? '' : 'mut'}">${p.om ? esc(p.om) : `${esc(p.navn)} har ikke skrevet noget endnu.`}</p></section>
          ${p.kat.length ? `<section class="dk-om-kort"><h2>Sælger i</h2><div class="dk-chips">${p.kat.map(k => `<a href="#kategori-${esc(k)}">${esc(katNavn(k))}</a>`).join('')}</div></section>` : ''}
          <section class="dk-om-kort"><h2>Køb trygt</h2><p class="mut">Alle køb på Bydr er dækket af <a class="link" href="#beskyt">Tryg handel</a>.</p></section></div>`;
    const folg = `<button class="knap${foelges ? '' : ' acc'}" type="button" aria-pressed="${foelges}" data-skift="${foelges ? 'Følg' : 'Følger'}"${foelges ? '' : ' data-acc="1"'}>${ik('hjerte')}<span>${foelges ? 'Følger' : 'Følg'}</span></button>`;
    return `<div class="dk dk-koeber">
      <div class="dk-banner${p.banner ? '' : ' rp-kb'}"${bannerStil(p.banner)}></div>
      <header class="dk-hoved">
        <div class="dk-avwrap${live ? ' er-live' : ''}">${avatarH(p.avatar || p.billedeAv, p.navn, 'dk-av')}${live ? '<span class="dk-av-live">LIVE</span>' : ''}</div>
        <div class="dk-navn"><h1>${esc(p.navn)}</h1><p>@${esc(b)} <span aria-hidden="true">·</span> ${DOMAENE}/@${esc(b)}</p>
          ${typeof p.foelgere === 'number' ? `<div class="dk-fl"><span><b>${tal(p.foelgere)}</b> ${p.foelgere === 1 ? 'følger' : 'følgere'}</span></div>` : ''}</div>
        <div class="dk-knapper">${folg}<button class="knap kant dk-del" type="button" data-dk-del="${esc(b)}" aria-label="Kopiér link til kanalen">${ik('del')}</button></div>
      </header>
      ${p.om ? `<p class="dk-bio">${esc(p.om)}</p>` : ''}
      <nav class="faner dk-faner" aria-label="Kanal"><a href="#kanal-${esc(b)}/shows"${fane === 'shows' ? ' aria-current="page"' : ''}>Shows${shows.length ? ` <span class="dk-tal">${shows.length}</span>` : ''}</a><a href="#kanal-${esc(b)}/om"${fane === 'om' ? ' aria-current="page"' : ''}>Om</a></nav>
      <div class="dk-ind">${ind}</div>
    </div>`;
  };
  const kanalOrig = S.kanal;
  S.kanal = (b, fane) => {
    if (b !== 'mig' && !(mig.bruger && b === mig.bruger)) return kanalKoeber(b, fane);
    const B = butik(), shows = mineShows(), billede = mig.avatar || B.avatar, banner = mig.banner || B.banner;
    const bruger = mig.bruger || 'brugernavn';
    fane = fane === 'om' ? 'om' : 'shows';
    const ind = fane === 'shows'
      ? (shows.length
        ? `<div class="dk-sek-top"><h2>Kommende shows</h2></div><div class="dk-grid">${shows.map(showKort).join('')}</div>`
        : `<div class="dk-tom"><span class="dk-tom-ik">${ik('kalender')}</span><h2>Intet show planlagt endnu.</h2><p>Planlæg dit første show, så kan dine følgere få en påmindelse.</p><a class="knap acc stor" href="#saelg">${ik('kalender')}Planlæg show</a></div>`)
      : `<div class="dk-om"><section class="dk-om-kort"><h2>Om ${esc(mig.navn || 'dig')}</h2>${mig.om ? `<p>${esc(mig.om)}</p>` : `<p class="mut">Du har ikke skrevet noget om dig endnu. <a class="link" href="#profil">Skriv din bio</a></p>`}</section>
          ${B.kat && B.kat.length ? `<section class="dk-om-kort"><h2>Du sælger i</h2><div class="dk-chips">${B.kat.map(k => `<a href="#kategori-${esc(k)}">${esc(katNavn(k))}</a>`).join('')}</div></section>` : ''}
          <section class="dk-om-kort"><h2>Køb trygt</h2><p class="mut">Alle køb på Bydr er dækket af <a class="link" href="#beskyt">Tryg handel</a>.</p></section></div>`;
    return `<div class="dk">
      <div class="dk-banner${banner ? '' : ' rp-kb'}"${bannerStil(banner)}>
        <div class="dk-bknapper"><label class="knap dk-bknap">${ik('billede')}<span>${banner ? 'Skift banner' : 'Tilføj banner'}</span><input class="sr" type="file" accept="image/jpeg,image/png,image/webp" data-dk="banner"></label>
          ${banner ? `<button class="rp-x" type="button" data-dk-fjern="banner" aria-label="Fjern banner">${ik('luk')}</button>` : ''}</div>
      </div>
      <header class="dk-hoved">
        <div class="dk-avwrap">${avatarH(billede, mig.navn, 'dk-av')}<label class="dk-kam" title="Skift profilbillede">${ik('kamera')}<span class="sr">Skift profilbillede</span><input class="sr" type="file" accept="image/jpeg,image/png,image/webp" data-dk="avatar"></label></div>
        <div class="dk-navn"><h1>${esc(mig.navn || 'Din kanal')}</h1><p>@${esc(bruger)} <span aria-hidden="true">·</span> ${DOMAENE}/@${esc(bruger)}</p>
          <div class="dk-fl"><button type="button" data-dk-fl="foelgere"><b>${tal(D.foelgere.length)}</b> ${D.foelgere.length === 1 ? 'følger' : 'følgere'}</button><button type="button" data-dk-fl="foelger"><b>${tal(D.foelger.length)}</b> følger</button></div></div>
        <div class="dk-knapper"><a class="knap acc" href="#saelg">${ik('kalender')}Planlæg show</a><a class="knap kant" href="#profil">${ik('bruger')}Rediger profil</a>
          <button class="knap kant dk-del" type="button" data-dk-del aria-label="Kopiér link til din kanal">${ik('del')}</button></div>
      </header>
      ${mig.om ? `<p class="dk-bio">${esc(mig.om)}</p>` : ''}
      <nav class="faner dk-faner" aria-label="Din kanal"><a href="#kanal-mig/shows"${fane === 'shows' ? ' aria-current="page"' : ''}>Shows${shows.length ? ` <span class="dk-tal">${shows.length}</span>` : ''}</a><a href="#kanal-mig/om"${fane === 'om' ? ' aria-current="page"' : ''}>Om</a></nav>
      <div class="dk-ind">${ind}</div>
    </div>`;
  };
  const gemKanalBillede = (hvad, url) => {
    mig[hvad] = url; gem('bydr-mig', Object.assign(hent('bydr-mig'), {[hvad]: url}));
    const B = hent('bydr-butik'); if (B.faerdig || B.navn) { B[hvad] = url; gem('bydr-butik', B); }
    U.opdaterMig(); U.vis(true);
  };
  document.addEventListener('change', async e => {
    const hvad = e.target.dataset && e.target.dataset.dk; if (!hvad || !e.target.files[0]) return;
    try { gemKanalBillede(hvad, await laesBillede(e.target.files[0], hvad === 'banner' ? 1600 : 400)); toast(hvad === 'banner' ? '✓ Banner gemt' : '✓ Profilbillede gemt'); }
    catch (err) { toast(err === 'stor' ? 'Billedet er for stort. Højst 5 MB.' : 'Det er ikke et billede. Brug JPG, PNG eller WebP.'); }
  });
  document.addEventListener('click', e => {
    const sl = e.target.closest('[data-dk-slet]');
    if (sl) {
      const [t, ...rest] = sl.dataset.dkSlet.split('|'), titel = rest.join('|');
      if (!confirm(`Vil du slette showet "${titel}"? Det kan ikke fortrydes.`)) return;
      const B = hent('bydr-butik'), i = (B.shows || []).findIndex(x => x.tid === t && x.titel === titel);
      if (i > -1) { B.shows.splice(i, 1); gem('bydr-butik', B); }
      U.vis(true); toast('✓ Showet er slettet'); return;
    }
    const f = e.target.closest('[data-dk-fjern]'); if (f) { gemKanalBillede(f.dataset.dkFjern, ''); toast('✓ Banner fjernet'); return; }
    const dl = e.target.closest('[data-dk-del]'); if (!dl) return;
    const link = `https://${DOMAENE}/@${dl.dataset.dkDel || mig.bruger || ''}`;
    (navigator.clipboard ? navigator.clipboard.writeText(link) : Promise.reject()).then(() => toast('✓ Link kopieret'), () => toast(link));
  });

  /* ---------- Hændelser ---------- */
  const visGem = () => { const a = aendret(); document.querySelectorAll('[data-rp-gem],[data-rp-fortryd]').forEach(k => { k.disabled = !a; }); const t = $('#rp-fod-t'); if (t) t.textContent = a ? 'Du har ændringer, der ikke er gemt.' : ''; };
  const tegnPrev = () => { const p = $('#rp-prev'); if (p) p.innerHTML = preview(); ['#rp-adr', '#rp-adr2'].forEach(s => { const e = $(s); if (e) e.textContent = K.bruger || 'brugernavn'; }); };
  let bnT = 0;
  const visBn = async () => {
    const s = $('#rp-bn-status'), i = $('#rp-bruger'); if (!s) return;
    const r = await tjekBrugernavn(K.bruger);
    s.className = 'rp-status ' + (r.ok ? 'ok' : 'nej'); s.innerHTML = `${ik(r.ok ? 'ja' : 'nej')}<span>${esc(r.tekst)}</span>`;
    i.setAttribute('aria-invalid', r.ok ? 'false' : 'true'); return r.ok;
  };
  const laesBillede = (fil, max) => new Promise((ok, nej) => {
    if (!/^image\/(jpeg|png|webp)$/.test(fil.type)) return nej('type');
    if (fil.size > 5 * 1024 * 1024) return nej('stor');
    const fr = new FileReader(); fr.onerror = () => nej('type');
    fr.onload = () => { const im = new Image(); im.onerror = () => nej('type'); im.onload = () => { const k = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = im.width * k; c.height = im.height * k; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); ok(c.toDataURL('image/jpeg', .85)); }; im.src = fr.result; };
    fr.readAsDataURL(fil);
  });
  const tegnBilleder = () => { /* tegn siden igen, men behold kladden */ const k = K, st = start; U.vis(true); K = k; start = st; tegnPrev();
    opdaterFelter(); visGem(); };
  const opdaterFelter = () => { /* sæt felter og billeder fra kladden efter en gentegning */
    const n = $('#rp-navn'), b = $('#rp-bruger'), o = $('#rp-om'); if (!n) return;
    n.value = K.navn; b.value = K.bruger; o.value = K.om; $('#rp-tael').textContent = K.om.length + '/' + BIO_MAX;
    const bn = $('#rp-banner'); bn.style.backgroundImage = K.banner ? `url('${K.banner}')` : '';
    const rad = $('.rp-avrad'); rad.firstElementChild.outerHTML = avatarH(K.avatar, K.navn, 'l');
    const fj = rad.querySelector('[data-rp-fjern]'); if (fj && !K.avatar) fj.remove();
    if (K.avatar && !fj) rad.querySelector('.rp-avknap').insertAdjacentHTML('beforeend', `<button class="knap rp-fjern" type="button" data-rp-fjern="avatar">Fjern</button>`);
    bn.querySelector('.rp-bknap span').textContent = K.banner ? 'Skift banner' : 'Tilføj banner';
    const bx = bn.querySelector('[data-rp-fjern]'); if (bx && !K.banner) bx.remove();
    if (K.banner && !bx) bn.insertAdjacentHTML('beforeend', `<button class="rp-x" type="button" data-rp-fjern="banner" aria-label="Fjern banner">${ik('luk')}</button>`);
    if (K.bruger !== (mig.bruger || '') || $('#rp-bn-status').textContent) visBn();
  };

  document.addEventListener('input', e => {
    if (!K) return;
    const t = e.target;
    if (t.closest('#rp-form')) {
      if (t.id === 'rp-navn') { K.navn = t.value; const f = $('#rp-navn-f'); f.hidden = true; t.removeAttribute('aria-invalid'); const av = $('.rp-avrad .rp-ini'); if (av) av.textContent = initialer(K.navn); }
      if (t.id === 'rp-bruger') { const v = t.value.toLowerCase().replace(/\s/g, ''); if (v !== t.value) { const p = t.selectionStart; t.value = v; t.setSelectionRange(p, p); } K.bruger = v; clearTimeout(bnT); bnT = setTimeout(visBn, 250); }
      if (t.id === 'rp-om') { K.om = t.value; $('#rp-tael').textContent = K.om.length + '/' + BIO_MAX; $('#rp-tael').classList.toggle('naer', K.om.length > BIO_MAX - 20); }
      tegnPrev();
    }
    visGem();
  });
  document.addEventListener('change', async e => {
    const hvad = e.target.dataset && e.target.dataset.rp;
    if (K && t0(e) && hvad && e.target.files[0]) {
      try { K[hvad] = await laesBillede(e.target.files[0], hvad === 'banner' ? 1600 : 400); tegnBilleder(); }
      catch (err) { toast(err === 'stor' ? 'Billedet er for stort. Højst 5 MB.' : 'Det er ikke et billede. Brug JPG, PNG eller WebP.'); }
      e.target.value = '';
    }
  });
  function t0(e) { return !!e.target.closest('#rp-form'); }

  const gemProfil = async () => {
    let ok = true;
    const navn = K.navn.trim();
    const nf = $('#rp-navn-f');
    if (navn.length < 2) { nf.hidden = false; nf.innerHTML = `${ik('nej')}<span>Skriv et visningsnavn på mindst 2 tegn.</span>`; $('#rp-navn').setAttribute('aria-invalid', 'true'); $('#rp-navn').focus(); ok = false; }
    if (!(await visBn())) { if (ok) $('#rp-bruger').focus(); ok = false; }
    if (!ok) return;
    Object.assign(mig, {navn, bruger: K.bruger, om: K.om.trim(), avatar: K.avatar, banner: K.banner});
    gem('bydr-mig', Object.assign(hent('bydr-mig'), {navn: mig.navn, bruger: mig.bruger, om: mig.om, avatar: mig.avatar, banner: mig.banner}));
    const B = hent('bydr-butik'); if (B.faerdig || B.navn) { B.avatar = K.avatar; B.banner = K.banner; gem('bydr-butik', B); }
    U.opdaterMig(); U.vis(true); toast('✓ Profil gemt.');
  };

  document.addEventListener('click', e => {
    const t = e.target;
    const fj = t.closest('[data-rp-fjern]'); if (fj && K) { K[fj.dataset.rpFjern] = ''; tegnBilleder(); return; }
    if (t.closest('[data-rp-gem]')) { gemProfil(); return; }
    if (t.closest('[data-rp-slet]')) { toast('Kontoen kan først slettes, når der er en rigtig konto.'); return; }
    if (t.closest('[data-rp-fortryd]')) { K = null; U.vis(true); return; }
  });
  /* Advarsel, hvis man forlader siden med ændringer, der ikke er gemt */
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]'); if (!a || !$('#rp-form') || !aendret()) return;
    const h = a.getAttribute('href'); if (h.startsWith('#rp-') || h.startsWith('#i-')) return;
    if (!confirm('Du har ændringer, der ikke er gemt. Vil du forlade siden uden at gemme?')) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
  addEventListener('beforeunload', e => { if ($('#rp-form') && aendret()) { e.preventDefault(); e.returnValue = ''; } });
  document.addEventListener('submit', e => { if (e.target.id === 'rp-form') { e.preventDefault(); gemProfil(); } });

  return {efterVis: r => { if (r === 'profil' && $('#rp-form')) { start = kladdeStr(); } else if (r !== 'profil') K = null; }};
};
