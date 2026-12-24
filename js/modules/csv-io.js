'use strict';
const Csv = {
  /* One list drives the header, the export and the import, so they cannot drift apart. */
  FIELDS: ['name', 'category', 'series', 'generation', 'catalogNumber', 'type', 'colour', 'hairColour', 'size', 'shelf',
    'brand', 'mcdCountry', 'mcdYear', 'cutieMark', 'acquiredDate', 'condition', 'isOriginal', 'purchaseValue', 'estimatedValue', 'notes'],
  /* Column order of files with no header names we know. */
  OLD_ORDER: ['name', 'generation', 'type', 'colour', 'size', 'shelf', 'condition', 'isOriginal', 'purchaseValue', 'estimatedValue', 'notes'],
  _cell(v) {
    const t = v == null ? '' : String(v);
    return /[",\r\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t;
  },
  toText(ponies) {
    const rows = ponies.map(p => Csv.FIELDS.map(f =>
      Csv._cell(f === 'isOriginal' ? (p.isOriginal ? 1 : 0) : f === 'category' ? (p.category || 'mlp') : p[f])
    ).join(','));
    return [Csv.FIELDS.join(','), ...rows].join('\n');
  },
  export() {
    const blob = new Blob([Csv.toText(S.ponies)], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `deepony-collection-${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    Toast.show('CSV exported 📊');
  },
  import(text) {
    const rows = Csv._parse(text);
    if (rows.length < 2) throw new Error('empty');
    const known = Csv.FIELDS.reduce((m, f) => { m[f.toLowerCase()] = f; return m; }, {});
    const head = rows[0].map(h => known[h.trim().toLowerCase()] || null);
    const order = head.includes('name') ? head : Csv.OLD_ORDER;
    const num = v => { const n = parseFloat(v); return Number.isFinite(n) ? n : null; };
    let added = 0;
    for (let i = 1; i < rows.length; i++) {
      const r = {};
      order.forEach((f, c) => { if (f) r[f] = rows[i][c] || ''; });
      if (!r.name || !r.name.trim()) continue;
      const gen = parseInt(r.generation, 10);
      S.ponies.push(normalizePony({
        id: uid(), name: r.name, category: r.category || '', series: r.series || '',
        generation: Number.isFinite(gen) ? gen : 4, type: r.type || 'mlp',
        catalogNumber: r.catalogNumber || '', colour: r.colour || '', hairColour: r.hairColour || '',
        size: r.size || 'standard', shelf: r.shelf || 'Shelf 1', brand: r.brand || '',
        mcdCountry: r.mcdCountry || '', mcdYear: r.mcdYear || '', cutieMark: r.cutieMark || '',
        acquiredDate: r.acquiredDate || '',
        condition: r.condition || 'good', isOriginal: r.isOriginal !== '0',
        purchaseValue: num(r.purchaseValue), estimatedValue: num(r.estimatedValue),
        notes: r.notes || '', photos: [], isFavourite: false, isMostPlayed: false,
        createdAt: Date.now()
      }));
      added++;
    }
    Store.save();
    Render.all();
    Toast.show(`Imported ${added} ponies from CSV ✨`);
  },
  /* Whole file at once: quoted cells may hold commas, "" quotes and line breaks. */
  _parse(text) {
    const src = String(text || '').replace(/^\uFEFF/, '');
    const rows = [];
    let row = [], cur = '', inQ = false;
    const endRow = () => { row.push(cur); cur = ''; if (row.some(c => c.trim() !== '')) rows.push(row); row = []; };
    for (let i = 0; i < src.length; i++) {
      const c = src[i];
      if (inQ) {
        if (c === '"' && src[i + 1] === '"') { cur += '"'; i++; }
        else if (c === '"') inQ = false;
        else cur += c;
      } else if (c === '"') inQ = true;
      else if (c === ',') { row.push(cur); cur = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && src[i + 1] === '\n') i++; endRow(); }
      else cur += c;
    }
    endRow();
    return rows;
  }
};
