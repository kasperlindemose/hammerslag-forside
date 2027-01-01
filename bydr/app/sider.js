/* Bydr: Indstillinger (rediger din profil).
   Kun layout. Intet falsk indhold: lister er tomme, indtil data.js (eller en rigtig backend) fylder dem.
*/
window.BYDR_SIDER = function (U) {
  const {S, ik, esc, av, mig} = U;
  const $ = s => document.querySelector(s);
  const hent = k => { try { return JSON.parse(localStorage.getItem(k) || '{}'); } catch (e) { return {}; } };
  const gem = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const butik = () => hent('bydr-butik');
  const toast = t => { const e = document.getElementById('toast') || document.body.appendChild(Object.assign(document.createElement('div'), {id: 'toast', className: 'toast', role: 'status'})); e.textContent = t; e.classList.add('vis'); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove('vis'), 1800); };

  /* ---------- Fælles ---------- */
  const side = ({titel, linje, handling, ind, kort}) => `<div class="ms uden-menu${kort ? ' med-kort' : ''}">
    <div class="ms-ind"><header class="ms-top"><div><h1>${titel}</h1>${linje ? `<p>${linje}</p>` : ''}</div>${handling || ''}</header>${ind}</div>
    ${kort ? `<aside class="ms-kort" aria-label="Godt at vide">${kort}</aside>` : ''}</div>`;
  const hjKort = (ikon, h, p, link) => `<div class="hj-kort">${ikon}<h3>${h}</h3><p>${p}</p>${link || ''}</div>`;
  const ikonRund = n => `<span class="ik-rund">${ik(n)}</span>`;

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
    return side({titel: 'Indstillinger', linje: 'Din profil, din konto og hvordan vi kontakter dig.', handling: `<a class="knap kant" href="#kanal-mig">Se din kanal</a>`, ind,
      kort: hjKort(ikonRund('bruger'), 'Din kanal er dit visitkort.', 'Et rigtigt billede og én linje om dig får flere til at følge dig.', `<a class="link" href="#i-profil">Ret din profil</a>`)});
  };

  /* ---------- Hændelser ---------- */
  const indstGemt = () => JSON.stringify([...new FormData($('#indst') || document.createElement('form')).entries()]);
  let start = '';
  document.addEventListener('input', e => {
    const f = e.target.closest('#indst');
    if (f) { if (e.target.name === 'navn') $('#mk-navn').textContent = e.target.value.trim() || 'Dit navn'; if (e.target.name === 'om') $('#mk-om').textContent = e.target.value.trim() || 'Om din kanal står her.'; $('.gem-bjaelke').hidden = indstGemt() === start; }
  });
  document.addEventListener('change', async e => {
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
  });
  document.addEventListener('submit', e => {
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
