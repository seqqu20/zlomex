import { Component, OnInit, signal } from '@angular/core';
import { Samochod } from './samochod';
import { SamochodyApi } from './samochody-api';
import { SzukajSamochodu } from './szukaj-samochodu';
import { TabelaSamochodow } from './tabela-samochodow';

@Component({
  selector: 'app-root',
  imports: [SzukajSamochodu, TabelaSamochodow],
  template: `
    <header><div class="kontener">ZŁOMEX</div></header>
    <main class="kontener">
      <h1>Samochody w ofercie</h1>
      <szukaj-samochodu [ladowanie]="ladowanie()" (wyszukano)="pobierz($event)" />
      @if (ladowanie()) {
        <p role="status">Pobieranie samochodów…</p>
      } @else if (blad()) {
        <p class="blad" role="alert">{{ blad() }}</p>
      } @else {
        <tabela-samochodow [auta]="auta()" />
      }
    </main>
  `,
})
export class ListaSamochodow implements OnInit {
  readonly auta = signal<Samochod[]>([]);
  readonly ladowanie = signal(false);
  readonly blad = signal('');

  constructor(private readonly api: SamochodyApi) {}

  ngOnInit() {
    this.pobierz('');
  }

  pobierz(fraza: string) {
    if (this.ladowanie()) return;
    this.ladowanie.set(true);
    this.blad.set('');

    this.api.pobierzListe(fraza).subscribe({
      next: auta => {
        this.auta.set(auta);
        this.ladowanie.set(false);
      },
      error: () => {
        this.blad.set('Nie udało się pobrać samochodów. Spróbuj ponownie.');
        this.ladowanie.set(false);
      },
    });
  }
}
