// Voxmira: Store-ID aus dem Partner Center (leer = „Bald im Store“). Sprache und Support-Adresse kommen aus ../hm.js.
window.VOXMIRA = { storeId: '9PC6760ZHCW2' };
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-store]').forEach(function (a) {
    if (window.VOXMIRA.storeId) { a.href = 'https://apps.microsoft.com/detail/' + window.VOXMIRA.storeId; a.classList.remove('soon'); }
    else { a.removeAttribute('href'); a.classList.add('soon'); }
  });
});
