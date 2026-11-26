/* Tally UK — small SVG chart kit: line/step, bars, horizontal bars, share bar, sparkline. No dependencies. */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var fmt = Tally.fmt;

  function el(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }

  /* "Nice" axis ticks covering [lo, hi]. */
  function ticks(lo, hi, count) {
    if (lo === hi) { hi = lo + 1; }
    var span = hi - lo, raw = span / (count || 4);
    var mag = Math.pow(10, Math.floor(Math.log10(raw)));
    var step = [1, 2, 2.5, 5, 10].map(function (m) { return m * mag; }).filter(function (s) { return s >= raw; })[0];
    var start = Math.floor(lo / step) * step, out = [];
    for (var v = start; v <= hi + step * 0.001; v += step) out.push(Math.round(v * 1e6) / 1e6);
    if (out[out.length - 1] < hi) out.push(out[out.length - 1] + step);
    return out;
  }

  /* Tooltip shared by every chart. */
  var tip;
  function showTip(html, x, y) {
    tip = tip || document.getElementById('tip');
    tip.innerHTML = html;
    tip.hidden = false;
    var w = tip.offsetWidth, h = tip.offsetHeight;
    var left = Math.min(Math.max(8, x + 14), window.innerWidth - w - 8);
    var top = y - h - 14 < 8 ? y + 18 : y - h - 14;
    tip.style.left = left + 'px';
    tip.style.top = (top + window.scrollY) + 'px';
  }
  function hideTip() { if (tip) tip.hidden = true; }

  function frame(box, spec, h) {
    var w = Math.max(280, box.clientWidth || 600);
    var svg = el('svg', { viewBox: '0 0 ' + w + ' ' + h, width: w, height: h, class: 'chart-svg', role: 'img', 'aria-label': spec.alt || spec.title || 'Chart' });
    box.innerHTML = '';
    box.appendChild(svg);
    svg.addEventListener('pointerleave', function () { hideTip(); clearHover(svg); });
    return { svg: svg, w: w, h: h };
  }
  function clearHover(svg) {
    var x = svg.querySelector('.hover-layer'); if (x) x.innerHTML = '';
    svg.querySelectorAll('.is-hot').forEach(function (n) { n.classList.remove('is-hot'); });
  }

  function yAxis(svg, t, pad, w, scale, unit) {
    var g = el('g', { class: 'axis y' }, svg);
    t.forEach(function (v) {
      var y = scale(v);
      el('line', { x1: pad.l, x2: w - pad.r, y1: y, y2: y, class: v === 0 ? 'zero' : 'grid' }, g);
      var tx = el('text', { x: pad.l - 8, y: y + 4, 'text-anchor': 'end' }, g);
      tx.textContent = fmt.axis(v, unit);
    });
  }

  function xLabels(svg, labels, xs, pad, h, w) {
    var g = el('g', { class: 'axis x' }, svg);
    var maxLabels = Math.max(2, Math.floor((w - pad.l - pad.r) / 64));
    var every = Math.ceil(labels.length / maxLabels);
    labels.forEach(function (lab, i) {
      if (i % every !== 0 && i !== labels.length - 1) return;
      if (i !== labels.length - 1 && labels.length - 1 - i < every && i % every === 0 && labels.length > maxLabels) return;
      var t = el('text', { x: xs(i), y: h - pad.b + 18, 'text-anchor': 'middle' }, g);
      t.textContent = lab;
    });
  }

  /* LINE / STEP chart: spec.labels, spec.series[{name, values}], spec.unit, spec.step, spec.ref{value,label}. */
  function line(box, spec) {
    var narrow = (box.clientWidth || 600) < 520;
    var f = frame(box, spec, spec.height || (narrow ? 230 : 280)), svg = f.svg, w = f.w, h = f.h;
    var multi = spec.series.length > 1;
    var endLab = multi && !narrow;
    var longName = Math.max.apply(null, spec.series.map(function (s) { return s.name.length; }));
    var pad = { l: 48, r: endLab ? Math.min(170, (longName + 7) * 7 + 12) : 18, t: 14, b: 30 };
    var all = [];
    spec.series.forEach(function (s) { s.values.forEach(function (v) { if (v !== null) all.push(v); }); });
    if (spec.ref) all.push(spec.ref.value);
    var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
    if (spec.zero !== false && lo > 0 && lo / hi < 0.55) lo = 0;
    if (spec.min !== undefined) lo = Math.min(lo, spec.min);
    var t = ticks(lo, hi, narrow ? 4 : 5);
    var y0 = t[0], y1 = t[t.length - 1];
    var n = spec.labels.length;
    var xs = function (i) { return pad.l + (n === 1 ? 0 : i * (w - pad.l - pad.r) / (n - 1)); };
    var ys = function (v) { return pad.t + (y1 - v) * (h - pad.t - pad.b) / (y1 - y0); };
    yAxis(svg, t, pad, w, ys, spec.unit);
    xLabels(svg, spec.labels, xs, pad, h, w);
    if (spec.ref) {
      var ry = ys(spec.ref.value);
      el('line', { x1: pad.l, x2: w - pad.r, y1: ry, y2: ry, class: 'ref' }, svg);
      var rt = el('text', { x: pad.l + 6, y: ry - 6, class: 'ref-label' }, svg);
      rt.textContent = spec.ref.label;
    }
    var ends = [];
    spec.series.forEach(function (s, si) {
      var d = '', started = false;
      s.values.forEach(function (v, i) {
        if (v === null) { started = false; return; }
        var x = xs(i), y = ys(v);
        if (!started) { d += 'M' + x + ',' + y; started = true; }
        else if (spec.step) { d += 'H' + x + 'V' + y; }
        else { d += 'L' + x + ',' + y; }
      });
      if (!multi && spec.area !== false) {
        var base = ys(Math.max(y0, 0));
        el('path', { d: d + 'V' + base + 'H' + xs(0) + 'Z', class: 'area s' + (si + 1) }, svg);
      }
      el('path', { d: d, class: 'line s' + (si + 1) }, svg);
      var li = s.values.length - 1;
      while (li > 0 && s.values[li] === null) li--;
      el('circle', { cx: xs(li), cy: ys(s.values[li]), r: 4, class: 'end-dot s' + (si + 1) }, svg);
      if (endLab) ends.push({ x: xs(li) + 9, y: ys(s.values[li]) + 4, text: s.name + ' ' + fmt.num(s.values[li], spec.unit, spec.dp) });
      else if (!multi) {
        var lab = el('text', { x: xs(li) - 6, y: ys(s.values[li]) - 10, class: 'end-label', 'text-anchor': 'end' }, svg);
        lab.textContent = fmt.num(s.values[li], spec.unit, spec.dp);
      }
    });
    /* Direct end labels, pushed apart so they never overlap. */
    ends.sort(function (a, b) { return a.y - b.y; });
    for (var k = 1; k < ends.length; k++) if (ends[k].y - ends[k - 1].y < 15) ends[k].y = ends[k - 1].y + 15;
    ends.forEach(function (e) {
      var tl = el('text', { x: e.x, y: e.y, class: 'end-label' }, svg);
      tl.textContent = e.text;
    });
    var hover = el('g', { class: 'hover-layer' }, svg);
    var hit = el('rect', { x: pad.l - 10, y: pad.t, width: w - pad.l - pad.r + 20, height: h - pad.t - pad.b, class: 'hit' }, svg);
    hit.addEventListener('pointermove', function (e) {
      var r = svg.getBoundingClientRect();
      var px = (e.clientX - r.left) * (w / r.width);
      var i = Math.round((px - pad.l) / ((w - pad.l - pad.r) / Math.max(1, n - 1)));
      i = Math.max(0, Math.min(n - 1, i));
      hover.innerHTML = '';
      el('line', { x1: xs(i), x2: xs(i), y1: pad.t, y2: h - pad.b, class: 'crosshair' }, hover);
      var rows = '';
      spec.series.forEach(function (s, si) {
        var v = s.values[i];
        if (v === null || v === undefined) return;
        el('circle', { cx: xs(i), cy: ys(v), r: 5, class: 'hover-dot s' + (si + 1) }, hover);
        rows += '<div class="tip-row"><i class="key s' + (si + 1) + '"></i>' + (multi ? fmt.esc(s.name) + ' ' : '') + '<b>' + fmt.num(v, spec.unit, spec.dp) + '</b></div>';
      });
      showTip('<div class="tip-head">' + fmt.esc(spec.labels[i]) + '</div>' + rows, e.clientX, e.clientY);
    });
  }

  /* Vertical BARS: spec.labels, spec.values, spec.unit, spec.highlight (array of indexes), spec.ref. */
  function bars(box, spec) {
    var narrow = (box.clientWidth || 600) < 520;
    var f = frame(box, spec, spec.height || (narrow ? 230 : 270)), svg = f.svg, w = f.w, h = f.h;
    var pad = { l: 48, r: 14, t: 18, b: 30 };
    var vals = spec.values.slice();
    if (spec.ref) vals.push(spec.ref.value);
    var lo = Math.min(0, Math.min.apply(null, vals)), hi = Math.max(0, Math.max.apply(null, vals));
    var t = ticks(lo, hi, narrow ? 4 : 5), y0 = t[0], y1 = t[t.length - 1];
    var ys = function (v) { return pad.t + (y1 - v) * (h - pad.t - pad.b) / (y1 - y0); };
    var n = spec.values.length, band = (w - pad.l - pad.r) / n, bw = Math.max(3, Math.min(46, band * 0.68));
    var xs = function (i) { return pad.l + band * i + band / 2; };
    yAxis(svg, t, pad, w, ys, spec.unit);
    xLabels(svg, spec.labels, xs, pad, h, w);
    var hl = spec.highlight || [];
    var g = el('g', { class: 'bars' }, svg);
    spec.values.forEach(function (v, i) {
      var top = ys(Math.max(v, 0)), bot = ys(Math.min(v, 0));
      var hgt = Math.max(1, bot - top), r = Math.min(4, bw / 2, hgt);
      var x = xs(i) - bw / 2, d;
      if (v >= 0) d = 'M' + x + ',' + bot + 'V' + (top + r) + 'Q' + x + ',' + top + ' ' + (x + r) + ',' + top + 'H' + (x + bw - r) + 'Q' + (x + bw) + ',' + top + ' ' + (x + bw) + ',' + (top + r) + 'V' + bot + 'Z';
      else d = 'M' + x + ',' + top + 'V' + (bot - r) + 'Q' + x + ',' + bot + ' ' + (x + r) + ',' + bot + 'H' + (x + bw - r) + 'Q' + (x + bw) + ',' + bot + ' ' + (x + bw) + ',' + (bot - r) + 'V' + top + 'Z';
      var cls = 'bar ' + (v < 0 ? 'neg' : 's1') + (hl.indexOf(i) >= 0 ? ' hl' : '') + (spec.muted && hl.indexOf(i) < 0 ? ' muted' : '');
      el('path', { d: d, class: cls, 'data-i': i }, g);
      if (spec.labelAll || hl.indexOf(i) >= 0 || (spec.labelEnds && (i === n - 1))) {
        var lt = el('text', { x: xs(i), y: v >= 0 ? top - 6 : bot + 14, 'text-anchor': 'middle', class: 'bar-label' }, svg);
        lt.textContent = fmt.num(v, spec.unit, spec.dp);
      }
      el('rect', { x: pad.l + band * i, y: pad.t, width: band, height: h - pad.t - pad.b, class: 'hit', 'data-i': i }, g);
    });
    if (spec.ref) {
      var ry = ys(spec.ref.value);
      el('line', { x1: pad.l, x2: w - pad.r, y1: ry, y2: ry, class: 'ref' }, svg);
      var rt = el('text', { x: pad.l + 6, y: ry - 6, class: 'ref-label' }, svg);
      rt.textContent = spec.ref.label;
    }
    g.addEventListener('pointermove', function (e) {
      var i = e.target.getAttribute('data-i');
      if (i === null) return;
      clearHover(svg);
      var b = g.querySelector('path[data-i="' + i + '"]'); if (b) b.classList.add('is-hot');
      showTip('<div class="tip-head">' + fmt.esc(spec.labels[i]) + '</div><div class="tip-row"><b>' + fmt.num(spec.values[i], spec.unit, spec.dp) + '</b>' + (spec.notes && spec.notes[i] ? ' · ' + fmt.esc(spec.notes[i]) : '') + '</div>', e.clientX, e.clientY);
    });
  }

  /* Horizontal BARS: spec.items[{label, value}], spec.unit, spec.highlight (label). Values sorted as given. */
  function hbars(box, spec) {
    var narrow = (box.clientWidth || 600) < 520;
    var rowH = 30;
    var h = spec.items.length * rowH + 12;
    var f = frame(box, spec, h), svg = f.svg, w = f.w;
    /* Label column sized to the longest label (about 6.9px a character), never more than 42% of the width. */
    var longest = Math.max.apply(null, spec.items.map(function (d) { return d.label.length; }));
    var labW = Math.min(Math.max(70, longest * 6.9 + 16), w * (narrow ? 0.46 : 0.42));
    var maxChars = Math.floor((labW - 16) / 6.9);
    var max = spec.max || Math.max.apply(null, spec.items.map(function (d) { return d.value; }));
    var valW = 64, track = w - labW - valW - 8;
    var g = el('g', { class: 'bars' }, svg);
    spec.items.forEach(function (d, i) {
      var y = 6 + i * rowH;
      var lt = el('text', { x: labW - 10, y: y + 18, 'text-anchor': 'end', class: 'hbar-label' }, g);
      lt.textContent = d.label.length > maxChars ? d.label.slice(0, maxChars - 1) + '…' : d.label;
      var bw = Math.max(2, track * d.value / max), r = Math.min(4, bw / 2);
      var x = labW, top = y + 6, bh = 18;
      el('path', { d: 'M' + x + ',' + top + 'H' + (x + bw - r) + 'Q' + (x + bw) + ',' + top + ' ' + (x + bw) + ',' + (top + r) + 'V' + (top + bh - r) + 'Q' + (x + bw) + ',' + (top + bh) + ' ' + (x + bw - r) + ',' + (top + bh) + 'H' + x + 'Z', class: 'bar s' + (d.s || 1) + (spec.highlight === d.label ? ' hl' : ''), 'data-i': i }, g);
      var vt = el('text', { x: x + bw + 8, y: y + 19, class: 'bar-label' }, g);
      vt.textContent = fmt.num(d.value, spec.unit, spec.dp);
      el('rect', { x: 0, y: y, width: w, height: rowH, class: 'hit', 'data-i': i }, g);
    });
    g.addEventListener('pointermove', function (e) {
      var i = e.target.getAttribute('data-i');
      if (i === null) return;
      clearHover(svg);
      var b = g.querySelector('path[data-i="' + i + '"]'); if (b) b.classList.add('is-hot');
      var d = spec.items[i];
      showTip('<div class="tip-head">' + fmt.esc(d.label) + '</div><div class="tip-row"><b>' + fmt.num(d.value, spec.unit, spec.dp) + '</b>' + (d.note ? ' · ' + fmt.esc(d.note) : '') + '</div>', e.clientX, e.clientY);
    });
  }

  /* SHARE bar: one 100% bar split into parts, with a legend list. spec.items[{label, value}]. */
  function share(box, spec) {
    var total = spec.items.reduce(function (a, d) { return a + d.value; }, 0);
    var html = '<div class="share-bar" role="img" aria-label="' + fmt.esc(spec.title || 'Shares') + '">';
    spec.items.forEach(function (d, i) {
      html += '<span class="seg s' + ((i % 4) + 1) + (i >= 4 ? ' tex' : '') + '" style="flex-grow:' + d.value + '" data-i="' + i + '"></span>';
    });
    html += '</div><ul class="share-legend">';
    spec.items.forEach(function (d, i) {
      html += '<li><i class="key s' + ((i % 4) + 1) + (i >= 4 ? ' tex' : '') + '"></i><span>' + fmt.esc(d.label) + '</span><b>' + fmt.num(d.value, spec.unit, spec.dp) + '</b></li>';
    });
    box.innerHTML = html + '</ul>';
    var bar = box.querySelector('.share-bar');
    bar.addEventListener('pointermove', function (e) {
      var i = e.target.getAttribute('data-i'); if (i === null) return;
      var d = spec.items[i];
      showTip('<div class="tip-head">' + fmt.esc(d.label) + '</div><div class="tip-row"><b>' + fmt.num(d.value, spec.unit, spec.dp) + '</b> · ' + Math.round(d.value / total * 100) + '% of total</div>', e.clientX, e.clientY);
    });
    bar.addEventListener('pointerleave', hideTip);
  }

  /* Sparkline as an SVG string (decorative; values are in the tile text). */
  function spark(values, cls) {
    var w = 96, h = 30, lo = Math.min.apply(null, values), hi = Math.max.apply(null, values);
    if (hi === lo) hi = lo + 1;
    var pts = values.map(function (v, i) {
      return (i * w / (values.length - 1)).toFixed(1) + ',' + (3 + (hi - v) * (h - 6) / (hi - lo)).toFixed(1);
    });
    var last = pts[pts.length - 1].split(',');
    return '<svg class="spark ' + (cls || '') + '" viewBox="-2 0 ' + (w + 4) + ' ' + h + '" aria-hidden="true"><polyline points="' + pts.join(' ') + '"/><circle cx="' + last[0] + '" cy="' + last[1] + '" r="2.6"/></svg>';
  }

  Tally.chart = {
    draw: function (box, spec) {
      ({ line: line, bars: bars, hbars: hbars, share: share })[spec.type](box, spec);
    },
    spark: spark,
    hideTip: hideTip
  };
})();
