/* Prices & rates: CPI inflation, Bank Rate. */
(function () {
  var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var labels = [];
  [2022, 2023, 2024, 2025].forEach(function (y) { months.forEach(function (m) { labels.push(m + ' ' + y); }); });
  var cpi = [
    5.5, 6.2, 7.0, 9.0, 9.1, 9.4, 10.1, 9.9, 10.1, 11.1, 10.7, 10.5,
    10.1, 10.4, 10.1, 8.7, 8.7, 7.9, 6.8, 6.7, 6.7, 4.6, 3.9, 4.0,
    4.0, 3.4, 3.2, 2.3, 2.0, 2.0, 2.2, 2.2, 1.7, 2.3, 2.6, 2.5,
    3.0, 2.8, 2.6, 3.5, 3.4, 3.6, 3.8, 3.8, 3.8, 3.6, 3.2, 3.4
  ];
  /* Bank Rate at each month end, Jan 2020 – Dec 2025. */
  var rateLabels = [], rate = [];
  var changes = { '2020-3': 0.1, '2021-12': 0.25, '2022-2': 0.5, '2022-3': 0.75, '2022-5': 1.0, '2022-6': 1.25, '2022-8': 1.75, '2022-9': 2.25, '2022-11': 3.0, '2022-12': 3.5, '2023-2': 4.0, '2023-3': 4.25, '2023-5': 4.5, '2023-6': 5.0, '2023-8': 5.25, '2024-8': 5.0, '2024-11': 4.75, '2025-2': 4.5, '2025-5': 4.25, '2025-8': 4.0, '2025-12': 3.75 };
  var cur = 0.75;
  for (var y = 2020; y <= 2025; y++) {
    for (var m = 1; m <= 12; m++) {
      if (changes[y + '-' + m] !== undefined) cur = changes[y + '-' + m];
      rateLabels.push(months[m - 1] + ' ' + y);
      rate.push(cur);
    }
  }

  Tally.topic({
    id: 'prices',
    title: 'Prices & rates',
    kicker: 'Inflation and interest rates',
    lede: 'Consumer price inflation peaked at 11.1% in October 2022, the highest in 41 years, as energy and food prices surged. It fell back to 1.7% in September 2024 before rising again to 3.4% in December 2025, above the Bank of England’s 2% target. The Bank cut its main interest rate six times from August 2024 to 3.75%.',
    kpis: [
      { label: 'CPI inflation', value: 3.4, unit: '%', period: '12 months to Dec 2025', source: 'ONS consumer price inflation', spark: cpi.slice(-12), context: 'Target is 2%; 3.2% in November 2025' },
      { label: 'Bank Rate', value: 3.75, unit: '%', dp: 2, period: 'Set 18 Dec 2025', source: 'Bank of England', spark: rate.slice(-24), context: 'Down from a 5.25% peak (Aug 2023 – Jul 2024)' },
      { label: 'Average inflation in 2025', value: 3.4, unit: '%', period: 'Calendar year 2025', source: 'ONS, CPI annual rate (mean of months)', context: '2.5% in 2024; 7.3% in 2023' },
      { label: 'Inflation peak', value: 11.1, unit: '%', period: 'October 2022', source: 'ONS consumer price inflation', context: 'Highest since October 1981' }
    ],
    charts: [
      {
        id: 'cpi-monthly', title: 'CPI inflation, monthly',
        sub: 'Annual rate of the Consumer Prices Index, against the Bank of England’s 2% target.',
        chart: { type: 'line', unit: '%', dp: 1, labels: labels, series: [{ name: 'CPI', values: cpi }], ref: { value: 2, label: '2% target' } },
        ranges: [{ label: '4 years', n: 0 }, { label: '2 years', n: 24 }, { label: '12 months', n: 12 }],
        source: 'ONS, Consumer price inflation (series D7G7)', period: 'Jan 2022 – Dec 2025', wide: true
      },
      {
        id: 'cpi-annual', title: 'Inflation by calendar year',
        sub: 'Average annual rate of CPI inflation in each year.',
        chart: { type: 'bars', unit: '%', labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'], values: [0.0, 0.7, 2.7, 2.5, 1.8, 0.9, 2.6, 9.1, 7.3, 2.5, 3.4], highlight: [7, 10], ref: { value: 2, label: 'Target' } },
        source: 'ONS, CPI annual rate (series D7G7, annual average)', period: '2015–2025'
      },
      {
        id: 'bank-rate', title: 'Bank of England Bank Rate',
        sub: 'The official interest rate, set by the Monetary Policy Committee. Rate at the end of each month.',
        chart: { type: 'line', unit: '%', dp: 2, step: true, labels: rateLabels, series: [{ name: 'Bank Rate', values: rate }] },
        ranges: [{ label: 'Since 2020', n: 0 }, { label: '3 years', n: 36 }, { label: '12 months', n: 12 }],
        source: 'Bank of England, Official Bank Rate history', period: 'Jan 2020 – Dec 2025'
      }
    ],
    faqs: [
      { q: 'What is the current rate of inflation?', a: 'CPI inflation was 3.4% in the 12 months to December 2025, up from 3.2% in November (ONS). CPIH, which adds owner-occupiers’ housing costs and is the ONS’s lead measure, runs slightly higher.' },
      { q: 'What do CPI, CPIH and RPI mean?', a: 'CPI is the internationally comparable measure the Bank of England targets. CPIH adds owner-occupiers’ housing costs and council tax. RPI is a legacy measure the ONS says is a poor measure of inflation, but it is still used for things like student loan interest and some index-linked bonds.' },
      { q: 'Why does inflation still feel high?', a: 'Inflation measures how fast prices are rising, not their level. Compounding each December’s annual rate, prices rose about 28% between December 2020 and December 2025, so even with lower inflation things cost far more than five years ago.' }
    ]
  });
})();
