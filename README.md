# Fala — radio internetowe PWA

Mobilna aplikacja po polsku, oparta na [Radio Browser](https://www.radio-browser.info/). Bez konta i bez klucza API.

**Otwórz aplikację:** [zetmar-collab.github.io/radio](https://zetmar-collab.github.io/radio/)

Publiczna wersja działa przez HTTPS i może zostać dodana do ekranu początkowego telefonu.

## Uruchomienie

Wymagany Node.js 20.19+ lub 22.12+.

```powershell
npm install
npm run dev
```

Na komputerze otwórz `http://localhost:5173`. Na telefonie w tej samej sieci Wi-Fi otwórz adres `Network` wyświetlony przez Vite, np. `http://192.168.0.143:5173`. Komputer musi być włączony, a serwer uruchomiony. Jeśli telefon nie otwiera strony, sprawdź, czy Zapora Windows dopuszcza Node.js w sieci prywatnej.

## Instalowanie na telefonie

Pełna instalacja PWA i działanie powłoki offline wymagają **HTTPS** (wyjątkiem jest `localhost` na komputerze). Adres HTTP w lokalnym Wi-Fi umożliwia podgląd i słuchanie, ale nie zapewnia pełnej instalacji PWA.

```powershell
npm run build
npm run preview
```

Repozytorium automatycznie publikuje zmiany z gałęzi `main` przez GitHub Actions do GitHub Pages. Workflow uruchamia testy i buduje aplikację z `BASE_PATH=/radio/`. Nie są potrzebne dodatkowe sekrety.

Folder `dist` można też opublikować na innym hostingu statycznym z HTTPS. Domyślne `npm run build` przygotowuje stronę dla głównego katalogu domeny. Przy publikacji w podkatalogu ustaw zmienną `BASE_PATH`, np. w PowerShell: `$env:BASE_PATH='/radio/'; npm run build`. Manifest i service worker zachowują zakres aplikacji i nie usuwają pamięci offline innych aplikacji na tej samej domenie.

Po otwarciu adresu HTTPS:

- Komputer / Chrome lub Edge: przycisk instalacji w aplikacji albo ikona instalacji w pasku adresu. W Edge dostępne także menu → Aplikacje → Zainstaluj tę witrynę jako aplikację.
- Android / Chrome: przycisk „Zainstaluj aplikację” lub instalacja z menu przeglądarki.
- iPhone / Safari: Udostępnij → Do ekranu początkowego.

Fala ma osobny identyfikator PWA `/radio/`, dzięki czemu może być instalowana obok Podwave i Na bieżąco na tej samej domenie GitHub Pages. Wartość `id` w manifeście jest rozwiązywana względem domeny, dlatego nie należy zastępować jej przez `./`.

## Funkcje

- Wyszukiwanie po nazwie, filtr kraju i gatunku, ładowanie kolejnych wyników.
- Automatyczne odkrywanie dostępnych serwerów Radio Browser oraz alternatywny adres API.
- MP3/AAC obsługiwane przez przeglądarkę oraz HLS przez natywny odtwarzacz Safari lub doładowywany `hls.js`.
- Pasek odtwarzania i integracja Media Session z kontrolkami systemowymi, gdy przeglądarka je obsługuje.
- Ulubione w `localStorage`, usuwanie z możliwością cofnięcia.
- Eksport do JSON, import z walidacją całego pliku, łączeniem list i pomijaniem duplikatów. Import niczego nie usuwa. Limit: 5 MB i 5000 stacji w pliku.
- Dodawanie własnej stacji przez bezpośredni adres strumienia HTTP/HTTPS.
- Manifest, ikony PNG i service worker. Powłoka aplikacji i zapisane ulubione są dostępne offline po pierwszej wizycie na wersji produkcyjnej. Słuchanie i wyszukiwanie wymagają internetu.

Ulubione są przypisane do przeglądarki, urządzenia i adresu aplikacji. Do przenoszenia między telefonem a komputerem albo adresem lokalnym a publicznym użyj eksportu i importu. Wyczyszczenie danych witryny usuwa lokalną listę.

Strumienie HTTP mogą być blokowane na stronie HTTPS. Dostępność stacji, obsługa formatów i odtwarzanie w tle zależą od nadawcy, systemu i przeglądarki. Własny adres powinien prowadzić bezpośrednio do audio lub playlisty HLS `.m3u8`; pliki list `.pls` i `.m3u` nie są parsowane. Dla stacji z katalogu używany jest adres `url_resolved` dostarczany przez API.

## Sprawdzenie

```powershell
npm test
npm run build
```

Testy obejmują walidację importu, niebezpieczne adresy, duplikaty oraz zachowanie istniejących ulubionych. Przegląd interfejsu i ograniczenia opisuje [UX-REVIEW.md](./UX-REVIEW.md).
