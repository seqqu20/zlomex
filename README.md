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

## Architektura komponentów

Proponowana struktura jest niezależna od frameworka. Widoki obsługują działania użytkownika, logika oferty odpowiada za reguły biznesowe, a repozytorium zapisuje i odczytuje dane.

### Widoki i komponenty interfejsu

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

### Logika oferty i dostęp do danych

| Moduł | Odpowiedzialność |
| --- | --- |
| `SerwisOferty` | Obsługuje odczyt, dodawanie, edycję i usuwanie samochodów. Nadaje datę dodania przy tworzeniu ogłoszenia i zachowuje ją podczas edycji. Stosuje wyszukiwanie, filtr statusu i sortowanie według wyświetlanej ceny. |
| `PolitykaPromocji` | Sprawdza status samochodu i czas od dodania ogłoszenia. Promocję można nałożyć po upływie co najmniej X dni, jeśli samochód nadal jest niesprzedany. Przy zapisie serwis ponownie sprawdza te warunki. |
| `RepozytoriumSamochodow` | Odczytuje i zapisuje ogłoszenia oraz dane o nałożonej promocji. Szczegóły przechowywania danych są ukryte przed widokami. |

### Przepływ danych

```mermaid
flowchart TD
    Oferta["Widok oferty"] --> Filtry["Panel filtrów i sortowania"]
    Oferta --> Lista["Lista samochodów"]
    Lista --> Pozycja["Pozycja samochodu"]
    Pozycja --> Szczegoly["Widok szczegółów"]
    Szczegoly --> Techniczne["Dane techniczne"]
    Szczegoly --> Wyposazenie["Lista wyposażenia"]
    Szczegoly --> Usuwanie["Dialog potwierdzenia usunięcia"]
    Szczegoly --> Promocja["Panel promocji"]
    Oferta -->|Dodaj| Edycja["Widok dodawania i edycji"]
    Szczegoly -->|Edytuj| Edycja
    Edycja --> Formularz["Formularz samochodu"]
    Oferta --> Serwis["Serwis oferty"]
    Szczegoly --> Serwis
    Edycja --> Serwis
    Serwis --> Reguly["Polityka promocji"]
    Serwis --> Repo["Repozytorium samochodów"]
```

- **Przeglądanie** — zmiana wyszukiwania, statusu lub kolejności cen odświeża wynik na liście. Wybranie samochodu otwiera ogłoszenie po jego `id`.
- **Dodawanie i edycja** — formularz przekazuje dane do serwisu. Po udanym zapisie aplikacja otwiera szczegóły ogłoszenia z aktualnymi danymi.
- **Usuwanie** — po potwierdzeniu i udanym usunięciu aplikacja wraca do odświeżonej listy.
- **Promocja** — po nałożeniu promocji lista i szczegóły pokazują tę samą aktualną cenę. Proponowane rozszerzenie modelu to opcjonalne pole `cenaPromocyjna: number`. Pole `cena` zachowuje cenę bazową. Lista sortuje według ceny promocyjnej, jeśli została ustawiona, a w pozostałych przypadkach według ceny bazowej.

Do ustalenia pozostają wartości statusów, próg X dni i sposób wyznaczania ceny promocyjnej.
