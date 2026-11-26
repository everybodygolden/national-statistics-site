/* Health: life expectancy, healthy life expectancy, NHS waiting list, smoking. */
Tally.topic({
  id: 'health',
  title: 'Health',
  kicker: 'Life expectancy, health and the NHS',
  lede: 'A baby born in the UK today can expect to live to about 79 if a boy and 83 if a girl, at current death rates. Life expectancy stopped rising in the 2010s, fell during the pandemic and has only partly recovered. NHS waiting lists in England are close to their record high.',
  kpis: [
    { label: 'Life expectancy, males', value: 78.8, unit: 'yrs', dp: 1, period: '2021–2023, UK, at birth', source: 'ONS national life tables', spark: [75.9, 77.2, 78.7, 79.1, 79.2, 79.4, 79.0, 78.6, 78.8], context: '79.4 before the pandemic (2017–19)' },
    { label: 'Life expectancy, females', value: 82.8, unit: 'yrs', dp: 1, period: '2021–2023, UK, at birth', source: 'ONS national life tables', spark: [80.5, 81.5, 82.6, 82.8, 82.9, 83.1, 82.9, 82.6, 82.8], context: '83.1 before the pandemic (2017–19)' },
    { label: 'Healthy life expectancy', display: '61.5 / 61.9 yrs', period: '2021–2023, England, males / females', source: 'ONS health state life expectancies', context: 'Years lived in good health' },
    { label: 'NHS waiting list', display: '7.4 million', period: 'September 2025, England', source: 'NHS England referral-to-treatment', context: 'Peak 7.77 million in September 2023' },
    { label: 'Adults who smoke', value: 11.9, unit: '%', period: '2023, UK, aged 18+', source: 'ONS Annual Population Survey', spark: [20.2, 18.4, 17.2, 15.1, 14.1, 13.3, 12.9, 11.9], context: 'About 6 million people; 20.2% in 2011' },
    { label: 'Deaths registered', display: '569,000', period: '2024, England & Wales', source: 'ONS deaths registered', context: 'Leading cause: dementia and Alzheimer’s disease' }
  ],
  charts: [
    {
      id: 'le', title: 'Life expectancy at birth',
      sub: 'Period life expectancy in the UK, years, three-year averages.',
      chart: { type: 'line', unit: 'yrs', dp: 1, zero: false, min: 74, labels: ['2001–03', '2005–07', '2009–11', '2012–14', '2015–17', '2017–19', '2018–20', '2020–22', '2021–23'], series: [{ name: 'Females', values: [80.5, 81.5, 82.6, 82.8, 82.9, 83.1, 82.9, 82.6, 82.8] }, { name: 'Males', values: [75.9, 77.2, 78.7, 79.1, 79.2, 79.4, 79.0, 78.6, 78.8] }] },
      source: 'ONS, National life tables – life expectancy in the UK', period: '2001–03 to 2021–23', wide: true,
      note: 'Labels are three-year periods and are not evenly spaced in time.'
    },
    {
      id: 'le-nations', title: 'Life expectancy by nation',
      sub: 'At birth, 2021–2023, years. Scotland has the lowest life expectancy in the UK.',
      chart: { type: 'hbars', unit: 'yrs', dp: 1, max: 85, items: [{ label: 'England – F', value: 83.0 }, { label: 'England – M', value: 79.1, s: 2 }, { label: 'N. Ireland – F', value: 82.4 }, { label: 'N. Ireland – M', value: 78.6, s: 2 }, { label: 'Wales – F', value: 82.0 }, { label: 'Wales – M', value: 78.1, s: 2 }, { label: 'Scotland – F', value: 80.8 }, { label: 'Scotland – M', value: 76.8, s: 2 }], dimension: 'Nation and sex' },
      source: 'ONS, National life tables; National Records of Scotland', period: '2021–2023'
    },
    {
      id: 'rtt', title: 'NHS waiting list, England',
      sub: 'Patients waiting to start consultant-led elective treatment (referral to treatment), millions.',
      chart: { type: 'line', unit: 'm', dp: 2, zero: false, min: 4, labels: ['Mar 2019', 'Mar 2020', 'Mar 2021', 'Mar 2022', 'Mar 2023', 'Sep 2023', 'Mar 2024', 'Sep 2024', 'Mar 2025', 'Sep 2025'], series: [{ name: 'Waiting list', values: [4.23, 4.20, 4.95, 6.36, 7.42, 7.77, 7.54, 7.57, 7.42, 7.39] }] },
      source: 'NHS England, Consultant-led referral to treatment waiting times', period: 'March 2019 – September 2025',
      note: 'The NHS constitution standard is for 92% of patients to wait under 18 weeks; about 60% did in 2025.'
    },
    {
      id: 'smoking', title: 'Adult smoking',
      sub: 'Share of adults aged 18+ who smoke cigarettes, UK.',
      chart: { type: 'bars', unit: '%', dp: 1, labels: ['2011', '2013', '2015', '2017', '2019', '2021', '2022', '2023'], values: [20.2, 18.4, 17.2, 15.1, 14.1, 13.3, 12.9, 11.9], highlight: [7] },
      source: 'ONS, Adult smoking habits in the UK (Annual Population Survey)', period: '2011–2023'
    }
  ],
  faqs: [
    { q: 'What is life expectancy in the UK?', a: 'Life expectancy at birth was 78.8 years for males and 82.8 years for females in 2021–2023 (ONS). It is highest in England and lowest in Scotland, where it is 76.8 for males and 80.8 for females.' },
    { q: 'How long are NHS waiting lists?', a: 'About 7.4 million treatments were waiting to start in England in September 2025 (NHS England), down from a record 7.77 million in September 2023 but well above the 4.6 million before the pandemic. Some patients are on the list more than once.' },
    { q: 'How many people smoke?', a: '11.9% of adults in the UK smoked in 2023, the lowest on record and down from 20.2% in 2011 (ONS). Vaping is now more common among young adults than smoking.' }
  ]
});
