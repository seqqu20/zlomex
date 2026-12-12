import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { Samochod, SamochodDto } from './samochod';

@Injectable({ providedIn: 'root' })
export class SamochodyApi {
  constructor(private readonly http: HttpClient) {}

  pobierzListe(fraza: string) {
    return this.http.get<SamochodDto[]>('/api/samochody', {
      params: { q: fraza.trim() },
    }).pipe(map(odpowiedz => odpowiedz.map(dane => new Samochod(dane))));
  }
}
