// CSB klonu — doğrulama yardımcıları
// veri.js'ten bağımsız, yalnızca window.EVRAK ve URL parametreleri kullanır.

// T.C. ve kod birlikte eşleşen kaydı döndürür; yoksa null.
window.kayitBul = function (tc, kod) {
  if (!window.EVRAK || !EVRAK.length) return null;
  var tcK = String(tc || '').trim(),
      kodK = String(kod || '').trim().toUpperCase().replace(/-/g,'');
  for (var i = 0; i < EVRAK.length; i++) {
    var r = EVRAK[i];
    var kodKayit = String(r.kod || '').trim().toUpperCase().replace(/-/g,'');
    if (String(r.tc || '').trim() === tcK && kodKayit === kodK) {
      return r;
    }
  }
  return null;
};

// URL'deki ?takip= değerini döndürür, yoksa null.
window.takipAl = function () {
  try {
    var m = (window.location.search || '').match(/[?&]takip=([^&]+)/);
    return m ? decodeURIComponent(m[1]) : null;
  } catch (e) {
    return null;
  }
};
