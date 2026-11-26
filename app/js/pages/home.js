/* Overview page: headline dashboard, feature chart, topic directory, four nations at a glance. */
Tally.pages.home = function (main) {
  var T = Tally.topics, esc = Tally.fmt.esc, ui = Tally.ui;

  /* Headline tiles: [topic, kpi index] — each links to its topic page. */
  var picks = [['population', 0], ['economy', 1], ['prices', 0], ['work', 0], ['prices', 1], ['work', 4], ['housing', 0], ['health', 1]];
  var tiles = picks.map(function (p) {
    var k = Object.assign({}, T[p[0]].kpis[p[1]], { href: '#/' + p[0] });
    return ui.kpi(k);
  }).join('');

  var cpi = T.prices.charts[0].chart, rate = T.prices.charts[2].chart;
  var feature = {
    id: 'feature', title: 'Inflation and interest rates, 2022–2025',
    sub: 'CPI inflation (annual rate) and Bank Rate at month end, per cent.',
    chart: { type: 'line', unit: '%', labels: cpi.labels, series: [{ name: 'CPI inflation', values: cpi.series[0].values }, { name: 'Bank Rate', values: rate.series[0].values.slice(-48) }], ref: { value: 2, label: '2% target' } },
    ranges: [{ label: '4 years', n: 0 }, { label: '2 years', n: 24 }],
    source: 'ONS consumer price inflation; Bank of England', period: 'Jan 2022 – Dec 2025', wide: true
  };

  var blurbs = {
    economy: 'GDP, growth by quarter, industries and public finances',
    prices: 'Inflation month by month and the Bank of England rate',
    work: 'Unemployment, employment, pay and the minimum wage',
    population: 'Size, age, births, deaths and migration',
    society: 'Ethnicity, religion, qualifications and households',
    health: 'Life expectancy, NHS waiting lists and smoking',
    housing: 'House prices, rents, tenure and house building',
    environment: 'Emissions and the electricity mix'
  };
  var cards = Tally.order.map(function (id) {
    var t = T[id], k = t.kpis[0];
    return '<a class="topic-card" href="#/' + id + '"><span class="tc-title">' + esc(t.title) + '</span>' +
      '<span class="tc-fig">' + esc(k.display || Tally.fmt.num(k.value, k.unit, k.dp)) + '</span>' +
      '<span class="tc-fig-label">' + esc(k.label) + ', ' + esc(k.period) + '</span>' +
      '<span class="tc-desc">' + esc(blurbs[id]) + '</span><span class="tc-go" aria-hidden="true">→</span></a>';
  }).join('') + '<a class="topic-card regions-card" href="#/regions"><span class="tc-title">Nations &amp; regions</span>' +
    '<span class="tc-fig">12</span><span class="tc-fig-label">nations and English regions compared</span>' +
    '<span class="tc-desc">Tile map and table: population, density, house prices, GDP per head</span><span class="tc-go" aria-hidden="true">→</span></a>';

  var nations = [
    ['England', '58.6m', '79.1', '83.0', '£293k'],
    ['Scotland', '5.55m', '76.8', '80.8', '£194k'],
    ['Wales', '3.19m', '78.1', '82.0', '£209k'],
    ['Northern Ireland', '1.93m', '78.6', '82.4', '£193k'],
    ['United Kingdom', '69.3m', '78.8', '82.8', '£272k']
  ];
  var nt = '<div class="table-scroll"><table class="data-table nations"><thead><tr><th scope="col">Nation</th><th scope="col" class="num">Population<br><small>mid-2024</small></th><th scope="col" class="num">Life exp. males<br><small>2021–23</small></th><th scope="col" class="num">Life exp. females<br><small>2021–23</small></th><th scope="col" class="num">Avg house price<br><small>Sep 2025</small></th></tr></thead><tbody>' +
    nations.map(function (r, i) {
      return '<tr' + (i === 4 ? ' class="total"' : '') + '><th scope="row">' + r[0] + '</th><td class="num">' + r.slice(1).join('</td><td class="num">') + '</td></tr>';
    }).join('') + '</tbody></table></div>' +
    ui.source('ONS, NRS and NISRA population estimates and national life tables; UK House Price Index', 'as shown in each column');

  main.innerHTML =
    '<section class="hero home-hero"><div class="wrap hero-grid">' +
    '<div><p class="kicker">Official statistics, plainly presented</p>' +
    '<h1>The United Kingdom in numbers</h1>' +
    '<p class="lede">69.3 million people. A £2.8 trillion economy growing about 1% a year. Inflation at 3.4% and unemployment at 5.1%. Every figure on Tally UK shows its source and the period it covers, so you can quote it with confidence.</p>' +
    '<p class="hero-links"><a class="btn" href="#/economy">Explore the economy</a> <a class="btn ghost" href="#/sources">Search all indicators</a></p></div>' +
    '<ul class="glance" aria-label="The UK at a glance">' +
    '<li><b>4</b> nations</li><li><b>242,500</b> km² of land</li><li><b>£</b> pound sterling</li><li><b>London</b> capital, 8.9m people</li></ul>' +
    '</div></section>' +
    '<div class="wrap">' +
    '<h2 class="section-title">Headline figures <small>Select a figure for the full topic</small></h2>' +
    '<div class="kpi-grid home-kpis">' + tiles + '</div>' +
    '<div class="chart-grid">' + ui.card(feature) + '</div>' +
    '<h2 class="section-title">Browse by topic</h2>' +
    '<div class="topic-grid">' + cards + '</div>' +
    '<section class="card nations-card"><h2 class="section-title">The four nations at a glance</h2>' + nt + '</section>' +
    '</div>';
  ui.mount(main, feature);
  return 'The United Kingdom in numbers';
};
