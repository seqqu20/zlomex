export const STATUSY = ['dostepny', 'zarezerwowany', 'sprzedany'];

const tekst = (wartosc, max) => typeof wartosc === 'string' &&
  wartosc.trim().length > 0 && wartosc.trim().length <= max;

export function sprawdzSamochod(dane) {
  if (!dane || !tekst(dane.marka, 60) || !tekst(dane.model, 80)) {
    return { blad: 'Podaj markę (do 60 znaków) i model (do 80 znaków).' };
  }
  if (!Number.isFinite(dane.cena) || dane.cena < 1 || dane.cena > 100_000_000) {
    return { blad: 'Cena musi mieścić się w zakresie od 1 do 100 000 000 zł.' };
  }
  if (!STATUSY.includes(dane.status)) return { blad: 'Wybierz prawidłowy status.' };
  const techniczne = dane.daneTechniczne;
  const rok = new Date().getFullYear();
  if (!techniczne || !Number.isInteger(techniczne.rokProdukcji) ||
      techniczne.rokProdukcji < 1900 || techniczne.rokProdukcji > rok) {
    return { blad: `Rok produkcji musi mieścić się w zakresie od 1900 do ${rok}.` };
  }
  if (!Number.isSafeInteger(techniczne.przebieg) || techniczne.przebieg < 0) {
    return { blad: 'Podaj nieujemny przebieg w pełnych kilometrach.' };
  }
  if (!tekst(techniczne.paliwo, 40) || !tekst(techniczne.skrzyniaBiegow, 40) ||
      !tekst(techniczne.kolor, 40) || typeof techniczne.anglik !== 'boolean') {
    return { blad: 'Uzupełnij paliwo, skrzynię biegów i kolor (do 40 znaków).' };
  }
  if (!Array.isArray(dane.wyposazenie) || dane.wyposazenie.length > 30 ||
      dane.wyposazenie.some(e => !e || !tekst(e.nazwa, 80) || typeof e.wStandardzie !== 'boolean')) {
    return { blad: 'Podaj do 30 elementów wyposażenia z nazwami do 80 znaków.' };
  }
  return {
    dane: {
      marka: dane.marka.trim(),
      model: dane.model.trim(),
      cena: Math.round(dane.cena * 100) / 100,
      status: dane.status,
      daneTechniczne: {
        rokProdukcji: techniczne.rokProdukcji,
        przebieg: techniczne.przebieg,
        paliwo: techniczne.paliwo.trim(),
        skrzyniaBiegow: techniczne.skrzyniaBiegow.trim(),
        kolor: techniczne.kolor.trim(),
        anglik: techniczne.anglik,
      },
      wyposazenie: dane.wyposazenie.map(e => ({ nazwa: e.nazwa.trim(), wStandardzie: e.wStandardzie })),
    },
  };
}
