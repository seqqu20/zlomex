# ZŁOMEX Mirosław Jurski sp.z.o.o.

Aplikacja do zarządzania ofertą samochodów w salonie ZŁOMEX.

## Funkcjonalności

1. Wyświetlanie listy samochodów z marką, modelem, ceną i statusem.
2. Wyświetlanie szczegółów samochodu, w tym danych technicznych i wyposażenia.
3. Dodawanie samochodu do oferty.
4. Edycja danych samochodu, w tym zmiana statusu.
5. Usuwanie samochodu z oferty po potwierdzeniu.
6. Wyszukiwanie samochodów po marce lub modelu.
7. Filtrowanie listy samochodów według statusu.
8. Sortowanie listy samochodów według ceny rosnąco i malejąco.
9. Wyświetlanie daty dodania w ogłoszeniu i możliwość nałożenia promocji na samochody, które pozostają niesprzedane przez co najmniej **X dni** od daty dodania.

## Model danych

### `Samochod`

| Pole | Typ | Opis |
| --- | --- | --- |
| `id` | `number` | Identyfikator samochodu. |
| `marka` | `string` | Marka samochodu. |
| `model` | `string` | Model samochodu. |
| `cena` | `number` | Cena samochodu. |
| `dataDodania` | `Date` | Data dodania samochodu do oferty. |
| `status` | `string` | Bieżący status samochodu. |
| `daneTechniczne` | `DaneTechniczne` | Dane techniczne samochodu. |
| `wyposazenie` | `ElementWyposazenia[]` | Lista elementów wyposażenia. |

### `DaneTechniczne`

| Pole | Typ | Opis |
| --- | --- | --- |
| `rokProdukcji` | `number` | Rok produkcji samochodu. |
| `przebieg` | `number` | Przebieg samochodu. |
| `paliwo` | `string` | Rodzaj paliwa. |
| `skrzyniaBiegow` | `string` | Rodzaj skrzyni biegów. |
| `kolor` | `string` | Kolor samochodu. |
| `anglik` | `boolean` | Informacja, czy samochód ma kierownicę po prawej stronie. |

### `ElementWyposazenia`

| Pole | Typ | Opis |
| --- | --- | --- |
| `nazwa` | `string` | Nazwa elementu wyposażenia. |
| `wStandardzie` | `boolean` | Informacja, czy element należy do wyposażenia standardowego. |

## Architektura komponentów

| Komponent | Odpowiedzialność |
| --- | --- |
| `WidokOferty` | Pobiera samochody, przechowuje ustawienia wyszukiwania, filtrowania i sortowania oraz przekazuje wynik do listy. Udostępnia przejście do dodawania samochodu. |
| `PanelFiltrowOferty` | Zawiera wyszukiwarkę po marce lub modelu, filtr statusu i wybór kolejności cen od najniższej lub od najwyższej. |
| `ListaSamochodow` | Wyświetla wynik wyszukiwania lub komunikat o braku pasujących samochodów. |
| `PozycjaSamochodu` | Pokazuje markę, model, cenę i status. Prowadzi do szczegółów ogłoszenia. |
| `WidokSzczegolowSamochodu` | Pobiera samochód według `id`. Wyświetla dane ogłoszenia, datę dodania i cenę z uwzględnieniem promocji. Udostępnia akcje edycji, usunięcia i nałożenia promocji. |
| `DaneTechniczneSamochodu` | Wyświetla rok produkcji, przebieg, paliwo, skrzynię biegów, kolor i informację o kierownicy po prawej stronie. |
| `ListaWyposazenia` | Wyświetla elementy wyposażenia i oznacza, które są w standardzie. |
| `WidokEdycjiSamochodu` | Uruchamia formularz w trybie dodawania lub edycji. W trybie edycji pobiera dane po `id` i wypełnia nimi formularz. |
| `FormularzSamochodu` | Zbiera dane podstawowe, status, dane techniczne i wyposażenie. Pokazuje błędy walidacji i przekazuje dane do zapisu. |
| `DialogUsunieciaSamochodu` | Pokazuje nazwę samochodu i prosi o potwierdzenie. Usunięcie następuje dopiero po potwierdzeniu. |
| `PanelPromocji` | Pokazuje, czy samochód spełnia warunki promocji, i umożliwia jej nałożenie. |

## Technologie

### Frontend

| Technologia | Zastosowanie |
| --- | --- |
| Angular | Komponenty listy ofert, szczegółów ogłoszenia, formularza i panelu promocji. |
| TypeScript | Modele `Samochod`, `DaneTechniczne` i `ElementWyposazenia` oraz typowanie danych wymienianych z API. |
| Angular Router | Nawigacja między listą, szczegółami samochodu oraz widokami dodawania i edycji. |
| Angular Reactive Forms | Walidacja i obsługa formularza samochodu, w tym dynamicznej listy wyposażenia. |
| Angular HttpClient | Komunikacja z API przy pobieraniu ofert, dodawaniu, edycji, usuwaniu i nakładaniu promocji. |
| HTML i SCSS | Szablony komponentów i style dostosowane do różnych rozmiarów ekranu. |

### Backend i baza danych

| Technologia | Zastosowanie |
| --- | --- |
| Node.js i Express | API REST do obsługi ofert. Backend nadaje datę dodania, waliduje dane, obsługuje wyszukiwanie, filtrowanie i sortowanie oraz sprawdza warunki promocji przy zapisie. |
| SQLite | Przechowywanie samochodów, danych technicznych, wyposażenia i cen promocyjnych w pliku bazy danych. |

## Zespół

- Mateusz Chodorowski
- Karol Łepkowski
