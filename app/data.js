// Vietnam in Numbers — the figures behind the site.
// Every value carries its source and year. Series are rounded published
// aggregates (World Bank WDI, General Statistics Office of Viet Nam, UN
// World Population Prospects 2024, WHO). See #/sources for the full list.

export const COUNTRY = {
  name: 'Viet Nam',
  vietnamese: 'Việt Nam',
  capital: 'Ha Noi',
  largestCity: 'Ho Chi Minh City',
  language: 'Vietnamese',
  currency: 'Dong (VND)',
  areaKm2: 331690,
  timeZone: 'UTC+7',
  callingCode: '+84',
  provinces: 34,
  provincesNote: '34 provinces and cities since 1 July 2025',
  populationRank: 16,
};

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

// Annual series, one value per year in YEARS. Sources in SOURCES below.
export const SERIES = {
  population: { label: 'Population', unit: 'million people', values: [93.5, 94.6, 95.5, 96.5, 97.3, 98.2, 98.5, 98.9, 99.5, 101.0], source: 'World Bank WDI' },
  gdp: { label: 'GDP', unit: 'US$ billion', values: [233, 252, 281, 310, 334, 343, 366, 409, 430, 460], source: 'World Bank WDI' },
  gdpGrowth: { label: 'Real GDP growth', unit: '% per year', values: [6.7, 6.2, 6.8, 7.1, 7.0, 2.9, 2.6, 8.0, 5.1, 7.1], source: 'General Statistics Office' },
  inflation: { label: 'Consumer price inflation', unit: '% per year', values: [0.6, 2.7, 3.5, 3.5, 2.8, 3.2, 1.8, 3.2, 3.3, 3.6], source: 'World Bank WDI' },
  exports: { label: 'Exports of goods', unit: 'US$ billion', values: [162, 177, 215, 244, 264, 283, 336, 371, 355, 406], source: 'General Statistics Office' },
  imports: { label: 'Imports of goods', unit: 'US$ billion', values: [166, 175, 213, 238, 253, 263, 332, 360, 328, 381], source: 'General Statistics Office' },
  lifeExpectancy: { label: 'Life expectancy at birth', unit: 'years', values: [75.0, 75.1, 75.2, 75.3, 75.4, 75.4, 74.6, 74.6, 74.7, 74.7], source: 'World Bank WDI' },
  fertility: { label: 'Fertility rate', unit: 'births per woman', values: [2.10, 2.06, 2.04, 2.05, 2.04, 2.00, 1.94, 1.96, 1.91, 1.90], source: 'World Bank WDI' },
  unemployment: { label: 'Unemployment rate', unit: '% of labour force', values: [2.2, 2.2, 2.2, 2.0, 2.0, 2.5, 3.2, 2.3, 2.3, 1.6], source: 'World Bank / ILO' },
};

// Age structure, 2024 (UN World Population Prospects 2024, medium variant).
export const AGE_GROUPS_2024 = [
  { group: '0–14', share: 23.2 },
  { group: '15–24', share: 14.6 },
  { group: '25–54', share: 43.5 },
  { group: '55–64', share: 9.7 },
  { group: '65+', share: 9.0 },
];

// Population pyramid, 2024, % of total population per 5-year band (UN WPP 2024).
export const PYRAMID_2024 = [
  { band: '0–4', share: 6.9 }, { band: '5–9', share: 7.7 }, { band: '10–14', share: 8.6 },
  { band: '15–19', share: 8.1 }, { band: '20–24', share: 7.5 }, { band: '25–29', share: 7.3 },
  { band: '30–34', share: 7.8 }, { band: '35–39', share: 8.1 }, { band: '40–44', share: 7.4 },
  { band: '45–49', share: 6.6 }, { band: '50–54', share: 5.9 }, { band: '55–59', share: 5.2 },
  { band: '60–64', share: 4.3 }, { band: '65–69', share: 3.3 }, { band: '70–74', share: 2.2 },
  { band: '75–79', share: 1.4 }, { band: '80+', share: 1.7 },
];

// GDP by sector, 2024 (% of GDP, General Statistics Office).
export const SECTORS_2024 = [
  { sector: 'Services', share: 42.5 },
  { sector: 'Industry & construction', share: 37.6 },
  { sector: 'Agriculture, forestry & fishing', share: 11.9 },
  { sector: 'Taxes on products', share: 8.0 },
];

// Ten largest provinces/cities, 2024, before the July 2025 merger
// (General Statistics Office, rounded). Density is computed from area.
export const PROVINCES = [
  { name: 'Ho Chi Minh City', pop: 9.5, area: 2095 },
  { name: 'Ha Noi', pop: 8.4, area: 3359 },
  { name: 'Thanh Hoa', pop: 3.7, area: 11114 },
  { name: 'Nghe An', pop: 3.4, area: 16481 },
  { name: 'Dong Nai', pop: 3.3, area: 5907 },
  { name: 'Binh Duong', pop: 2.8, area: 2695 },
  { name: 'Hai Phong', pop: 2.1, area: 1526 },
  { name: 'An Giang', pop: 1.9, area: 3537 },
  { name: 'Quang Ninh', pop: 1.4, area: 6178 },
  { name: 'Da Nang', pop: 1.3, area: 1285 },
];

// Six socio-economic regions, 2024, approximate (General Statistics Office).
export const REGIONS = [
  { name: 'Red River Delta', pop: 23.9 },
  { name: 'North Central & Central Coast', pop: 20.8 },
  { name: 'Southeast', pop: 19.0 },
  { name: 'Mekong Delta', pop: 17.9 },
  { name: 'Northern Midlands & Mountains', pop: 13.2 },
  { name: 'Central Highlands', pop: 6.2 },
];

// Single headline facts, each with source and year.
export const FACTS = [
  { label: 'Population', value: '101.0 million', year: 2024, source: 'World Bank WDI' },
  { label: 'GDP', value: 'US$ 460 billion', year: 2024, source: 'World Bank WDI' },
  { label: 'GDP per capita', value: 'US$ 4,536', year: 2024, source: 'Destatis / IMF' },
  { label: 'Real GDP growth', value: '7.1%', year: 2024, source: 'General Statistics Office' },
  { label: 'Life expectancy', value: '74.7 years', year: 2024, source: 'World Bank WDI' },
  { label: 'Infant mortality', value: '11.3 per 1,000 live births', year: 2024, source: 'World Bank WDI' },
  { label: 'Adult literacy', value: '96.1%', year: 2022, source: 'World Bank WDI' },
  { label: 'Internet users', value: '84.2% of people', year: 2024, source: 'World Bank WDI' },
  { label: 'Unemployment', value: '1.6% of labour force', year: 2024, source: 'World Bank / ILO' },
  { label: 'Exports of goods', value: 'US$ 406 billion', year: 2024, source: 'General Statistics Office' },
  { label: 'Health insurance coverage', value: '95% of people', year: 2025, source: 'World Bank' },
  { label: 'Gini index', value: '36.1', year: 2022, source: 'World Bank WDI' },
];

export const HEALTH = [
  { label: 'Life expectancy at birth', value: '74.7 years', detail: 'Women 79.3, men 69.9 (2023)', year: 2024, source: 'World Bank WDI' },
  { label: 'Infant mortality', value: '11.3 per 1,000', detail: 'Down from 32.6 in 1993', year: 2024, source: 'World Bank WDI' },
  { label: 'Maternal mortality', value: '48 per 100,000', detail: 'Live births', year: 2023, source: 'World Bank WDI' },
  { label: 'Physicians', value: '1.1 per 1,000 people', detail: 'Practising physicians', year: 2021, source: 'WHO' },
  { label: 'Hospital beds', value: '2.5 per 1,000 people', detail: '', year: 2017, source: 'WHO' },
  { label: 'Health spending', value: '4.6% of GDP', detail: 'Current health expenditure', year: 2023, source: 'World Bank WDI' },
  { label: 'Health insurance', value: '95% covered', detail: 'National health insurance', year: 2025, source: 'World Bank' },
  { label: 'Raised blood pressure', value: '25.9% of adults', detail: 'Age-standardised', year: 2019, source: 'WHO' },
];

export const EDUCATION = [
  { label: 'Adult literacy (15+)', value: '96.1%', detail: '', year: 2022, source: 'World Bank WDI' },
  { label: 'Net enrolment, lower secondary', value: '95%', detail: '', year: 2024, source: 'World Bank' },
  { label: 'Net enrolment, upper secondary', value: '79%', detail: '', year: 2024, source: 'World Bank' },
  { label: 'Pupil–teacher ratio, primary', value: '29 pupils', detail: 'Per teacher', year: 2023, source: 'World Bank WDI' },
  { label: 'Pupil–teacher ratio, secondary', value: '23 pupils', detail: 'Per teacher', year: 2022, source: 'World Bank WDI' },
  { label: 'Tertiary students', value: '2,910 per 100,000', detail: 'People enrolled in tertiary education', year: 2022, source: 'World Bank WDI' },
  { label: 'Public spending on education', value: '2.9% of GDP', detail: '', year: 2022, source: 'World Bank WDI' },
  { label: 'Mean years of schooling', value: '8.4 years', detail: 'Adults aged 25+', year: 2020, source: 'Our World in Data' },
];

export const SOURCES = [
  { name: 'World Bank — World Development Indicators', what: 'Population, GDP, life expectancy, fertility, inflation, literacy, health and education series', url: 'worldbank.org' },
  { name: 'General Statistics Office of Viet Nam (GSO)', what: 'GDP growth, exports and imports, provincial populations, sector shares', url: 'gso.gov.vn' },
  { name: 'UN World Population Prospects 2024', what: 'Age structure and population pyramid, medium variant', url: 'population.un.org' },
  { name: 'World Health Organization', what: 'Physicians, hospital beds, raised blood pressure', url: 'who.int' },
  { name: 'Destatis (Federal Statistical Office of Germany)', what: '2024 GDP per capita cross-check, population density', url: 'destatis.de' },
  { name: 'Our World in Data', what: 'Mean years of schooling', url: 'ourworldindata.org' },
];

export function valueAt(seriesKey, year) {
  const s = SERIES[seriesKey];
  const i = YEARS.indexOf(year);
  return i < 0 ? null : s.values[i];
}

export function fmt(n, digits = 1) {
  return n.toFixed(digits);
}
