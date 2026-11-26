/* Economy: GDP, growth, output by sector, public finances. */
Tally.topic({
  id: 'economy',
  title: 'Economy',
  kicker: 'Output, growth and public finances',
  lede: 'The UK is the world’s sixth-largest economy, producing about £2.8 trillion of goods and services a year. Growth has been slow since the 2008 financial crisis and the pandemic: real GDP rose 1.1% in 2024 and grew in each of the first three quarters of 2025.',
  kpis: [
    { label: 'Gross domestic product', display: '£2.8tn', period: '2024, current prices', source: 'ONS Blue Book', context: 'About £41,000 for every person in the UK' },
    { label: 'Real GDP growth', value: 1.1, unit: '%', period: '2024 vs 2023', source: 'ONS quarterly national accounts', spark: [1.9, 2.7, 1.4, 1.6, -10.3, 8.6, 4.8, 0.4, 1.1], context: 'Up from 0.4% in 2023' },
    { label: 'Quarterly GDP growth', value: 0.1, unit: '%', period: 'Jul–Sep 2025 (Q3)', source: 'ONS GDP first quarterly estimate', spark: [0.7, 0.5, 0.0, 0.1, 0.7, 0.3, 0.1], context: 'After 0.3% in Q2 and 0.7% in Q1 2025' },
    { label: 'Public sector net borrowing', display: '£152bn', period: 'Financial year 2024/25', source: 'ONS public sector finances', context: 'About 5.3% of GDP' },
    { label: 'Public sector net debt', display: '≈95% of GDP', period: 'End of March 2025', source: 'ONS public sector finances', context: 'Excluding public sector banks; about £2.7 trillion' },
    { label: 'Services share of output', value: 81, unit: '%', period: '2023, gross value added', source: 'ONS GDP output approach', context: 'Manufacturing is about 9%' }
  ],
  charts: [
    {
      id: 'gdp-annual', title: 'Real GDP growth, year on year',
      sub: 'Percentage change in chained-volume GDP. The 2020 fall was the largest in more than 300 years.',
      chart: { type: 'bars', unit: '%', labels: ['2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024'], values: [3.2, 2.2, 1.9, 2.7, 1.4, 1.6, -10.3, 8.6, 4.8, 0.4, 1.1], highlight: [10], labelEnds: true },
      source: 'ONS, GDP quarterly national accounts (series IHYP)', period: '2014–2024', wide: true
    },
    {
      id: 'gdp-quarterly', title: 'GDP growth, quarter on quarter',
      sub: 'Percentage change on the previous quarter, chained-volume measure.',
      chart: { type: 'bars', unit: '%', dp: 1, labels: ['Q1 2024', 'Q2 2024', 'Q3 2024', 'Q4 2024', 'Q1 2025', 'Q2 2025', 'Q3 2025'], values: [0.7, 0.5, 0.0, 0.1, 0.7, 0.3, 0.1], labelAll: true },
      source: 'ONS, GDP first quarterly estimate and quarterly national accounts', period: 'Q1 2024 – Q3 2025',
      note: 'Early quarterly estimates are often revised by 0.1–0.2 points.'
    },
    {
      id: 'gva-sector', title: 'What the UK produces',
      sub: 'Share of gross value added by broad industry.',
      chart: { type: 'share', unit: '%', items: [{ label: 'Services', value: 80.6 }, { label: 'Manufacturing', value: 8.7 }, { label: 'Construction', value: 6.2 }, { label: 'Energy, water & mining', value: 3.9 }, { label: 'Agriculture, forestry & fishing', value: 0.6 }], dimension: 'Industry' },
      source: 'ONS, GDP output approach – low-level aggregates', period: '2023, current prices (rounded)'
    },
    {
      id: 'services-split', title: 'Inside services',
      sub: 'Largest service industries, share of whole-economy gross value added.',
      chart: { type: 'hbars', unit: '%', dp: 1, items: [{ label: 'Real estate', value: 13.0 }, { label: 'Wholesale & retail', value: 10.0 }, { label: 'Finance & insurance', value: 8.0 }, { label: 'Health & social work', value: 8.0 }, { label: 'Professional & scientific', value: 7.8 }, { label: 'Information & communication', value: 6.5 }, { label: 'Education', value: 5.8 }, { label: 'Public administration & defence', value: 4.8 }], dimension: 'Industry' },
      source: 'ONS, GDP output approach – low-level aggregates', period: '2023, approximate shares'
    }
  ],
  faqs: [
    { q: 'How big is the UK economy?', a: 'UK GDP was about £2.8 trillion in 2024 at current prices (ONS). Measured in US dollars that is roughly $3.6 trillion, the sixth-largest economy in the world after the US, China, Germany, Japan and India (IMF World Economic Outlook, 2025).' },
    { q: 'Is the UK in recession?', a: 'No. A technical recession is two consecutive quarters of falling GDP. First estimates showed a shallow recession in the second half of 2023, but later revisions removed it. GDP grew in each of Q1, Q2 and Q3 2025, by 0.7%, 0.3% and 0.1% (ONS).' },
    { q: 'What is the difference between borrowing and debt?', a: 'Borrowing (the deficit) is the gap between government spending and income in one year: about £152 billion in 2024/25. Net debt is the total stock built up over time: around £2.7 trillion, close to 95% of a year’s GDP (ONS public sector finances).' }
  ]
});
