Football Career Match
=====================

React Native tabanlı, iOS/Android için gerçek zamanlı futbol bilgi oyunu. Oyuncular verilen iki takımda da oynamış bir futbolcuyu en hızlı bulan taraf olmaya çalışır. Bu repo, ürün dokümantasyonu ve teknik tasarımın başlangıç noktasıdır; ilerleyen sprintlerde uygulama kodu ve backend entegrasyonları eklenecektir.

Dokümanlar
----------
- `docs/PRD.md`: Ürün gereksinimleri ve oyun kuralları
- `docs/technical-design.md`: İstemci ve sunucu için teknik mimari
- `docs/delivery-plan.md`: SDLC akışı, sprint planı ve başlangıç backlog'u

Teknoloji Özet (MVP)
--------------------
- React Native (TypeScript), React Navigation
- Zustand/Redux Toolkit + React Query
- WebSocket (socket.io-client veya native) + REST API
- Backend: dil bağımsız; REST + WebSocket, RDBMS (PostgreSQL)

İlerleme
--------
Başlangıç dokümanları eklendi. Bir sonraki adım: temel React Native projesi iskeletini oluşturmak, CI'yi hazırlamak ve backend kontratlarını netleştirmek.
