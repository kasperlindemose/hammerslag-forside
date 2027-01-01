/* Bydr: Rediger profil (profilside med visningsnavn, brugernavn, bio og billeder) og kontoindstillinger.
   Kun layout. Intet falsk indhold: lister er tomme, indtil data.js (eller en rigtig backend) fylder dem.
*/
window.BYDR_SIDER = function (U) {
  const {S, ik, esc, mig, tid, katNavn} = U;
  const $ = s => document.querySelector(s);
  const hent = k => { try { return JSON.parse(localStorage.getItem(k) || '{}'); } catch (e) { return {}; } };
  const gem = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const butik = () => hent('bydr-butik');
  const toast = t => { const e = document.getElementById('toast') || document.body.appendChild(Object.assign(document.createElement('div'), {id: 'toast', className: 'toast', role: 'status'})); e.textContent = t; e.classList.add('vis'); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove('vis'), 1800); };

  /* ---------- Rediger profil ---------- */
  const DOMAENE = (U.D && U.D.domaene) || 'bydr.dk';
  const BN_MIN = 3, BN_MAX = 20;           /* [UDFYLD] regler for brugernavn: bekræft 3-20 tegn, a-z, 0-9, . og _ */
  const BN_DAGE = null;                    /* [UDFYLD] hvor mange dage der skal gå mellem to skift af brugernavn */
  const BIO_MAX = 200;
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
  let start = '', kontoStart = '';
  const kontoStr = () => { const f = $('#rp-konto'); return f ? JSON.stringify([...new FormData(f).entries()]) : ''; };
  const aendret = () => !!K && (kladdeStr() !== start || kontoStr() !== kontoStart);

  const preview = () => `<div class="rp-kanal">
      <div class="rp-kb"${bannerStil(K.banner)}></div>
      <div class="rp-kl">${avatarH(K.avatar, K.navn, 'm')}
        <div class="rp-kn"><b>${esc(K.navn || 'Dit visningsnavn')}</b><span>@${esc(K.bruger || 'brugernavn')}</span></div>
        <span class="knap acc lille rp-foelg" aria-hidden="true">${ik('hjerte')}Følg</span></div>
      <p class="rp-kbio${K.om ? '' : ' rp-tombio'}">${esc(K.om || 'Din bio står her. Skriv, hvad du sælger, og hvornår du går live.')}</p>
      <div class="rp-kf"><span aria-current="page">Shows</span><span>Om</span></div>
    </div>`;

  const vip = (navn, h, p, til) => `<label class="vip"><span><b>${h}</b><small>${p}</small></span><input type="checkbox" role="switch" name="${navn}"${til ? ' checked' : ''}><i></i></label>`;

  S.profil = () => {
    K = nyKladde();
    const I = Object.assign({live: true, overbudt: true, sendt: true, nyt: false}, hent('bydr-notif'));
    const A = hent('bydr-adresse');
    return `<div class="rp">
      <a class="tilbage-knap" href="#kanal-mig">${ik('venstre')}Din kanal</a>
      <header class="rp-top"><div><h1>Rediger profil.</h1><p>Sådan ser andre dig på Bydr.</p></div><a class="knap kant" href="#kanal-mig">${ik('bruger')}Se din kanal</a></header>
      <div class="rp-grid">
        <aside class="rp-prev" aria-label="Forhåndsvisning af din kanal"><p class="rp-lbl"><span class="rp-prik"></span>Forhåndsvisning</p><div id="rp-prev">${preview()}</div>
          <p class="rp-adr">${ik('del')}<span>${DOMAENE}/@<b id="rp-adr">${esc(K.bruger || 'brugernavn')}</b></span></p></aside>
        <form id="rp-form" class="rp-form" novalidate>
          <section class="rp-kort" aria-labelledby="rp-h-bil"><h2 id="rp-h-bil">Billeder</h2>
            <div class="rp-banner" id="rp-banner"${bannerStil(K.banner)}>
              <label class="knap rp-bknap">${ik('plus')}<span>${K.banner ? 'Skift banner' : 'Tilføj banner'}</span><input class="sr" type="file" accept="image/jpeg,image/png,image/webp" data-rp="banner"></label>
              ${K.banner ? `<button class="rp-x" type="button" data-rp-fjern="banner" aria-label="Fjern banner">${ik('luk')}</button>` : ''}
            </div>
            <div class="rp-avrad">${avatarH(K.avatar, K.navn, 'l')}
              <div class="rp-avknap"><label class="knap kant">${ik('plus')}<span>Skift</span><input class="sr" type="file" accept="image/jpeg,image/png,image/webp" data-rp="avatar"></label>
                ${K.avatar ? `<button class="knap rp-fjern" type="button" data-rp-fjern="avatar">Fjern</button>` : ''}</div></div>
            <p class="rp-hint">Profilbillede: kvadratisk, mindst 400 × 400 px. Banner: 1600 × 400 px. JPG, PNG eller WebP, højst 5 MB.</p>
          </section>

          <section class="rp-kort" aria-labelledby="rp-h-navn"><h2 id="rp-h-navn">Navn</h2>
            <div class="felt"><label for="rp-navn">Visningsnavn</label><input id="rp-navn" name="navn" value="${esc(K.navn)}" maxlength="30" autocomplete="nickname" aria-describedby="rp-navn-h rp-navn-f"><small id="rp-navn-h">Det står stort på din kanal.</small><p class="fejl" id="rp-navn-f" hidden></p></div>
            <div class="felt"><label for="rp-bruger">Brugernavn</label>
              <div class="rp-at"><span aria-hidden="true">@</span><input id="rp-bruger" name="bruger" value="${esc(K.bruger)}" maxlength="${BN_MAX + 5}" autocomplete="username" autocapitalize="none" spellcheck="false" aria-describedby="rp-bn-status rp-bn-regler"></div>
              <p class="rp-status" id="rp-bn-status" aria-live="polite"></p>
              <small id="rp-bn-regler">${BN_MIN}–${BN_MAX} tegn. Kun små bogstaver, tal, punktum og understreg. Din kanal ligger på ${DOMAENE}/@<b id="rp-adr2">${esc(K.bruger || 'brugernavn')}</b>.
                ${BN_DAGE ? `Du kan skifte brugernavn hver ${BN_DAGE}. dag.` : `Du kan skifte brugernavn hver <span class="ph">[UDFYLD] antal</span> dag.`}</small></div>
          </section>

          <section class="rp-kort" aria-labelledby="rp-h-om"><h2 id="rp-h-om">Om dig</h2>
            <div class="felt"><div class="rp-lblrad"><label for="rp-om">Bio</label><span class="rp-tael" id="rp-tael">${K.om.length}/${BIO_MAX}</span></div>
              <textarea id="rp-om" name="om" rows="4" maxlength="${BIO_MAX}" placeholder="Hvad sælger du, og hvornår går du live?">${esc(K.om)}</textarea></div>
          </section>
        </form>
      </div>

      <form id="rp-konto" class="rp-konto" novalidate>
        <h2 class="rp-h-konto">Konto</h2><p class="rp-konto-linje">Det her kan kun du se.</p>
        <section class="ik-sek" id="i-konto"><h3 class="ms-h2">Mail.</h3><div class="indst-kort">
          <div class="felt"><label for="i-mail">Mail</label><input id="i-mail" name="mail" type="email" value="${esc(mig.mail)}" placeholder="dig@eksempel.dk" autocomplete="email"><p class="fejl" id="i-mail-f" hidden></p><small>Du logger ind med en kode, vi sender hertil. Ingen kodeord at huske.</small></div></div></section>
        <section class="ik-sek" id="i-levering"><h3 class="ms-h2">Levering.</h3><div class="indst-kort">
          <div class="felt"><label for="i-adr">Vej og nummer</label><input id="i-adr" name="adr" value="${esc(A.adr || '')}" autocomplete="street-address"></div>
          <div class="ik-pn"><div class="felt"><label for="i-post">Postnr.</label><input id="i-post" name="post" inputmode="numeric" maxlength="4" value="${esc(A.post || '')}" autocomplete="postal-code"><p class="fejl" id="i-post-f" hidden></p></div><div class="felt"><label for="i-by">By</label><input id="i-by" name="by" value="${esc(A.by || '')}" autocomplete="address-level2"></div></div>
          <small class="mut">Bruges kun til at sende det, du vinder.</small></div></section>
        <section class="ik-sek" id="i-betaling"><h3 class="ms-h2">Betaling.</h3>
          <button class="betalkort" type="button" data-kort><span class="bk-chip"></span>${ik('penge')}<b>Tilføj betalingskort</b><small>Så går det stærkt, når du vinder.</small></button></section>
        <section class="ik-sek" id="i-notif"><h3 class="ms-h2">Notifikationer.</h3><div class="indst-kort">
          ${vip('live', 'Når nogen, du følger, går live', 'Så du ikke går glip af showet.', I.live)}${vip('overbudt', 'Når du bliver overbudt', 'Så kan du nå at byde igen.', I.overbudt)}${vip('sendt', 'Når din pakke er sendt', 'Med link til at følge pakken.', I.sendt)}${vip('nyt', 'Nyt fra Bydr', 'Højst én mail om måneden.', I.nyt)}</div></section>
        <section class="ik-sek" id="i-sikker"><h3 class="ms-h2">Privatliv og sikkerhed.</h3><div class="indst-kort">
          <div class="ik-raekke"><span><b>Log ud på alle enheder</b><small>Hvis du har logget ind på en computer, der ikke er din.</small></span><button class="knap kant" type="button" data-alle-ud>Log ud overalt</button></div>
          <div class="ik-raekke"><span><b>Slet din konto</b><small>Dine køb og shows forsvinder. Det kan ikke fortrydes.</small></span><button class="knap kant" type="button" data-slet>Slet konto</button></div>
          <div class="slet-bekraeft" hidden><p><b>Er du sikker?</b> Skriv SLET for at bekræfte.</p><div class="ik-pn"><div class="felt"><label for="i-slet" class="sr">Skriv SLET</label><input id="i-slet" autocomplete="off"></div><button class="knap slet-knap" type="button" data-slet-ja>Slet min konto</button></div></div>
          <a class="link" href="#privatliv">Læs, hvordan vi passer på dine oplysninger</a></div></section>
      </form>

      <div class="rp-gem" id="rp-gem" role="region" aria-label="Ændringer, der ikke er gemt"><span>Du har ændringer, der ikke er gemt.</span><div class="knapper"><button class="knap" type="button" data-rp-fortryd>Fortryd</button><button class="knap acc" type="button" data-rp-gem>${ik('ja')}Gem</button></div></div>
    </div>`;
  };


  /* ---------- Din kanal (din egen) ---------- */
  const mineShows = () => (butik().shows || []).filter(x => x.tid && new Date(x.tid) > new Date(Date.now() - 3 * 36e5)).sort((a, b) => a.tid.localeCompare(b.tid));
  const showKort = x => `<article class="dk-show">
      <div class="dk-cover${x.cover ? '' : ' rp-kb'}"${x.cover ? ` style="background-image:url('${x.cover}')"` : ''}>${x.cover ? '' : ik('kalender')}<span class="dk-dato">${esc(tid(x.tid))}</span></div>
      <div class="dk-show-ind"><h3>${esc(x.titel)}</h3><p>${esc(katNavn(x.kat))}</p></div></article>`;
  const kanalOrig = S.kanal;
  S.kanal = (b, fane) => {
    if (b !== 'mig' && !(mig.bruger && b === mig.bruger)) return kanalOrig(b, fane);
    const B = butik(), shows = mineShows(), billede = mig.avatar || B.avatar, banner = mig.banner || B.banner;
    const bruger = mig.bruger || 'brugernavn';
    fane = fane === 'om' ? 'om' : 'shows';
    const ind = fane === 'shows'
      ? (shows.length
        ? `<div class="dk-sek-top"><h2>Kommende shows</h2><a class="knap kant" href="#saelg">${ik('plus')}Nyt show</a></div><div class="dk-grid">${shows.map(showKort).join('')}</div>`
        : `<div class="dk-tom"><span class="dk-tom-ik">${ik('kalender')}</span><h2>Intet show planlagt endnu.</h2><p>Planlæg dit første show, så kan dine følgere få en påmindelse.</p><a class="knap acc stor" href="#saelg">${ik('kalender')}Planlæg show</a></div>`)
      : `<div class="dk-om"><section class="dk-om-kort"><h2>Om ${esc(mig.navn || 'dig')}</h2>${mig.om ? `<p>${esc(mig.om)}</p>` : `<p class="mut">Du har ikke skrevet noget om dig endnu. <a class="link" href="#profil">Skriv din bio</a></p>`}</section>
          ${B.kat && B.kat.length ? `<section class="dk-om-kort"><h2>Sælger</h2><div class="dk-chips">${B.kat.map(k => `<span>${esc(katNavn(k))}</span>`).join('')}</div></section>` : ''}
          <section class="dk-om-kort"><h2>Køb trygt</h2><p class="mut">Alle køb på Bydr er dækket af <a class="link" href="#beskyt">Tryg handel</a>.</p></section></div>`;
    return `<div class="dk">
      <div class="dk-banner${banner ? '' : ' rp-kb'}"${bannerStil(banner)}></div>
      <header class="dk-hoved">
        ${avatarH(billede, mig.navn, 'dk-av')}
        <div class="dk-navn"><h1>${esc(mig.navn || 'Din kanal')}</h1><p>@${esc(bruger)} <span aria-hidden="true">·</span> ${DOMAENE}/@${esc(bruger)}</p></div>
        <div class="dk-knapper"><a class="knap acc" href="#saelg">${ik('kalender')}Planlæg show</a><a class="knap kant" href="#profil">${ik('bruger')}Rediger profil</a>
          <button class="knap kant dk-del" type="button" data-dk-del aria-label="Kopiér link til din kanal">${ik('del')}</button></div>
      </header>
      ${mig.om ? `<p class="dk-bio">${esc(mig.om)}</p>` : ''}
      <nav class="faner dk-faner" aria-label="Din kanal"><a href="#kanal-mig/shows"${fane === 'shows' ? ' aria-current="page"' : ''}>Shows${shows.length ? ` <span class="dk-tal">${shows.length}</span>` : ''}</a><a href="#kanal-mig/om"${fane === 'om' ? ' aria-current="page"' : ''}>Om</a></nav>
      <div class="dk-ind">${ind}</div>
    </div>`;
  };
  document.addEventListener('click', e => {
    if (!e.target.closest('[data-dk-del]')) return;
    const link = `https://${DOMAENE}/@${mig.bruger || ''}`;
    (navigator.clipboard ? navigator.clipboard.writeText(link) : Promise.reject()).then(() => toast('✓ Link kopieret'), () => toast(link));
  });

  /* ---------- Hændelser ---------- */
  const visGem = () => { const g = $('#rp-gem'); if (g) g.classList.toggle('vis', aendret()); };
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
  const tegnBilleder = () => { /* tegn siden igen, men behold kladden */ const k = K, st = start, ks = kontoStart, konto = kontoStr(); U.vis(true); K = k; start = st; kontoStart = ks; tegnPrev();
    const kf = $('#rp-konto'); if (kf) { const d = new Map(JSON.parse(konto || '[]')); kf.querySelectorAll('input').forEach(i => { if (i.type === 'checkbox') i.checked = d.has(i.name); else if (d.has(i.name)) i.value = d.get(i.name); }); }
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
    } else if (e.target.closest && e.target.closest('#rp-konto')) visGem();
  });
  function t0(e) { return !!e.target.closest('#rp-form'); }

  const gemProfil = async () => {
    let ok = true;
    const navn = K.navn.trim();
    const nf = $('#rp-navn-f');
    if (navn.length < 2) { nf.hidden = false; nf.innerHTML = `${ik('nej')}<span>Skriv et visningsnavn på mindst 2 tegn.</span>`; $('#rp-navn').setAttribute('aria-invalid', 'true'); $('#rp-navn').focus(); ok = false; }
    if (!(await visBn())) { if (ok) $('#rp-bruger').focus(); ok = false; }
    const kf = new FormData($('#rp-konto')), fejl = (id, t) => { const p = $('#' + id + '-f'), i = $('#' + id); p.hidden = !t; p.textContent = t || ''; i.setAttribute('aria-invalid', t ? 'true' : 'false'); return !!t; };
    const mail = (kf.get('mail') || '').trim(), post = (kf.get('post') || '').trim();
    if (fejl('i-mail', mail && !/^\S+@\S+\.\S+$/.test(mail) ? 'Mailen ser ikke rigtig ud. Tjek den igen.' : '')) { if (ok) $('#i-mail').focus(); ok = false; }
    if (fejl('i-post', post && !/^\d{4}$/.test(post) ? 'Et postnummer er 4 tal.' : '')) { if (ok) $('#i-post').focus(); ok = false; }
    if (!ok) return;
    Object.assign(mig, {navn, bruger: K.bruger, om: K.om.trim(), avatar: K.avatar, banner: K.banner, mail});
    gem('bydr-mig', Object.assign(hent('bydr-mig'), {navn: mig.navn, bruger: mig.bruger, om: mig.om, avatar: mig.avatar, banner: mig.banner, mail: mig.mail}));
    const B = hent('bydr-butik'); if (B.faerdig || B.navn) { B.avatar = K.avatar; B.banner = K.banner; gem('bydr-butik', B); }
    gem('bydr-adresse', {adr: kf.get('adr'), post, by: kf.get('by')});
    gem('bydr-notif', {live: kf.has('live'), overbudt: kf.has('overbudt'), sendt: kf.has('sendt'), nyt: kf.has('nyt')});
    U.opdaterMig(); U.vis(true); toast('✓ Profil gemt.');
  };

  document.addEventListener('click', e => {
    const t = e.target;
    const fj = t.closest('[data-rp-fjern]'); if (fj && K) { K[fj.dataset.rpFjern] = ''; tegnBilleder(); return; }
    if (t.closest('[data-rp-gem]')) { gemProfil(); return; }
    if (t.closest('[data-rp-fortryd]')) { K = null; U.vis(true); return; }
    if (t.closest('[data-kort]')) { toast('Kort kan først tilføjes, når betaling er koblet på.'); return; }
    if (t.closest('[data-alle-ud]')) { toast('Det kræver en rigtig konto at logge ud overalt.'); return; }
    if (t.closest('[data-slet]')) { const b = $('.slet-bekraeft'); b.hidden = !b.hidden; if (!b.hidden) $('#i-slet').focus(); return; }
    if (t.closest('[data-slet-ja]')) { if ($('#i-slet').value.trim().toUpperCase() !== 'SLET') { $('#i-slet').setAttribute('aria-invalid', 'true'); $('#i-slet').focus(); return; } toast('Kontoen kan først slettes, når der er en rigtig konto.'); return; }
  });
  /* Advarsel, hvis man forlader siden med ændringer, der ikke er gemt */
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]'); if (!a || !$('#rp-form') || !aendret()) return;
    const h = a.getAttribute('href'); if (h.startsWith('#rp-') || h.startsWith('#i-')) return;
    if (!confirm('Du har ændringer, der ikke er gemt. Vil du forlade siden uden at gemme?')) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
  addEventListener('beforeunload', e => { if ($('#rp-form') && aendret()) { e.preventDefault(); e.returnValue = ''; } });
  document.addEventListener('submit', e => { if (e.target.id === 'rp-form' || e.target.id === 'rp-konto') { e.preventDefault(); gemProfil(); } });

  return {efterVis: r => { if (r === 'profil' && $('#rp-form')) { start = kladdeStr(); kontoStart = kontoStr(); } else if (r !== 'profil') K = null; }};
};
