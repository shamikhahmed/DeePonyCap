'use strict';
/**
 * Collector-first views: series logs, pony map, taxonomy helpers.
 */
const CollectorSuite = (() => {
  const MCD_COUNTRIES = [
    'USA', 'UK', 'Canada', 'Australia', 'Germany', 'France', 'Japan',
    'Brazil', 'Mexico', 'Netherlands', 'Italy', 'Spain', 'Other',
  ];

  const ACCENT_THEMES = {
    pink: { pink: DPBrand.h_c4367a, bg: DPBrand.h_ffe8f4, purple: DPBrand.h_8b5cf6, label: 'Classic Pink' },
    purple: { pink: DPBrand.h_9333ea, bg: DPBrand.h_f3e8ff, purple: DPBrand.h_ec4899, label: 'Royal Purple' },
    sunset: { pink: DPBrand.h_f97316, bg: DPBrand.h_fff7ed, purple: DPBrand.h_ec4899, label: 'Sunset' },
    mint: { pink: DPBrand.h_14b8a6, bg: DPBrand.h_ecfdf5, purple: DPBrand.h_6366f1, label: 'Mint Dream' },
    rainbow: { pink: DPBrand.h_ec4899, bg: DPBrand.h_f5f3ff, purple: DPBrand.h_3b82f6, label: 'Rainbow' },
  };

  function seriesSlug(name) {
    return 's_' + String(name || 'unsorted').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'unsorted';
  }

  function logSections() {
    const list = (typeof ensureSeriesList === 'function' ? ensureSeriesList(window.S) : (window.S?.seriesList || []));
    const sections = list.map(name => ({
      id: seriesSlug(name),
      label: name,
      emoji: (typeof seriesEmoji === 'function' ? seriesEmoji(name) : ''),
      series: name,
    }));
    sections.push({ id: 'other', label: 'Other', emoji: '', cat: 'other' });
    sections.push({ id: 'mcd', label: 'Promo toys', emoji: '', cat: 'mcdonalds' });
    return sections;
  }

  /** Compatibility alias — prefer logSections() */
  const LOG_SECTIONS = [
    { id: 'other', label: 'Other', emoji: '', cat: 'other' },
    { id: 'mcd', label: 'Promo toys', emoji: '', cat: 'mcdonalds' },
  ];

  function ponyCategory(p) {
    if (!p) return 'mlp';
    if (p.category === 'other' || p.category === 'mcdonalds') return p.category;
    if (p.mcdCountry || p.type === 'mcdonalds') return 'mcdonalds';
    if (p.brand && p.category !== 'mlp') return 'other';
    if (p.generation === 0) return 'other';
    return 'mlp';
  }

  function acquiredYear(p) {
    if (p.acquiredYear) return String(p.acquiredYear);
    if (p.acquiredDate) return String(p.acquiredDate).slice(0, 4);
    return '';
  }

  function ponyBadge(p) {
    const cat = ponyCategory(p);
    if (cat === 'mlp') return (typeof ponySeries === 'function' ? ponySeries(p) : (p.series || 'Series'));
    if (cat === 'other') return p.brand || 'Other';
    const c = p.mcdCountry || '—';
    const y = p.mcdYear || '—';
    return `Promo ${c} ${y}`;
  }

  function poniesForSection(sectionId, ponies) {
    const sections = logSections();
    const sec = sections.find(s => s.id === sectionId) || sections[0];
    return (ponies || []).filter(p => {
      const cat = ponyCategory(p);
      if (sec.cat === 'other') return cat === 'other';
      if (sec.cat === 'mcdonalds') return cat === 'mcdonalds';
      if (sec.series) {
        return cat === 'mlp' && String(ponySeries(p)).toLowerCase() === String(sec.series).toLowerCase();
      }
      return false;
    });
  }

  function sortLogPonies(list, sort) {
    const out = [...list];
    if (sort === 'number') {
      out.sort((a, b) => String(a.catalogNumber || '').localeCompare(String(b.catalogNumber || ''), undefined, { numeric: true }) || (a.name || '').localeCompare(b.name || ''));
    } else if (sort === 'year') {
      out.sort((a, b) => (acquiredYear(b) || '0').localeCompare(acquiredYear(a) || '0') || (a.name || '').localeCompare(b.name || ''));
    } else {
      out.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    }
    return out;
  }

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function mcdCountryCounts(ponies) {
    const counts = {};
    poniesForSection('mcd', ponies).forEach(p => {
      const c = (p.mcdCountry || '').trim() || 'Unknown';
      counts[c] = (counts[c] || 0) + 1;
    });
    return counts;
  }

  function mcdCountryOrder(countries) {
    const known = MCD_COUNTRIES.filter(c => countries.includes(c));
    const rest = countries.filter(c => !MCD_COUNTRIES.includes(c)).sort();
    return [...known, ...rest];
  }

  function groupMcDonalds(list) {
    const byCountry = {};
    list.forEach(p => {
      const c = (p.mcdCountry || '').trim() || 'Unknown';
      if (!byCountry[c]) byCountry[c] = [];
      byCountry[c].push(p);
    });
    return mcdCountryOrder(Object.keys(byCountry)).map(country => {
      const ponies = byCountry[country];
      const byYear = {};
      ponies.forEach(p => {
        const y = (p.mcdYear || '').trim() || 'Unknown year';
        if (!byYear[y]) byYear[y] = [];
        byYear[y].push(p);
      });
      const years = Object.keys(byYear).sort((a, b) => {
        if (a === 'Unknown year') return 1;
        if (b === 'Unknown year') return -1;
        return b.localeCompare(a);
      });
      return {
        country,
        yearGroups: years.map(year => ({
          year,
          ponies: sortLogPonies(byYear[year], 'name'),
        })),
      };
    });
  }

  function logRow(p, sectionId, opts) {
    const id = p.id;
    const open = `Excellence.openPassport('${id}')`;
    const num = esc(p.catalogNumber || '—');
    const name = esc(p.name);
    const colour = esc(p.colour || '—');
    const hair = esc(p.hairColour || '—');
    const type = esc(TYPE_LABELS[p.type] || p.type || '—');
    const size = esc(SIZE_LABELS[p.size] || p.size || '—');
    const year = esc(acquiredYear(p) || '—');
    const shelf = esc(p.shelf || '—');
    const brand = esc(p.brand || '—');
    const cutie = esc(p.cutieMark || '—');
    const release = esc(p.mcdYear || '—');
    const rowAttrs = `class="log-row" role="button" tabindex="0" onclick="${open}" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();${open}}"`;
    if (sectionId === 'other') {
      return `<tr ${rowAttrs}>
        <td>${num}</td><td class="log-name">${name}</td><td>${brand}</td><td>${colour}</td><td>${hair}</td><td>${type}</td><td>${size}</td><td>${year}</td><td>${cutie}</td><td>${shelf}</td></tr>`;
    }
    if (sectionId === 'mcd') {
      return `<tr ${rowAttrs}>
        <td>${num}</td><td class="log-name">${name}</td><td>${release}</td><td>${colour}</td><td>${hair}</td><td>${size}</td><td>${year}</td><td>${cutie}</td><td>${shelf}</td></tr>`;
    }
    return `<tr ${rowAttrs}>
      <td>${num}</td><td class="log-name">${name}</td><td>${colour}</td><td>${hair}</td><td>${type}</td><td>${size}</td><td>${year}</td><td>${cutie}</td><td>${shelf}</td></tr>`;
  }

  function logHead(sectionId, groupedMcd) {
    if (sectionId === 'other') {
      return '<tr><th>#</th><th>Name</th><th>Brand</th><th>Colour</th><th>Hair</th><th>Type</th><th>Size</th><th>Year</th><th>Cutie</th><th>Shelf</th></tr>';
    }
    if (sectionId === 'mcd') {
      return groupedMcd
        ? '<tr><th>#</th><th>Name</th><th>Release</th><th>Colour</th><th>Hair</th><th>Size</th><th>Year got</th><th>Cutie</th><th>Shelf</th></tr>'
        : '<tr><th>#</th><th>Name</th><th>Country · Year</th><th>Colour</th><th>Hair</th><th>Size</th><th>Year got</th><th>Cutie</th><th>Shelf</th></tr>';
    }
    return '<tr><th>#</th><th>Name</th><th>Colour</th><th>Hair</th><th>Type</th><th>Size</th><th>Year</th><th>Cutie</th><th>Shelf</th></tr>';
  }

  function renderMcdRegister(list) {
    const groups = groupMcDonalds(list);
    if (!groups.length) {
      return '<div class="empty"><p>No promo toys in this log yet.</p></div>';
    }
    return groups.map(g => {
      const yearBlocks = g.yearGroups.map(yg => `
        <div class="mcd-year-block">
          <h4 class="mcd-year-hdr">${esc(yg.year)} <span class="mcd-year-count">${yg.ponies.length}</span></h4>
          <div class="log-table-wrap mcd-table-wrap">
            <table class="log-table"><thead>${logHead('mcd', true)}</thead>
            <tbody>${yg.ponies.map(p => logRow(p, 'mcd')).join('')}</tbody></table>
          </div>
        </div>`).join('');
      return `<section class="mcd-country-group card">
        <h3 class="mcd-country-hdr">${esc(g.country)} <span class="mcd-country-count">${g.yearGroups.reduce((n, y) => n + y.ponies.length, 0)} ponies</span></h3>
        ${yearBlocks}
      </section>`;
    }).join('');
  }

  /* A column nobody has filled in yet is left out, so the ones that matter fit on a phone. */
  function dropEmptyColumns(head, rows) {
    const cells = (html, tag) => html.match(new RegExp(`<${tag}[\\s\\S]*?</${tag}>`, 'g')) || [];
    const keep = cells(head, 'th').map((_, i) => rows.some(r => (cells(r, 'td')[i] || '').replace(/<[^>]+>/g, '').trim() !== '—'));
    const pick = (html, tag) => {
      let i = -1;
      return html.replace(new RegExp(`<${tag}[\\s\\S]*?</${tag}>`, 'g'), m => { i += 1; return keep[i] ? m : ''; });
    };
    return { head: pick(head, 'th'), rows: rows.map(r => pick(r, 'td')) };
  }

  function renderRegisterTable(section, list) {
    if (section === 'mcd') return renderMcdRegister(list);
    if (!list.length) return '';
    const t = dropEmptyColumns(logHead(section, false), list.map(p => logRow(p, section)));
    return `<div class="log-table-wrap"><table class="log-table"><thead>${t.head}</thead><tbody>${t.rows.join('')}</tbody></table></div>`;
  }

  function filteredLogList(section, state, filter) {
    const q = (filter.q || '').toLowerCase();
    let list = poniesForSection(section, state.ponies);
    if (section === 'mcd' && filter.mcdCountry && filter.mcdCountry !== 'all') {
      list = list.filter(p => ((p.mcdCountry || '').trim() || 'Unknown') === filter.mcdCountry);
    }
    if (q) {
      list = list.filter(p => (window.Excellence ? Excellence.matchPony(p, q) : (
        (p.name || '').toLowerCase().includes(q) ||
        (p.colour || '').toLowerCase().includes(q) ||
        (p.hairColour || '').toLowerCase().includes(q) ||
        (p.brand || '').toLowerCase().includes(q) ||
        (p.mcdCountry || '').toLowerCase().includes(q) ||
        (p.mcdYear || '').toLowerCase().includes(q) ||
        (p.shelf || '').toLowerCase().includes(q) ||
        (p.catalogNumber || '').toLowerCase().includes(q)
      )));
    }
    if (section !== 'mcd') list = sortLogPonies(list, filter.logSort || 'name');
    return list;
  }

  function appState() {
    if (typeof S !== 'undefined') return S;
    if (window.S) return window.S;
    return { ponies: [], collector: {} };
  }

  function exportGenerationLogPrint(sectionId) {
    const state = appState();
    const sections = logSections();
    const filter = { ...(window.filter || {}), ...(window.logFilter || {}), logSection: sectionId || window.logFilter?.logSection || sections[0]?.id };
    const section = filter.logSection;
    const secMeta = sections.find(s => s.id === section) || sections[0];
    const list = filteredLogList(section, state, filter);
    const collector = state?.collector?.name || 'My Collection';
    const date = typeof formatLocaleDate === 'function' ? formatLocaleDate(new Date().toISOString()) : new Date().toLocaleDateString();
    const E = esc;

    function printTableHead(sec, groupedMcd) {
      return logHead(sec, groupedMcd).replace(/<\/?tr>/g, '').split('<th>').filter(Boolean).map(h => h.replace(/<\/th>/, ''));
    }

    function printRows(sec, ponies, groupedMcd) {
      return ponies.map(p => {
        const cells = [];
        const push = v => cells.push(E(v || '—'));
        if (sec === 'other') {
          push(p.catalogNumber); push(p.name); push(p.brand); push(p.colour); push(p.hairColour);
          push(TYPE_LABELS[p.type] || p.type); push(SIZE_LABELS[p.size] || p.size);
          push(acquiredYear(p)); push(p.cutieMark); push(p.shelf);
        } else if (sec === 'mcd') {
          push(p.catalogNumber); push(p.name);
          push(groupedMcd ? p.mcdYear : `${p.mcdCountry || '—'} · ${p.mcdYear || '—'}`);
          push(p.colour); push(p.hairColour); push(SIZE_LABELS[p.size] || p.size);
          push(acquiredYear(p)); push(p.cutieMark); push(p.shelf);
        } else {
          push(p.catalogNumber); push(p.name); push(p.colour); push(p.hairColour);
          push(TYPE_LABELS[p.type] || p.type); push(SIZE_LABELS[p.size] || p.size);
          push(acquiredYear(p)); push(p.cutieMark); push(p.shelf);
        }
        return `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
      }).join('');
    }

    function printTable(sec, ponies, groupedMcd) {
      const heads = printTableHead(sec, groupedMcd);
      return `<table><thead><tr>${heads.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${printRows(sec, ponies, groupedMcd)}</tbody></table>`;
    }

    let body = '';
    if (section === 'mcd') {
      const groups = groupMcDonalds(list);
      body = groups.map(g => {
        const inner = g.yearGroups.map(yg => `
          <h3>${E(g.country)} · ${E(yg.year)} (${yg.ponies.length})</h3>
          ${printTable('mcd', yg.ponies, true)}`).join('');
        return `<section class="print-group"><h2>${E(g.country)}</h2>${inner}</section>`;
      }).join('');
    } else {
      const sorted = sortLogPonies(list, filter.logSort || 'name');
      body = printTable(section, sorted, false);
    }

    const html = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>${E(collector)} — ${E(secMeta.label)} Log</title>
<style>
@page { size: A4 landscape; margin: 12mm; }
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;color:${DPBrand.h_1f2937};font-size:9pt}
.print-cover{text-align:center;padding:16mm 8mm 10mm;border-bottom:2px solid #EC4899;margin-bottom:8mm}
.print-cover h1{font-size:22pt;color:${DPBrand.h_c4367a};margin-bottom:4mm}
.print-cover p{font-size:11pt;color:${DPBrand.h_6b7280}}
.print-group{margin-bottom:10mm;page-break-inside:avoid}
h2{font-size:14pt;color:${DPBrand.h_9333ea};margin:8mm 0 4mm}
h3{font-size:11pt;color:${DPBrand.h_4b5563};margin:5mm 0 2mm}
table{width:100%;border-collapse:collapse;margin-bottom:6mm}
th,td{border:1px solid #E5E7EB;padding:4px 6px;text-align:left;vertical-align:top}
th{background:${DPBrand.h_fff5f8};color:${DPBrand.h_9d174d};font-size:8pt;text-transform:uppercase;letter-spacing:.03em}
tr:nth-child(even) td{background:${DPBrand.h_fffbfc}}
.print-footer{margin-top:8mm;text-align:center;font-size:8pt;color:${DPBrand.h_9ca3af}}
@media print{body{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
</style></head><body>
<div class="print-cover"><h1>${secMeta.emoji} ${E(secMeta.label)} Collection Log</h1>
<p>${E(collector)} · ${list.length} ponies · DeePonyCap · ${date}</p></div>
${body || '<p style="text-align:center;padding:20mm">No ponies in this log yet.</p>'}
<div class="print-footer">Private collection register · DeePonyCap v${E(window.APP_VERSION || '3.0.0')}</div>
</body></html>`;

    const win = window.open('', '_blank', 'noopener');
    if (!win) { window.Toast?.show('Allow pop-ups to print register'); return; }
    win.document.write(html);
    win.document.close();
    win.onload = () => { setTimeout(() => win.print(), 400); };
    window.Toast?.show('Opening print dialog…');
  }

  function renderLogs(container, state, filter, renderCard) {
    const sections = logSections();
    const section = filter.logSection || sections[0]?.id;
    const secMeta = sections.find(s => s.id === section) || sections[0];
    const list = filteredLogList(section, state, filter);
    const view = filter.logView || 'register';
    const chips = sections.map(s => {
      const n = poniesForSection(s.id, state.ponies).length;
      return `<button type="button" class="chip${section === s.id ? ' on' : ''}" onclick="logFilter.logSection='${s.id}';logFilter.mcdCountry='all';filter.page=0;Render.logs()">${s.emoji} ${esc(s.label)}${n ? ` (${n})` : ''}</button>`;
    }).join('');

    const mcdCounts = section === 'mcd' ? mcdCountryCounts(state.ponies) : {};
    const mcdCountries = section === 'mcd' ? mcdCountryOrder(Object.keys(mcdCounts)) : [];
    const mcdChips = section === 'mcd' ? `<div class="chips mcd-country-chips">
      <button type="button" class="chip${(filter.mcdCountry || 'all') === 'all' ? ' on' : ''}" onclick="logFilter.mcdCountry='all';Render.logs()">All (${poniesForSection('mcd', state.ponies).length})</button>
      ${mcdCountries.map(c => `<button type="button" class="chip${filter.mcdCountry === c ? ' on' : ''}" onclick="logFilter.mcdCountry='${esc(c).replace(/'/g, "\\'")}';Render.logs()">${esc(c)} (${mcdCounts[c]})</button>`).join('')}
    </div>` : '';

    const table = list.length
      ? renderRegisterTable(section, list)
      : `<div class="empty"><span>${secMeta.emoji}</span><p>No ponies in this log yet — tap <strong>+</strong> to add one.</p></div>`;

    const cards = list.length
      ? `<div class="grid">${sortLogPonies(list, filter.logSort || 'name').map(p => renderCard(p)).join('')}</div>`
      : `<div class="empty"><span>${secMeta.emoji}</span><p>No ponies in this log yet.</p></div>`;

    container.innerHTML = `
      <h1 class="greet">${secMeta.emoji} ${esc(secMeta.label)} Log</h1>
      <p class="sub">${list.length} ponies · your private collection register</p>
      <div class="search-wrap"><input class="search" type="search" aria-label="Search log" placeholder="Search this log…" value="${esc(filter.q)}" oninput="filter.q=this.value;filter.page=0;Render.logs()"></div>
      <div class="chips log-chips">${chips}</div>
      ${mcdChips}
      <div class="log-toolbar">
        <button type="button" class="btn-p log-print-btn" onclick="CollectorSuite.exportGenerationLogPrint('${section}')">Print / Save PDF</button>
        <div class="sort-row" style="margin:0;flex:1">
          <label for="logSort">Sort</label>
          <select id="logSort" class="sort-select" onchange="logFilter.logSort=this.value;Render.logs()"${section === 'mcd' ? ' disabled title="Promo log is grouped by country and year"' : ''}>
            <option value="name"${(filter.logSort || 'name') === 'name' ? ' selected' : ''}>Name</option>
            <option value="number"${filter.logSort === 'number' ? ' selected' : ''}>Number</option>
            <option value="year"${filter.logSort === 'year' ? ' selected' : ''}>Year acquired</option>
          </select>
        </div>
        <div class="view-toggle">
          <button type="button" class="opt${view === 'register' ? ' on' : ''}" onclick="logFilter.logView='register';Render.logs()">Register</button>
          <button type="button" class="opt${view === 'cards' ? ' on' : ''}" onclick="logFilter.logView='cards';Render.logs()">Cards</button>
        </div>
      </div>
      ${view === 'cards' ? cards : table}`;
  }

  function renderPonyMap(container, state, ponyPhotoFn) {
    const shelves = {};
    (state.ponies || []).forEach(p => {
      const s = (p.shelf || '').trim() || '__unshelved__';
      if (!shelves[s]) shelves[s] = [];
      shelves[s].push(p);
    });
    const keys = Object.keys(shelves).filter(k => k !== '__unshelved__').sort();
    const unshelved = shelves.__unshelved__ || [];
    const total = (state.ponies || []).length;

    const shelfBlock = (name, ponies) => {
      const label = name === '__unshelved__' ? 'Unshelved' : `${esc(name)}`;
      const slots = ponies.map(p => {
        const ph = ponyPhotoFn(p);
        const emoji = PONY_PLACEHOLDER;
        const g = GEN_COLORS[p.generation] || 'g5';
        const open = `Excellence.openPassport('${p.id}')`;
        return `<button type="button" class="map-slot" onclick="${open}" aria-label="${esc(p.name)} on ${name === '__unshelved__' ? 'unshelved' : name}">
          ${ph ? `<img src="${ph}" alt="">` : `<span class="map-emoji g${p.generation || 5}">${emoji}</span>`}
          <span class="map-slot-name">${esc(p.name)}</span>
          <span class="map-slot-meta">${esc(ponyBadge(p))}</span>
        </button>`;
      }).join('');
      return `<section class="map-shelf card">
        <div class="map-shelf-hdr"><h2>${label}</h2><span class="map-count">${ponies.length}</span></div>
        <div class="map-grid">${slots || '<p class="map-empty">Empty shelf</p>'}</div>
      </section>`;
    };

    container.innerHTML = `
      <h1 class="greet">Pony Map</h1>
      <p class="sub">${total} ponies across ${keys.length + (unshelved.length ? 1 : 0)} locations · tap any pony for full details</p>
      <button type="button" class="btn-g" style="width:100%;margin-bottom:14px" onclick="Render.shelfOrganize()">↕ Organize shelves (drag & move)</button>
      ${keys.map(k => shelfBlock(k, shelves[k])).join('')}
      ${unshelved.length ? shelfBlock('__unshelved__', unshelved) : ''}
      ${!total ? '<div class="empty"><p>Add ponies with a shelf name to see them on your map.</p></div>' : ''}`;
  }

  function applyAccent(themeId) {
    const t = ACCENT_THEMES[themeId] || ACCENT_THEMES.pink;
    const root = document.documentElement;
    const dark = root.classList.contains('dark-mode');
    root.dataset.accent = themeId;
    root.style.setProperty('--pink', t.pink);
    root.style.setProperty('--purple', t.purple);
    // HIG: the accent only tints controls; page + card colours come from css/design/tokens.css
    root.style.removeProperty('--bg');
    root.style.removeProperty('--bg-card');
    const meta = document.getElementById('themeMeta');
    if (meta) meta.content = dark ? DPBrand.h_000000 : DPBrand.h_f2f2f7;
  }

  function accentPickerHtml(current, onchangeFn) {
    return Object.entries(ACCENT_THEMES).map(([id, t]) =>
      `<button type="button" class="accent-swatch${current === id ? ' on' : ''}" style="--swatch:${t.pink}" onclick="${onchangeFn}('${id}')" aria-label="${esc(t.label)}" title="${esc(t.label)}"></button>`
    ).join('');
  }

  return {
    get LOG_SECTIONS() { return logSections(); },
    logSections,
    MCD_COUNTRIES,
    ACCENT_THEMES,
    ponyCategory,
    acquiredYear,
    ponyBadge,
    poniesForSection,
    groupMcDonalds,
    filteredLogList,
    exportGenerationLogPrint,
    renderLogs,
    renderPonyMap,
    applyAccent,
    accentPickerHtml,
  };
})();

window.CollectorSuite = CollectorSuite;
