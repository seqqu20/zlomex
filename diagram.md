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
