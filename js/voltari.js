// Shared data for the three sample designs. Every line comes from the current site, the store listings or the games.
window.VOLTARI = {
  studio: {
    name: 'Voltari Studio',
    url: 'https://voltaristudio-ship-it.github.io/',
    email: 'voltari.studio@gmail.com',
    socials: [
      { id: 'x', label: 'X', url: 'https://x.com/VoltariStudio' },
      { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/voltari_studio/' },
      { id: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@voltaristudio' },
      { id: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/channel/UC56r0Wy8DrOSELJmUSEdMYQ' },
    ],
  },
  games: [
    {
      id: 'blade', name: 'Blade & Banner', platform: 'Android', status: 'live',
      store: 'https://play.google.com/store/apps/details?id=com.bladebanner.game',
      art: 'bladebanner.webp', video: 'blade-horde', video2: 'blade-boss', trailer: 'trailer-blade', shape: 'portrait',
      genre: { en: 'Auto-battle roguelite', tr: 'Auto-battle roguelite' },
      line: { en: 'Auto-battle. Loot. Survive.', tr: 'Otomatik savaş. Ganimet. Hayatta kal.' },
      body: {
        en: 'Seven heroes, boss chambers and gear from Common to Sovereign. Command a hero, raise a war party and carve through relentless waves.',
        tr: 'Yedi kahraman, boss odaları ve Common\'dan Sovereign\'a ekipman. Bir kahraman yönet, savaş bölüğünü kur ve amansız dalgaları biç.',
      },
    },
    {
      id: 'mob', name: 'Mob Dynasty', platform: 'Android', status: 'live',
      store: 'https://play.google.com/store/apps/details?id=com.mobdynasty.game',
      art: 'mobdynasty.webp', pos: 'left center', video: 'mob-fight', video2: 'mob-villa', trailer: 'trailer-mob', shape: 'landscape',
      genre: { en: 'Mafia strategy · Portovena, 1931', tr: 'Mafya stratejisi · Portovena, 1931' },
      line: { en: 'Every empire starts with a fight.', tr: 'Her imparatorluk bir kavgayla başlar.' },
      body: {
        en: 'Build your family and take Portovena, joint by joint. Turn your villa into the heart of the family. You are the boss, not the gunman.',
        tr: 'Aileni kur, Portovena\'yı işletme işletme al. Villanı ailenin kalbi yap. Sen tetikçi değil, patronsun.',
      },
    },
    {
      id: 'kingsgate', name: 'KingsGate', platform: 'Android', status: 'live',
      store: 'https://play.google.com/store/apps/details?id=com.kingsgate.game',
      art: 'kingsgate.webp', pos: 'left center', video: 'kg-tide', video2: 'kg-boss', trailer: 'trailer-kingsgate', shape: 'portrait',
      genre: { en: 'Castle defense', tr: 'Kale savunması' },
      line: { en: 'Defend your castle.', tr: 'Kaleni savun.' },
      body: {
        en: 'Lead six heroes, reforge your army from Timber to Crownforged and hold the gate across 80 levels and eight worlds.',
        tr: 'Altı kahramanı yönet, ordunu Timber\'dan Crownforged\'a yeniden döv ve 80 bölüm, sekiz dünya boyunca kapıyı tut.',
      },
    },
    {
      id: 'neonaut', name: 'Neonaut', platform: 'Android', status: 'live',
      store: 'https://play.google.com/store/apps/details?id=com.voltari.neonaut',
      art: 'neonaut.webp', video: null, shape: 'portrait',
      genre: { en: 'Space strategy · fleet battle', tr: 'Uzay stratejisi · filo savaşı' },
      line: { en: 'Survive the Rift.', tr: 'Rift\'te hayatta kal.' },
      body: {
        en: 'Build an orbital base with an astronaut crew, command a fleet of ten ship roles through endless waves and bosses.',
        tr: 'Astronot mürettebatınla yörünge üssünü kur, on gemi rolünden oluşan filonla sonsuz dalgalara ve bosslara karşı savaş.',
      },
    },
    {
      id: 'bastionveil', name: 'Bastionveil', platform: 'PC', status: 'steam',
      store: 'https://store.steampowered.com/app/4920330/Bastionveil/',
      art: 'bastionveil.jpg', video: null, shape: 'wide',
      genre: { en: 'Dark-fantasy lane auto-battler', tr: 'Karanlık fantezi koridor auto-battler' },
      line: { en: 'Two lanes. Ten heroes. No micro.', tr: 'İki koridor. On kahraman. Mikro yok.' },
      body: {
        en: 'Raise free-producing barracks, summon ten unique heroes, gear them up and smash the enemy base across two lanes.',
        tr: 'Ücretsiz birlik üreten kışlalar kur, on benzersiz kahraman çağır, donat ve iki koridorda düşman üssünü yık.',
      },
    },
  ],
  ui: {
    play: { en: 'Get it on Google Play', tr: 'Google Play\'den indir' },
    steam: { en: 'View on Steam', tr: 'Steam\'de gör' },
    soon: { en: 'Coming soon to Google Play', tr: 'Yakında Google Play\'de' },
    live: { en: 'Free on Google Play', tr: 'Google Play\'de ücretsiz' },
    statusSteam: { en: 'On Steam', tr: 'Steam\'de' },
    statusSoon: { en: 'Coming soon', tr: 'Yakında' },
    trailer: { en: 'Watch trailer', tr: 'Fragmanı izle' },
    privacy: { en: 'Privacy policy', tr: 'Gizlilik politikası' },
    contact: { en: 'Write to us', tr: 'Bize yazın' },
  },
};

// Tiny i18n: elements carry data-t="key" (looked up in window.T) or data-g="gameId.field".
window.voltariLang = function (root, T) {
  const V = window.VOLTARI;
  const pick = (o, l) => (o && typeof o === 'object' ? o[l] ?? o.en : o);
  function apply(l) {
    document.documentElement.lang = l;
    root.querySelectorAll('[data-t]').forEach((e) => {
      const k = e.dataset.t; const v = (T && T[k]) || V.ui[k];
      if (v) e.innerHTML = pick(v, l);
    });
    root.querySelectorAll('[data-g]').forEach((e) => {
      const [id, f] = e.dataset.g.split('.'); const g = V.games.find((x) => x.id === id);
      if (g) e.textContent = pick(g[f], l);
    });
    root.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
    try { localStorage.setItem('voltari_lang', l); } catch (_) {}
    document.dispatchEvent(new CustomEvent('voltari:lang', { detail: l }));
  }
  let l = 'en';
  try { l = localStorage.getItem('voltari_lang') || ((navigator.language || '').toLowerCase().startsWith('tr') ? 'tr' : 'en'); } catch (_) {}
  root.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => apply(b.dataset.lang)));
  apply(l);
  return apply;
};

// Shared trailer player: a native <dialog> with the game's 16:9 film (sound on, controls shown).
window.voltariTrailer = function (g) {
  if (!g || !g.trailer) return;
  let d = document.getElementById('vt-dialog');
  if (!d) {
    const st = document.createElement('style');
    st.textContent = '#vt-dialog{border:0;padding:0;background:#000;border-radius:14px;overflow:hidden;width:min(1100px,94vw);max-height:92vh;box-shadow:0 40px 120px rgba(0,0,0,.7)}' +
      '#vt-dialog::backdrop{background:rgba(0,0,0,.82)}#vt-dialog video{display:block;width:100%;aspect-ratio:16/9;background:#000}' +
      '#vt-dialog button{position:absolute;right:10px;top:10px;z-index:2;width:44px;height:44px;border-radius:50%;border:0;background:rgba(0,0,0,.6);color:#fff;font-size:24px;line-height:1;cursor:pointer}';
    document.head.appendChild(st);
    d = document.createElement('dialog'); d.id = 'vt-dialog';
    d.innerHTML = '<form method="dialog"><button aria-label="Close">×</button></form><video controls playsinline></video>';
    document.body.appendChild(d);
    d.addEventListener('close', () => { const v = d.querySelector('video'); v.pause(); v.removeAttribute('src'); v.load(); });
    d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
  }
  const v = d.querySelector('video'); v.setAttribute('aria-label', g.name + ' trailer');
  v.src = 'video/' + g.trailer + '.mp4'; d.showModal(); v.play().catch(() => {});
};
