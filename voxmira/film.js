// Vorführung „So funktioniert Voxmira“ (~60 s, 5 Szenen, läuft endlos) – Skript siehe EINFUEHRUNGSVIDEO.md
// Ein zusammenhängender Chat mit Mira: Sie fragt, man antwortet per Diktat.
(function () {
  const T = {
    de: {
      idle: 'Bereit', rec: 'Ich höre zu …', busy: 'Wird erkannt …', done: 'Eingefügt ✓',
      en: 'Englisch – ich höre zu …', free: 'Freihand – antippen zum Beenden', send: '· wird abgeschickt ↵',
      ctrl: 'Strg', hands: '🙌 Hände frei', online: 'online', ph: 'Nachricht schreiben …', next: 'Weiter ›',
      m1: 'Hey! Kommst du heute Abend zum Essen? 🍝',
      say1: 'Ja, sehr gerne! Ich bin so gegen acht bei dir.',
      s1: ['Halte die rechte Strg-Taste gedrückt …', '… und sprich ganz normal.', 'Loslassen –', '– und der Text steht da. In jedem Programm.'],
      m2: 'Super! Mein Kollege Tom aus London kommt auch. Er liest mit – schreib ruhig auf Englisch 😊',
      say2: 'Schön, ich freue mich schon, Tom kennenzulernen! Ich bringe einen guten Wein mit.',
      out2: 'Great, I’m looking forward to meeting Tom! I’ll bring a good bottle of wine.',
      s2: ['Strg halten + Shift drücken:', 'Du sprichst Deutsch …', '… und Voxmira schreibt Englisch.'],
      m3: 'Perfekt! Kannst du noch einen Nachtisch mitbringen? 🍰',
      say3: 'Klar, ich mache Tiramisu. Bis heute Abend!',
      s3: ['Beim Sprechen Enter drücken …', '… und die Nachricht ist sofort abgeschickt.'], hint3: 'Oder am Ende „absenden“ sagen.',
      m4: 'Wie war eigentlich dein Tag?',
      say4: 'Ziemlich voll. Vormittags zwei Meetings, danach habe ich die Präsentation fertig gemacht. Jetzt freue ich mich richtig auf heute Abend.',
      s4: ['Zweimal kurz tippen = Freihand.', 'Sprich, so lange du willst.', 'Einmal tippen beendet.'],
      s5: ['Sag einfach, was du brauchst.', 'Vertippt? Strg + Rücktaste entfernt den letzten Text.', 'Alles bleibt auf deinem PC. 100 % offline.'],
      punch: 'Taste halten. <span class="grad">Sprechen.</span> Loslassen.',
      cards: ['„neue Zeile“', '„Fragezeichen“', '„lösch den letzten Satz“'], undo: 'Strg + ⌫ = letzter Text weg',
      sum: ['Rechte Strg-Taste halten, sprechen, loslassen – der Text steht da. In jedem Programm.',
            'Strg halten + Shift drücken: Du sprichst Deutsch, Voxmira schreibt Englisch.',
            'Beim Sprechen Enter drücken – die Nachricht ist sofort abgeschickt.',
            'Zweimal kurz tippen = Freihand. Einmal tippen beendet.',
            'Alles bleibt auf deinem PC. 100 % offline.'],
    },
    en: {
      idle: 'Ready', rec: 'Listening …', busy: 'Recognizing …', done: 'Inserted ✓',
      en: 'English – listening …', free: 'Hands-free – tap to stop', send: '· sending ↵',
      ctrl: 'Ctrl', hands: '🙌 Hands-free', online: 'online', ph: 'Type a message …', next: 'Next ›',
      m1: 'Hey! Are you coming over for dinner tonight? 🍝',
      say1: 'Yes, I’d love to! I’ll be at your place around eight.',
      s1: ['Hold the right Ctrl key …', '… and just talk.', 'Release –', '– and your text appears. In any app.'],
      m2: 'Great! My colleague Tom from London is coming too. He’s reading along 😊',
      say2: 'Schön, ich freue mich schon, Tom kennenzulernen! Ich bringe einen guten Wein mit.',
      out2: 'Great, I’m looking forward to meeting Tom! I’ll bring a good bottle of wine.',
      s2: ['Hold Ctrl + press Shift:', 'You speak German …', '… Voxmira writes English.'],
      m3: 'Perfect! Could you bring a dessert too? 🍰',
      say3: 'Sure, I’ll make tiramisu. See you tonight!',
      s3: ['Press Enter while speaking …', '… and the message is sent right away.'], hint3: 'Or say “send” at the end.',
      m4: 'How was your day, by the way?',
      say4: 'Pretty busy. Two meetings in the morning, then I finished the presentation. Now I’m really looking forward to tonight.',
      s4: ['Tap twice = hands-free.', 'Talk as long as you like.', 'One tap to finish.'],
      s5: ['Just say what you need.', 'Mistake? Ctrl + Backspace removes the last text.', 'Everything stays on your PC. 100% offline.'],
      punch: 'Hold. <span class="grad">Speak.</span> Release.',
      cards: ['“new line”', '“question mark”', '“delete the last sentence”'], undo: 'Ctrl + ⌫ = last text gone',
      sum: ['Hold the right Ctrl key, talk, release – your text appears. In any app.',
            'Hold Ctrl + press Shift: you speak German, Voxmira writes English.',
            'Press Enter while speaking – the message is sent right away.',
            'Tap twice = hands-free. One tap to finish.',
            'Everything stays on your PC. 100% offline.'],
    },
  };
  // Weitere Sprachen: Erklärtexte übersetzt. Chat und Diktat bleiben Englisch/Deutsch, weil Voxmira nur diese beiden versteht.
  const MEHR = {"es": {"idle": "Listo", "rec": "Escuchando …", "busy": "Reconociendo …", "done": "Insertado ✓", "en": "Inglés: escuchando …", "free": "Manos libres: toca para terminar", "send": "· enviando ↵", "hands": "🙌 Manos libres", "online": "en línea", "ph": "Escribe un mensaje …", "next": "Siguiente ›", "hint3": "O di «send» al final.", "undo": "Ctrl + ⌫ = borra el último texto", "s1": ["Mantén la tecla Ctrl derecha …", "… y habla con normalidad.", "Suelta", "y el texto aparece. En cualquier programa."], "s2": ["Mantén Ctrl + pulsa Shift:", "Hablas en alemán …", "… Voxmira escribe en inglés."], "s3": ["Pulsa Enter mientras hablas …", "… y el mensaje se envía al instante."], "s4": ["Dos toques = manos libres.", "Habla todo lo que quieras.", "Un toque para terminar."], "s5": ["Di simplemente lo que necesitas.", "¿Error? Ctrl + Retroceso borra el último texto.", "Todo se queda en tu PC. 100 % sin conexión."], "punch": "Mantén. <span class=\"grad\">Habla.</span> Suelta.", "sum": ["Mantén Ctrl derecha, habla, suelta: el texto aparece.", "Ctrl + Shift: hablas en alemán y se escribe en inglés.", "Enter mientras hablas: el mensaje se envía.", "Dos toques = manos libres. Un toque termina.", "Todo se queda en tu PC. 100 % sin conexión."]}, "fr": {"idle": "Prêt", "rec": "J’écoute …", "busy": "Reconnaissance …", "done": "Inséré ✓", "en": "Anglais : j’écoute …", "free": "Mains libres : touche pour arrêter", "send": "· envoi ↵", "hands": "🙌 Mains libres", "online": "en ligne", "ph": "Écris un message …", "next": "Suivant ›", "hint3": "Ou dis « send » à la fin.", "undo": "Ctrl + ⌫ = dernier texte effacé", "s1": ["Maintiens la touche Ctrl droite …", "… et parle normalement.", "Relâche", "et le texte est là. Dans n’importe quel programme."], "s2": ["Maintiens Ctrl + Shift :", "Tu parles allemand …", "… Voxmira écrit en anglais."], "s3": ["Appuie sur Enter en parlant …", "… et le message part aussitôt."], "s4": ["Deux appuis = mains libres.", "Parle aussi longtemps que tu veux.", "Un appui pour finir."], "s5": ["Dis simplement ce qu’il te faut.", "Une erreur ? Ctrl + Retour efface le dernier texte.", "Tout reste sur ton PC. 100 % hors ligne."], "punch": "Maintiens. <span class=\"grad\">Parle.</span> Relâche.", "sum": ["Maintiens Ctrl droite, parle, relâche : le texte apparaît.", "Ctrl + Shift : tu parles allemand, il écrit en anglais.", "Enter en parlant : le message part.", "Deux appuis = mains libres. Un appui termine.", "Tout reste sur ton PC. 100 % hors ligne."]}, "it": {"idle": "Pronto", "rec": "In ascolto …", "busy": "Riconoscimento …", "done": "Inserito ✓", "en": "Inglese: in ascolto …", "free": "Mani libere: tocca per finire", "send": "· invio ↵", "hands": "🙌 Mani libere", "online": "online", "ph": "Scrivi un messaggio …", "next": "Avanti ›", "hint3": "Oppure di’ «send» alla fine.", "undo": "Ctrl + ⌫ = via l’ultimo testo", "s1": ["Tieni premuto il Ctrl destro …", "… e parla normalmente.", "Rilascia", "e il testo è lì. In qualsiasi programma."], "s2": ["Tieni Ctrl + premi Shift:", "Parli tedesco …", "… Voxmira scrive in inglese."], "s3": ["Premi Enter mentre parli …", "… e il messaggio parte subito."], "s4": ["Due tocchi = mani libere.", "Parla quanto vuoi.", "Un tocco per finire."], "s5": ["Di’ semplicemente ciò che ti serve.", "Errore? Ctrl + Backspace toglie l’ultimo testo.", "Tutto resta sul tuo PC. 100% offline."], "punch": "Tieni. <span class=\"grad\">Parla.</span> Rilascia.", "sum": ["Tieni Ctrl destro, parla, rilascia: il testo appare.", "Ctrl + Shift: parli tedesco, scrive in inglese.", "Enter mentre parli: il messaggio parte.", "Due tocchi = mani libere. Un tocco termina.", "Tutto resta sul tuo PC. 100% offline."]}, "ja": {"idle": "待機中", "rec": "聞いています…", "busy": "認識中…", "done": "入力しました ✓", "en": "英語 – 聞いています…", "free": "ハンズフリー – タップで終了", "send": "· 送信中 ↵", "hands": "🙌 ハンズフリー", "online": "オンライン", "ph": "メッセージを入力…", "next": "次へ ›", "hint3": "最後に「send」と言ってもOK。", "undo": "Ctrl + ⌫ で直前の文章を削除", "s1": ["右Ctrlキーを押して…", "…普通に話すだけ。", "離すと…", "…文字が入ります。どのアプリでも。"], "s2": ["CtrlとShiftを押して：", "ドイツ語で話すと…", "…英語で入力されます。"], "s3": ["話しながらEnterを押すと…", "…すぐに送信されます。"], "s4": ["2回タップでハンズフリー。", "好きなだけ話せます。", "1回タップで終了。"], "s5": ["必要なことを言うだけ。", "間違えたら Ctrl + Backspace で削除。", "すべてPC内に。100%オフライン。"], "punch": "押して。<span class=\"grad\">話して。</span>離す。", "sum": ["右Ctrlを押して話し、離すと文字が入ります。", "Ctrl + Shift：ドイツ語で話すと英語で入力。", "話しながらEnterで送信。", "2回タップでハンズフリー、1回で終了。", "すべてPC内に。100%オフライン。"]}, "zh": {"idle": "就绪", "rec": "正在聆听…", "busy": "识别中…", "done": "已插入 ✓", "en": "英语 – 正在聆听…", "free": "免提 – 点按结束", "send": "· 正在发送 ↵", "hands": "🙌 免提", "online": "在线", "ph": "输入消息…", "next": "下一步 ›", "hint3": "也可以最后说“send”。", "undo": "Ctrl + ⌫ 删除上一段", "s1": ["按住右侧 Ctrl 键…", "…正常说话。", "松开…", "…文字就出现了。任何程序都行。"], "s2": ["按住 Ctrl 再按 Shift：", "你说德语…", "…Voxmira 写英语。"], "s3": ["说话时按 Enter…", "…消息立即发送。"], "s4": ["连按两下进入免提。", "想说多久都行。", "按一下结束。"], "s5": ["直接说出你要的。", "说错了？Ctrl + 退格删除上一段。", "一切留在电脑上。100% 离线。"], "punch": "按住。<span class=\"grad\">说话。</span>松开。", "sum": ["按住右 Ctrl，说话，松开：文字出现。", "Ctrl + Shift：说德语，写英语。", "说话时按 Enter 即发送。", "连按两下免提，按一下结束。", "一切留在电脑上。100% 离线。"]}, "ar": {"idle": "جاهز", "rec": "أستمع…", "busy": "جارٍ التعرّف…", "done": "تم الإدراج ✓", "en": "الإنجليزية – أستمع…", "free": "بلا يدين – المس للإيقاف", "send": "· جارٍ الإرسال ↵", "hands": "🙌 بلا يدين", "online": "متصل", "ph": "اكتب رسالة…", "next": "التالي ›", "hint3": "أو قل «send» في النهاية.", "undo": "Ctrl + ⌫ يحذف آخر نص", "s1": ["اضغط باستمرار على Ctrl الأيمن…", "…وتكلّم بشكل عادي.", "أفلت…", "…فيظهر النص. في أي برنامج."], "s2": ["اضغط Ctrl ثم Shift:", "تتكلم بالألمانية…", "…فيكتب Voxmira بالإنجليزية."], "s3": ["اضغط Enter أثناء الكلام…", "…فتُرسل الرسالة فورًا."], "s4": ["لمستان = بلا يدين.", "تكلّم قدر ما تشاء.", "لمسة واحدة للإنهاء."], "s5": ["قل فقط ما تحتاجه.", "أخطأت؟ Ctrl + Backspace يحذف آخر نص.", "كل شيء يبقى على حاسوبك. بلا إنترنت 100%."], "punch": "اضغط. <span class=\"grad\">تكلّم.</span> أفلت.", "sum": ["اضغط Ctrl الأيمن، تكلّم، أفلت: يظهر النص.", "Ctrl + Shift: تتكلم بالألمانية فيُكتب بالإنجليزية.", "Enter أثناء الكلام يرسل الرسالة.", "لمستان = بلا يدين، ولمسة للإنهاء.", "كل شيء يبقى على حاسوبك. بلا إنترنت 100%."]}, "ru": {"idle": "Готово", "rec": "Слушаю…", "busy": "Распознаю…", "done": "Вставлено ✓", "en": "Английский – слушаю…", "free": "Без рук – нажми для остановки", "send": "· отправка ↵", "hands": "🙌 Без рук", "online": "в сети", "ph": "Напиши сообщение…", "next": "Дальше ›", "hint3": "Или скажи в конце «send».", "undo": "Ctrl + ⌫ — убрать последний текст", "s1": ["Удерживай правый Ctrl…", "…и просто говори.", "Отпусти —", "— и текст на месте. В любой программе."], "s2": ["Удерживай Ctrl + нажми Shift:", "Говоришь по-немецки…", "…а Voxmira пишет по-английски."], "s3": ["Нажми Enter во время речи…", "…и сообщение сразу отправлено."], "s4": ["Два нажатия = без рук.", "Говори сколько хочешь.", "Одно нажатие — конец."], "s5": ["Просто скажи, что нужно.", "Ошибка? Ctrl + Backspace уберёт последний текст.", "Всё остаётся на твоём ПК. 100% офлайн."], "punch": "Удерживай. <span class=\"grad\">Говори.</span> Отпусти.", "sum": ["Держи правый Ctrl, говори, отпусти — текст на месте.", "Ctrl + Shift: говоришь по-немецки, пишет по-английски.", "Enter во время речи — отправлено.", "Два нажатия = без рук. Одно — конец.", "Всё остаётся на твоём ПК. 100% офлайн."]}};
  Object.keys(MEHR).forEach(k => { T[k] = Object.assign({}, T.en, MEHR[k]); });
  // Szenenlängen in ms – genug Zeit, damit das Ergebnis wirken kann
  const DUR = [13500, 13500, 11500, 14000, 12500];

  const $ = id => document.getElementById(id);
  let film, bar, status, live, lvl, input, msgs, bubble, said, subEl, hintEl, keys, hands, over, segs, endBox, sendBtn;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let gen = 0, paused = true, started = false, scene = 0, elapsed = 0, lvlTimer = 0, L = T.de;

  class Stop extends Error {}
  // Eine Uhr pro Szene; läuft nur, wenn nicht pausiert (z. B. weggescrollt)
  let last = performance.now();
  setInterval(() => {
    const now = performance.now();
    if (started && !paused && !reduce) { elapsed += now - last; drawProgress(); }
    last = now;
  }, 40);
  function wait(ms) {
    const my = gen, target = elapsed + ms;
    return new Promise((res, rej) => {
      const tick = () => {
        if (my !== gen) return rej(new Stop());
        if (reduce || elapsed >= target) return res();
        setTimeout(tick, 30);
      };
      tick();
    });
  }
  const at = async t => { if (!reduce && t > elapsed) await wait(t - elapsed); };

  // ---- Bausteine ----
  function setBar(state, label, text) {
    bar.className = 'vbar ' + state;
    status.textContent = label;
    live.textContent = text || '';
    clearInterval(lvlTimer); lvl.style.width = '0';
    if (state === 'rec' || state === 'en') lvlTimer = setInterval(() => { lvl.style.width = (30 + Math.random() * 65) + '%'; }, 140);
  }
  function key(name, on) { const k = keys.querySelector('[data-k="' + name + '"]'); if (k) k.classList.toggle('on', on); }
  function allKeysUp() { keys.querySelectorAll('.on').forEach(k => k.classList.remove('on')); }
  function sub(t, h) { subEl.textContent = t; subEl.classList.remove('pop'); void subEl.offsetWidth; if (t) subEl.classList.add('pop'); hintEl.textContent = h || ''; }
  function setInput(t) { input.textContent = t; input.classList.toggle('empty', !t); input.classList.remove('pop'); void input.offsetWidth; if (t) input.classList.add('pop'); }
  async function speak(text, ms, suffix) {
    const w = text.split(' ');
    bubble.classList.add('show');
    for (let i = 1; i <= w.length; i++) {
      const part = w.slice(0, i).join(' ');
      said.textContent = '„' + part + (i === w.length ? '“' : ' …');
      live.textContent = part + (suffix && suffix() ? ' ' + L.send : '');
      await wait(ms / w.length);
    }
  }
  function hideBubble() { bubble.classList.remove('show'); }
  function addMsg(t, mine) {
    const d = document.createElement('div');
    d.className = 'msg ' + (mine ? 'out' : 'in');
    d.textContent = t;
    msgs.appendChild(d);
    while (msgs.children.length > 6) msgs.removeChild(msgs.firstChild);
    return d;
  }
  // Mira „schreibt …“ und dann kommt ihre Frage
  async function incoming(t) {
    const d = addMsg('', false);
    d.classList.add('typing'); d.innerHTML = '<i></i><i></i><i></i>';
    await wait(1100);
    d.classList.remove('typing'); d.textContent = t;
  }
  // Eingefügten Text mit dem Senden-Knopf abschicken
  async function sendInput() {
    sendBtn.classList.add('on');
    await wait(250);
    sendBtn.classList.remove('on');
    const t = input.textContent;
    input.classList.add('fly');
    await wait(400);
    setInput(''); input.classList.remove('fly'); addMsg(t, true);
  }

  function reset() {
    allKeysUp(); hideBubble(); hands.classList.remove('show');
    over.className = 'fover'; over.innerHTML = '';
    $('fLogo').classList.remove('show');
    endBox.classList.remove('show', 'next');
    msgs.innerHTML = '';
    setInput(''); setBar('idle', L.idle); sub('', '');
    $('fPh').textContent = L.ph;
  }

  // ---- Szenen ----
  const S = [
    async () => {
      await incoming(L.m1);
      await at(1800); sub(L.s1[0]);
      await at(3000); key('ctrl', true); setBar('rec', L.rec);
      await at(3600); sub(L.s1[1]); await speak(L.say1, 4200);
      await at(8300); key('ctrl', false); hideBubble(); setBar('busy', L.busy); sub(L.s1[2]);
      await at(8900); setInput(L.say1); setBar('done', L.done); sub(L.s1[3]);
      await at(10600); setBar('idle', L.idle);
      await at(11300); await sendInput();
    },
    async () => {
      await incoming(L.m2);
      await at(1800); sub(L.s2[0]);
      await at(3000); key('ctrl', true); key('shift', true); setBar('en', L.en);
      await at(3600); sub(L.s2[1]); await speak(L.say2, 4400);
      await at(8100); allKeysUp(); hideBubble(); setBar('busy', L.busy);
      await at(8700); setInput(L.out2); setBar('done', L.done); sub(L.s2[2]);
      await at(10400); setBar('idle', L.idle);
      await at(11100); await sendInput();
    },
    async () => {
      await incoming(L.m3);
      await at(1800); key('ctrl', true); setBar('rec', L.rec); sub(L.s3[0]);
      await at(2400);
      let enter = false;
      const p = speak(L.say3, 3400, () => enter);
      await at(4000); enter = true; key('enter', true); live.textContent += ' ' + L.send;
      await p;
      await at(6200); allKeysUp(); hideBubble(); setBar('busy', L.busy);
      await at(6700); setInput(L.say3); setBar('done', L.done);
      await at(7100); input.classList.add('fly');
      await at(7500); setInput(''); input.classList.remove('fly'); addMsg(L.say3, true); sub(L.s3[1]);
      await at(8700); hintEl.textContent = L.hint3; setBar('idle', L.idle);
    },
    async () => {
      await incoming(L.m4);
      await at(1800); sub(L.s4[0]);
      for (const t of [2100, 2350, 2700, 2950]) { await at(t); key('ctrl', t === 2100 || t === 2700); }
      await at(3300); setBar('rec', L.free); hands.classList.add('show'); sub(L.s4[1]);
      await speak(L.say4, 5200);
      await at(8900); key('ctrl', true); await at(9100); key('ctrl', false);
      hideBubble(); hands.classList.remove('show'); setBar('busy', L.busy); sub(L.s4[2]);
      await at(9600); setInput(L.say4); setBar('done', L.done);
      await at(11300); setBar('idle', L.idle);
      await at(12000); await sendInput();
    },
    async () => {
      sub(L.s5[0]); over.className = 'fover cards';
      for (let i = 0; i < 3; i++) {
        await at(400 + i * 700);
        const c = document.createElement('span'); c.className = 'chip'; c.textContent = '🎙️ ' + L.cards[i]; over.appendChild(c);
      }
      await at(4200);
      const u = document.createElement('span'); u.className = 'chip key'; u.textContent = L.undo; over.appendChild(u);
      sub(L.s5[1]); key('ctrl', true); key('back', true);
      await at(5000); allKeysUp();
      await at(6600); over.classList.add('out');           // Befehls-Kärtchen ausblenden
      await at(7200); over.className = 'fover'; over.innerHTML = '';
      $('fPunch').innerHTML = L.punch; $('fLogo').classList.add('show'); sub(L.s5[2]);
    },
  ];

  // ---- Ablauf ----
  async function play(from) {
    const my = ++gen;
    paused = false; started = true;
    for (scene = from; scene < S.length; scene++) {
      elapsed = 0; drawProgress();
      if (scene === from || reduce || scene === 0) reset();
      try { await S[scene](); await at(DUR[scene]); } catch (e) { if (e instanceof Stop) return; throw e; }
      if (my !== gen) return;
      if (reduce) { sub(L.sum[scene]); paused = true; elapsed = DUR[scene]; drawProgress(); if (scene < S.length - 1) endBox.classList.add('show', 'next'); return; }
    }
    play(0); // läuft endlos weiter
  }
  function drawProgress() {
    segs.forEach((s, i) => {
      const f = i < scene ? 1 : i > scene ? 0 : Math.min(1, elapsed / DUR[i]);
      s.firstChild.style.width = (f * 100) + '%';
    });
  }
  function jump(i) { play(i); }

  function applyLang() {
    L = T[document.documentElement.dataset.lang] || T.en;
    $('fCtrl').textContent = L.ctrl; hands.textContent = L.hands; $('fOnline').textContent = L.online; $('fNext').textContent = L.next;
    if (started) jump(scene); else reset();
  }

  document.addEventListener('DOMContentLoaded', () => {
    film = $('film'); bar = $('fBar'); status = $('fStatus'); live = $('fLive'); lvl = $('fLvl');
    input = $('fInput'); msgs = $('fMsgs'); bubble = $('fBubble'); said = $('fSaid'); subEl = $('fSub'); hintEl = $('fHint');
    keys = $('fKeys'); hands = $('fHands'); over = $('fOver'); endBox = $('fEnd'); sendBtn = film.querySelector('.sendb');
    segs = Array.from(document.querySelectorAll('#fSegs button'));
    segs.forEach((s, i) => s.addEventListener('click', () => jump(i)));
    $('fNext').addEventListener('click', () => jump(scene + 1));
    applyLang();
    if (reduce) { play(0); return; }
    // startet automatisch, sobald die Vorführung zu sehen ist; pausiert, wenn weggescrollt
    new IntersectionObserver(es => {
      const visible = es[0].isIntersecting;
      if (visible && !started) play(0);
      else if (started) paused = !visible;
    }, { threshold: 0.45 }).observe(film);
    new MutationObserver(applyLang).observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang'] });
  });
})();
