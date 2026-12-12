import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Samochod } from './samochod';

@Component({
  selector: 'tabela-samochodow',
  imports: [CurrencyPipe, DatePipe],
  template: `
    <div class="tabela">
      <table>
        <thead><tr><th>Samochód</th><th>Cena</th><th>Status</th><th>Dodano</th></tr></thead>
        <tbody>
          @for (auto of auta; track auto.id) {
            <tr>
              <td>{{ auto.marka }} {{ auto.model }}</td>
              <td>{{ auto.cena | currency:'PLN' }}</td>
              <td>
                @switch (auto.status) {
                  @case ('dostepny') { Dostępny }
                  @case ('zarezerwowany') { Zarezerwowany }
                  @case ('sprzedany') { Sprzedany }
                }
              </td>
              <td>{{ auto.dataDodania | date:'dd.MM.yyyy' }}</td>
            </tr>
          } @empty {
            <tr><td colspan="4">Brak samochodów pasujących do wyszukiwania.</td></tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class TabelaSamochodow {
  @Input({ required: true }) auta: Samochod[] = [];
}
