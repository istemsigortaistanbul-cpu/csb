-- ============================================================================
-- CSB Klonu — Supabase Şeması
-- Supabase SQL Editor / psql ile çalıştır.
-- RLS (Row Level Security) açıktır: site yalnızca public anon key ile okur.
-- Yazma işlemleri (admin) service_role key veya auth ile yapılır.
-- ============================================================================

-- ---------------------------------------------------------------------------
-- 1. haberler
-- ---------------------------------------------------------------------------
create table if not exists public.haberler (
  id            uuid primary key default gen_random_uuid(),
  baslik        text not null,
  ozet          text,
  govde         text,
  kaynak_url    text,
  gorsel_url    text,
  kategori      text,
  yayin_tarihi  timestamptz default now(),
  durum         text not null default 'yayinda' check (durum in ('yayinda','taslak','arsiv')),
  sira          integer default 0,
  olusturulma   timestamptz not null default now(),
  guncelllenme  timestamptz not null default now()
);

alter table public.haberler enable row level security;

-- Public: yalnızca yayında olanları, sıralamaya göre
create policy "haberler_select_public" on public.haberler
  for select to anon, authenticated
  using (durum = 'yayinda');

-- Yazma: yalnızca authenticated servis rolleri (admin / service_role)
create policy "haberler_write_authenticated" on public.haberler
  for all to authenticated
  using (true) with check ( true );

create index if not exists haberler_durum_sira_idx
  on public.haberler (durum, sira desc, yayin_tarihi desc);

-- ---------------------------------------------------------------------------
-- 2. belgeler
-- ---------------------------------------------------------------------------
create table if not exists public.belgeler (
  id            uuid primary key default gen_random_uuid(),
  baslik        text not null,
  dosya_url     text not null,
  kategori      text,
  yayin_tarihi  timestamptz default now(),
  durum         text not null default 'yayinda' check (durum in ('yayinda','taslak','arsiv')),
  sira          integer default 0,
  olusturulma   timestamptz not null default now(),
  guncelllenme  timestamptz not null default now()
);

alter table public.belgeler enable row level security;

create policy "belgeler_select_public" on public.belgeler
  for select to anon, authenticated
  using (durum = 'yayinda');

create policy "belgeler_write_authenticated" on public.belgeler
  for all to authenticated
  using (true) with check ( true );

create index if not exists belgeler_durum_sira_idx
  on public.belgeler (durum, sira desc, yayin_tarihi desc);

-- ---------------------------------------------------------------------------
-- 3. faq
-- ---------------------------------------------------------------------------
create table if not exists public.faq (
  id            uuid primary key default gen_random_uuid(),
  baslik        text not null,
  soru          text not null,
  cevap         text not null,
  sira          integer default 0,
  aktif         boolean not null default true,
  olusturulma   timestamptz not null default now(),
  guncelllenme  timestamptz not null default now()
);

alter table public.faq enable row level security;

create policy "faq_select_public" on public.faq
  for select to anon, authenticated
  using (aktif);

create policy "faq_write_authenticated" on public.faq
  for all to authenticated
  using (true) with check ( true );

create index if not exists faq_aktif_sira_idx on public.faq (aktif, sira);

-- ---------------------------------------------------------------------------
-- 4. iletisim — form bildirimleri
-- ---------------------------------------------------------------------------
create table if not exists public.iletisim (
  id            uuid primary key default gen_random_uuid(),
  ad            text not null,
  eposta        text not null,
  mesaj         text not null,
  kaynak        text,
  olusturulma   timestamptz not null default now()
);

alter table public.iletisim enable row level security;

-- Herkese açık okuma KAPALI; yalnızca yazma herkese açık (anon).
-- RLS yazma: anon için insert only.
create policy "iletisim_insert_anon" on public.iletisim
  for insert to anon
  with check (true);

-- Okuma: yalnızca authenticated (admin panosu / service_role)
create policy "iletisim_select_authenticated" on public.iletisim
  for select to authenticated, service_role
  using (true);

-- ---------------------------------------------------------------------------
-- 5. Otomatik guncelllenme timestamp'leri
-- ---------------------------------------------------------------------------
create or replace function public.set_guncelllenme()
returns trigger language plpgsql as $$
begin
  new.guncelllenme := now();
  return new;
end $$;

create trigger trg_haberler_guncelle before update on public.haberler
  for each row execute function public.set_guncelllenme();
create trigger trg_belgeler_guncelle before update on public.belgeler
  for each row execute function public.set_guncelllenme();
create trigger trg_faq_guncelle before update on public.faq
  for each row execute function public.set_guncelllenme();

-- ---------------------------------------------------------------------------
-- 6. Örnek tohum veriler (ilk seferde bir kez; sildin)
-- ---------------------------------------------------------------------------
insert into public.haberler (baslik, ozet, kaynak_url, gorsel_url, kategori, durum, sira) values
  ('Örnek haber başlığı 1', 'Bu bir deneme satırıdır, ilk çalıştırmadan sonra silin.', 'https://csb.gov.tr/', null, 'genel', 'yayinda', 1),
  ('Örnek haber başlığı 2', 'İkinci deneme satırı.', 'https://csb.gov.tr/', null, 'genel', 'yayinda', 2)
on conflict do nothing;

insert into public.faq (baslik, soru, cevap, sira, aktif) values
  ('Örnek grup', 'Örnek soru 1?', 'Örnek cevap 1.', 1, true),
  ('Örnek grup', 'Örnek soru 2?', 'Örnek cevap 2.', 2, true),
  ('Örnek grup', 'Örnek soru 3?', 'Örnek cevap 3.', 3, true)
on conflict do nothing;

insert into public.belgeler (baslik, dosya_url, kategori, durum, sira) values
  ('Örnek belge 1.pdf', 'https://csb.gov.tr/ors.pdf', 'rapor', 'yayinda', 1)
on conflict do nothing;
