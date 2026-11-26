/* Population: size, nations, age, births and deaths, fertility, migration. */
Tally.topic({
  id: 'population',
  title: 'Population',
  kicker: 'How many people, where, and how it is changing',
  lede: 'An estimated 69.3 million people lived in the UK in mid-2024, up 755,000 in a year. Almost all of that growth came from international migration: births and deaths in England and Wales are now nearly in balance, and fertility is at a record low of 1.41 children per woman.',
  kpis: [
    { label: 'UK population', display: '69.3m', period: 'Mid-2024 estimate', source: 'ONS population estimates', spark: [63.3, 64.1, 64.6, 65.1, 65.6, 66.0, 66.4, 66.8, 67.1, 67.0, 67.6, 68.5, 69.3], context: '+755,000 (+1.1%) on mid-2023' },
    { label: 'Net migration', display: '204,000', period: 'Year to June 2025', source: 'ONS long-term international migration', context: 'Down from a peak of 906,000 a year to June 2023' },
    { label: 'Live births', display: '594,677', period: '2024, England & Wales', source: 'ONS births in England and Wales', context: 'First rise since 2021 (+0.6%)' },
    { label: 'Fertility rate', value: 1.41, unit: '', dp: 2, period: '2024, England & Wales', source: 'ONS births in England and Wales', spark: [1.94, 1.83, 1.81, 1.79, 1.76, 1.70, 1.65, 1.58, 1.61, 1.49, 1.44, 1.41], context: 'Children per woman; record low. 2.1 replaces a population' },
    { label: 'Aged 65 and over', value: 19.1, unit: '%', period: 'Mid-2024, UK', source: 'ONS population estimates', context: 'About 13 million people' },
    { label: 'Households', display: '28.6 million', period: '2024, UK', source: 'ONS families and households', context: 'Average 2.36 people per household' }
  ],
  charts: [
    {
      id: 'pop-total', title: 'UK population',
      sub: 'Mid-year estimates, millions of people.',
      chart: { type: 'line', unit: 'm', dp: 1, labels: ['2011', '2012', '2013', '2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024'], series: [{ name: 'Population', values: [63.3, 63.7, 64.1, 64.6, 65.1, 65.6, 66.0, 66.4, 66.8, 67.1, 67.0, 67.6, 68.5, 69.3] }] },
      ranges: [{ label: 'Since 2011', n: 0 }, { label: '5 years', n: 6 }],
      source: 'ONS, Population estimates for the UK (mid-year)', period: 'Mid-2011 – mid-2024', note: 'Estimates for 2012–2020 are rebased to the 2021 and 2022 censuses; mid-2023 is the revised figure.', wide: true
    },
    {
      id: 'pop-nations', title: 'Population of the four nations',
      sub: 'Mid-2024 estimates, millions.',
      chart: { type: 'hbars', unit: 'm', dp: 2, items: [{ label: 'England', value: 58.62, note: '84.6% of the UK' }, { label: 'Scotland', value: 5.55, note: '8.0% of the UK' }, { label: 'Wales', value: 3.19, note: '4.6% of the UK' }, { label: 'Northern Ireland', value: 1.93, note: '2.8% of the UK' }], dimension: 'Nation' },
      source: 'ONS; National Records of Scotland; NISRA – mid-year population estimates', period: 'Mid-2024 (rounded)'
    },
    {
      id: 'pop-age', title: 'Age structure',
      sub: 'UK residents by age band, millions.',
      chart: { type: 'hbars', unit: 'm', dp: 1, items: [{ label: '0–9', value: 7.5 }, { label: '10–19', value: 8.2 }, { label: '20–29', value: 8.8 }, { label: '30–39', value: 9.3 }, { label: '40–49', value: 8.6 }, { label: '50–59', value: 9.1 }, { label: '60–69', value: 7.6 }, { label: '70–79', value: 5.8 }, { label: '80–89', value: 2.8 }, { label: '90+', value: 0.6 }], dimension: 'Age band' },
      source: 'ONS, Population estimates by single year of age', period: 'Mid-2023 (rounded)'
    },
    {
      id: 'births-deaths', title: 'Births and deaths',
      sub: 'Live births and deaths registered in England and Wales, thousands.',
      chart: { type: 'line', unit: 'k', dp: 0, zero: false, min: 500, labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024'], series: [{ name: 'Births', values: [698, 696, 679, 657, 640, 614, 625, 605, 591, 595] }, { name: 'Deaths', values: [530, 525, 533, 542, 531, 608, 586, 577, 581, 569] }] },
      source: 'ONS, Births in England and Wales; Deaths registered in England and Wales', period: '2015–2024', note: 'Deaths jumped in 2020 with the COVID-19 pandemic. The gap between births and deaths (natural change) has narrowed from 168,000 in 2015 to about 26,000 in 2024.'
    },
    {
      id: 'tfr', title: 'Total fertility rate',
      sub: 'Average number of children a woman would have at current birth rates, England and Wales.',
      chart: { type: 'line', unit: '', dp: 2, zero: false, min: 1.3, labels: ['2012', '2013', '2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024'], series: [{ name: 'TFR', values: [1.94, 1.85, 1.83, 1.82, 1.81, 1.76, 1.70, 1.65, 1.58, 1.61, 1.49, 1.44, 1.41] }], ref: { value: 2.1, label: 'Replacement level 2.1' } },
      source: 'ONS, Births in England and Wales', period: '2012–2024'
    },
    {
      id: 'migration', title: 'International migration',
      sub: 'Long-term migration to and from the UK, year to June 2025, thousands of people.',
      chart: { type: 'hbars', unit: 'k', dp: 0, items: [{ label: 'Immigration', value: 898 }, { label: 'Emigration', value: 693, s: 2 }, { label: 'Net migration', value: 204, s: 3 }], dimension: 'Flow' },
      source: 'ONS, Long-term international migration, provisional', period: 'Year ending June 2025',
      note: 'Net migration is immigration minus emigration (rounded). It peaked at 906,000 in the year to June 2023, then fell as visa rules for students’ dependants and care workers tightened.'
    }
  ],
  faqs: [
    { q: 'What is the population of the UK?', a: 'About 69.3 million at mid-2024 (ONS). England has 58.6 million people, Scotland 5.5 million, Wales 3.2 million and Northern Ireland 1.9 million.' },
    { q: 'What is net migration to the UK?', a: 'Provisional ONS estimates put net migration at 204,000 in the year to June 2025: 898,000 people arrived for the long term and 693,000 left. That is less than a quarter of the 906,000 peak two years earlier.' },
    { q: 'Is the population getting older?', a: 'Yes. About one person in five (19%) is now 65 or over, and the number aged 85+ is projected to almost double over the next 25 years. The median age is just over 40.' }
  ]
});
