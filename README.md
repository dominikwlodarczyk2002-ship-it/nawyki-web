# Nawyki

Nawyki to aplikacja webowa na iPhone'a. Ekran Dziś i pytanie o nawyki grupują karty w cztery sekcje - Rano (sen), Weekly, Zdrowie i Higiena pracy. Pytanie pojawia się raz dziennie, przy pierwszym otwarciu po 4:00, i pomija ukończone cele oraz sprawy wieczorne. Każde kolejne otwarcie prowadzi prosto do ekranu Dziś, a aplikacja sama zapisuje check-in.

Szybki check-in mieści się w krótkich wierszach. Zaznaczasz tylko to, co się zmieniło, a resztę pomijasz jednym przyciskiem na dole. Pasek nad nawykami ostrzega o zagrożonych seriach od dwóch dni lub tygodni. Cele tygodniowe pojawiają się w ostrzeżeniach od piątku. W poniedziałek na ekranie Dziś zobaczysz podsumowanie poprzedniego tygodnia, dopóki nie stukniesz OK.

Na iPhonie z iOS 16.4 lub nowszym otwórz aplikację z ekranu początkowego i wybierz Ustawienia > Licznik na ikonie > Włącz licznik. Zgoda na powiadomienia służy wyłącznie do wyświetlania liczby pozostałych kart. Po zapisaniu pójścia spać licznik pokazuje plan na jutro rano.

Przerwy w pracy liczą się od poniedziałku do czwartku (8 dziennie). Przerwa to co najmniej 5 min stania przy biurku, spacer poza biurkiem albo Rozrusznik Poranny. Wagę wystarczy zapisać raz w tygodniu.

Celibat - cztery poziomy odpowiedzi, nazwy do ustawienia w telefonie.

Pobudka i Pójście spać zapisują godziny i liczą serie dni na czas. Godziny możesz też zapisać za pomocą parametrów URL `?pobudka=` i `?spanie=` (np. `?pobudka=teraz`). Na ekranie „Czas spać” higienę snu potwierdzasz jednym odhaczeniem lub według własnej listy z Ustawień.

1. Otwórz [Nawyki](https://dominikwlodarczyk2002-ship-it.github.io/nawyki-web/) w Safari na iPhonie.
2. Stuknij „Udostępnij” i wybierz „Dodaj do ekranu początkowego”.
3. Zostaw włączone „Otwórz jako aplikację”, stuknij „Dodaj” i uruchom Nawyki z ekranu początkowego.

Dane zapisują się lokalnie na telefonie. W Ustawieniach możesz skopiować lub pobrać plik JSON oraz przywrócić z niego dane.

GitHub Pages publikuje z gałęzi `main`, z folderu `/` (root). Aby wydać nową wersję, podbij `WERSJA` w `sw.js`, zrób commit i wypchnij go na `main`.

Port z `/Users/dominikwlodarczk/WebstormProjects/nawyki-ios/web/index.html`.
