## Football Career Match – Ürün Gereksinim Dokümanı (PRD)

### 1) Ürün Özeti
Reaktif, zaman kısıtlı 1v1 (ranked/friendly) ve tek kişilik seviye bazlı futbol bilgi oyunu. Her turda iki takım verilir, oyuncular her iki takımda da oynamış bir futbolcuyu en hızlı şekilde seçer. Platform: iOS + Android, istemci React Native (TS), backend REST + WebSocket, RDBMS (örn. PostgreSQL).

### 2) Hedefler
- 15 saniyelik turlarda hızlı ve tatmin edici oynanış
- 5 puana ilk ulaşanın kazandığı maç yapısı
- Lig ve coin sistemiyle ilerleme hissi
- Emojilerle sosyal/duygusal etkileşim
- Temiz, genişlemeye uygun kod tabanı

### 3) Kullanıcı Tipleri
- Misafir: Kayıt olmadan oynar, sistem ürettiği takma ad ile (user001vs formatı).
- Kayıtlı: E-posta/şifre veya sosyal giriş. İlerleme, coin, lig bilgisi kalıcıdır.

### 4) Oyun Modları ve Kurallar
- Online 1v1 Ranked (`RANKED`)
  - Lig seçimi zorunlu, ilgili lig havuzundan 2 takım seçilir.
  - Tur: 15 sn. Oyuncu autocomplete listeden tek futbolcu seçer.
  - Doğrulama backend’de: futbolcu iki takımda da oynamış olmalı.
  - Puan: İlk doğru 1 puan; diğeri doğru olsa da puan alamaz. Çift yanlış/boş = 0.
  - Maç: 5 puana ilk ulaşan kazanır. Ödül: LP + coin.
- Özel Oyun (`FRIENDLY`)
  - Oda kodu ile iki oyuncu eşleşir, aynı tur kuralları.
  - Lig puanı yok; coin ödülü yok (yalnızca eğlence/alıştırma).
- Tek Kişilik (`SOLO`)
  - Seviye 10 tur; >=6 doğru ile geçilir.
  - Seviye sonu ödül: coin, belirli seviyelerde yeni lig/emoji kilidi açılır.

### 5) İlerleme ve Ekonomi
- Lig sistemi: minimum 3 kademe (örn. Bronz/Gümüş/Altın). LP kazan/kaybet.
- Coin: mağazada emoji veya ileride başka kozmetik alımları.
- Emoji mağazası: `FREE`, `COIN`, `PREMIUM`, `LEAGUE_BASED` kilit tipleri; IAP entegrasyonu MVP’de **aktif** olacak (satın alma akışı çalışır).
- Misafir → kayıtlı soft-upgrade: misafir hesaplar e-posta bağlayarak kalıcılaştırılabilir, ilerleme korunur.

### 6) Temel Ekranlar (MVP)
- Auth: Login, Register, Guest giriş.
- Home: mod seçimi, lig/coin özetleri.
- Match: Lobby (queue/oda), Game (round akışı + timer + emoji), Result.
- Solo: Seviye haritası, Game, Result.
- Store: Emoji listesi/satın alma.
- Profile: Avatar, lig, coin, basit istatistik.

### 7) Başarı Ölçütleri (erken aşama)
- Maç başlatma süresi < 5 sn (queue + ilk tur).
- Tur sonucu & puan bildirimi < 500 ms.
- Günlük aktif oyuncu, ortalama maç süresi, solo tamamlama oranı.
- Yanlış rapor oranı (doğrulama hataları) düşük olmalı.

### 8) MVP Kapsamı ve Hariçler
- Dahil: Misafir/kayıtlı kullanıcı, online ranked, özel oyun, solo seviye (1–2 lig, 20+ seviye), 3+ lig, coin ekonomisi, emoji mağazası, profil/istatistik.
- Dahil (netleşti): IAP entegrasyonu **aktif**.
- Hariç (sonraya bırak): arkadaş listesi, clan, reklamlar, ipucu sistemi, gelişmiş sosyal özellikler.

### 9) Non-Fonksiyonel Gereksinimler
- Performans: düşük gecikme, küçük uygulama boyutu.
- Kullanılabilirlik: tek elle oynanabilir dikey UI, hızlı flow.
- Güvenlik: JWT, WebSocket handshake’te token, rate limit.
- Ölçeklenebilirlik: okunma ağırlıklı veriler için cache (örn. Redis) eklenebilir.

### 10) Açık Sorular
- Şimdilik yok; yeni konular çıktıkça güncellenecek.
