// HeyMira – gemeinsames Gerüst für ALLE Seiten: Sprache (eine Wahl für alles), Kopfleiste, Fußleiste, Support-Adresse.
// Hier und nur hier ändern: die Support-Adresse und die Fußzeile gelten dann überall.
(function () {
  var SUPPORT = 'support@heymira-apps.com';   // eine Adresse für alle Mira-Apps (Postfach bei IONOS)
  var LANGS = { en: 'English', de: 'Deutsch', es: 'Español', fr: 'Français', it: 'Italiano', ja: '日本語', zh: '中文', ar: 'العربية', ru: 'Русский' };
  var WORDS = {
    en: { legal: 'Legal notice', privacy: 'Privacy', support: 'Support', apps: 'Apps' },
    de: { legal: 'Impressum', privacy: 'Datenschutz', support: 'Support', apps: 'Apps' },
    es: { legal: 'Aviso legal', privacy: 'Privacidad', support: 'Soporte', apps: 'Apps' },
    fr: { legal: 'Mentions légales', privacy: 'Confidentialité', support: 'Assistance', apps: 'Apps' },
    it: { legal: 'Note legali', privacy: 'Privacy', support: 'Assistenza', apps: 'App' },
    ja: { legal: '運営者情報', privacy: 'プライバシー', support: 'サポート', apps: 'アプリ' },
    zh: { legal: '法律声明', privacy: '隐私', support: '支持', apps: '应用' },
    ar: { legal: 'بيانات الناشر', privacy: 'الخصوصية', support: 'الدعم', apps: 'التطبيقات' },
    ru: { legal: 'Выходные данные', privacy: 'Конфиденциальность', support: 'Поддержка', apps: 'Приложения' }
  };
  var KEY = 'heymira-lang';
  var root = document.documentElement;
  var base = document.currentScript.src.replace(/[^\/]*$/, '');
  window.HEYMIRA = { support: SUPPORT, langs: LANGS };

  var lang = '';
  try { lang = localStorage.getItem(KEY) || ''; } catch (e) {}
  if (!LANGS[lang]) { var b = (navigator.language || '').slice(0, 2).toLowerCase(); lang = LANGS[b] ? b : 'en'; }

  function apply() {
    root.lang = lang;
    root.dataset.lang = lang;                       // genaue Sprache (Shotmira hat alle neun)
    root.dataset.c = lang === 'de' ? 'de' : 'en';   // Inhaltssprache für Seiten mit nur Deutsch/Englisch
    if (document.querySelector('script[src*="texte.js"]')) root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }
  apply();

  function chrome() {
    var W = function () { return WORDS[lang] || WORDS.en; };
    var path = location.pathname;
    var here = /\/voxmira\//.test(path) ? 'vox' : /\/shotmira\//.test(path) ? 'shot' : '';
    var head = document.createElement('header');
    head.className = 'hm-bar';
    head.innerHTML =
      '<div class="hm-in">' +
      '<a class="hm-home" href="' + base + 'index.html" aria-label="HeyMira"><img src="' + base + 'img/mira.svg" alt="" width="30" height="30"><span><i>hey</i>mira</span></a>' +
      '<nav class="hm-tabs" aria-label="Apps">' +
      '<a href="' + base + 'voxmira/"' + (here === 'vox' ? ' aria-current="page"' : '') + '><img src="' + base + 'img/voxmira.svg" alt="" width="22" height="22">Voxmira</a>' +
      '<a href="' + base + 'shotmira/"' + (here === 'shot' ? ' aria-current="page"' : '') + '><img src="' + base + 'img/shotmira.svg" alt="" width="22" height="22">Shotmira</a>' +
      '</nav>' +
      '<div class="hm-lang" dir="ltr"><button type="button" class="hm-lk" aria-expanded="false" aria-controls="hm-ll"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg><span class="hm-ln"></span></button>' +
      '<ul class="hm-ll" id="hm-ll" hidden></ul></div></div>';
    document.body.insertBefore(head, document.body.firstChild);
    var ll = head.querySelector('.hm-ll');
    Object.keys(LANGS).forEach(function (k) {
      var li = document.createElement('li'), bt = document.createElement('button');
      bt.type = 'button'; bt.dataset.l = k; bt.textContent = LANGS[k]; li.appendChild(bt); ll.appendChild(li);
    });

    var foot = document.createElement('footer');
    foot.className = 'hm-foot';
    document.body.appendChild(foot);

    function paint() {
      // Seitentexte (texte.js der jeweiligen Seite) in der gewählten Sprache einsetzen
      var TX = window.HM_TEXT && (window.HM_TEXT[lang] || window.HM_TEXT.en);
      if (TX) document.querySelectorAll('[data-t]').forEach(function (el) { if (TX[el.dataset.t] != null) el.innerHTML = TX[el.dataset.t]; });
      head.querySelector('.hm-ln').textContent = LANGS[lang];
      ll.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-current', x.dataset.l === lang ? 'true' : 'false'); });
      var w = W();
      foot.innerHTML =
        '<div class="hm-in"><a class="hm-home" href="' + base + 'index.html" aria-label="HeyMira"><img src="' + base + 'img/mira.svg" alt="" width="30" height="30"><span><i>hey</i>mira</span></a>' +
        '<nav class="hm-fl"><a href="' + base + 'voxmira/">Voxmira</a><a href="' + base + 'shotmira/">Shotmira</a>' +
        '<a href="' + base + 'impressum.html">' + w.legal + '</a><a href="' + base + 'datenschutz.html">' + w.privacy + '</a>' +
        '<a href="mailto:' + SUPPORT + '">' + w.support + '</a></nav>' +
        '<span class="hm-c" dir="ltr">© 2026 RS Softworks</span></div>';
      document.querySelectorAll('[data-mail]').forEach(function (a) { a.textContent = SUPPORT; if (a.tagName === 'A') a.href = 'mailto:' + SUPPORT; });
    }
    paint();

    var kn = head.querySelector('.hm-lk');
    function auf(an) { ll.hidden = !an; kn.setAttribute('aria-expanded', an ? 'true' : 'false'); }
    kn.addEventListener('click', function () { auf(ll.hidden); });
    ll.addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t) return;
      lang = t.dataset.l;
      try { localStorage.setItem(KEY, lang); } catch (x) {}
      apply(); paint(); auf(false); kn.focus();
      window.dispatchEvent(new CustomEvent('hm-lang', { detail: lang }));
    });
    document.addEventListener('click', function (e) { if (!e.target.closest('.hm-lang')) auf(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') auf(false); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', chrome); else chrome();
})();
