import { STATUSY } from './oferta.js';

const schemat = (nazwa) => ({ $ref: `#/components/schemas/${nazwa}` });
const odpowiedz = (description, schema) => ({
  description,
  content: { 'application/json': { schema } },
});
const blad = (opis) => odpowiedz(opis, schemat('Blad'));
const niepoprawne = blad('Nieprawidłowe dane żądania.');
const samochod = (opis) => odpowiedz(opis, schemat('Samochod'));
const data = { type: 'string', format: 'date-time' };
const cena = { type: 'number', minimum: 1, maximum: 100_000_000, example: 19500 };
const status = { type: 'string', enum: STATUSY, example: 'dostepny' };
const pola = (properties) => ({ type: 'object', properties, required: Object.keys(properties) });
const daneZadania = {
  required: true,
  content: { 'application/json': { schema: schemat('DaneSamochodu') } },
};

export const openapi = {
  openapi: '3.0.3',
  info: {
    title: 'ZŁOMEX API',
    version: '0.1.0',
    description: 'Lista samochodów, wyszukiwanie i dodawanie ogłoszeń.',
  },
  servers: [{ url: '/' }],
  tags: [{ name: 'Samochody' }],
  paths: {
    '/api/samochody': {
      get: {
        tags: ['Samochody'],
        summary: 'Pobierz listę samochodów',
        parameters: [
          { name: 'q', in: 'query', description: 'Fragment marki lub modelu.', schema: { type: 'string' } },
        ],
        responses: {
          200: odpowiedz('Lista samochodów.', { type: 'array', items: schemat('Samochod') }),
          400: niepoprawne,
        },
      },
      post: {
        tags: ['Samochody'],
        summary: 'Dodaj samochód do oferty',
        requestBody: daneZadania,
        responses: {
          201: samochod('Utworzono ogłoszenie.'),
          400: niepoprawne,
          413: blad('Treść żądania jest za duża.'),
        },
      },
    },
  },
  components: {
    schemas: {
      Blad: pola({ blad: { type: 'string' } }),
      DaneTechniczne: pola({
        rokProdukcji: { type: 'integer', minimum: 1900, description: 'Nie później niż bieżący rok.', example: 2015 },
        przebieg: { type: 'integer', minimum: 0, example: 120000 },
        paliwo: { type: 'string', minLength: 1, maxLength: 40, example: 'Benzyna' },
        skrzyniaBiegow: { type: 'string', minLength: 1, maxLength: 40, example: 'Manualna' },
        kolor: { type: 'string', minLength: 1, maxLength: 40, example: 'niebieski' },
        anglik: { type: 'boolean', example: false },
      }),
      ElementWyposazenia: pola({
        nazwa: { type: 'string', minLength: 1, maxLength: 80, example: 'Klimatyzacja' },
        wStandardzie: { type: 'boolean', example: true },
      }),
      DaneSamochodu: pola({
        marka: { type: 'string', minLength: 1, maxLength: 60, example: 'Opel' },
        model: { type: 'string', minLength: 1, maxLength: 80, example: 'Corsa' },
        cena,
        status,
        daneTechniczne: schemat('DaneTechniczne'),
        wyposazenie: { type: 'array', maxItems: 30, items: schemat('ElementWyposazenia') },
      }),
      Samochod: {
        allOf: [
          schemat('DaneSamochodu'),
          pola({
            id: { type: 'integer', minimum: 1, example: 1 },
            dataDodania: data,
          }),
        ],
      },
    },
  },
};
