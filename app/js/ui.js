/* Tally UK — page components: KPI tiles, chart cards (chart/table toggle, range buttons), source lines. */
(function () {
  var fmt = Tally.fmt, esc = fmt.esc;
  var mounted = [];

  function source(src, period) {
    return '<p class="source"><span class="src-k">Source</span> ' + esc(src) + (period ? ' <span class="src-p">' + esc(period) + '</span>' : '') + '</p>';
  }

  /* KPI tile. k: {label, value, unit, dp, display, period, source, context, trend, good, spark, href} */
  function kpi(k) {
    var val = k.display || fmt.num(k.value, k.unit, k.dp);
    var tag = k.href ? 'a' : 'div';
    return '<' + tag + ' class="kpi' + (k.href ? ' kpi-link' : '') + '"' + (k.href ? ' href="' + k.href + '"' : '') + '>' +
      '<span class="kpi-label">' + esc(k.label) + '</span>' +
      '<span class="kpi-row"><span class="kpi-value">' + esc(val) + '</span>' + (k.spark ? Tally.chart.spark(k.spark) : '') + '</span>' +
      (k.context ? '<span class="kpi-context">' + esc(k.context) + '</span>' : '') +
      '<span class="kpi-meta">' + esc(k.period) + ' · ' + esc(k.source) + '</span>' +
      '</' + tag + '>';
  }

  function legend(c) {
    if (c.chart.type !== 'line' || c.chart.series.length < 2) return '';
    return '<ul class="legend">' + c.chart.series.map(function (s, i) {
      return '<li><i class="key s' + (i + 1) + '"></i>' + esc(s.name) + '</li>';
    }).join('') + '</ul>';
  }

  /* Slice a line/bars spec to its last n points. */
  function sliced(spec, n) {
    if (!n || spec.type === 'hbars' || spec.type === 'share') return spec;
    var o = {}; for (var k in spec) o[k] = spec[k];
    var cut = Math.max(0, spec.labels.length - n);
    o.labels = spec.labels.slice(cut);
    if (spec.series) o.series = spec.series.map(function (s) { return { name: s.name, values: s.values.slice(cut) }; });
    if (spec.values) o.values = spec.values.slice(cut);
    if (spec.notes) o.notes = spec.notes.slice(cut);
    if (spec.highlight) o.highlight = spec.highlight.map(function (i) { return i - cut; }).filter(function (i) { return i >= 0; });
    return o;
  }

  function tableHtml(spec) {
    var u = spec.unit, dp = spec.dp, rows = '', head;
    if (spec.type === 'hbars' || spec.type === 'share') {
      head = '<tr><th scope="col">' + esc(spec.dimension || 'Category') + '</th><th scope="col" class="num">Value</th></tr>';
      spec.items.forEach(function (d) { rows += '<tr><th scope="row">' + esc(d.label) + '</th><td class="num">' + fmt.num(d.value, u, dp) + '</td></tr>'; });
    } else {
      var series = spec.series || [{ name: 'Value', values: spec.values }];
      head = '<tr><th scope="col">' + esc(spec.dimension || 'Period') + '</th>' + series.map(function (s) { return '<th scope="col" class="num">' + esc(s.name) + '</th>'; }).join('') + '</tr>';
      for (var i = spec.labels.length - 1; i >= 0; i--) {
        rows += '<tr><th scope="row">' + esc(spec.labels[i]) + '</th>' + series.map(function (s) { return '<td class="num">' + fmt.num(s.values[i], u, dp) + '</td>'; }).join('') + '</tr>';
      }
    }
    return '<div class="table-scroll"><table class="data-table"><thead>' + head + '</thead><tbody>' + rows + '</tbody></table></div>';
  }

  /* Chart card markup. c: {id, title, sub, chart, source, period, note, ranges[{label,n}], wide} */
  function card(c) {
    var ranges = c.ranges ? '<div class="seg-ctl" role="group" aria-label="Time range">' + c.ranges.map(function (r, i) {
      return '<button type="button" data-n="' + (r.n || 0) + '" aria-pressed="' + (i === 0) + '">' + esc(r.label) + '</button>';
    }).join('') + '</div>' : '';
    var tools = ranges + legend(c);
    return '<figure class="card chart-card' + (c.wide ? ' wide' : '') + '" id="' + c.id + '">' +
      '<div class="card-head"><figcaption><h3>' + esc(c.title) + '</h3>' + (c.sub ? '<p class="sub">' + esc(c.sub) + '</p>' : '') + '</figcaption>' +
      '<button type="button" class="view-btn" aria-pressed="false" title="Show the numbers behind this chart">Table</button></div>' +
      (tools ? '<div class="card-tools">' + tools + '</div>' : '') +
      '<div class="chart-box"></div>' +
      (c.note ? '<p class="note">' + esc(c.note) + '</p>' : '') +
      source(c.source, c.period) + '</figure>';
  }

  /* Draw a card's chart and wire its controls. */
  function mount(root, c) {
    var fig = root.querySelector('#' + c.id);
    if (!fig) return;
    var box = fig.querySelector('.chart-box'), state = { n: c.ranges ? c.ranges[0].n || 0 : 0, table: false };
    function draw() {
      var spec = sliced(c.chart, state.n);
      spec.title = c.title;
      if (state.table) box.innerHTML = tableHtml(spec);
      else Tally.chart.draw(box, spec);
    }
    fig.querySelectorAll('.seg-ctl button').forEach(function (b) {
      b.addEventListener('click', function () {
        state.n = +b.dataset.n;
        fig.querySelectorAll('.seg-ctl button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        draw();
      });
    });
    var vb = fig.querySelector('.view-btn');
    vb.addEventListener('click', function () {
      state.table = !state.table;
      vb.setAttribute('aria-pressed', state.table);
      vb.textContent = state.table ? 'Chart' : 'Table';
      draw();
    });
    mounted.push(draw);
    draw();
  }

  var timer, lastW = window.innerWidth;
  window.addEventListener('resize', function () {
    if (window.innerWidth === lastW) return;
    lastW = window.innerWidth;
    clearTimeout(timer);
    timer = setTimeout(function () { mounted.forEach(function (d) { d(); }); }, 150);
  });

  Tally.ui = {
    kpi: kpi, card: card, mount: mount, source: source, tableHtml: tableHtml,
    onResize: function (fn) { mounted.push(fn); },
    reset: function () { mounted = []; Tally.chart.hideTip(); }
  };
})();
