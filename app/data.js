// Meridian Stats published figures (latest releases, November 2026).
export const HEADLINE = [
  { label: "Population", value: "286.4 million", note: "Mid-2026 estimate", delta: "+0.8% on 2025", dir: "up" },
  { label: "GDP growth", value: "5.1%", note: "Year to Q3 2026", delta: "+0.2 pts on Q2", dir: "up" },
  { label: "Inflation", value: "2.7%", note: "Year to October 2026", delta: "−0.3 pts on September", dir: "down" },
  { label: "Unemployment", value: "4.8%", note: "August 2026 labour survey", delta: "−0.1 pts on February", dir: "down" },
];

export const YEARS = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
export const SERIES = {
  population: { name: "Population (millions)", unit: "million", values: [261.1, 264.7, 267.7, 270.6, 273.5, 276.4, 278.7, 281.2, 282.6, 284.1, 286.4] },
  gdpGrowth: { name: "Real GDP growth (%)", unit: "%", values: [5.0, 5.1, 5.2, 5.0, -2.1, 3.7, 5.3, 5.1, 5.0, 5.0, 5.1] },
  inflation: { name: "Inflation, annual (%)", unit: "%", values: [3.5, 3.6, 3.2, 2.7, 1.7, 1.6, 5.5, 2.6, 1.9, 2.4, 2.7] },
  unemployment: { name: "Unemployment rate (%)", unit: "%", values: [5.6, 5.5, 5.3, 5.2, 7.1, 6.5, 5.9, 5.3, 4.9, 4.8, 4.8] },
  lifeExpectancy: { name: "Life expectancy (years)", unit: "years", values: [71.2, 71.4, 71.7, 71.9, 71.6, 71.9, 72.3, 72.6, 72.9, 73.2, 73.4] },
  internet: { name: "Households with internet (%)", unit: "%", values: [34, 41, 48, 55, 62, 68, 74, 79, 83, 86, 88] },
};

// Age pyramid, mid-2026 estimate (thousands); groups sum to 286.4 million
export const PYRAMID = [
  { group: "0–4", male: 11253, female: 10755 },
  { group: "5–9", male: 11959, female: 11430 },
  { group: "10–14", male: 12343, female: 11855 },
  { group: "15–19", male: 12187, female: 11741 },
  { group: "20–24", male: 12021, female: 11668 },
  { group: "25–29", male: 11658, female: 11440 },
  { group: "30–34", male: 11201, female: 11118 },
  { group: "35–39", male: 10547, female: 10620 },
  { group: "40–44", male: 9769, female: 9945 },
  { group: "45–49", male: 8948, female: 9229 },
  { group: "50–54", male: 7921, female: 8263 },
  { group: "55–59", male: 6768, female: 7184 },
  { group: "60–64", male: 5543, female: 6000 },
  { group: "65–69", male: 4277, female: 4765 },
  { group: "70–74", male: 3094, female: 3623 },
  { group: "75+", male: 3239, female: 4578 },
];

// GDP by sector, share of value added, Q3 2026 (%)
export const SECTORS = [
  { name: "Manufacturing", share: 19.1, color: "#17517c" },
  { name: "Wholesale & retail trade", share: 13.2, color: "#2e7d5b" },
  { name: "Agriculture, forestry & fishing", share: 12.6, color: "#7a9e43" },
  { name: "Construction", share: 10.2, color: "#b8862f" },
  { name: "Mining & quarrying", share: 8.9, color: "#8a5a44" },
  { name: "Transport & storage", share: 6.1, color: "#3a6ea5" },
  { name: "Information & communication", share: 4.4, color: "#7d5ba6" },
  { name: "Finance & insurance", share: 4.2, color: "#c8542a" },
  { name: "All other services", share: 21.3, color: "#9aa7b4" },
];

// Regions: population 2025 (thousands), growth 2024-25 (%), density per km², GRDP per capita (USD)
export const REGIONS = [
  { name: "West Java", pop: 50345, growth: 1.1, density: 1418, grdp: 3120 },
  { name: "East Java", pop: 41644, growth: 0.7, density: 868, grdp: 3480 },
  { name: "Central Java", pop: 37892, growth: 0.8, density: 1120, grdp: 2610 },
  { name: "North Sumatra", pop: 15643, growth: 1.2, density: 214, grdp: 2890 },
  { name: "Banten", pop: 12431, growth: 1.5, density: 1329, grdp: 3560 },
  { name: "Jakarta", pop: 10684, growth: 0.4, density: 16158, grdp: 12480 },
  { name: "South Sulawesi", pop: 9463, growth: 1.0, density: 204, grdp: 2740 },
  { name: "Lampung", pop: 9238, growth: 1.1, density: 270, grdp: 2180 },
  { name: "South Sumatra", pop: 8938, growth: 1.3, density: 97, grdp: 3350 },
  { name: "Riau", pop: 6728, growth: 1.6, density: 76, grdp: 5620 },
  { name: "West Sumatra", pop: 5836, growth: 1.0, density: 138, grdp: 2540 },
  { name: "East Kalimantan", pop: 4072, growth: 1.9, density: 32, grdp: 11840 },
  { name: "Bali", pop: 4397, growth: 0.9, density: 780, grdp: 2980 },
  { name: "Papua", pop: 1027, growth: 1.4, density: 3, grdp: 1940 },
];

export const RELEASES = [
  { date: "17 Nov 2026", title: "Consumer prices, October 2026", detail: "Inflation eased to 2.7% year on year; food prices rose 3.1%." },
  { date: "5 Nov 2026", title: "Gross domestic product, Q3 2026", detail: "The economy grew 5.1% year on year; household consumption up 4.9%." },
  { date: "21 Oct 2026", title: "Labour force survey, August 2026", detail: "Unemployment fell to 4.8%; 1.4 million jobs added in the year." },
  { date: "30 Sep 2026", title: "Population estimates, mid-2026", detail: "The population reached 286.4 million; median age 30.4 years." },
  { date: "12 Sep 2026", title: "Regional accounts, 2025", detail: "East Kalimantan recorded the fastest regional growth at 6.8%." },
];
