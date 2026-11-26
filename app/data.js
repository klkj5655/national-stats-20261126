// China in Numbers — all figures from the National Bureau of Statistics of China
// (NBS) Statistical Communiqué on 2024 National Economic and Social Development
// (28 Feb 2025) and the China Statistical Yearbook, unless a figure names another
// source. Values are preliminary NBS figures as published; the 2024 GDP figure
// was later revised to 134,806.6 billion yuan, growth unchanged at 5.0%.

export const META = {
  country: 'China',
  year: 2024,
  source: 'National Bureau of Statistics of China (NBS)',
  communique: 'Statistical Communiqué on the 2024 National Economic and Social Development, 28 February 2025',
  usdRate: 7.12,
};

// GDP, trillion yuan, nominal, and real growth, 2020–2024 (NBS).
export const gdpSeries = [
  { year: 2020, gdp: 101.36, growth: 2.2 },
  { year: 2021, gdp: 114.92, growth: 8.4 },
  { year: 2022, gdp: 121.02, growth: 3.0 },
  { year: 2023, gdp: 126.06, growth: 5.2 },
  { year: 2024, gdp: 134.91, growth: 5.0 },
];

// End-year population, millions (NBS).
export const populationSeries = [
  { year: 2020, pop: 1411.78, urban: 63.9 },
  { year: 2021, pop: 1412.60, urban: 64.7 },
  { year: 2022, pop: 1411.75, urban: 65.2 },
  { year: 2023, pop: 1409.67, urban: 66.2 },
  { year: 2024, pop: 1408.28, urban: 67.0 },
];

export const kpis = [
  { id: 'gdp', label: 'GDP', value: 134.91, unit: 'trillion yuan', usd: 18.81, usdUnit: 'trillion US$', change: '+5.0% real', note: '2nd largest economy in the world' },
  { id: 'pop', label: 'Population', value: 1408.28, unit: 'million', change: '−1.39m on 2023', note: 'Third year of decline; peak was 1,412.6m in 2021' },
  { id: 'gdppc', label: 'GDP per capita', value: 95749, unit: 'yuan', usd: 13391, usdUnit: 'US$', change: '+5.1% real', note: 'US$13,391 at the 2024 average rate' },
  { id: 'income', label: 'Disposable income per capita', value: 41314, unit: 'yuan', change: '+5.3% nominal', note: 'Urban ¥54,188 · Rural ¥23,119' },
  { id: 'unemp', label: 'Surveyed urban unemployment', value: 5.1, unit: '%', change: '−0.1 pts on 2023', note: '12.56 million new urban jobs created' },
  { id: 'cpi', label: 'Consumer prices (CPI)', value: 0.2, unit: '%', change: 'PPI −2.2%', note: 'Near-flat prices through 2024' },
  { id: 'trade', label: 'Goods trade', value: 43.85, unit: 'trillion yuan', change: '+5.0%', note: 'Exports ¥25.45tn · Imports ¥18.39tn · Surplus ¥7.06tn' },
  { id: 'retail', label: 'Retail sales', value: 48.79, unit: 'trillion yuan', change: '+3.5%', note: 'Online retail ¥15.52tn, +7.2%' },
];

export const sectors = [
  { name: 'Primary (agriculture, forestry, fishing)', value: 9.14, share: 6.8, growth: 3.5 },
  { name: 'Secondary (industry, construction)', value: 49.21, share: 36.5, growth: 5.3 },
  { name: 'Tertiary (services)', value: 76.56, share: 56.7, growth: 5.0 },
];

export const industry = [
  { label: 'Industrial value added', value: '+5.8%', note: 'Above-scale industry, year on year' },
  { label: 'High-tech manufacturing', value: '+8.9%', note: 'Fastest-growing industrial segment' },
  { label: 'New-energy vehicle output', value: '12.89m', note: 'Vehicles produced in 2024' },
  { label: 'Grain output', value: '706.5m t', note: '+1.6%; a record harvest' },
  { label: 'Fixed-asset investment', value: '¥51.44tn', note: '+3.2% (excluding rural households)' },
  { label: 'Services production index', value: '+5.2%', note: 'Information services led the rise' },
];

// Provinces, GDP trillion yuan 2024, real growth % (NBS / provincial communiqués).
export const provinces = [
  { name: 'Guangdong', gdp: 14.16, growth: 3.5, share: 10.5, capital: 'Guangzhou', note: 'Largest provincial economy — larger than South Korea' },
  { name: 'Jiangsu', gdp: 13.70, growth: 5.8, share: 10.2, capital: 'Nanjing', note: 'High-tech manufacturing hub' },
  { name: 'Shandong', gdp: 9.86, growth: 5.7, share: 7.3, capital: 'Jinan', note: 'Heavy industry and agriculture' },
  { name: 'Zhejiang', gdp: 9.01, growth: 5.5, share: 6.7, capital: 'Hangzhou', note: 'E-commerce and private enterprise' },
  { name: 'Sichuan', gdp: 6.47, growth: 5.7, share: 4.8, capital: 'Chengdu', note: 'Largest economy in western China' },
  { name: 'Henan', gdp: 6.36, growth: 5.1, share: 4.7, capital: 'Zhengzhou', note: 'Most populous province, farm belt' },
  { name: 'Hubei', gdp: 6.00, growth: 5.8, share: 4.4, capital: 'Wuhan', note: 'Optics, cars and river trade' },
  { name: 'Fujian', gdp: 5.78, growth: 5.5, share: 4.3, capital: 'Fuzhou', note: 'Coastal export province' },
  { name: 'Shanghai', gdp: 5.39, growth: 5.0, share: 4.0, capital: 'Shanghai', note: 'Financial centre; GDP per capita highest' },
  { name: 'Hunan', gdp: 5.32, growth: 4.8, share: 3.9, capital: 'Changsha', note: 'Construction machinery and rice' },
  { name: 'Anhui', gdp: 5.06, growth: 5.4, share: 3.8, capital: 'Hefei', note: 'EVs, chips and new energy' },
  { name: 'Beijing', gdp: 4.98, growth: 5.2, share: 3.7, capital: 'Beijing', note: 'Capital; services are 83% of output' },
  { name: 'Hebei', gdp: 4.84, growth: 5.4, share: 3.6, capital: 'Shijiazhuang', note: 'Steel and the Beijing–Tianjin–Hebei cluster' },
  { name: 'Shaanxi', gdp: 3.55, growth: 5.3, share: 2.6, capital: "Xi'an", note: 'Energy and aerospace' },
  { name: 'Jiangxi', gdp: 3.42, growth: 5.1, share: 2.5, capital: 'Nanchang', note: 'Non-ferrous metals and farming' },
  { name: 'Liaoning', gdp: 3.26, growth: 5.1, share: 2.4, capital: 'Shenyang', note: 'Old industrial north-east' },
  { name: 'Chongqing', gdp: 3.22, growth: 5.7, share: 2.4, capital: 'Chongqing', note: 'Cars and electronics on the Yangtze' },
  { name: 'Yunnan', gdp: 3.15, growth: 3.3, share: 2.3, capital: 'Kunming', note: 'Hydropower and tourism' },
  { name: 'Guangxi', gdp: 2.86, growth: 4.2, share: 2.1, capital: 'Nanning', note: 'Gateway to ASEAN' },
  { name: 'Shanxi', gdp: 2.55, growth: 2.3, share: 1.9, capital: 'Taiyuan', note: 'Coal province, slowest growth in 2024' },
  { name: 'Inner Mongolia', gdp: 2.64, growth: 5.8, share: 2.0, capital: 'Hohhot', note: 'Coal, dairy and wind power' },
  { name: 'Guizhou', gdp: 2.27, growth: 5.3, share: 1.7, capital: 'Guiyang', note: 'Big-data hub in the south-west' },
  { name: 'Xinjiang', gdp: 2.05, growth: 6.1, share: 1.5, capital: 'Ürümqi', note: 'Fastest-growing region in 2024' },
  { name: 'Tianjin', gdp: 1.80, growth: 5.1, share: 1.3, capital: 'Tianjin', note: 'Port city on Bohai Bay' },
  { name: 'Heilongjiang', gdp: 1.65, growth: 3.2, share: 1.2, capital: 'Harbin', note: 'Grain and winter tourism' },
  { name: 'Jilin', gdp: 1.47, growth: 4.5, share: 1.1, capital: 'Changchun', note: 'Car-making in the north-east' },
  { name: 'Gansu', gdp: 1.30, growth: 5.8, share: 1.0, capital: 'Lanzhou', note: 'Solar and wind on the Silk Road' },
  { name: 'Hainan', gdp: 0.79, growth: 3.5, share: 0.6, capital: 'Haikou', note: 'Free-trade port under construction' },
  { name: 'Ningxia', gdp: 0.55, growth: 5.4, share: 0.4, capital: 'Yinchuan', note: 'Smallest economy after Tibet and Qinghai' },
  { name: 'Qinghai', gdp: 0.38, growth: 4.7, share: 0.3, capital: 'Xining', note: 'High plateau, clean energy' },
  { name: 'Tibet', gdp: 0.28, growth: 6.3, share: 0.2, capital: 'Lhasa', note: 'Smallest economy, fastest growth after Xinjiang' },
];

export const people = {
  births: { value: 9.54, unit: 'million', rate: '6.77‰', note: 'Births in 2024; birth rate 6.77 per 1,000' },
  deaths: { value: 10.93, unit: 'million', rate: '7.76‰', note: 'Deaths in 2024; death rate 7.76 per 1,000' },
  natural: { value: -0.99, unit: '‰', note: 'Natural population growth, third negative year' },
  age: [
    { group: 'Age 0–15', share: 16.6 },
    { group: 'Age 16–59 (working age)', share: 60.9 },
    { group: 'Age 60+', share: 22.0 },
    { group: 'Age 65+', share: 15.6 },
  ],
  urban: { value: 67.0, unit: '%', note: 'Urbanisation rate, up 0.84 pts on 2023' },
  urbanPop: { value: 943.5, unit: 'million', note: 'Urban residents at end-2024' },
  ruralPop: { value: 464.8, unit: 'million', note: 'Rural residents at end-2024' },
  male: 51.1, female: 48.9,
  jobs: '12.56m new urban jobs in 2024',
  lifeExpectancy: { value: 79.0, unit: 'years', note: 'Life expectancy at birth, 2024 (NBS)' },
  students: { value: '47.6m', note: 'Students in higher education; gross enrolment 60.8%' },
};

export const society = [
  { label: 'Life expectancy', value: '79.0 years', source: 'NBS, 2024' },
  { label: 'Forest coverage', value: '25.09%', source: 'National Forestry and Grassland Administration, 2024' },
  { label: 'PM2.5, average in 339 cities', value: '29.3 µg/m³', source: 'Ministry of Ecology and Environment, 2024' },
  { label: 'Renewables in installed power capacity', value: '56%', source: 'National Energy Administration, 2024' },
  { label: 'Higher-education gross enrolment', value: '60.8%', source: 'Ministry of Education, 2024' },
  { label: 'R&D spending', value: '¥2.79tn', source: 'NBS, 2024 — 2.07% of GDP' },
  { label: 'Patent grants', value: '1.05m', source: 'CNIPA, 2024 (invention patents granted)' },
  { label: 'High-speed rail in operation', value: '48,000 km', source: 'China State Railway, end-2024' },
  { label: 'Mobile phone users', value: '1.79bn', source: 'MIIT, end-2024' },
  { label: '5G base stations', value: '4.25m', source: 'MIIT, end-2024' },
];

export const trade = [
  { label: 'Total goods trade', value: '¥43.85tn', change: '+5.0%' },
  { label: 'Exports', value: '¥25.45tn', change: '+7.1%' },
  { label: 'Imports', value: '¥18.39tn', change: '+2.3%' },
  { label: 'Trade surplus', value: '¥7.06tn', change: 'Largest on record' },
  { label: 'Electromechanical products', value: '59.4%', change: 'Share of exports, +8.7%' },
  { label: 'Trade with Belt and Road partners', value: '¥22.1tn', change: '50.3% of total trade' },
  { label: 'Services trade', value: '¥7.53tn', change: '+14.4%' },
  { label: 'Foreign exchange reserves', value: 'US$3.20tn', change: 'End-2024, world’s largest' },
];

export const sources = [
  { name: 'National Bureau of Statistics of China — Statistical Communiqué on the 2024 National Economic and Social Development (28 Feb 2025)', what: 'GDP, population, employment, prices, trade, income — the headline figures on every page' },
  { name: 'China Statistical Yearbook 2025 (NBS)', what: 'Provincial GDP, sector shares, long series' },
  { name: 'Provincial statistical communiqués, 2024 (31 provinces, autonomous regions and municipalities)', what: 'Provincial GDP and growth in the Regions table' },
  { name: 'Ministry of Human Resources and Social Security', what: '12.56 million new urban jobs in 2024' },
  { name: 'General Administration of Customs', what: 'Goods trade by value and product' },
  { name: 'Ministry of Ecology and Environment / National Energy Administration', what: 'PM2.5, renewables share' },
  { name: 'World Bank, World Development Indicators', what: 'Cross-checks on GDP in US dollars and GDP per capita' },
];

export const indicators = [
  ...kpis.map((k) => ({ name: k.label, value: `${k.value} ${k.unit}`, page: '#/', detail: k.note })),
  ...sectors.map((s) => ({ name: s.name, value: `¥${s.value}tn · ${s.share}% of GDP`, page: '#/economy', detail: `Growth ${s.growth}% in 2024` })),
  ...trade.map((t) => ({ name: t.label, value: `${t.value} (${t.change})`, page: '#/trade', detail: '' })),
  ...society.map((s) => ({ name: s.label, value: s.value, page: '#/society', detail: s.source })),
];
