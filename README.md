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

| **Komponent** | **Odpowiedzialność** | **Typ relacji** | **Typy danych** |
|---|---|---|---|
| `WidokOferty` | Pobiera samochody i przechowuje ustawienia wyszukiwania, filtrowania i sortowania. Udostępnia dodawanie samochodu. | **Rodzic** → `PanelFiltrowOferty`, `ListaSamochodow`<br>**Routing** → `WidokEdycjiSamochodu` | `Samochod[]`, `UstawieniaOferty` |
| `PanelFiltrowOferty` | Udostępnia wyszukiwanie po marce lub modelu, filtr statusu i sortowanie według ceny. | **Wejście** ← `WidokOferty`<br>**Zdarzenie** → `WidokOferty` | `UstawieniaOferty` |
| `ListaSamochodow` | Wyświetla wyniki lub komunikat o braku pasujących samochodów. | **Wejście** ← `WidokOferty`<br>**Rodzic** → `PozycjaSamochodu` (0..*) | `Samochod[]`, `PodsumowanieSamochodu` |
| `PozycjaSamochodu` | Pokazuje markę, model, cenę i status. Prowadzi do szczegółów ogłoszenia. | **Wejście** ← `ListaSamochodow`<br>**Routing** → `WidokSzczegolowSamochodu` | `PodsumowanieSamochodu`, `IdSamochodu` |
| `WidokSzczegolowSamochodu` | Pobiera ogłoszenie po `id`. Pokazuje datę dodania i cenę z uwzględnieniem promocji. Udostępnia edycję, usunięcie i nałożenie promocji. | **Rodzic** → `DaneTechniczneSamochodu`, `ListaWyposazenia`, `PanelPromocji`<br>**Dialog** ↔ `DialogUsunieciaSamochodu`<br>**Routing** → `WidokEdycjiSamochodu` | `IdSamochodu`, `Samochod`, `DaneTechniczne`, `ElementWyposazenia[]`, `WarunkiPromocji`, `boolean` |
| `DaneTechniczneSamochodu` | Wyświetla rok produkcji, przebieg, paliwo, skrzynię biegów, kolor oraz informację o kierownicy po prawej stronie. | **Wejście** ← `WidokSzczegolowSamochodu` | `DaneTechniczne` |
| `ListaWyposazenia` | Wyświetla wyposażenie i oznacza elementy dostępne w standardzie. | **Wejście** ← `WidokSzczegolowSamochodu` | `ElementWyposazenia[]` |
| `WidokEdycjiSamochodu` | Uruchamia formularz dodawania lub edycji. W trybie edycji pobiera dane po `id`. | **Rodzic** → `FormularzSamochodu`<br>**Routing** ← `WidokOferty`, `WidokSzczegolowSamochodu` | `TrybFormularza`, `IdSamochodu` w trybie edycji, `DaneFormularzaSamochodu` |
| `FormularzSamochodu` | Zbiera dane podstawowe, status, dane techniczne i wyposażenie. Pokazuje błędy walidacji i przekazuje dane do zapisu. | **Wejście** ← `WidokEdycjiSamochodu`<br>**Zdarzenie** → `WidokEdycjiSamochodu` | `TrybFormularza`, `DaneFormularzaSamochodu` |
| `DialogUsunieciaSamochodu` | Wyświetla nazwę samochodu i prosi o potwierdzenie usunięcia. | **Dialog** ↔ `WidokSzczegolowSamochodu` | Wejście `nazwaSamochodu: string`, wynik `potwierdzono: boolean` |
| `PanelPromocji` | Pokazuje, czy samochód spełnia warunki promocji, i udostępnia akcję jej nałożenia. | **Wejście** ← `WidokSzczegolowSamochodu`<br>**Zdarzenie** → `WidokSzczegolowSamochodu` | `WarunkiPromocji`, zdarzenie `nalozPromocje: void` |

## Zespół

- Mateusz Chodorowski
- Karol Łepkowski
