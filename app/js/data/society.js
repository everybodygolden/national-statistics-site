/* Society: ethnicity, religion, qualifications, education, households (Census 2021 and annual sources). */
Tally.topic({
  id: 'society',
  title: 'Society',
  kicker: 'Identity, education and how people live',
  lede: 'The 2021 Census of England and Wales showed a more diverse, less religious and better-qualified population than a decade earlier. For the first time fewer than half of people (46.2%) described themselves as Christian, and a third held a degree-level qualification.',
  kpis: [
    { label: 'No religion', value: 37.2, unit: '%', period: 'Census 2021, England & Wales', source: 'ONS Census 2021', context: 'Up from 25.2% in 2011' },
    { label: 'Born outside the UK', value: 16.8, unit: '%', period: 'Census 2021, England & Wales', source: 'ONS Census 2021', context: '10.0 million people; 13.4% in 2011' },
    { label: 'Degree-level qualification', value: 33.8, unit: '%', period: 'Census 2021, residents 16+, E&W', source: 'ONS Census 2021', context: 'Level 4 or above; 18.2% have no qualifications' },
    { label: 'Pupils in schools', display: '9.0 million', period: '2024/25, England', source: 'DfE schools, pupils and their characteristics', context: 'State-funded and independent schools' },
    { label: 'Students in higher education', display: '2.9 million', period: '2023/24, UK', source: 'HESA higher education student statistics', context: 'About 730,000 from outside the UK' },
    { label: 'People living alone', display: '8.4 million', period: '2024, UK', source: 'ONS families and households', context: 'Nearly 30% of all households' }
  ],
  charts: [
    {
      id: 'ethnicity', title: 'Ethnic group',
      sub: 'Usual residents of England and Wales by broad ethnic group.',
      chart: { type: 'hbars', unit: '%', dp: 1, items: [{ label: 'White', value: 81.7, note: '74.4% White British' }, { label: 'Asian or Asian British', value: 9.3 }, { label: 'Black or Black British', value: 4.0 }, { label: 'Mixed or multiple', value: 2.9 }, { label: 'Other ethnic group', value: 2.1 }], dimension: 'Ethnic group' },
      source: 'ONS, Census 2021 – Ethnic group (TS021)', period: 'Census day, 21 March 2021'
    },
    {
      id: 'religion', title: 'Religion',
      sub: 'Usual residents of England and Wales by religion (a voluntary question).',
      chart: { type: 'hbars', unit: '%', dp: 1, items: [{ label: 'Christian', value: 46.2 }, { label: 'No religion', value: 37.2 }, { label: 'Muslim', value: 6.5 }, { label: 'Not answered', value: 6.0 }, { label: 'Hindu', value: 1.7 }, { label: 'Sikh', value: 0.9 }, { label: 'Other religion', value: 0.6 }, { label: 'Buddhist', value: 0.5 }, { label: 'Jewish', value: 0.5 }], dimension: 'Religion' },
      source: 'ONS, Census 2021 – Religion (TS030)', period: 'Census day, 21 March 2021'
    },
    {
      id: 'quals', title: 'Highest qualification',
      sub: 'Usual residents aged 16 and over, England and Wales.',
      chart: { type: 'share', unit: '%', dp: 1, items: [{ label: 'Degree level or above (Level 4+)', value: 33.8 }, { label: 'A level or equivalent (Level 3)', value: 16.9 }, { label: 'GCSE level (Levels 1–2)', value: 22.9 }, { label: 'Apprenticeship', value: 5.3 }, { label: 'Other qualifications', value: 2.8 }, { label: 'No qualifications', value: 18.2 }], dimension: 'Qualification' },
      source: 'ONS, Census 2021 – Highest level of qualification (TS067)', period: 'Census day, 21 March 2021', note: 'Level 1 (9.7%) and Level 2 (13.3%) are combined here.'
    },
    {
      id: 'households', title: 'Who people live with',
      sub: 'UK households by type.',
      chart: { type: 'share', unit: 'm', dp: 1, items: [{ label: 'Couple families', value: 16.0 }, { label: 'One person', value: 8.4 }, { label: 'Lone-parent families', value: 3.1 }, { label: 'Other households', value: 1.1 }], dimension: 'Household type' },
      source: 'ONS, Families and households in the UK', period: '2024 (millions, rounded)'
    }
  ],
  faqs: [
    { q: 'What religion are most people in the UK?', a: 'Christianity is still the largest religion, but at the 2021 Census only 46.2% of people in England and Wales said they were Christian, down from 59.3% in 2011. 37.2% said they had no religion and 6.5% were Muslim (ONS).' },
    { q: 'How diverse is the UK?', a: 'In England and Wales 81.7% of residents identified as White in 2021 and 18.3% as another ethnic group, up from 14.0% in 2011. London is the most diverse region: 53.8% of its residents identified as White and 46.2% as another ethnic group.' },
    { q: 'When is the next census?', a: 'Scotland held its census in 2022 and the others in 2021. The UK Statistics Authority has recommended a census in England and Wales in 2031, alongside more use of administrative data.' }
  ]
});
