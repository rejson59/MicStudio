# MicStudio Desktop — prototyp

To jest **pierwszy szkielet aplikacji Tauri**, a nie gotowy natywny silnik audio. Okno desktopowe ładuje aktualny interfejs MicStudio; przechwytywanie i DSP nadal działają przez Web Audio API tak jak w wersji przeglądarkowej. Nie ma jeszcze WASAPI ani wirtualnego mikrofonu, więc ten szkielet nie udostępnia przetworzonego dźwięku Discordowi czy grom.

## Uruchomienie na Windows

Wymagane: Windows 10/11, Node.js 22, Rust stable z targetem MSVC, Visual Studio Build Tools z komponentami C++ oraz WebView2 Runtime.

```powershell
cd desktop
npm ci
npm run tauri -- dev
```

Zbudowanie instalatora NSIS:

```powershell
npm run tauri -- build
```

Pliki strony są kopiowane z głównego katalogu repozytorium przez `scripts/sync-web.mjs`; nie utrzymujemy drugiej, ręcznie edytowanej kopii UI. Gotowe zasoby trafiają do ignorowanego `desktop/dist/`.

## Kolejność prac nad natywnym audio

1. **Sprawdzenie powłoki na Windows:** uruchomienie, uprawnienie WebView2 do mikrofonu, lista urządzeń, wejście/wyjście, zapis i odtwarzanie WAV. Do tego czasu powłoka jest eksperymentalna.
2. **WASAPI — czysty tor:** natywne wykrywanie i wybór wejścia/wyjścia, stabilny start/stop oraz czysty sygnał bez DSP. Pomiar opóźnień i dłuższy test na FIFINE Q6.
3. **Port DSP:** przenoszenie efektów pojedynczo, z testami sygnałowymi i porównaniem nagrań; zachować czysty profil jako domyślny.
4. **Połączenie z komunikatorami:** najpierw wyjście do osobno zainstalowanego i licencjonowanego wirtualnego kabla audio; dopiero po walidacji decyzja o własnym sterowniku Windows.
5. **Wydanie:** instalator, aktualizacje, logi diagnostyczne i testy na wspieranych wersjach Windows.

Każdy etap powinien przejść test na prawdziwym Q6 i słuchawkach. Sam udany build Tauri ani test w trybie demo nie potwierdza jakości dźwięku.
