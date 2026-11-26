/* Nations and regions (ITL1): figures for the regions page tile map and table.
   col/row place each region on a simplified tile map of the UK. */
Tally.regions = {
  list: [
    { id: 'sco', name: 'Scotland', nation: 'Scotland', col: 2, row: 0, pop: 5.45, area: 77911, price: 194, gdp: 37 },
    { id: 'ni', name: 'Northern Ireland', nation: 'Northern Ireland', col: 0, row: 1, pop: 1.91, area: 14130, price: 193, gdp: 33 },
    { id: 'ne', name: 'North East', nation: 'England', col: 3, row: 1, pop: 2.68, area: 8581, price: 162, gdp: 29 },
    { id: 'nw', name: 'North West', nation: 'England', col: 2, row: 2, pop: 7.52, area: 14108, price: 215, gdp: 36 },
    { id: 'yh', name: 'Yorkshire and The Humber', nation: 'England', col: 3, row: 2, pop: 5.54, area: 15405, price: 208, gdp: 33 },
    { id: 'wal', name: 'Wales', nation: 'Wales', col: 1, row: 3, pop: 3.13, area: 20737, price: 209, gdp: 29 },
    { id: 'wm', name: 'West Midlands', nation: 'England', col: 2, row: 3, pop: 6.04, area: 12998, price: 249, gdp: 32 },
    { id: 'em', name: 'East Midlands', nation: 'England', col: 3, row: 3, pop: 4.93, area: 15624, price: 243, gdp: 31 },
    { id: 'ee', name: 'East of England', nation: 'England', col: 4, row: 3, pop: 6.40, area: 19116, price: 341, gdp: 35 },
    { id: 'sw', name: 'South West', nation: 'England', col: 2, row: 4, pop: 5.76, area: 23836, price: 307, gdp: 36 },
    { id: 'lon', name: 'London', nation: 'England', col: 4, row: 4, pop: 8.95, area: 1572, price: 556, gdp: 69 },
    { id: 'se', name: 'South East', nation: 'England', col: 3, row: 4, pop: 9.38, area: 19072, price: 384, gdp: 41 }
  ],
  metrics: [
    { id: 'pop', label: 'Population', unit: 'm', dp: 2, desc: 'Usual residents, millions', source: 'ONS, NRS and NISRA mid-year population estimates', period: 'Mid-2022', insight: 'The South East is the most populous region, with 9.4 million people, more than London. Northern Ireland, with 1.9 million, has fewer people than any English region.' },
    { id: 'density', label: 'People per km²', unit: '', dp: 0, desc: 'Residents per square kilometre of land', source: 'Derived from mid-2022 population and ONS Standard Area Measurements', period: 'Mid-2022', insight: 'London packs about 5,700 people into each square kilometre, more than ten times any other region. Scotland has a third of the UK’s land but only 70 people per km².' },
    { id: 'price', label: 'Average house price', unit: '£k', dp: 0, desc: 'Mix-adjusted average price, £ thousand', source: 'ONS / HM Land Registry, UK House Price Index', period: 'September 2025 (rounded)', insight: 'An average London home costs about £556,000, over three times the North East’s £162,000. Prices in the North East, Northern Ireland and Scotland are below £200,000.' },
    { id: 'gdp', label: 'GDP per head', unit: '£k', dp: 0, desc: 'Gross domestic product per resident, £ thousand, current prices', source: 'ONS, Regional economic activity by GDP', period: '2023 (rounded to nearest £1,000)', insight: 'London’s output per person is more than double that of the North East and Wales. GDP is counted where people work, so London’s figure is raised by commuters who live elsewhere.' }
  ]
};
Tally.regions.list.forEach(function (r) { r.density = Math.round(r.pop * 1e6 / r.area); });
