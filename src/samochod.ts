export type Status = 'dostepny' | 'zarezerwowany' | 'sprzedany';

export interface DaneTechniczne {
  rokProdukcji: number;
  przebieg: number;
  paliwo: string;
  skrzyniaBiegow: string;
  kolor: string;
  anglik: boolean;
}

export interface ElementWyposazenia {
  nazwa: string;
  wStandardzie: boolean;
}

export interface SamochodDto {
  id: number;
  marka: string;
  model: string;
  cena: number;
  status: Status;
  dataDodania: string;
  daneTechniczne: DaneTechniczne;
  wyposazenie: ElementWyposazenia[];
}

export class Samochod {
  readonly dataDodania: Date;

  constructor(private readonly dane: SamochodDto) {
    this.dataDodania = new Date(dane.dataDodania);
  }

  get id() { return this.dane.id; }
  get marka() { return this.dane.marka; }
  get model() { return this.dane.model; }
  get status() { return this.dane.status; }
  get daneTechniczne() { return this.dane.daneTechniczne; }
  get wyposazenie() { return this.dane.wyposazenie; }
  get cena() { return this.dane.cena; }
}
