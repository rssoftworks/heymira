// Impressum und Datenschutz: Deutsch ist verbindlich, sonst Englisch. Die Sprachwahl gilt für die ganze Seite.
(function(){
  var FUSS = {de:["Impressum","Datenschutz"], en:["Legal notice","Privacy"], es:["Aviso legal","Privacidad"], fr:["Mentions légales","Confidentialité"], it:["Note legali","Privacy"], pt:["Ficha técnica","Privacidade"], pl:["Nota prawna","Prywatność"]};
  var root = document.documentElement, l = "";
  try { l = localStorage.getItem("heymira-lang") || ""; } catch (e) {}
  if (!l) l = (navigator.language || "en").slice(0, 2);
  function setze(c){ root.lang = c; root.dataset.c = c;
    document.querySelectorAll("button[data-l]").forEach(function(b){ b.setAttribute("aria-current", b.dataset.l === c); });
    document.querySelectorAll("a[data-fuss]").forEach(function(a){ a.textContent = FUSS[c][a.dataset.fuss]; }); }
  if (!FUSS[l]) l = "en";
  setze(l);
  document.addEventListener("DOMContentLoaded", function(){
    setze(root.dataset.c);
    document.querySelectorAll("button[data-l]").forEach(function(b){ b.onclick = function(){
      try { localStorage.setItem("heymira-lang", b.dataset.l); } catch (e) {} setze(b.dataset.l); }; });
  });
})();
