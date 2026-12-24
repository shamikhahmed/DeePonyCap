// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('CSV export and import', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/?demo=1');
    await page.waitForFunction(() => document.getElementById('app')?.style.display === 'flex', { timeout: 15000 });
  });

  test('every field survives export then import', async ({ page }) => {
    const out = await page.evaluate(() => {
      const pony = normalizePony({
        id: 'x', name: 'Star "Dusty", Jr', category: 'mcdonalds', series: 'Dawn Line', generation: 3, catalogNumber: 'A-01',
        type: 'mcdonalds', colour: 'Pink, white', hairColour: 'Blue', size: 'mini', shelf: 'Top', brand: 'Acme',
        mcdCountry: 'UK', mcdYear: '2014', cutieMark: 'Star', acquiredDate: '2020-05-01', condition: 'mint',
        isOriginal: false, purchaseValue: 12.5, estimatedValue: 40, notes: 'line one\nline "two", end', photos: []
      });
      const plain = normalizePony({ id: 'y', name: 'Plain', generation: 0, brand: 'Other', type: 'mlp', size: 'standard', shelf: 'Shelf 1', condition: 'good', isOriginal: true, purchaseValue: null, estimatedValue: 9, photos: [] });
      const text = Csv.toText([pony, plain]);
      S.ponies = [];
      Csv.import(text);
      const pick = p => Csv.FIELDS.map(f => [f, p[f]]);
      return { before: [pony, plain].map(pick), after: S.ponies.map(pick) };
    });
    const clean = rows => rows.map(r => Object.fromEntries(r.map(([k, v]) => [k, v ?? null])));
    const [a, b] = [clean(out.before), clean(out.after)];
    b.forEach((row, i) => Object.keys(row).forEach(k => { if (a[i][k] === null && row[k] === '') row[k] = null; }));
    expect(b).toEqual(a);
  });

  test('old 11-column files still import', async ({ page }) => {
    const out = await page.evaluate(() => {
      S.ponies = [];
      Csv.import('name,generation,type,colour,size,shelf,condition,isOriginal,purchaseValue,estimatedValue,notes\nMoss,2,mlp,Green,mini,Low,fair,0,5,8,hello');
      Csv.import('Pony,Gen,Kind,Col,Sz,Sh,Cond,Orig,Buy,Est,Txt\nFern,1,mlp,Teal,mini,Low,fair,1,6,9,hi');
      return S.ponies.map(p => [p.name, p.generation, p.colour, p.size, p.shelf, p.condition, p.isOriginal, p.purchaseValue, p.estimatedValue, p.notes]);
    });
    expect(out).toEqual([
      ['Moss', 2, 'Green', 'mini', 'Low', 'fair', false, 5, 8, 'hello'],
      ['Fern', 1, 'Teal', 'mini', 'Low', 'fair', true, 6, 9, 'hi']
    ]);
  });
});
