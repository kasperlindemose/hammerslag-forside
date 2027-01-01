/* BYDR: DATALAG
   Alt, hvad brugeren selv skriver, gemmes her. Lige nu i browseren (localStorage).
   Når der kommer en rigtig server, skiftes indholdet af disse funktioner ud, og siderne kan blive, som de er. */
window.BYDR_LAGER = (() => {
  const hent = (k, std) => { try { const v = localStorage.getItem(k); return v == null ? std : JSON.parse(v); } catch (e) { return std; } };
  const gem = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const STD_INDST = {
    mail: '',
    adresse: {navn: '', vej: '', postnr: '', by: ''},
    notif: {live: true, paamind: true, bud: true, nyheder: false},
    kanal: {push: true, mail: true},
    foer: 15
  };
  return {
    hent, gem,
    getProfile: () => hent('bydr-mig', {}),
    saveProfile: p => gem('bydr-mig', Object.assign(hent('bydr-mig', {}), p)),
    getSettings: () => { const s = hent('bydr-indst', {}); return Object.assign({}, STD_INDST, s, {adresse: Object.assign({}, STD_INDST.adresse, s.adresse), notif: Object.assign({}, STD_INDST.notif, s.notif), kanal: Object.assign({}, STD_INDST.kanal, s.kanal)}); },
    saveSettings: s => gem('bydr-indst', Object.assign(hent('bydr-indst', {}), s)),
    getShop: () => hent('bydr-butik', {}),
    saveShop: b => gem('bydr-butik', b),
    getFollowedCategories: () => hent('bydr-kat-foelg', []),
    saveFollowedCategories: a => gem('bydr-kat-foelg', a)
  };
})();
