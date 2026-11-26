/* Data & sources page: searchable index of every figure and chart, CSV download, methods, producers. */
Tally.pages.sources = function (main) {
  var fmt = Tally.fmt, esc = fmt.esc, T = Tally.topics;

  var rows = [];
  Tally.order.forEach(function (id) {
    var t = T[id];
    t.kpis.forEach(function (k) {
      rows.push({ topic: id, topicTitle: t.title, kind: 'Figure', name: k.label, value: k.display || fmt.num(k.value, k.unit, k.dp), period: k.period, source: k.source, href: '#/' + id });
    });
    t.charts.forEach(function (c) {
      rows.push({ topic: id, topicTitle: t.title, kind: 'Chart', name: c.title, value: 'Chart + table', period: c.period, source: c.source, href: '#/' + id, jump: c.id });
    });
  });
  Tally.regions.metrics.forEach(function (m) {
    rows.push({ topic: 'regions', topicTitle: 'Regions', kind: 'Map', name: m.label + ' by region', value: 'Map + table', period: m.period, source: m.source, href: '#/regions' });
  });

  var producers = [
    ['Office for National Statistics (ONS)', 'GDP, inflation, labour market, population, census (England & Wales), life tables, house prices with HM Land Registry'],
    ['Bank of England', 'Bank Rate and monetary statistics'],
    ['National Records of Scotland (NRS)', 'Scotland’s census, population and life expectancy'],
    ['Northern Ireland Statistics and Research Agency (NISRA)', 'Northern Ireland’s census and population'],
    ['NHS England', 'Waiting times and hospital activity in England'],
    ['Department for Energy Security and Net Zero (DESNZ)', 'Greenhouse gas emissions, energy and electricity'],
    ['Ministry of Housing, Communities and Local Government (MHCLG)', 'House building and the English Housing Survey'],
    ['Department for Education (DfE) and HESA', 'Schools and higher education'],
    ['Low Pay Commission', 'National Living Wage and minimum wage rates']
  ];

  main.innerHTML =
    '<section class="hero topic-hero"><div class="wrap">' +
    '<p class="crumbs"><a href="#/">Overview</a> <span aria-hidden="true">/</span> Data &amp; sources</p>' +
    '<p class="kicker">Every number, where it comes from</p><h1>Data &amp; sources</h1>' +
    '<p class="lede">Search all ' + rows.length + ' figures, charts and maps on Tally UK. Each one lists the official publication it comes from and the period it describes. Download the list as a CSV file to keep a record of what you cite.</p>' +
    '</div></section><div class="wrap">' +
    '<div class="card finder"><div class="finder-ctl">' +
    '<label class="field"><span>Search</span><input type="search" id="q" placeholder="e.g. inflation, census, rent" autocomplete="off"></label>' +
    '<label class="field"><span>Topic</span><select id="topic"><option value="">All topics</option>' +
    Tally.order.map(function (id) { return '<option value="' + id + '">' + esc(T[id].title) + '</option>'; }).join('') +
    '<option value="regions">Regions</option></select></label>' +
    '<button type="button" class="btn" id="csv">Download CSV</button></div>' +
    '<p class="count" id="count" aria-live="polite"></p>' +
    '<div class="table-scroll"><table class="data-table index"><thead><tr><th scope="col">Indicator</th><th scope="col">Topic</th><th scope="col">Value</th><th scope="col">Period</th><th scope="col">Source</th></tr></thead><tbody id="rows"></tbody></table></div></div>' +
    '<div class="two-col">' +
    '<section class="card" id="method"><h2 class="section-title">How to read the figures</h2><ul class="method">' +
    '<li><b>Period, not publication date.</b> Every figure shows the time it describes, such as “Aug–Oct 2025” or “mid-2024”. Official statistics are published weeks or months after that period.</li>' +
    '<li><b>Revisions.</b> GDP, migration and labour market estimates are revised as more data arrive. Figures here are as first or most recently published at the time of compiling and are rounded.</li>' +
    '<li><b>Geography.</b> Some statistics cover the whole UK, others only England, Great Britain or England and Wales, because health, housing and education are devolved. The coverage is always stated.</li>' +
    '<li><b>Nominal and real.</b> Money figures are in cash terms unless they say otherwise. GDP growth is “real”, meaning adjusted for inflation.</li>' +
    '<li><b>Rates.</b> Annual inflation compares prices with the same month a year earlier. The unemployment rate is a share of people working or looking for work, not of the whole population.</li>' +
    '</ul></section>' +
    '<section class="card"><h2 class="section-title">Who produces UK statistics</h2><dl class="producers">' +
    producers.map(function (p) { return '<div><dt>' + esc(p[0]) + '</dt><dd>' + esc(p[1]) + '</dd></div>'; }).join('') +
    '</dl><p class="note">Official statistics are regulated by the Office for Statistics Regulation, part of the UK Statistics Authority. Tally UK is an independent presentation of their published figures.</p></section></div></div>';

  var q = main.querySelector('#q'), sel = main.querySelector('#topic'), body = main.querySelector('#rows'), count = main.querySelector('#count');
  var shown = rows;
  function filter() {
    var words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
    shown = rows.filter(function (r) {
      if (sel.value && r.topic !== sel.value) return false;
      var hay = (r.name + ' ' + r.topicTitle + ' ' + r.source + ' ' + r.period + ' ' + r.value).toLowerCase();
      return words.every(function (w) { return hay.indexOf(w) >= 0; });
    });
    body.innerHTML = shown.length ? shown.map(function (r) {
      return '<tr><th scope="row"><a href="' + r.href + '"' + (r.jump ? ' data-jump="' + r.jump + '"' : '') + '>' + esc(r.name) + '</a> <span class="pill">' + r.kind + '</span></th><td>' + esc(r.topicTitle) + '</td><td class="val">' + esc(r.value) + '</td><td>' + esc(r.period) + '</td><td class="src">' + esc(r.source) + '</td></tr>';
    }).join('') : '<tr><td colspan="5" class="empty">No indicators match “' + esc(q.value) + '”. Try a broader word such as “pay” or “population”.</td></tr>';
    count.textContent = 'Showing ' + shown.length + ' of ' + rows.length + ' indicators';
  }
  q.addEventListener('input', filter);
  sel.addEventListener('change', filter);
  body.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-jump]');
    if (a) Tally.pendingJump = a.dataset.jump;
  });
  main.querySelector('#csv').addEventListener('click', function () {
    var cell = function (s) { return '"' + String(s).replace(/"/g, '""') + '"'; };
    var csv = ['Indicator,Type,Topic,Value,Period,Source'].concat(shown.map(function (r) {
      return [r.name, r.kind, r.topicTitle, r.value, r.period, r.source].map(cell).join(',');
    })).join('\r\n');
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }));
    a.download = 'tally-uk-indicators.csv';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  });
  filter();
  return 'Data & sources';
};
