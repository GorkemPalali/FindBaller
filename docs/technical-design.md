## Football Career Match – Teknik Tasarım

### 1) Genel Mimari
- İstemci: React Native (TS) + React Navigation. Server state için React Query; oyun durumu için Zustand/Redux Toolkit. Reanimated/Lottie animasyon. socket.io-client veya native WebSocket.
- Backend: REST + WebSocket. Dil/stack serbest, modüler tasarım: auth, user, league, store, solo, game (matchmaking + state). PostgreSQL ana veri tabanı; okunma ağırlıklı entity’ler için ileride Redis cache.
- Oyun otoritesi: Sunucu hakemdir; skor, LP/coin, round sonucu server’dan gelir. Client yalnızca UI yansıtır.

### 2) İstemci Mimarisi
- Klasör yapısı (öneri)
  ```
  src/
    api/httpClient.ts           // axios/fetch + interceptors
    api/endpoints/              // auth, user, league, match, store, solo
    config/env.ts
    navigation/                 // AuthStack, RootNavigator, tabs, match stack
    screens/                    // Auth, Home, Match (Lobby/Game/Result), Solo, Store, Profile
    components/ui/              // Button, TextInput, EmojiPicker, TimerBar
    components/match/           // SlotMachine, TeamLogos, AnswerCard
    state/                      // useAuthStore, useMatchStore, useEmojiStore
    services/                   // socketService, matchService, soloService
    utils/                      // time, validation
  ```
- State
  - React Query: HTTP çağrıları (leagues, emojis, me, store, solo start/finish).
  - Zustand/Redux: anlık maç durumu (round timer, skor, socket bağlantı durumu, seçili cevap).
  - React Hook Form: Auth ve form girişleri.
- Navigation flow
  - Auth flow → Home → (Ranked/Friendly) MatchStack veya Solo → Result → Home.
  - MatchStack Round UI: timer bar (15s), iki takım logosu, autocomplete input, emoji panel.
- Realtime
  - socketService: bağlantı yönetimi, token handshake, ping/pong, reconnect backoff.
  - Match events: `MATCH_FOUND`, `ROUND_START`, `ROUND_RESULT`, `SCORE_UPDATE`, `MATCH_FINISHED`, `EMOJI_EVENT`, `ERROR`.
  - Client timer: `ROUND_START.roundDurationMs`; guard: eğer `ROUND_RESULT` gelmezse timeout ile “round expired” göster.
- Error handling
  - httpClient interceptors: 401 → logout/refresh; global toast/snackbar; retry politikası (idempotent çağrılar için).
  - socket: `ERROR` mesajları UI’da gösterilir; bağlantı koptuğunda retry ve maç drop senaryosu için uyarı.
- Offline/minimal
  - Temel ekranlar connection error durumlarını gösterir; kritik işlemler (cevap gönderme) çevrimdışı iken bloklanır.

### 3) Backend Servisleri (yüksek seviye)
- Auth: register/login/guest, JWT üretimi, token doğrulama.
- User: profil, wallet, istatistik, lig durumu.
- League: lig listesi, lig-team havuzu.
- Store: emoji katalogu, satın alma (coin/IAP aktif), kullanıcıya ekleme.
- Auth/User: misafir oluşturma ve soft-upgrade (e-posta ile kalıcılaştırma) akışları.
- Solo: seviye tanımı, run başlat/bitir, cevap doğrulama HTTP tabanlı.
- Game (Realtime):
  - Queue yönetimi (RANKED: lig bazlı; FRIENDLY: oda kodu).
  - Maç durumu (server-authoritative), round timer, skor.
  - Cevap doğrulama: player-team history join; ilk doğru cevaba puan.
  - Emoji event’leri broadcast.

### 4) Veri Modeli (özet)
- Tablolar: users, leagues, user_league_status, wallets, emojis, user_emojis, matches, match_rounds, round_answers, solo_levels, solo_runs, solo_rounds, teams, leagues_teams, players, player_team_history.
- Önemli indeksler: player_team_history(player_id, team_id), leagues_teams(league_id), matches(match_type,status), round_answers(round_id,user_id).
- Örnek enumlar: `match_type (RANKED|FRIENDLY|SOLO)`, `match_status (PENDING|ONGOING|FINISHED|CANCELLED)`, `emoji_unlock_type (FREE|COIN|PREMIUM|LEAGUE_BASED)`.

### 5) API Sözleşmeleri (özet)
- Auth: `POST /auth/register`, `POST /auth/login`, `POST /auth/guest`, `GET /me` (profil+lig+wallet+istatistik).
- League: `GET /leagues`, `GET /leagues/:id/teams`.
- Store: `GET /store/emojis`, `POST /store/emojis/:emojiId/purchase { paymentMethod: 'COIN'|'IAP' }` (IAP MVP’de aktif).
- Solo: `POST /solo/levels/:levelId/start` (10 turu döner), `POST /solo/runs/:runId/rounds/:roundId/answer`, `POST /solo/runs/:runId/finish`.
- WebSocket `/ws/game` mesaj tipleri:
  - Client → Server: `QUEUE_RANKED`, `LEAVE_QUEUE`, `JOIN_FRIENDLY`, `CREATE_FRIENDLY`, `SUBMIT_ANSWER`, `SEND_EMOJI`.
  - Server → Client: `MATCH_FOUND`, `ROUND_START`, `ROUND_RESULT`, `SCORE_UPDATE`, `MATCH_FINISHED`, `EMOJI_EVENT`, `ERROR`.

### 6) Oyun Kuralı Akışları
- Ranked/Friendly tur akışı
  1. `ROUND_START` gelir → timer başlatılır.
  2. Oyuncu autocomplete ile futbolcu seçer → `SUBMIT_ANSWER` (matchId, roundId, playerId, answerTimeMs).
  3. Backend ilk doğru cevabı işaretler → `ROUND_RESULT` + `SCORE_UPDATE` broadcast.
  4. Skor 5’e ulaşırsa `MATCH_FINISHED` gönderilir (winnerId, lpChange, coinsEarned — Friendly’de coin ödülü **yok**, lpChange=0).
  5. UI: sonuç ekranı, LP/coin animasyonları, emoji paneli.
- Solo akışı
  1. `POST /solo/levels/:levelId/start` → 10 tur listesi ve `runId`.
  2. Her tur: HTTP `.../answer` ile doğrulama; lokal timer.
  3. `.../finish` ile doğru sayısı hesaplanır; ödül/kilit açılış bilgisi döner.

### 7) Güvenlik ve Rate Limit
- JWT doğrulama tüm REST çağrılarında; WebSocket’te handshake token kontrolü.
- Rate limit: queue join/leave ve answer spam’ine karşı IP + user based limit; round başına tek cevap kısıtı.
- Server-side validation: client’tan gelen skor/LP kabul edilmez.

### 8) Test Stratejisi
- Unit: oyun kuralları (ilk doğru puan alır, 5’e ulaşınca bitiş), emoji satın alma iş mantığı, solo geçiş hesaplama.
- Integration: solo level akışı (start → answer → finish), store purchase coin düşüşü, matchmaking + round sonucu.
- Contract: WebSocket mesaj şemaları, REST endpoint DTO’ları (zod/io-ts veya openapi testleri).
- E2E (ileride): login → online maç → sonuç; solo seviye tamamlama.

### 9) Gözlemlenebilirlik
- Logging: backend’te yapılandırılmış log (match_id, round_id, user_id, latency_ms).
- Metrics: queue bekleme süresi, round doğrulama süresi, hata kodu dağılımı.
- Sentry/Crashlytics: istemci crash + önemli hatalar; backend’te opsiyonel Sentry.

### 10) Performans ve Gecikme
- Amaç: maç başlatma <5 sn, round sonucu <500 ms.
- Öneriler: sıcak takım/futbolcu cache, socket mesaj boyutlarını küçük tutma, N+1’e karşı eager load/index.
- Mobil: minimal asset boyutu, animasyonlarda düşük CPU/GPU kullanımı, `useCallback`/`memo` ile yeniden render kontrolü.
