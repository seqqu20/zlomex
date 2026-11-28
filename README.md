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

## Zespół

- Mateusz Chodorowski
- Karol Łepkowski

## Repozytorium

[ZŁOMEX na GitHubie](https://github.com/seqqu20/zlomex)
