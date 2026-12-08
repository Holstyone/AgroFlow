# AgroFlow

Interaktywna strona prezentująca aplikację mobilną AgroFlow.

## Pliki

- `index.html` — struktura strony i jej sekcje.
- `style.css` — style i układ responsywny strony.
- `phone.css` — wygląd podglądu aplikacji Android.
- `script.js` — interaktywne ekrany aplikacji i obsługa przycisków.
- `assets/` — czcionka Roboto używana w podglądzie oraz jej licencja.
- `theme.js` — niezależne przełączniki motywu strony i podglądu Androida.
- `download.js` — osobny komunikat w sekcji pobierania dla użytkowników iOS.
- `AgroFlow.apk` — aplikacja do pobrania (podmień przy nowej wersji, nazwa pliku bez zmian).
- `polityka-prywatnosci.html` — polityka prywatności (ta sama treść jest w aplikacji).

## Uruchomienie

Otwórz `index.html` w przeglądarce lub uruchom go w VS Code za pomocą Live Server.

## Publikacja (dla osoby, która wystawia stronę)

1. W `index.html` w stopce zamień oba `KONTAKT_EMAIL` na prawdziwy adres e-mail — polityka prywatności odsyła do niego.
2. Wystaw **cały folder** na hostingu z HTTPS (np. GitHub Pages, Netlify). `AgroFlow.apk` musi leżeć obok `index.html` — przycisk pobierania ma do niego link względny.
3. Nowa wersja aplikacji: podmień `AgroFlow.apk` (ta sama nazwa) i popraw numer wersji oraz rozmiar w bloku „Pobierz” w `index.html`. APK musi być podpisany tym samym kluczem co poprzednia wersja.
