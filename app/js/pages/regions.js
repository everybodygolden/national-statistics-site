/* Nations & regions page: metric picker, tile map, ranked bars, sortable table, region profile. */
Tally.pages.regions = function (main) {
  var R = Tally.regions, fmt = Tally.fmt, esc = fmt.esc, ui = Tally.ui;
  var state = { metric: 'price', sort: 'value', dir: -1, sel: 'lon' };

  main.innerHTML =
    '<section class="hero topic-hero"><div class="wrap">' +
    '<p class="crumbs"><a href="#/">Overview</a> <span aria-hidden="true">/</span> Nations &amp; regions</p>' +
    '<p class="kicker">Where you live makes a difference</p><h1>Nations &amp; regions</h1>' +
    '<p class="lede">The UK’s three devolved nations and the nine English regions differ hugely. London produces twice as much per person as the North East, and an average home there costs more than three times as much. Pick a measure to map and rank them; select a region to see its profile.</p>' +
    '</div></section><div class="wrap">' +
    '<div class="metric-bar" role="group" aria-label="Measure to show">' + R.metrics.map(function (m) {
      return '<button type="button" data-m="' + m.id + '">' + esc(m.label) + '</button>';
    }).join('') + '</div>' +
    '<div class="regions-layout">' +
    '<figure class="card map-card"><figcaption><h3 id="map-title"></h3><p class="sub" id="map-sub"></p></figcaption>' +
    '<div class="tilemap" id="tilemap"></div><div class="scale" id="scale"></div><div id="profile" class="profile" aria-live="polite"></div></figure>' +
    '<figure class="card"><figcaption><h3>Ranked</h3><p class="sub">Highest to lowest. Hover or tap a bar for the value.</p></figcaption><div class="chart-box" id="rank"></div><p class="insight" id="insight"></p><div id="rank-src"></div></figure>' +
    '</div>' +
    '<section class="card"><h2 class="section-title">All nations and regions</h2><p class="sub">Select a column heading to sort.</p><div class="table-scroll"><table class="data-table sortable" id="rtable"></table></div>' +
    ui.source('ONS, NRS, NISRA population estimates; ONS Standard Area Measurements; UK House Price Index; ONS regional GDP', 'population mid-2022 · prices Sep 2025 · GDP 2023') + '</section></div>';

  function metric() { return R.metrics.filter(function (m) { return m.id === state.metric; })[0]; }

  function draw() {
    var m = metric(), vals = R.list.map(function (r) { return r[m.id]; });
    var lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals);
    main.querySelectorAll('.metric-bar button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.m === m.id); });
    main.querySelector('#map-title').textContent = m.label + ' by nation and region';
    main.querySelector('#map-sub').textContent = m.desc + ' · ' + m.period;

    /* Tile map, shaded by rank into five groups on a single-hue light→dark ramp,
       so one outlier (usually London) does not wash out the other eleven. */
    var order = vals.slice().sort(function (a, b) { return a - b; });
    function step(v) { return Math.min(4, Math.floor(order.indexOf(v) * 5 / order.length)); }
    main.querySelector('#tilemap').innerHTML = R.list.map(function (r) {
      return '<button type="button" class="tile q' + step(r[m.id]) + (r.id === state.sel ? ' sel' : '') + '" style="grid-column:' + (r.col + 1) + ';grid-row:' + (r.row + 1) + '" data-r="' + r.id + '" aria-pressed="' + (r.id === state.sel) + '">' +
        '<span class="t-name">' + esc(r.name.replace('Yorkshire and The Humber', 'Yorkshire & Humber').replace('East of England', 'East')) + '</span><span class="t-val">' + fmt.num(r[m.id], m.unit, m.id === 'pop' ? 1 : m.dp) + '</span></button>';
    }).join('');
    main.querySelector('#scale').innerHTML = '<span>' + fmt.num(lo, m.unit, m.id === 'pop' ? 1 : m.dp) + '</span>' +
      [0, 1, 2, 3, 4].map(function (q) { return '<i class="q' + q + '"></i>'; }).join('') + '<span>' + fmt.num(hi, m.unit, m.id === 'pop' ? 1 : m.dp) + '</span>';
    main.querySelectorAll('.tile').forEach(function (b) {
      b.addEventListener('click', function () { state.sel = b.dataset.r; draw(); });
    });

    /* Profile of the selected region. */
    var s = R.list.filter(function (r) { return r.id === state.sel; })[0];
    var rankOf = function (id) {
      var sorted = R.list.slice().sort(function (a, b) { return b[id] - a[id]; });
      return sorted.indexOf(s) + 1;
    };
    main.querySelector('#profile').innerHTML = '<h4>' + esc(s.name) + ' <small>' + esc(s.nation === s.name ? 'Nation' : 'Region of ' + s.nation) + '</small></h4><dl>' +
      R.metrics.map(function (mm) {
        return '<div><dt>' + esc(mm.label) + '</dt><dd>' + fmt.num(s[mm.id], mm.unit, mm.dp) + ' <small>#' + rankOf(mm.id) + ' of 12</small></dd></div>';
      }).join('') + '</dl>';

    /* Ranked bars. */
    var ranked = R.list.slice().sort(function (a, b) { return b[m.id] - a[m.id]; });
    Tally.chart.draw(main.querySelector('#rank'), {
      type: 'hbars', unit: m.unit, dp: m.dp, title: m.label,
      items: ranked.map(function (r) { return { label: r.name.replace('Yorkshire and The Humber', 'Yorkshire & Humber'), value: r[m.id], s: r.id === s.id ? 2 : 1 }; })
    });
    main.querySelector('#insight').textContent = m.insight;
    main.querySelector('#rank-src').innerHTML = ui.source(m.source, m.period);

    /* Sortable table. */
    var cols = [{ id: 'name', label: 'Nation or region' }].concat(R.metrics.map(function (mm) { return { id: mm.id, label: mm.label }; }));
    var rows = R.list.slice().sort(function (a, b) {
      var k = state.sort === 'value' ? m.id : state.sort;
      if (k === 'name') return a.name.localeCompare(b.name) * state.dir;
      return (a[k] - b[k]) * state.dir;
    });
    main.querySelector('#rtable').innerHTML = '<thead><tr>' + cols.map(function (c) {
      var key = c.id, active = (state.sort === key) || (state.sort === 'value' && key === m.id);
      return '<th scope="col" class="' + (key === 'name' ? '' : 'num') + '" aria-sort="' + (active ? (state.dir > 0 ? 'ascending' : 'descending') : 'none') + '"><button type="button" data-sort="' + key + '">' + esc(c.label) + (active ? (state.dir > 0 ? ' ▲' : ' ▼') : '') + '</button></th>';
    }).join('') + '</tr></thead><tbody>' + rows.map(function (r) {
      return '<tr' + (r.id === state.sel ? ' class="sel"' : '') + '><th scope="row">' + esc(r.name) + '</th>' + R.metrics.map(function (mm) {
        return '<td class="num">' + fmt.num(r[mm.id], mm.unit, mm.dp) + '</td>';
      }).join('') + '</tr>';
    }).join('') + '</tbody>';
    main.querySelectorAll('[data-sort]').forEach(function (b) {
      b.addEventListener('click', function () {
        var key = b.dataset.sort, cur = state.sort === 'value' ? m.id : state.sort;
        if (key === cur) state.dir = -state.dir; else { state.sort = key; state.dir = key === 'name' ? 1 : -1; }
        draw();
      });
    });
  }

  main.querySelectorAll('.metric-bar button').forEach(function (b) {
    b.addEventListener('click', function () { state.metric = b.dataset.m; state.sort = 'value'; state.dir = -1; draw(); });
  });
  draw();
  Tally.ui.onResize(draw);
  return 'Nations & regions';
};
