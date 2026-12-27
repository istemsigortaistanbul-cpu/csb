// ============================================================================
// supabase-client.js — CSB klonu için Supabase entegrasyonu
//
// KULLANIM:
//   1. .env dosyası oluştur (bu dizinde):
//        VITE_SUPABASE_URL=https://xxxx.supabase.co
//        VITE_SUPABASE_ANON_KEY=eyJ...
//   2. Statik HTML'de kullanmak için:
//        - .env içeriğini doğrudan aşağıdaki "YAPILANDIRMA" bloğuna yapıştır, VEYA
//        - sayfa içi <script> bloğunda `window.__CSB_SUPABASE__ = { url, anonKey }`
//          tanımla. Aşağıdaki modül önce global'i dener, .env fallback'ini kullanır.
//
// Güvenlik notu:
//   - anon key'ler PUBLIC'tur; RLS politikaları veri erişimini kontrol eder.
//   - service_role key'ini ASLA bu dosyaya veya başka istemci tarafı koduna
//     yazma; sadece kendi elinde tut.
// ============================================================================

// ---- YAPILANDIRMA ---------------------------------------------------------
// .env yerine geçici çözümü: Supabase Project Settings → API'den kopyalayıp
// aşağıdaki alanlara yapıştır. Gerçek değerleri git'e YOK.
const DEFAULT_CONFIG = {
  supabaseUrl:  '', // 'https://xxxx.supabase.co'
  supabaseAnonKey: '', // 'eyJ...'
};

function resolveConfig() {
  // 1) window global (öncelikli, sayfa içi tanımlama)
  if (window.__CSB_SUPABASE__) {
    const { url, anonKey } = window.__CSB_SUPABASE__;
    if (url && anonKey) return { supabaseUrl: url, supabaseAnonKey: anonKey };
  }
  // 2) DEFAULT_CONFIG (bu dosyada elle doldurulduysa)
  if (DEFAULT_CONFIG.supabaseUrl && DEFAULT_CONFIG.supabaseAnonKey) return DEFAULT_CONFIG;
  // 3) Varsayılan: kurmamışsın — API çağrıları yapaylaştırmadan hata ver.
  return null;
}

// ---- SUPABASE (CDN, tarayıcı) -------------------------------------------
// ESB-ESM olarak tarayıcıda doğrudan çalıştırılmaz; <script type="module">
// içinde import edilir. Statik HTML için en pratik yol: sayfa içine ekleyeceğin
// modül scriptinde bu dosyayı import etmek. Alternatif: sayfa içi <script>
// bloğunda doğrudan REST çağrıları (aşağıda örnek olarak sunulan fonksiyonlar
// REST tabanlıdır, CDN import gerektirmez).

function configError() {
  return new Error(
    'Supabase yapılandırması bulunamadı. ' +
    'supabase-client.js içinde DEFAULT_CONFIG alanlarını doldur ' +
    'veya window.__CSB_SUPABASE__ = { url, anonKey } tanımla. ' +
    'Supabase kurulumu için supabase/README.md dosyasına bak.'
  );
}

// ---- REST tabanlı yardımcı fonksiyonlar ---------------------------------
// Bunlar CDN gerektirmez; yalnızca fetch ve anon key ile çalışır.
// RLS: public tablolarda select, iletisim tablosunda insert.

async function supabaseSelect(table, { limit = 20, orderBy = { column: 'sira', order: 'asc' }, filters = {} } = {}) {
  const cfg = resolveConfig();
  if (!cfg) throw configError();

  const url = new URL(`${cfg.supabaseUrl}/rest/v1/${table}`);
  url.searchParams.set('limit', String(limit));
  url.searchParams.set('order', `${orderBy.column}.${orderBy.order}`);
  // Basit eşit filtre: { durum: 'yayinda', kategori: 'genel' }
  for (const [k, v] of Object.entries(filters)) {
    url.searchParams.set(`${k}.eq`, v);
  }

  const res = await fetch(url.toString(), {
    headers: {
      'apikey': cfg.supabaseAnonKey,
      'Authorization': `Bearer ${cfg.supabaseAnonKey}`,
      'Accept': 'application/json',
    },
  });
  if (!res.ok) {
    throw new Error(`Supabase REST ${res.status} — ${await res.text()}`);
  }
  return res.json();
}

async function supabaseInsert(table, row) {
  const cfg = resolveConfig();
  if (!cfg) throw configError();

  const res = await fetch(`${cfg.supabaseUrl}/rest/v1/${table}`, {
    method: 'POST',
    headers: {
      'apikey': cfg.supabaseAnonKey,
      'Authorization': `Bearer ${cfg.supabaseAnonKey}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation',
    },
    body: JSON.stringify(row),
  });
  if (!res.status === 201 && !res.ok) {
    throw new Error(`Supabase REST ${res.status} — ${await res.text()}`);
  }
  return res.json();
}

// ---- İSTİSTİFA / KULLANIM ÖRNEKLERİ (index.html içine gömülecek) --------
// Aşağıdaki fonksiyonları, mevcut loadFaqContent() / loadDocumentsContent()
// yerinde kullanmak için.

async function csbFaqSupabase(limit = 8) {
  // Supabase faq tablosu: baslik + soru + cevap.
  // renderFaqContent() beklenen { id, title, items: [{ id, question, answer }] }
  // yapısını baslik bazında gruplayarak üretir.
  const rows = await supabaseSelect('faq', {
    limit: limit * 20, // grup başına item payı için geniş limit
    orderBy: { column: 'sira', order: 'asc' },
    filters: { aktif: true },
  });
  const groups = {};
  rows.forEach((r, i) => {
    const key = r.baslik || 'genel';
    if (!groups[key]) {
      groups[key] = { id: key.toLowerCase().replace(/\s+/g, '-'), title: key, items: [] };
    }
    groups[key].items.push({ id: `${key}-${i}`, question: r.soru, answer: r.cevap });
  });
  return Object.values(groups).slice(0, limit);
}

async function csbHaberlerSupabase(limit = 10) {
  const rows = await supabaseSelect('haberler', {
    limit,
    orderBy: { column: 'sira', order: 'desc' },
    filters: { durum: 'yayinda' },
  });
  return rows;
}

async function csbBelgelerSupabase(limit = 10) {
  const rows = await supabaseSelect('belgeler', {
    limit,
    orderBy: { column: 'sira', order: 'desc' },
    filters: { durum: 'yayinda' },
  });
  return rows;
}

async function csbIletisimGonder({ ad, eposta, mesaj, kaynak = 'web-form' }) {
  await supabaseInsert('iletisim', { ad, eposta, mesaj, kaynak });
  return true;
}

// Tarayıcı / node dışı ortamlarda export (modül olarak kullanılınca)
export {
  csbFaqSupabase,
  csbHaberlerSupabase,
  csbBelgelerSupabase,
  csbIletisimGonder,
  supabaseSelect,
  supabaseInsert,
};

// Statik HTML'de <script type="module"> olarak import edildiğinde global
// atama: index.html içindeki loadFaqContent() / loadDocumentsContent()
// window.csbFaqSupabase / window.csbBelgelerSupabase üzerinden erişir.
if (typeof window !== 'undefined') {
  window.csbFaqSupabase = csbFaqSupabase;
  window.csbHaberlerSupabase = csbHaberlerSupabase;
  window.csbBelgelerSupabase = csbBelgelerSupabase;
  window.csbIletisimGonder = csbIletisimGonder;
}
