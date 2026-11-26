/* Housing: prices, rents, affordability, tenure, new homes. */
Tally.topic({
  id: 'housing',
  title: 'Housing',
  kicker: 'Prices, rents and new homes',
  lede: 'The typical UK home costs about £272,000, though prices range from under £170,000 in the North East to over £550,000 in London. In England a home costs nearly eight times typical full-time earnings. Rents have risen faster than wages since 2022, and house building is well below the government’s goal of 1.5 million homes this Parliament.',
  kpis: [
    { label: 'Average house price', display: '£272,000', period: 'September 2025, UK', source: 'ONS / HM Land Registry UK House Price Index', context: 'England £293,000 · Scotland £194,000' },
    { label: 'Average private rent', display: '£1,360/month', period: 'October 2025, UK', source: 'ONS price index of private rents', context: 'Rents up about 5% in a year' },
    { label: 'Affordability ratio', value: 7.7, unit: '', dp: 1, period: '2024, England', source: 'ONS housing affordability', context: 'Median house price ÷ median full-time earnings; London 11.1' },
    { label: 'New homes added', display: '208,600', period: '2024/25, England', source: 'MHCLG net additional dwellings', context: 'Down from 234,400 in 2022/23' }
  ],
  charts: [
    {
      id: 'netadd', title: 'New homes in England',
      sub: 'Net additional dwellings each financial year (new builds plus conversions and changes of use, minus demolitions), thousands.',
      chart: { type: 'bars', unit: 'k', dp: 1, labels: ['2015/16', '2016/17', '2017/18', '2018/19', '2019/20', '2020/21', '2021/22', '2022/23', '2023/24', '2024/25'], values: [189.6, 217.4, 222.3, 242.7, 243.8, 216.5, 232.8, 234.4, 221.1, 208.6], highlight: [9], ref: { value: 300, label: 'Goal: 300k a year' } },
      source: 'MHCLG, Housing supply: net additional dwellings, England', period: '2015/16 – 2024/25', wide: true
    },
    {
      id: 'tenure', title: 'How households in England occupy their homes',
      sub: 'Share of households by tenure.',
      chart: { type: 'share', unit: '%', dp: 0, items: [{ label: 'Own outright', value: 35 }, { label: 'Own with a mortgage', value: 30 }, { label: 'Private renting', value: 19 }, { label: 'Social renting', value: 16 }], dimension: 'Tenure' },
      source: 'MHCLG, English Housing Survey headline report', period: '2023/24 (rounded)'
    },
    {
      id: 'price-nations', title: 'Average house price by nation',
      sub: 'Mix-adjusted average price, £ thousand.',
      chart: { type: 'hbars', unit: '£k', dp: 0, items: [{ label: 'England', value: 293 }, { label: 'United Kingdom', value: 272, s: 2 }, { label: 'Wales', value: 209 }, { label: 'Scotland', value: 194 }, { label: 'Northern Ireland', value: 193 }], dimension: 'Nation' },
      source: 'ONS / HM Land Registry, UK House Price Index', period: 'September 2025 (rounded)', note: 'See Regions for prices in each English region.'
    }
  ],
  faqs: [
    { q: 'What is the average house price in the UK?', a: '£272,000 in September 2025 according to the UK House Price Index (ONS and HM Land Registry). Northern Ireland figures are quarterly. Asking prices on property websites are usually higher than these completed-sale prices.' },
    { q: 'How many homes are being built?', a: 'England added 208,600 homes in 2024/25 (MHCLG), 6% fewer than the year before. Meeting the government’s goal of 1.5 million homes over this Parliament needs about 300,000 a year.' },
    { q: 'How many people rent?', a: 'About 4.6 million households in England (19%) rent privately and 4.0 million (16%) rent from a council or housing association (English Housing Survey 2023/24). Home ownership is most common among people over 65.' }
  ]
});
