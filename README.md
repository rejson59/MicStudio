# MicStudio

Transform your microphone and audio quality into something comparable to studio-grade!

## Prototyp przeglądarkowy (Faza 1) — gotowy do testów

Interaktywny prototyp (`index.html` + `app.css`) oparty na Web Audio API; całe przetwarzanie działa lokalnie w przeglądarce.
Zoptymalizowany pod **FIFINE Q6** (dynamiczny mikrofon USB — wymaga dużego wzmocnienia i bliskiego ustawienia 10–15 cm).

### Co potrafi
- 🎙️ Podgląd mikrofonu na żywo: fala + widmo + metryki (RMS, peak, szum tła)
- 🔌 Wybór mikrofonu i słuchawek/głośników; zmianę wejścia można wykonać bez resetowania profilu, a po odłączeniu urządzenia aplikacja próbuje wrócić do domyślnego mikrofonu
- 🔊 Odsłuch MicStudio można skierować do wybranego wyjścia audio (wspierające przeglądarki); wybór urządzeń i preferencje są zapamiętywane lokalnie
- ✨ Łańcuch studyjny: high-pass → EQ 5-pasmowy → kompresor → bramka szumów → limiter
- 🎚️ Presety 1-kliknięciem: domyślny profil Studio bez obróbki, FIFINE Q6 z EQ i łagodnym wyrównaniem głosu, opcjonalny Studio · równy poziom, Podcast, Broadcast · ciepły EQ, Gaming, Streamer, Śpiew, Biuro/Zoom, Kino/ASMR
- 🎼 Eksperymentalne dostrajanie śpiewu w profilu Śpiew: strojenie na żywo i orientacyjne wykrywanie skali; dodaje ok. 33–36 ms opóźnienia algorytmu
- 🎚️ Opcjonalne czyszczenie głosu: wolne wyrównywanie głośności, kompresja tylko najniższego pasma przy głoskach „p/b” oraz tylko wysokiego pasma przy „s/ś”; efekty są domyślnie wyłączone
- 🧑‍🏫 AI Coach — podpowiada: za cicho / za głośno / clipping / wysoki szum tła
- 🔀 Porównanie A/B: surowy vs. przetworzony (na żywo)
- ⏺️ Nagrywanie obu wersji + odtwarzanie i pobieranie jako WAV (16-bit PCM) lub WebM; opcjonalnie wyrównany poziom głośności odsłuchu ułatwia uczciwe porównanie (same nagrania pozostają bez zmian)
- 🖥️ Panel audio: nawigacja i profile po lewej, monitor sygnału w centrum, regulacje w osobnym panelu oraz układ mobilny
- 🌈 Włączany gradient RGB inspirowany podświetleniem FIFINE Q6; preferencja zapamiętywana lokalnie
- 🪄 Kreator ustawień (wizard): test mikrofonu → auto-kalibracja gain → wybór celu → preset
- 🎧 Tryb demo bez mikrofonu (syntetyczny głos) — do testów interfejsu
- 💾 Zapisywanie własnych ustawień (localStorage)

### Wersja z cache-bustingiem
Jeśli GitHub Pages lub przeglądarka nadal pokazuje starą wersję, otwórz bezpośrednio `https://rejson59.github.io/MicStudio/autotune.html` (build Voice v1).

### Urządzenia audio i odsłuch
- Listę mikrofonów odświeża podłączenie/odłączenie urządzenia. Możesz przełączyć wejście w trakcie sesji bez resetowania EQ, profilu ani suwaków; przy odłączeniu aktywnego mikrofonu aplikacja spróbuje wrócić do wejścia domyślnego.
- Możesz skierować odsłuch MicStudio do słuchawek lub głośników. Wybór wyjścia zależy od obsługi przeglądarki i może wymagać zgody w oknie systemowym. Jeśli nie jest obsługiwany, aplikacja używa wyjścia domyślnego.
- Domyślne wyjście zachowuje najkrótszą ścieżkę monitoringu. Osobne wyjście może dodać opóźnienie; do mówienia na żywo najlepiej używać słuchawek i sprawdzić odsłuch.
- Zapamiętane identyfikatory urządzeń są lokalne dla tej przeglądarki. Przeglądarka lub system może je zmienić — wtedy trzeba ponownie wybrać urządzenie.

### Jak uruchomić
```bash
python3 -m http.server 8000
# otwórz http://localhost:8000 w Chrome/Edge
```
Uwaga: `getUserMedia` wymaga bezpiecznego kontekstu — działa na `localhost` i HTTPS.
Używaj **słuchawek**, inaczej usłyszysz sprzężenie.

### Wyrównanie głosu i opóźnienie
- **Studio · czysty sygnał** pozostaje domyślne i nie używa kompresji.
- **Studio · równy poziom** jest opcjonalne: łagodna kompresja i limiter zmniejszają różnice między cichszymi i głośniejszymi sylabami. To wyrównuje głośność, nie wysokość tonu.
- **FIFINE Q6 — Studio** łączy delikatne EQ pod Q6 z podobnym wyrównaniem głośności; nadal prosi przeglądarkę o wyłączenie echa i odszumiania.
- Odsłuch na żywo omija analizator; diagnostyka pokazuje szacowane `baseLatency` i `outputLatency`. Nie są to pomiary pełnego opóźnienia od mikrofonu do słuchawek, które zależy też od przeglądarki i urządzeń.
- **Broadcast · ciepły EQ** to opcjonalna, umiarkowana wersja krzywej z przykładu: +3 dB przy 100 Hz, +1 dB przy 250 Hz, −2 dB przy 800 Hz, −1 dB przy 3,5 kHz i −2 dB przy 8 kHz. Nie zmienia profilu domyślnego ani FIFINE Q6 — najlepiej porównać je później na słuchawkach, bo za mocny bas może zamulić głos.
- Inspiracja Blue VO!CE/Yeti 2: szybkie barwy EQ **Natural / Warm / Broadcast / Bright / Smile**, dostępne w rozwijanym panelu „Barwa i korektor”; można je dalej korygować pięcioma suwakami. Rozwijane profile pokazują krótkie opisy, a ikona „i” przy ustawieniach tłumaczy prostym językiem, co zmienia dany suwak. Panele profilu, poziomu i barwy są zwijane, żeby główny widok był spokojniejszy. Dodano regulowany HPF 50–180 Hz; suwaki bramki, kompresora i limitera już są. Odszumianie przeglądarki jest tylko on/off, bo przeglądarka nie udostępnia MicStudio wiarygodnych poziomów intensywności. Yeti 2 ma też własny hardware DSP i czujnik śledzenia głosu — tego nie emulujemy dla stałokierunkowego FIFINE Q6.

### FIFINE Q6 — szybkie ustawienie fizyczne
- Odległość od ust: **10–15 cm**, lekko z boku
- Gałka gain na mikrofonie: **70–80%** (preset dodaje +14 dB)
- Pop filtr obowiązkowy do podcastów/śpiewu
- Kardioidalna charakterystyka: przód do siebie, tył do głośników/okna
- Nie stawiaj na biurku bez amortyzatora (drgania klawiatury)

### Licencje
Eksperymentalna korekcja śpiewu korzysta z vendored `tunelet@0.4.0` (MIT); kod źródłowy i licencja są w `vendor/tunelet/`. Worklet jest publikowany jako samodzielny bundle bez statycznych importów, aby rejestracja procesora działała także w implementacjach AudioWorklet z ograniczoną obsługą modułów. Źródło: `pitch-correction-worklet-src.js`; bundle: `pitch-correction-worklet-v5.js` (budowa: `npm exec --yes --package=esbuild -- esbuild pitch-correction-worklet-src.js --bundle --format=esm --platform=browser --target=es2020 --external:node:* --outfile=pitch-correction-worklet-v5.js`).

### Plan rozwoju
- **Faza 2 — w toku:** eksperymentalna powłoka Tauri w `desktop/`. Na razie ładuje obecną stronę; nie ma jeszcze natywnego WASAPI ani własnego mikrofonu systemowego. Szczegóły i wymagania Windows: [`desktop/README.md`](desktop/README.md).
- **Następny krok:** sprawdzić powłokę na Windows i Q6, a potem zbudować natywny czysty tor wejście → odsłuch/nagranie przez WASAPI. Dopiero później przenosić efekty.
- **Faza 3:** po walidacji czystego toru wysyłanie dźwięku do osobno instalowanego wirtualnego kabla; własny sterownik Windows to osobny, późniejszy projekt.
- **Faza 4:** dopiero po stabilnym MVP rozważyć odszumianie neuronowe, bazę mikrofonów i udostępnianie presetów.
