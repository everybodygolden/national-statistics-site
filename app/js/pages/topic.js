/* Topic page: hero, headline figures, charts, quick answers, next/previous topic. */
Tally.pages.topic = function (main, id) {
  var t = Tally.topics[id], esc = Tally.fmt.esc, ui = Tally.ui;
  var i = Tally.order.indexOf(id);
  /* Half-width cards pair up; if one would be left alone, give it the full width. */
  var halves = t.charts.filter(function (c) { return !c.wide; });
  if (halves.length % 2) halves[halves.length - 1].wide = true;
  var prev = Tally.topics[Tally.order[(i - 1 + Tally.order.length) % Tally.order.length]];
  var next = Tally.topics[Tally.order[(i + 1) % Tally.order.length]];

  var html = '<section class="hero topic-hero"><div class="wrap">' +
    '<p class="crumbs"><a href="#/">Overview</a> <span aria-hidden="true">/</span> ' + esc(t.title) + '</p>' +
    '<p class="kicker">' + esc(t.kicker) + '</p><h1>' + esc(t.title) + '</h1><p class="lede">' + esc(t.lede) + '</p>' +
    '</div></section>' +
    '<div class="wrap">' +
    '<h2 class="section-title">Headline figures</h2>' +
    '<div class="kpi-grid' + (t.kpis.length % 4 ? ' cols-3' : '') + '">' + t.kpis.map(ui.kpi).join('') + '</div>' +
    '<nav class="jump" aria-label="Charts on this page"><span>Charts:</span>' + t.charts.map(function (c) {
      return '<button type="button" data-jump="' + c.id + '">' + esc(c.title) + '</button>';
    }).join('') + '</nav>' +
    '<div class="chart-grid">' + t.charts.map(ui.card).join('') + '</div>';

  if (t.faqs) {
    html += '<section class="faqs"><h2 class="section-title">Quick answers</h2>' + t.faqs.map(function (f, n) {
      return '<details' + (n === 0 ? ' open' : '') + '><summary>' + esc(f.q) + '</summary><p>' + esc(f.a) + '</p></details>';
    }).join('') + '</section>';
  }
  html += '<nav class="pager" aria-label="More topics">' +
    '<a href="#/' + prev.id + '"><small>Previous</small>' + esc(prev.title) + '</a>' +
    '<a href="#/sources"><small>All indicators</small>Data &amp; sources</a>' +
    '<a href="#/' + next.id + '"><small>Next</small>' + esc(next.title) + '</a></nav></div>';

  main.innerHTML = html;
  t.charts.forEach(function (c) { ui.mount(main, c); });
  main.querySelectorAll('[data-jump]').forEach(function (b) {
    b.addEventListener('click', function () {
      var target = document.getElementById(b.dataset.jump);
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      target.classList.add('flash');
      setTimeout(function () { target.classList.remove('flash'); }, 1200);
    });
  });
  return t.title;
};
