import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'szukaj-samochodu',
  template: `
    <form (submit)="wyslij($event, fraza.value)">
      <label for="fraza">Marka lub model</label>
      <div class="pola-szukania">
        <input id="fraza" #fraza type="search" placeholder="np. Opel Astra" maxlength="80">
        <button type="submit" [disabled]="ladowanie">Szukaj</button>
      </div>
    </form>
  `,
})
export class SzukajSamochodu {
  @Input() ladowanie = false;
  @Output() wyszukano = new EventEmitter<string>();

  wyslij(zdarzenie: Event, wartosc: string) {
    zdarzenie.preventDefault();
    this.wyszukano.emit(wartosc);
  }
}
