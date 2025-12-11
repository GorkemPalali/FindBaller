## SDLC Akışı ve Başlangıç Planı

### 1) Fazlar (sıralı)
1. Keşif/Analiz: Gereksinim netleştirme, açık soruların kapanması, hedef KPI.
2. Tasarım: Teknik mimari, API kontratları, veri modeli, UX akışları, component haritası.
3. Uygulama: RN proje iskeleti, backend temel modülleri, WebSocket katmanı, UI akışları.
4. Test: Unit/integration (oyun kuralları, store, solo), kontrat testleri, smoke/E2E.
5. Yayınlama: Build/publish pipeline (TestFlight/Play Internal), crash/analytics entegrasyonu.

### 2) Sprint 0 (hazırlık) — 1 hafta
- RN monorepo/tek repo kurulumu, TypeScript, lint/format, husky.
- CI temel (lint/test/build) + env yönetimi (dev/stage/prod).
- UI kit kararları, renk/font/token seti.
- Backend scaffold: proje yapısı, DB migration altyapısı, auth iskeleti.
- Açık soruların cevabı (tamamlandı: Friendly ödülü yok, misafir soft-upgrade olacak, IAP MVP’de aktif).

### 3) Sprint 1 — Online Maç Temeli
- Auth (login/register/guest) uçları; `GET /me`.
- League + team listesi API; client’ta lig seçimi ve queue UI.
- WebSocket bağlantı, `QUEUE_RANKED` → `MATCH_FOUND` → `ROUND_START` → `SUBMIT_ANSWER` → `ROUND_RESULT` akışı (basic UI).
- Maç bitiş ve skorlamanın server-authoritative uygulanması; minimal UI/telemetry.

### 4) Sprint 2 — Solo + Ekonomi
- Solo API: level start/answer/finish; client solo akışı ve seviye geçiş kuralları.
- Wallet + coin; emoji mağazası (UI + coin purchase).
- LP güncellemeleri ve lig yükselme/düşme akışı.
- IAP entegrasyonu (satın alma akışı, store tarafı doğrulama/receipt).

### 5) Sprint 3 — Sosyal/Parlatma
- Emoji real-time event’leri; lobby/ingame emoji paneli.
- Profil ve basit istatistik ekranı.
- Animasyonlar (slot machine takım seçimi, skor artışı), hata/empty state UX.
- Performans iyileştirmeleri, temel telemetri panosu, crash/analytics aktif.

### 6) Backlog (erken detay)
- Matchmaking: lig bazlı queue + oda kodlu friendly.
- Round timer ve gecikme toleransı, tekrar gönderim koruması.
- Player-data import pipeline (takım/futbolcu geçmişi).
- Anti-cheat/RL bazlı spam limitleri.
- IAP (opsiyonel) için ödeme entegrasyonu, restore purchase.
- Lokalizasyon (en az TR/EN) ve erişilebilirlik kontrolleri.

### 7) Risk ve Bağımlılıklar
- Futbolcu veri setinin doğruluğu ve güncelliği.
- Network kısıtları: düşük gecikme gereksinimi, mobil bağlantı kopmaları.
- IAP onayı/mağaza süreçleri (aktif edilecekse).
- WebSocket ölçeklendirme ve state paylaşımı (sticky session veya merkezi state store).
