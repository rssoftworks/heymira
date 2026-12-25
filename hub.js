// Hauptseite: „Zieh den Stecker“ – beide Apps arbeiten weiter, auch wenn das Internet aus ist.
(function () {
  var T = {
    de: { say: 'Bin in zehn Minuten da. Bringst du schon mal den Kaffee mit?', on: 'läuft auf deinem PC', off: 'läuft weiter', yes: 'Internet an. Braucht trotzdem keiner.', no: 'Internet aus. Juckt uns nicht.' },
    en: { say: 'Be there in ten minutes. Can you grab the coffee already?', on: 'runs on your PC', off: 'still running', yes: 'Internet on. Nobody needs it anyway.', no: 'Internet off. We could not care less.' }
  };
  var MEHR = {"es": ["funciona en tu PC", "sigue funcionando", "Internet encendido. Aun así nadie lo necesita.", "Sin internet. Nos da igual."], "fr": ["tourne sur ton PC", "continue de tourner", "Internet allumé. Personne n’en a besoin.", "Internet coupé. On s’en moque."], "it": ["gira sul tuo PC", "va avanti", "Internet acceso. Tanto non serve a nessuno.", "Internet spento. Non ci tocca."], "ja": ["PC上で動作中", "動き続けます", "ネット接続中。でも誰も使いません。", "ネット切断。まったく平気です。"], "zh": ["在你的电脑上运行", "照常运行", "网络已开。其实用不上。", "网络已断。毫不在乎。"], "ar": ["يعمل على حاسوبك", "ما زال يعمل", "الإنترنت متصل. ولا أحد يحتاجه.", "الإنترنت مقطوع. لا يهمنا."], "ru": ["работает на твоём ПК", "продолжает работать", "Интернет включён. Всё равно он не нужен.", "Интернета нет. Нам всё равно."]};
  Object.keys(MEHR).forEach(function (k) { var m = MEHR[k]; T[k] = { say: T.en.say, on: m[0], off: m[1], yes: m[2], no: m[3] }; });
  var root = document.documentElement;
  var net = document.getElementById('net'), typed = document.getElementById('typed'), verdict = document.getElementById('verdict');
  var plug = document.querySelector('.plug'), secrets = document.querySelectorAll('.secret');
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var online = true, tick = 0;
  function t() { return T[root.dataset.lang] || T.en; }
  function paint() {
    verdict.textContent = online ? t().yes : t().no;
    document.querySelectorAll('.demo .state').forEach(function (s) { s.textContent = online ? t().on : t().off; });
  }
  function step() {
    var text = t().say, n = tick % (text.length + 45);
    typed.textContent = text.slice(0, n);
    var hidden = Math.floor((tick % 90) / 18);
    secrets.forEach(function (s, i) { s.classList.toggle('on', i % 3 < hidden); });
    tick++;
  }
  net.addEventListener('click', function () {
    online = !online;
    net.setAttribute('aria-checked', String(online));
    plug.classList.toggle('off', !online);
    paint();
  });
  window.addEventListener('hm-lang', function () { paint(); if (still) typed.textContent = t().say; });
  paint();
  if (still) { typed.textContent = t().say; secrets.forEach(function (s) { s.classList.add('on'); }); return; }
  setInterval(step, 55);
})();
