// Sprache (Wahl bleibt nur in diesem Browser), Schwärz-Beispiel, Vorher/Nachher und "Knips diese Seite".
(function () {
  const root = document.documentElement;
  const alle = Object.keys(window.SPRACHEN);
  let lang = '';
  try { lang = localStorage.getItem('heymira-lang') || ''; } catch (e) { lang = ''; }
  if (!alle.includes(lang)) {
    const b = (navigator.language || '').slice(0, 2).toLowerCase();
    lang = alle.includes(b) ? b : 'en';
  }
  function setzeRoot() {
    root.dataset.lang = root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }
  setzeRoot();
  const T = function (k) { return window.TEXTE[lang][k]; };

  document.addEventListener('DOMContentLoaded', function () {
    const stage = document.querySelector('.stage');
    const h1 = document.querySelector('h1');
    const h1Teile = document.querySelector('.hero');
    let tab = document.querySelector('.tab[aria-pressed="true"]');

    function schwarzZaehlen() {
      const status = document.getElementById('status');
      if (!status) return;
      const offen = document.querySelectorAll('.secret:not([aria-pressed="true"])').length;
      document.querySelectorAll('.left').forEach(function (el) { el.textContent = offen; });
      status.classList.toggle('ready', offen === 0);
    }
    // die große Überschrift bleibt dreizeilig: passt eine Sprache nicht, wird die Schrift kleiner
    function einpassen() {
      if (!h1Teile) return;
      h1.style.fontSize = '';
      let px = parseFloat(getComputedStyle(h1).fontSize);
      while (h1.scrollWidth > h1.clientWidth + 1 && px > 30) { px -= 2; h1.style.fontSize = px + 'px'; }
    }
    function bilder() {
      if (!tab) return;
      document.getElementById('vorher').src = 'img/' + tab.dataset.bild + '-' + lang + '-a.png?v=3';
      document.getElementById('nachher').src = 'img/' + tab.dataset.bild + '-' + lang + '-b.png?v=3';
      document.getElementById('satz').textContent = T(tab.dataset.satz);
    }
    function uebersetzen() {
      setzeRoot();
      document.querySelectorAll('[data-i]').forEach(function (el) { el.innerHTML = T(el.dataset.i); });
      bilder(); schwarzZaehlen(); einpassen();
      // Titel und Beschreibung der Startseite in der gewählten Sprache
      if (document.querySelector('.hero')) {
        document.title = T('seitentitel');
        document.querySelector('meta[name="description"]').setAttribute('content', T('beschreibung'));
      }
    }

    // Sprache wählt die gemeinsame Kopfleiste (hm.js) für die ganze Seite
    window.addEventListener('hm-lang', function (e) { if (alle.includes(e.detail)) { lang = e.detail; uebersetzen(); } });

    if (stage) {
      const regler = document.getElementById('regler');
      const setze = function (v, gleiten) {
        stage.classList.toggle('gleiten', gleiten);
        regler.value = v;
        stage.style.setProperty('--pos', v + '%');
      };
      regler.addEventListener('input', function () { setze(regler.value, false); });
      document.querySelectorAll('.enden button').forEach(function (b) {
        b.addEventListener('click', function () { setze(b.dataset.pos, true); });
      });
      document.querySelectorAll('.tab').forEach(function (t) {
        t.addEventListener('click', function () {
          tab.setAttribute('aria-pressed', 'false');
          tab = t;
          tab.setAttribute('aria-pressed', 'true');
          bilder();
        });
      });
    }

    const secrets = Array.from(document.querySelectorAll('.secret'));
    secrets.forEach(function (s) {
      s.addEventListener('click', function () {
        s.setAttribute('aria-pressed', s.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
        schwarzZaehlen();
      });
    });
    const allesKnopf = document.getElementById('all');
    if (allesKnopf) allesKnopf.addEventListener('click', function () {
      secrets.forEach(function (s, i) {
        setTimeout(function () { s.setAttribute('aria-pressed', 'true'); schwarzZaehlen(); }, i * 130);
      });
    });

    uebersetzen();
    window.addEventListener('resize', einpassen);
    if (document.fonts) document.fonts.ready.then(einpassen);
    if (h1Teile) knipsen();
  });

  // ---------- Die Seite "knipsen": Rahmen ziehen, Blitz, das Stück erscheint und lässt sich schwärzen ----------
  function el(tag, klasse, text) {
    const e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (text) e.textContent = text;
    return e;
  }

  function ziehen(flaeche, beimZiehen, fertig) {
    let start = null;
    const punkt = function (e) {
      const r = flaeche.getBoundingClientRect();
      return { x: Math.max(0, Math.min(r.width, e.clientX - r.left)), y: Math.max(0, Math.min(r.height, e.clientY - r.top)) };
    };
    const kasten = function (p) { return { x: Math.min(start.x, p.x), y: Math.min(start.y, p.y), w: Math.abs(p.x - start.x), h: Math.abs(p.y - start.y) }; };
    flaeche.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      start = punkt(e);
      try { flaeche.setPointerCapture(e.pointerId); } catch (x) { /* egal */ }
    });
    flaeche.addEventListener('pointermove', function (e) { if (!start) return; const p = punkt(e); beimZiehen(kasten(p), start, p); });
    flaeche.addEventListener('pointerup', function (e) { if (!start) return; const p = punkt(e); const k = kasten(p); const von = start; start = null; fertig(k, von, p); });
    flaeche.addEventListener('pointercancel', function () { start = null; });
  }
  // ein paar Werkzeuge wie in der App, für das geknipste Bild
  const WERKZEUGE = [
    ['schwarz', 'b_schwarz', 'img/i-schwaerzen.png'],
    ['pixel', 'b_pixel', 'img/i-verpixeln.png'],
    ['marker', 'b_marker', 'img/i-marker.png'],
    ['pfeil', 'b_pfeil', 'img/i-pfeil.png'],
    ['rahmen', 'b_rahmen', 'M4 6h16v12H4z'],
    ['nummer', 'b_nummer', 'img/i-nummer.png']
  ];
  const SVG = 'http://www.w3.org/2000/svg';
  function svg(tag, werte) {
    const e = document.createElementNS(SVG, tag);
    Object.keys(werte).forEach(function (n) { e.setAttribute(n, werte[n]); });
    return e;
  }
  function zeichen(quelle) {
    if (quelle.charAt(0) !== 'M') { const i = el('img'); i.src = quelle; i.alt = ''; return i; }
    const s = svg('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2.2', 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'aria-hidden': 'true' });
    s.appendChild(svg('path', { d: quelle }));
    return s;
  }
  function pfeil(flaeche, von, bis, farbe) {
    farbe = farbe || '#ff244a';
    const w = Math.atan2(bis.y - von.y, bis.x - von.x);
    const spitze = function (winkel) { return (bis.x - 17 * Math.cos(w + winkel)) + ',' + (bis.y - 17 * Math.sin(w + winkel)); };
    flaeche.textContent = '';
    flaeche.appendChild(svg('line', { x1: von.x, y1: von.y, x2: bis.x - 11 * Math.cos(w), y2: bis.y - 11 * Math.sin(w), stroke: farbe, 'stroke-width': 5, 'stroke-linecap': 'round' }));
    flaeche.appendChild(svg('polygon', { points: bis.x + ',' + bis.y + ' ' + spitze(0.48) + ' ' + spitze(-0.48), fill: farbe }));
  }

  // Leiste bauen und das Bild so bedienen wie in der App: Wort antippen, über Text ziehen, daneben ein freier Kasten
  function woerterLesen(halter) {
    // die "Texterkennung" der Webseite: wo steht auf dem Bild welches Wort?
    const rahmen = halter.getBoundingClientRect();
    const zerlegen = (lang === 'ja' || lang === 'zh') && window.Intl && Intl.Segmenter
      ? function (t) { return Array.from(new Intl.Segmenter(lang, { granularity: 'word' }).segment(t)).filter(function (s) { return s.isWordLike; }).map(function (s) { return [s.index, s.segment]; }); }
      : function (t) { return Array.from(t.matchAll(/\S+/g), function (m) { return [m.index, m[0]]; }); };
    const baum = document.createTreeWalker(halter.querySelector('.k-seite'), NodeFilter.SHOW_TEXT);
    const bereich = document.createRange();
    const zeilen = [];
    let knoten;
    while ((knoten = baum.nextNode())) {
      const block = knoten.parentElement.closest('p,h1,h2,h3,li,div,section,header,footer,nav,main');
      const geheim = knoten.parentElement.closest('.secret');
      zerlegen(knoten.nodeValue).forEach(function (teil) {
        bereich.setStart(knoten, teil[0]);
        bereich.setEnd(knoten, teil[0] + teil[1].length);
        const r = bereich.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const w = { el: knoten.parentElement, x: r.left - rahmen.left, y: r.top - rahmen.top, w: r.width, h: r.height, text: teil[1], privat: !!geheim || teil[1].includes('@') };
        const mx = w.x + w.w / 2, my = w.y + w.h / 2;
        if (mx < 0 || my < 0 || mx > rahmen.width || my > rahmen.height) return;   // nicht auf dem Ausschnitt
        let z = zeilen.find(function (q) { return q.block === block && Math.abs(q.mitte - my) < w.h / 2; });
        if (!z) { z = { block: block, mitte: my, w: [] }; zeilen.push(z); }
        z.w.push(w);
      });
    }
    zeilen.sort(function (a, b) { return a.mitte - b.mitte; });
    return zeilen;
  }
  function huelle(liste) {
    const x = Math.min.apply(null, liste.map(function (w) { return w.x; }));
    const y = Math.min.apply(null, liste.map(function (w) { return w.y; }));
    return { x: x, y: y, w: Math.max.apply(null, liste.map(function (w) { return w.x + w.w; })) - x, h: Math.max.apply(null, liste.map(function (w) { return w.y + w.h; })) - y };
  }
  function weiter(k, dx, dy) { return { x: k.x - dx, y: k.y - dy, w: k.w + 2 * dx, h: k.h + 2 * dy }; }
  function drin(k, p, rand) { return p.x >= k.x - rand && p.x <= k.x + k.w + rand && p.y >= k.y - rand && p.y <= k.y + k.h + rand; }

  function bearbeiten(halter) {
    const leiste = el('div', 'k-leiste');
    leiste.dir = 'ltr';
    const name = el('p', 'k-name', T('b_schwarz'));
    const extra = el('div', 'k-extra');
    const auto = el('button', 'pill yellow');
    const alle = el('button', 'pill yellow');
    auto.type = alle.type = 'button';
    auto.hidden = alle.hidden = true;
    // Farben wie in der App; der Marker merkt sich seine eigene (Gelb auf Gelb sieht man sonst nicht)
    const punkte = el('div', 'k-farben');
    punkte.dir = 'ltr';
    const FARBEN = ['#ff244a', '#ffd60a', '#ff8a00', '#30d158', '#2e6bff', '#a24bff', '#ffffff', '#000000'];
    const farbe = { marker: '#ffd60a', sonst: '#ff244a' };
    function aktuell() { return werkzeug === 'marker' ? farbe.marker : farbe.sonst; }
    FARBEN.forEach(function (f, i) {
      const b = el('button', 'k-farbe');
      b.type = 'button';
      b.dataset.farbe = f;
      b.style.backgroundColor = f;
      b.setAttribute('aria-label', T('k_farbe') + ' ' + (i + 1));
      b.addEventListener('click', function () { farbe[werkzeug === 'marker' ? 'marker' : 'sonst'] = f; zeigeExtra(); });
      punkte.appendChild(b);
    });
    function faerben(m, f) {
      m.dataset.farbe = f;
      if (m.classList.contains('k-marker')) m.style.backgroundColor = f + '73';
      else if (m.classList.contains('k-rahmen')) m.style.borderColor = f;
      else if (m.classList.contains('k-nummer')) {
        m.style.backgroundColor = f;
        m.style.color = f === '#ffffff' || f === '#ffd60a' || f === '#30d158' ? '#000' : '#fff';
      }
    }
    // schon Gesetztes mit einer anderen Farbe antippen färbt es um (wie in der App)
    function umfaerben(m) {
      const neu = m.cloneNode(true);
      faerben(neu, aktuell());
      m.remove();
      halter.appendChild(neu);
      fertig([neu], [m]);
    }
    extra.append(punkte, auto, alle);
    let werkzeug = 'schwarz';
    let zeilen = null;
    let gleiche = [];
    const schritte = [];   // für "Rückgängig"
    function lesen() { if (!zeilen) zeilen = woerterLesen(halter); return zeilen; }
    function wortAn(p) {
      let fund = null;
      lesen().forEach(function (z, i) { z.w.forEach(function (w, j) { if (!fund && drin(w, p, 2)) fund = { z: i, w: j }; }); });
      return fund;
    }
    function naechstes(p) {
      let best = null, abstand = Infinity;
      lesen().forEach(function (z, i) {
        z.w.forEach(function (w, j) {
          const d = Math.abs(p.y - z.mitte) * 8 + Math.max(0, w.x - p.x, p.x - w.x - w.w);
          if (d < abstand) { abstand = d; best = { z: i, w: j }; }
        });
      });
      return best;
    }
    const familie = function () { return werkzeug === 'marker' ? '.k-marker' : '.k-schwarz, .k-pixel'; };
    const textWerkzeug = function () { return werkzeug === 'schwarz' || werkzeug === 'pixel' || werkzeug === 'marker'; };

    function lage(m) { return { x: parseFloat(m.style.left), y: parseFloat(m.style.top), w: parseFloat(m.style.width), h: parseFloat(m.style.height) }; }
    // liegt der neue Rahmen direkt neben einem vorhandenen, wird daraus einer statt zwei, die sich überlappen
    function verbinden(m) {
      const weg = [];
      let k = lage(m), nochmal = true;
      while (nochmal) {
        nochmal = false;
        halter.querySelectorAll('.k-rahmen.k-marke').forEach(function (x) {
          if (x === m || !x.parentNode || x.dataset.farbe !== m.dataset.farbe) return;
          const r = lage(x);
          const zeile = Math.abs(r.y + r.h / 2 - k.y - k.h / 2) < Math.min(r.h, k.h) / 2;
          if (!zeile || Math.max(r.x, k.x) - Math.min(r.x + r.w, k.x + k.w) > 9) return;
          const x0 = Math.min(r.x, k.x), y0 = Math.min(r.y, k.y);
          k = { x: x0, y: y0, w: Math.max(r.x + r.w, k.x + k.w) - x0, h: Math.max(r.y + r.h, k.y + k.h) - y0 };
          x.remove();
          weg.push(x);
          nochmal = true;
        });
      }
      legen(m, k);
      return weg;
    }
    // Verpixeln wie in der App: der Inhalt in groben Klötzen (hier aus den Wörtern darunter neu gezeichnet)
    function pixeln(m, k) {
      const drunter = [].concat.apply([], imKasten(k));
      if (!drunter.length) return;
      const gross = document.createElement('canvas');
      gross.width = Math.max(1, Math.round(k.w));
      gross.height = Math.max(1, Math.round(k.h));
      const g = gross.getContext('2d');
      let grund = '#000';
      for (let e = drunter[0].el; e; e = e.parentElement) {
        const f = getComputedStyle(e).backgroundColor;
        if (f !== 'transparent' && f !== 'rgba(0, 0, 0, 0)') { grund = f; break; }
      }
      g.fillStyle = grund;
      g.fillRect(0, 0, gross.width, gross.height);
      g.textBaseline = 'middle';
      drunter.forEach(function (w) {
        const s = getComputedStyle(w.el);
        g.font = s.fontWeight + ' ' + Math.round(w.h * 0.8) + 'px ' + s.fontFamily;
        g.fillStyle = s.color;
        g.fillText(w.text, w.x - k.x, w.y - k.y + w.h / 2, w.w);
      });
      const hoehe = Math.min.apply(null, drunter.map(function (w) { return w.h; }));
      const klotz = Math.max(5, hoehe / 3.2);
      const klein = document.createElement('canvas');
      klein.width = Math.max(1, Math.round(k.w / klotz));
      klein.height = Math.max(1, Math.round(k.h / klotz));
      const h = klein.getContext('2d');
      h.imageSmoothingQuality = 'high';
      h.drawImage(gross, 0, 0, klein.width, klein.height);
      m.classList.add('k-echt');
      m.appendChild(klein);
    }
    function marke(art, k) {
      const m = el('div', 'k-marke k-' + art);
      if (k) legen(m, k);
      halter.appendChild(m);
      if (art === 'pixel' && k) pixeln(m, k);
      if (art === 'marker' || art === 'rahmen' || art === 'nummer') faerben(m, aktuell());
      return m;
    }
    function balken(liste) { return marke(werkzeug, weiter(huelle(liste), 2, 0)); }
    // von Wort bis Wort, wie beim Markieren von Text: gerade Balken je Zeile
    function strecke(a, b) {
      if (a.z > b.z || (a.z === b.z && a.w > b.w)) { const t = a; a = b; b = t; }
      const aus = [];
      for (let i = a.z; i <= b.z; i++) {
        const w = zeilen[i].w.slice(i === a.z ? a.w : 0, i === b.z ? b.w + 1 : undefined);
        if (w.length) aus.push(balken(w));
      }
      return aus;
    }
    function imKasten(k) {
      const aus = [];
      lesen().forEach(function (z) {
        const w = z.w.filter(function (x) { return drin(k, { x: x.x + x.w / 2, y: x.y + x.h / 2 }, 0); });
        if (w.length) aus.push(w);
      });
      return aus;
    }
    function fertig(neu, weg) {
      schritte.push({ neu: neu, weg: weg });
      nummerieren();
    }
    function entfernen(m) { m.remove(); fertig([], [m]); }
    function nummerieren() { halter.querySelectorAll('.k-nummer').forEach(function (n, i) { n.textContent = i + 1; }); }
    function zurueck() {
      const s = schritte.pop();
      if (!s) return;
      s.neu.forEach(function (m) { m.remove(); });
      s.weg.forEach(function (m) { halter.appendChild(m); });
      nummerieren();
      gleiche = [];
      zeigeExtra();
    }
    function verdeckt(w) {
      return Array.from(halter.querySelectorAll(familie())).some(function (m) {
        return drin({ x: parseFloat(m.style.left), y: parseFloat(m.style.top), w: parseFloat(m.style.width), h: parseFloat(m.style.height) }, { x: w.x + w.w / 2, y: w.y + w.h / 2 }, 0);
      });
    }
    function privates() {
      const aus = [];
      lesen().forEach(function (z) {
        const w = z.w.filter(function (x) { return x.privat && !verdeckt(x); });
        if (w.length) aus.push(w);
      });
      return aus;
    }
    function zeigeExtra() {
      punkte.hidden = werkzeug === 'schwarz' || werkzeug === 'pixel';
      punkte.querySelectorAll('.k-farbe').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.farbe === aktuell() ? 'true' : 'false'); });
      const zu = werkzeug === 'schwarz' || werkzeug === 'pixel';
      auto.textContent = T(werkzeug === 'pixel' ? 'k_auto_p' : 'k_auto_s');
      auto.hidden = !zu || !zeilen || !privates().length;
      alle.hidden = !textWerkzeug() || !gleiche.length;
      alle.textContent = T('k_alle').replace('{n}', gleiche.length + 1);
    }
    auto.addEventListener('click', function () { fertig(privates().map(balken), []); zeigeExtra(); });
    alle.addEventListener('click', function () {
      fertig(gleiche.filter(function (w) { return !verdeckt(w); }).map(function (w) { return balken([w]); }), []);
      gleiche = [];
      zeigeExtra();
    });

    // Rahmen sitzt eng um Wörter, großzügig Gezogenes bleibt wie es ist
    function rahmenSetzen(k) {
      const w = [].concat.apply([], imKasten(k));
      if (w.length) {
        const h = huelle(w);
        if (k.w <= h.w + 56 && k.h <= h.h * 2 + 16) return marke('rahmen', weiter(h, 3, 1));
      }
      return marke('rahmen', k);
    }
    // Nummern stellen sich mittig vor die Textzeile und untereinander in eine Spalte, nie auf ein Wort
    function nummerSetzen(p) {
      let x = p.x, y = p.y;
      const z = lesen().find(function (q) { const h = huelle(q.w); return p.y >= h.y - 8 && p.y <= h.y + h.h + 8 && p.x >= h.x - 120 && p.x <= h.x + h.w + 150; });
      const spalte = Array.from(halter.querySelectorAll('.k-nummer')).find(function (n) { return Math.abs(parseFloat(n.style.left) - p.x) <= 45; });
      if (z) {
        const h = huelle(z.w);
        y = h.y + h.h / 2;
        if (p.x > h.x + h.w) x = Math.max(p.x, h.x + h.w + 30);
        else if (p.x >= h.x - 120) x = h.x - 30;
      }
      if (spalte) x = parseFloat(spalte.style.left);
      // Luft zu Rahmen: eine Nummer klebt nie an einem Rahmen
      halter.querySelectorAll('.k-rahmen.k-marke').forEach(function (r) {
        const l = parseFloat(r.style.left), t = parseFloat(r.style.top), b = parseFloat(r.style.width), h = parseFloat(r.style.height);
        if (x > l - 27 && x < l + b + 27 && y > t - 27 && y < t + h + 27) x = x < l + b / 2 ? l - 27 : l + b + 27;
      });
      const belegt = function () {
        return Array.from(halter.querySelectorAll('.k-nummer')).some(function (n) { return Math.hypot(parseFloat(n.style.left) - x, parseFloat(n.style.top) - y) < 28; });
      };
      for (let i = 0; i < 20 && belegt(); i++) y += 6;
      const n = marke('nummer');
      n.style.left = Math.max(15, x) + 'px';
      n.style.top = y + 'px';
      return n;
    }

    // ---- Maus und Finger ----
    let start = null, anker = null, vorschau = [];
    function punkt(e) {
      const r = halter.getBoundingClientRect();
      return { x: Math.max(0, Math.min(r.width, e.clientX - r.left)), y: Math.max(0, Math.min(r.height, e.clientY - r.top)) };
    }
    function kasten(p) { return { x: Math.min(start.x, p.x), y: Math.min(start.y, p.y), w: Math.abs(p.x - start.x), h: Math.abs(p.y - start.y) }; }
    function leeren() { vorschau.forEach(function (m) { m.remove(); }); vorschau = []; }
    function zeichnen(p) {
      leeren();
      const k = kasten(p);
      if (anker) vorschau = strecke(anker, naechstes(p));
      else if (textWerkzeug()) {
        const w = imKasten(k);
        vorschau = w.length ? w.map(balken) : [marke(werkzeug, k)];
      } else if (werkzeug === 'rahmen') vorschau = [rahmenSetzen(k)];
      else if (werkzeug === 'pfeil') {
        const s = svg('svg', { 'class': 'k-pfeil', width: '100%', height: '100%' });
        pfeil(s, start, p, aktuell());
        halter.appendChild(s);
        vorschau = [s];
      }
    }
    halter.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      try { halter.setPointerCapture(e.pointerId); } catch (x) { /* egal */ }
      start = punkt(e);
      anker = textWerkzeug() ? wortAn(start) : null;
    });
    halter.addEventListener('pointermove', function (e) {
      const p = punkt(e);
      if (!start) { halter.style.cursor = werkzeug !== 'pfeil' && werkzeug !== 'nummer' && wortAn(p) ? 'pointer' : ''; return; }
      if (Math.abs(p.x - start.x) > 5 || Math.abs(p.y - start.y) > 5 || vorschau.length) zeichnen(p);
    });
    halter.addEventListener('pointercancel', function () { leeren(); start = null; });
    halter.addEventListener('pointerup', function (e) {
      if (!start) return;
      const p = punkt(e), k = kasten(p), klick = k.w <= 5 && k.h <= 5;
      gleiche = [];
      if (werkzeug === 'nummer') {
        const da = Array.from(halter.querySelectorAll('.k-nummer')).find(function (n) { return Math.hypot(parseFloat(n.style.left) - p.x, parseFloat(n.style.top) - p.y) < 16; });
        if (!da) fertig([nummerSetzen(p)], []); else if (da.dataset.farbe !== aktuell()) umfaerben(da); else entfernen(da);
      } else if (klick) {
        leeren();
        // nochmal antippen nimmt es wieder weg
        const wahl = werkzeug === 'rahmen' ? '.k-rahmen.k-marke' : werkzeug === 'pfeil' ? '' : familie();
        const da = wahl && Array.from(halter.querySelectorAll(wahl)).reverse().find(function (m) {
          return drin({ x: parseFloat(m.style.left), y: parseFloat(m.style.top), w: parseFloat(m.style.width), h: parseFloat(m.style.height) }, p, 2);
        });
        const wort = wortAn(p);
        if (da && da.dataset.farbe && da.dataset.farbe !== aktuell()) umfaerben(da);
        else if (da) entfernen(da);
        else if (wort && werkzeug !== 'pfeil') {
          const w = zeilen[wort.z].w[wort.w];
          if (werkzeug === 'rahmen') { const m = marke('rahmen', weiter(w, 3, 1)); fertig([m], verbinden(m)); }
          else fertig([balken([w])], []);
          // steht das Wort noch woanders? Dann "Alle gleichen" anbieten
          if (textWerkzeug() && w.text.length >= 3) {
            zeilen.forEach(function (z) { z.w.forEach(function (x) { if (x !== w && x.text === w.text && !verdeckt(x)) gleiche.push(x); }); });
          }
        }
      } else {
        zeichnen(p);
        const neu = vorschau;
        vorschau = [];
        if (neu.length) fertig(neu, werkzeug === 'rahmen' ? verbinden(neu[0]) : []);
      }
      start = null;
      anker = null;
      zeigeExtra();
    });

    function knopf(schluessel, quelle) {
      const b = el('button', 'k-werkzeug');
      b.type = 'button';
      b.title = T(schluessel);
      b.setAttribute('aria-label', T(schluessel));
      b.appendChild(zeichen(quelle));
      leiste.appendChild(b);
      return b;
    }
    zeigeExtra();
    WERKZEUGE.forEach(function (wz, i) {
      const b = knopf(wz[1], wz[2]);
      b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
      b.addEventListener('click', function () {
        werkzeug = wz[0];
        leiste.querySelectorAll('[aria-pressed]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        name.textContent = T(wz[1]);
        gleiche = [];
        zeigeExtra();
      });
    });
    knopf('b_zurueck', 'M9 7 4 12l5 5M4 12h10a6 6 0 0 1 6 6').addEventListener('click', zurueck);

    // nach dem Einblenden einmal lesen, dann weiß die Leiste, ob es Privates gibt
    function start_() { lesen(); zeigeExtra(); }
    return { leiste: leiste, name: name, extra: extra, zurueck: zurueck, lesen: start_ };
  }

  function legen(e, k) { e.style.left = k.x + 'px'; e.style.top = k.y + 'px'; e.style.width = k.w + 'px'; e.style.height = k.h + 'px'; }

  function knipsen() {
    const oben = document.querySelector('.hero .knips');
    const unten = oben.cloneNode(true);
    unten.classList.add('schwebt');
    unten.hidden = true;
    document.body.appendChild(unten);
    // schwebender Knopf nur, wenn weder der obere Knopf noch der Abschluss zu sehen ist
    const sicht = new Map();
    const wache = new IntersectionObserver(function (en) {
      en.forEach(function (e) { sicht.set(e.target, e.isIntersecting); });
      unten.hidden = Array.from(sicht.values()).includes(true);
    });
    wache.observe(oben);
    wache.observe(document.querySelector('.end'));

    let offen = null;
    let rueckgaengig = null;
    function zu() { rueckgaengig = null; if (offen) { offen.remove(); offen = null; document.removeEventListener('keydown', taste); } }
    function ganz() { return { x: 0, y: 0, w: root.clientWidth, h: window.innerHeight }; }
    function taste(e) {
      if (e.key === 'Escape') zu();
      else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && offen && rueckgaengig) { e.preventDefault(); rueckgaengig(); }
      else if (e.key === 'Enter' && offen && offen.classList.contains('k-ov')) { e.preventDefault(); aufnehmen(ganz()); }
    }
    function start() {
      zu();
      const ov = el('div', 'k-ov');
      ov.appendChild(el('div', 'k-hinweis', T('k_hint')));
      const rahmen = el('div', 'k-rahmen');
      const mass = el('span', 'k-mass');
      rahmen.appendChild(mass);
      rahmen.hidden = true;
      ov.appendChild(rahmen);
      ziehen(ov, function (k) {
        ov.classList.add('zieht'); rahmen.hidden = false; legen(rahmen, k);
        mass.textContent = Math.round(k.w) + ' × ' + Math.round(k.h);
      }, function (k) {
        aufnehmen(k.w < 24 || k.h < 24 ? ganz() : k);   // nur geklickt = ganzer Bildschirm
      });
      document.body.appendChild(ov);
      offen = ov;
      document.addEventListener('keydown', taste);
    }

    // eine Kopie der Seite, so verschoben, dass genau der gewählte Ausschnitt sichtbar ist
    function kopie(k) {
      const bild = el('div', 'k-bild');
      bild.style.width = k.w + 'px';
      bild.style.height = k.h + 'px';
      const seite = el('div', 'k-seite');
      seite.style.width = document.body.clientWidth + 'px';
      seite.style.left = -(k.x + window.scrollX) + 'px';
      seite.style.top = -(k.y + window.scrollY) + 'px';
      seite.dir = root.dir;
      document.querySelectorAll('body > header, body > main, body > footer').forEach(function (teil) {
        const c = teil.cloneNode(true);
        c.setAttribute('inert', '');
        seite.appendChild(c);
      });
      const band = document.querySelector('.band > div');
      const bandKopie = seite.querySelector('.band > div');
      if (band && bandKopie) { bandKopie.style.animation = 'none'; bandKopie.style.transform = getComputedStyle(band).transform; }
      const st = document.querySelector('.stage');
      if (st) seite.querySelector('.stage').style.setProperty('--pos', st.style.getPropertyValue('--pos') || '62%');
      seite.querySelector('h1').style.fontSize = document.querySelector('h1').style.fontSize;
      bild.appendChild(seite);
      return bild;
    }

    function aufnehmen(k) {
      zu();
      const bild = kopie(k);
      const blitz = el('div', 'k-blitz');
      document.body.appendChild(blitz);
      setTimeout(function () { blitz.remove(); }, 400);

      const fenster = el('div', 'k-fenster');
      fenster.setAttribute('role', 'dialog');
      const karte = el('div', 'k-karte');
      karte.appendChild(el('h2', '', T('k_title')));
      karte.appendChild(el('p', '', T('k_note')));
      const halter = el('div', 'k-halter');
      halter.appendChild(bild);
      const werk = bearbeiten(halter);
      rueckgaengig = werk.zurueck;
      karte.appendChild(werk.leiste);
      karte.appendChild(werk.name);
      karte.appendChild(werk.extra);
      karte.appendChild(halter);
      const knoepfe = el('div', 'k-knoepfe');
      const nochmal = el('button', 'pill yellow', T('k_again'));
      const schluss = el('button', 'pill', T('k_close'));
      nochmal.type = schluss.type = 'button';
      nochmal.addEventListener('click', start);
      schluss.addEventListener('click', zu);
      knoepfe.append(nochmal, schluss);
      karte.appendChild(knoepfe);
      fenster.appendChild(karte);
      document.body.appendChild(fenster);
      offen = fenster;
      document.addEventListener('keydown', taste);

      const mal = Math.min(1, (karte.clientWidth - 48) / k.w, window.innerHeight * 0.48 / k.h);
      halter.style.width = k.w * mal + 'px';
      halter.style.height = k.h * mal + 'px';
      bild.style.transform = 'scale(' + mal + ')';
      werk.lesen();
      nochmal.focus({ preventScroll: true });
    }

    oben.addEventListener('click', start);
    unten.addEventListener('click', start);
  }
})();
