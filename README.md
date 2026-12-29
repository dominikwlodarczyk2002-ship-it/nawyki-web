# Nawyki

Nawyki to aplikacja webowa na iPhone'a. Ekran Dziś i pytanie o nawyki grupują karty w cztery sekcje - Rano (sen), Weekly, Zdrowie i Higiena pracy. Pytanie pojawia się raz dziennie, przy pierwszym otwarciu po 4:00, i pomija ukończone cele oraz sprawy wieczorne. Każde kolejne otwarcie prowadzi prosto do ekranu Dziś, a aplikacja sama zapisuje check-in.

Szybki check-in mieści się w krótkich wierszach. Zaznaczasz tylko to, co się zmieniło, a resztę pomijasz jednym przyciskiem na dole. Pasek nad nawykami ostrzega o zagrożonych seriach od dwóch dni lub tygodni. Cele tygodniowe pojawiają się w ostrzeżeniach od piątku. W poniedziałek na ekranie Dziś zobaczysz podsumowanie poprzedniego tygodnia, dopóki nie stukniesz OK.

Na iPhonie z iOS 16.4 lub nowszym otwórz aplikację z ekranu początkowego i wybierz Ustawienia > Licznik na ikonie > Włącz licznik. Zgoda na powiadomienia służy wyłącznie do wyświetlania liczby pozostałych kart. Po zapisaniu pójścia spać licznik pokazuje plan na jutro rano.

## Cele dnia i tygodnia

Raz dziennie, zaraz po pytaniu o nawyki i między 4:00 a 17:00, aplikacja pyta „Co dziś chcesz zrobić?”. Mówisz mikrofonem z klawiatury albo przez Wispr Flow, sprawdzasz propozycje i stukasz „Zapisz cele”. Możesz też wpisać cele ręcznie albo wybrać „Pomiń dziś”. Pytanie wyłączysz w Ustawieniach. Limit to 3 cele do zrobienia na dzień i 3 na tydzień; zrobione nie zajmują miejsca. Cel dnia może być krokiem do celu tygodnia.

Plan zmieniasz głosem w każdej chwili („Zmień głosem” na karcie celów). Nowy plan zastępuje niezrobione cele, a „dodaj...”, „zamiast...” i „odpuszczam...” zmieniają tylko to, o czym mówisz. Przed zapisem widzisz, co zniknie, i możesz to zostawić. Ostatnie pięć podyktowanych tekstów zostaje w telefonie przez 7 dni (bez kopii zapasowej).

Wieczorem ekran „Czas spać” pyta, jak poszło. Seria liczy dni rozliczone, niezależnie od wyniku. Dwa dni w tygodniu bez rozliczenia zużywają zapas i nie przerywają serii.

Tekst na cele zamienia Claude przez usługę na Macu. Jej adres i hasło podajesz w Ustawieniach > Połączenie z Makiem. Adres musi zaczynać się od `https://` (do testów wystarczy `http://localhost` lub `http://127.0.0.1`). Na Maca trafia podyktowany tekst i lista bieżących celów. Ustawienia i ekran dyktowania same pokazują, czy połączenie działa. Adres i hasło nie wchodzą do kopii zapasowej. Bez usługi, bez sieci albo po błędzie aplikacja sama dzieli tekst po zdaniach i przecinkach i pisze o tym na ekranie.

Usługa odpowiada na `GET /zdrowie` i `POST /cele`, z nagłówkiem `Authorization: Bearer <hasło w base64url bez znaków =>`. W `aktualne` dostaje obecne cele (`dzien`: tekst, pora, tydzien, zrobiony; `tydzien`: tekst, razy, zrobiony), a oddaje `dzien`, `tydzien`, `usuniete` i `pominiete`. `obecny` to indeks zmienianego celu albo `null` dla nowego. Musi zezwalać w CORS na nagłówki `Authorization` i `Content-Type` oraz udostępniać `Retry-After`.

## Telefon i komputer

Główna kopia danych jest w telefonie. Komputer to drugie okno na te same dane: na Macu z usługą otwierasz `http://127.0.0.1:7697/nawyki/` i raz wpisujesz to samo hasło co w telefonie. Zmiany idą w obie strony przez usługę na Macu, a otwarte aplikacje pytają o nie co kilka sekund. Telefon pobiera zmiany, gdy aplikacja jest na nim otwarta i Mac nie śpi.

Bez połączenia oba urządzenia działają dalej i łączą zmiany później. Porcje wody, przerwy i check-iny się sumują, a różne pola i różne cele łączą się bez pytania. Gdy oba urządzenia zmienią to samo pole, obowiązuje wersja z telefonu, a ekran Dziś pokazuje obie do wyboru.

Karta otwarta na komputerze zapisuje check-in dopiero, gdy jej użyjesz. Przywrócenie kopii zastępuje dane na obu urządzeniach. Usługa trzyma dane w pliku na Macu, z kopiami z 30 dni; nic nie trafia na GitHuba.

Moduł łączenia zmian to kopia `klient/sync.js` z projektu usługi, wstawiana do `index.html` poleceniem `node klient/wstaw.mjs`. Nie poprawiaj jej tutaj.

## Nawyki

Przerwy w pracy liczą się od poniedziałku do czwartku (8 dziennie). Przerwa to co najmniej 5 min stania przy biurku, spacer poza biurkiem albo Rozrusznik Poranny. Wagę wystarczy zapisać raz w tygodniu. Cel wody to 2 litry, dodawane po 200, 250 albo 300 ml (dawne wpisy liczą się jako szklanki po 250 ml). Suplementy są zaliczone przy dwóch z trzech.

Celibat - cztery poziomy odpowiedzi.

Pobudka i Pójście spać zapisują godziny i liczą serie dni na czas. Godziny możesz też zapisać za pomocą parametrów URL `?pobudka=` i `?spanie=` (np. `?pobudka=teraz`).

1. Otwórz [Nawyki](https://dominikwlodarczyk2002-ship-it.github.io/nawyki-web/) w Safari na iPhonie.
2. Stuknij „Udostępnij” i wybierz „Dodaj do ekranu początkowego”.
3. Zostaw włączone „Otwórz jako aplikację”, stuknij „Dodaj” i uruchom Nawyki z ekranu początkowego.

Dane zapisują się w telefonie, a po połączeniu z Makiem także w jego pliku. W Ustawieniach możesz skopiować lub pobrać plik JSON oraz przywrócić z niego dane.

GitHub Pages publikuje z gałęzi `main`, z folderu `/` (root). Aby wydać nową wersję, podbij `WERSJA` w `sw.js`, zrób commit i wypchnij go na `main`.

Port z `/Users/dominikwlodarczk/WebstormProjects/nawyki-ios/web/index.html`.
