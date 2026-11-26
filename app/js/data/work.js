/* Work & pay: labour market, earnings, minimum wage. */
Tally.topic({
  id: 'work',
  title: 'Work & pay',
  kicker: 'Jobs, unemployment and earnings',
  lede: 'Around 34 million people are in work in the UK. Unemployment has drifted up from a near 50-year low of about 3.5% in 2022 to 5.1% in late 2025, while pay growth has slowed but still outpaces inflation. The National Living Wage rises to £12.71 an hour in April 2026.',
  kpis: [
    { label: 'Unemployment rate', value: 5.1, unit: '%', period: 'Aug–Oct 2025, aged 16+', source: 'ONS Labour Force Survey', spark: [3.8, 4.6, 4.5, 3.7, 4.0, 4.3, 4.8], context: 'About 1.8 million people' },
    { label: 'Employment rate', value: 75.0, unit: '%', dp: 1, period: 'Aug–Oct 2025, aged 16–64', source: 'ONS Labour Force Survey', context: 'Peak was 76.4% at the end of 2019' },
    { label: 'Economic inactivity', value: 21.0, unit: '%', dp: 1, period: 'Aug–Oct 2025, aged 16–64', source: 'ONS Labour Force Survey', context: 'Long-term sickness is the largest single reason' },
    { label: 'Regular pay growth', value: 4.6, unit: '%', period: 'Aug–Oct 2025, annual, nominal', source: 'ONS average weekly earnings', context: 'Excludes bonuses' },
    { label: 'Median weekly pay, full-time', display: '£766', period: 'April 2025', source: 'ONS Annual Survey of Hours and Earnings', spark: [528, 539, 550, 569, 585, 586, 611, 640, 682, 728, 766], context: 'Gross, full-time employees' },
    { label: 'National Living Wage', display: '£12.71/hr', period: 'From 1 April 2026, aged 21+', source: 'Low Pay Commission / DBT', context: '£12.21 from April 2025' }
  ],
  charts: [
    {
      id: 'unemp', title: 'Unemployment rate',
      sub: 'Share of the economically active population aged 16 and over who are unemployed, annual average.',
      chart: { type: 'line', unit: '%', dp: 1, zero: false, min: 3, labels: ['2010', '2011', '2012', '2013', '2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'], series: [{ name: 'Unemployment', values: [7.9, 8.1, 8.0, 7.6, 6.2, 5.4, 4.9, 4.4, 4.1, 3.8, 4.6, 4.5, 3.7, 4.0, 4.3, 4.8] }] },
      ranges: [{ label: 'Since 2010', n: 0 }, { label: '5 years', n: 6 }],
      source: 'ONS, Labour Force Survey (series MGSX)', period: '2010–2025', note: '2025 is the average of monthly releases to the end of 2025. LFS response rates have fallen, so the ONS advises caution with recent estimates.', wide: true
    },
    {
      id: 'earnings', title: 'Median weekly pay, full-time employees',
      sub: 'Gross weekly earnings in April each year, not adjusted for inflation.',
      chart: { type: 'bars', unit: '£', dp: 0, labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'], values: [528, 539, 550, 569, 585, 586, 611, 640, 682, 728, 766], highlight: [10] },
      source: 'ONS, Annual Survey of Hours and Earnings (ASHE)', period: 'April 2015 – April 2025'
    },
    {
      id: 'nlw', title: 'National Living Wage',
      sub: 'Statutory hourly minimum for the oldest age band (25+ to 2021, 23+ to 2024, 21+ since).',
      chart: { type: 'bars', unit: '£', dp: 2, labels: ['2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'], values: [7.20, 7.50, 7.83, 8.21, 8.72, 8.91, 9.50, 10.42, 11.44, 12.21, 12.71], highlight: [10] },
      source: 'Low Pay Commission; GOV.UK National Minimum Wage rates', period: 'April 2016 – April 2026'
    },
    {
      id: 'paygap', title: 'Gender pay gap',
      sub: 'Difference between men’s and women’s median hourly pay, excluding overtime, as a share of men’s pay.',
      chart: { type: 'hbars', unit: '%', dp: 1, items: [{ label: 'All employees', value: 13.1 }, { label: 'Full-time employees', value: 7.0 }, { label: 'Part-time employees', value: 3.0, note: 'Women’s part-time pay is higher than men’s' }], dimension: 'Group' },
      source: 'ONS, Gender pay gap in the UK (ASHE)', period: 'April 2024', note: 'The gap for all employees is larger because more women work part-time, and part-time jobs pay less per hour on average. Part-time gap shown as its size; it runs in women’s favour.'
    }
  ],
  faqs: [
    { q: 'What is the unemployment rate in the UK?', a: '5.1% of people aged 16 and over who are working or looking for work were unemployed in August to October 2025 (ONS Labour Force Survey). That is the highest rate since early 2021.' },
    { q: 'What is the minimum wage?', a: 'From 1 April 2026 the National Living Wage for workers aged 21 and over is £12.71 an hour. The rate for 18–20 year olds is £10.85 and for under-18s and apprentices £8.00 (GOV.UK).' },
    { q: 'What is the average salary?', a: 'Median gross pay for full-time employees was £766 a week in April 2025, roughly £39,800 a year (ONS ASHE). Half of full-time employees earn less than this and half earn more.' }
  ]
});
