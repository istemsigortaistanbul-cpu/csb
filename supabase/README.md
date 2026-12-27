# Supabase — CSB Klonu

Bu klasör, statik csb.gov.tr klonuna Supabase veritabanı bağlamak için gereklidir.

## İçerik

| Dosya | Ne işe yarar |
|---|---|
| `schema.sql` | 4 tablo + RLS politikaları + tohum verileri. Supabase SQL Editor'de **bir kez** çalıştır. |
| `supabase-client.js` | Tarayıcıdaki REST wrapper. `fetch` + anon key ile çalışır, CDN gerektirmez. |

## Kurulum — 3 adım

### 1. Supabase projesini oluştur

1. [supabase.com](https://supabase.com) → New Organization → New Project
2. Bölge: **Frankfurt** (Türkiye'ye en yakın)
3. Project password belirle (Supabase Studio / API erişimi için)
4. Kurunca şunları not al:
   - **Project URL**: `https://xxxx.supabase.co`
   - **anon key**: Project Settings → API → `anon public`

### 2. `schema.sql` çalıştır

Supabase Studio → SQL Editor → `supabase/schema.sql` içeriğini yapıştır → **Run**

Kurulan tablolar:
- `haberler` — haber/duyuru yönetimi
- `belgeler` — belge listeleme
- `faq` — sık sorulan sorular
- `iletisim` — form bildirimleri (anon key ile insert yalnızca; okuma auth gerektirir)

### 3. `index.html` yapılandırması

`index.html` içindeki `<script type="module">` bloğunda şu satır vardır:

```js
//   window.__CSB_SUPABASE__ = { url: 'https://xxxx.supabase.co', anonKey: 'eyJ...' };
```

Yorumu kaldır ve kendi değerlerini yaz:

```js
window.__CSB_SUPABASE__ = {
  url: 'https://BENIM_PROJE.supabase.co',
  anonKey: 'eyJhbGciOiJIUzI1...'
};
```

**Git'e YOK** — bu değerleri `.gitignore`'a ekle ya da ayrı bir dosyada tut.

## Nasıl çalışır

- `index.html` FAQ ve Belgeler bölümleri yüklenirken **önce Supabase'i dener**
- Supabase yapılandırılmamışsa, veri boşsa veya hata varsa **csb.gov.tr'ye düşer** (fallback)
- Yani site asla kırılmaz — Supabase olmadan da çalışır

## Güvenlik notları

| Key | Kime ait | Nerede kullanılır |
|---|---|---|
| `anon key` | Herkese açık | Tarayıcı, statik HTML |
| `service_role key` | **Yalnız senin elinde** | Sunucu tarafı / admin işlemleri |

`service_role key`'yi **asla** `index.html`'e veya başka istemci tarafı dosyaya yazma.

## Admin

- **Supabase Studio** (sıfır kod): Project Dashboard → Table Editor → veriyi elle yönet
- İleride `admin.html` istersen (Supabase Auth + basit CRUD), söyle; eklerim
