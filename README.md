nazwa salonu ZŁOMEX Mirosław Jurski sp.z.o.o.
1 Wyświetlanie listy samochodów z marką, modelem, ceną i statusem.
2 Wyświetlanie szczegółów samochodu, w tym danych technicznych i wyposażenia.
3 Dodawanie samochodu do oferty.
4 Edycja danych samochodu, w tym zmiana statusu.
5 Usuwanie samochodu po potwierdzeniu.
6 Wyszukiwanie po marce lub modelu.
7 Filtrowanie po statusie.
8 Sortowanie według ceny rosnąco i malejąco
9 Wyświetlenie daty dodania w ogłoszeniu i nałożenie promocji dla samochodów które nie sprzedały się od x czasu. 

Samochod | id: number, marka: string, model: string, cena: number, dataDodania: Date, status: string, daneTechniczne: DaneTechniczne, wyposazenie: ElementWyposazenia[]



DaneTechniczne | rokProdukcji: number, przebieg: number, paliwo: string, skrzyniaBiegow: string, kolor: string, anglik: boolean

ElementWyposazenia | nazwa: string, wStandardzie: boolean



skład : Mateusz Chodorowski, Karol Łepkowski


https://github.com/seqqu20/zlomex
