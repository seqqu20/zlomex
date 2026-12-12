import express from 'express';
import swaggerUi from 'swagger-ui-express';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import { spawn } from 'node:child_process';
import { sprawdzSamochod } from './oferta.js';
import { openapi } from './openapi.js';

const katalog = fileURLToPath(new URL('../', import.meta.url));
const plikBazy = process.env.ZLOMEX_DB ?? resolve(katalog, 'dane/zlomex.sqlite');
if (plikBazy !== ':memory:') mkdirSync(dirname(plikBazy), { recursive: true });
const db = new DatabaseSync(plikBazy);

db.exec(`
  CREATE TABLE IF NOT EXISTS samochody (id INTEGER PRIMARY KEY AUTOINCREMENT, dane TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS ustawienia (klucz TEXT PRIMARY KEY);
`);
const dodaj = db.prepare('INSERT INTO samochody(dane) VALUES (?)');
const wszystkie = db.prepare('SELECT * FROM samochody ORDER BY id DESC');
const odczytaj = (wiersz) => ({ id: wiersz.id, ...JSON.parse(wiersz.dane) });

db.exec('BEGIN IMMEDIATE');
if (!db.prepare("SELECT 1 FROM ustawienia WHERE klucz = 'przyklady'").get()) {
  const przyklady = [
    { marka: 'Opel', model: 'Astra', cena: 24900, wiek: 48, rok: 2016, przebieg: 146000, kolor: 'granatowy', status: 'dostepny' },
    { marka: 'Toyota', model: 'Yaris', cena: 34700, wiek: 9, rok: 2019, przebieg: 89000, kolor: 'biały', status: 'zarezerwowany' },
    { marka: 'Skoda', model: 'Octavia', cena: 41900, wiek: 36, rok: 2018, przebieg: 135000, kolor: 'srebrny', status: 'sprzedany' },
    { marka: 'Ford', model: 'Focus', cena: 28900, wiek: 4, rok: 2017, przebieg: 119000, kolor: 'czarny', status: 'dostepny' },
  ];
  for (const auto of przyklady) {
    const dataDodania = new Date(Date.now() - auto.wiek * 86_400_000).toISOString();
    dodaj.run(JSON.stringify({
      marka: auto.marka, model: auto.model, cena: auto.cena, status: auto.status, dataDodania,
      daneTechniczne: {
        rokProdukcji: auto.rok, przebieg: auto.przebieg, paliwo: 'Benzyna',
        skrzyniaBiegow: 'Manualna', kolor: auto.kolor, anglik: false,
      },
      wyposazenie: [{ nazwa: 'Klimatyzacja', wStandardzie: true }, { nazwa: 'Czujniki parkowania', wStandardzie: false }],
    }));
  }
  db.exec("INSERT INTO ustawienia VALUES ('przyklady')");
}
db.exec('COMMIT');

const app = express();
app.use(express.json({ limit: '100kb' }));

app.get('/api/openapi.json', (_req, res) => res.json(openapi));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(null, {
  customSiteTitle: 'ZŁOMEX API – Swagger',
  swaggerOptions: { url: '/api/openapi.json', validatorUrl: null },
}));

const api = express.Router();
app.use('/api/samochody', api);

api.get('/', (req, res) => {
  const { q = '' } = req.query;
  if (typeof q !== 'string') {
    return res.status(400).json({ blad: 'Nieprawidłowe parametry listy.' });
  }
  const szukanaFraza = q.trim().toLocaleLowerCase('pl');
  const auta = wszystkie.all().map(odczytaj).filter(auto =>
    `${auto.marka} ${auto.model}`.toLocaleLowerCase('pl').includes(szukanaFraza)
  );
  res.json(auta);
});

api.post('/', (req, res) => {
  const { dane, blad } = sprawdzSamochod(req.body);
  if (blad) return res.status(400).json({ blad });
  const auto = { ...dane, dataDodania: new Date().toISOString() };
  const { lastInsertRowid: id } = dodaj.run(JSON.stringify(auto));
  res.status(201).json({ id, ...auto });
});

app.use('/api', (_req, res) => res.status(404).json({ blad: 'Nieznany adres API.' }));
const frontend = resolve(katalog, 'dist/zlomex/browser');
app.use(express.static(frontend));
app.get('/', (_req, res) => res.sendFile(resolve(frontend, 'index.html')));
app.use((blad, _req, res, _next) => {
  if (blad.type === 'entity.parse.failed') return res.status(400).json({ blad: 'Nieprawidłowy JSON.' });
  if (blad.type === 'entity.too.large') return res.status(413).json({ blad: 'Żądanie jest za duże.' });
  if (blad.status === 404) return res.status(404).send('Najpierw wykonaj npm run build.');
  console.error(blad);
  res.status(500).json({ blad: 'Wystąpił błąd serwera.' });
});

const port = Number(process.env.PORT ?? 3000);
const host = process.env.HOST ?? '127.0.0.1';
const server = app.listen(port, host);
server.on('error', (blad) => {
  if (blad.code === 'EADDRINUSE' && port !== 0) {
    server.listen(0, host);
    return;
  }
  console.error('Nie udało się uruchomić serwera:', blad.message);
  process.exitCode = 1;
});
server.once('listening', () => {
  const url = `http://${host}:${server.address().port}`;
  console.log(`ZŁOMEX działa: ${url}/`);
  console.log(`Swagger: ${url}/api-docs/`);
  console.log('Zostaw to okno otwarte. Aby zatrzymać program, naciśnij Ctrl+C.');

  if (process.platform !== 'win32') return;
  const windows = process.env.SystemRoot ?? 'C:\\Windows';
  const otworz = spawn(resolve(windows, 'System32/rundll32.exe'), ['url.dll,FileProtocolHandler', url], {
    stdio: 'ignore',
    windowsHide: true,
  });
  otworz.on('error', () => console.log('Otwórz adres ręcznie w przeglądarce.'));
  otworz.unref();
});
