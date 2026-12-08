# Recenzja UX/UI

**Ocena ogólna:** 8/10 — główne funkcje są dostępne bez konta, a układ dostosowuje się do telefonu; instalacja na fizycznych urządzeniach wymaga jeszcze sprawdzenia pod adresem HTTPS.

## Co działa dobrze

- Wyszukiwanie, ulubione i własna stacja mają bezpośrednie wejścia w nawigacji.
- Formularz ma widoczne etykiety, opis właściwego adresu i zachowuje wpisane dane po błędzie.
- Usuwanie ulubionej stacji można cofnąć. Import łączy listy, zamiast usuwać dotychczasowe dane.
- Odtwarzacz pozostaje widoczny. Dostępne są stany ładowania, braku wyników, błędu API i braku połączenia.

## Największe problemy

### 1. Niejednoznaczne ikony biblioteki na telefonie — poprawiono

- **Problem:** początkowa wersja przy szerokości 390 px pokazywała import i eksport wyłącznie jako strzałki.
- **Dlaczego to przeszkadza:** nowy użytkownik musiał zgadywać znaczenie przycisków.
- **Gdzie:** mobilny nagłówek, `.library-tools` w `src/style.css`.
- **Priorytet:** Wysoki.
- **Rekomendacja:** wdrożono osobny rząd przycisków z widocznymi etykietami i wysokością co najmniej 44 px.

### 2. Adres HTTP w Wi-Fi nie umożliwia pełnej instalacji PWA

- **Problem:** podgląd na telefonie przez lokalny adres IP nie jest bezpiecznym kontekstem wymaganym przez service worker.
- **Dlaczego to przeszkadza:** użytkownik może oczekiwać instalacji z lokalnego podglądu.
- **Gdzie:** lokalny adres Vite i instrukcja instalacji.
- **Priorytet:** Średni.
- **Rekomendacja:** opisano różnicę w README i w oknie instalacji. Wersję do stałego użytku należy opublikować pod HTTPS.

## Szybkie wygrane

- Wdrożono etykiety mobilnych narzędzi biblioteki.
- Skrócono mobilny baner, aby szybciej dotrzeć do wyszukiwarki.
- Dodano komunikat o zbyt długim oczekiwaniu na połączenie ze stacją.
- Poprawiono wysyłanie pustych filtrów API: puste pole kraju nie ogranicza już wyników do stacji bez przypisanego kraju. Dodano test regresji.
- Zachowano fokus klawiatury po aktualizacji kart i nadano oknom programowe nazwy.

## Proponowane zmiany

Układ zachowuje wyszukiwanie i filtry nad listą. Formularze mają etykiety i krótkie wskazówki. Przyciski serca mają nazwę stacji i stan `aria-pressed`. Okna używają natywnego `dialog`, a animacje respektują ograniczony ruch. Odtwarzacz uwzględnia dolny bezpieczny obszar ekranu. Błędy importu nie modyfikują zapisanej listy.

## Plan wdrożenia

### 1. Najpierw

- Zbudować i umieścić `dist` pod adresem HTTPS do stałego użytkowania.

### 2. Ulepszenia UX

- Sprawdzić instalację, sterowanie na ekranie blokady i zachowanie w tle na fizycznym iPhonie i Androidzie.

### 3. Dostępność i dopracowanie

- Uzupełnić ręczny przegląd o pełny test czytnika ekranu i automatyczny audyt axe.

## Do weryfikacji

- Przegląd wykonano ręcznie w przeglądarce przy szerokości desktopowej, 820 px i 390 px oraz na podstawie kodu. Potwierdzono dodanie własnej stacji, trwałość po odświeżeniu, usunięcie z ulubionych, odtwarzanie RMF Club, zatrzymanie i przywrócenie ulubionych z wyeksportowanego pliku JSON. Po poprawce filtrów wyszukiwanie „RMF” zwróciło 30 wyników, w tym RMF FM i RMF Classic z krajem Polska. Na widoku 390 px pomiar DOM nie wykazał poziomego przepełnienia strony.
- Skrypt `capture-screens.mjs` nie uruchomił się: w katalogu skilla brakuje pakietu `playwright`. Nie instalowano zależności skilla. Automatyczny audyt axe nie został wykonany. Nie jest to pełny certyfikat zgodności WCAG.
- Instalacja PWA i odtwarzanie w tle na fizycznych telefonach nie zostały potwierdzone.
